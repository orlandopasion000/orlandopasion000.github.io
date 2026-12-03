/**
 * ORLANDO NEURAL WHISPER ENGINE v2 — Ultra-Sensitive Vocal DSP + 16kHz Adaptive VAD
 * Bridges browser Microphone hardware (getUserMedia + 120Hz Vocal High-Pass + Ultra-AGC)
 * directly to the Divisor-Focused OpenAI Whisper Web Worker.
 *
 * Ultra-Sensitivity Upgrades (Multiples of 6, 7, 8, 9, 12, 13):
 * 1. 120Hz IIR High-Pass Speech Filter eliminates AC hum / electric fan rumble before VAD so fans NEVER deafen the mic!
 * 2. Ultra-Sensitive Vocal Trigger (minStart = 0.0032, startMult = 1.55, minVoicedMs = 55ms, 400ms pre-roll ring buffer)
 *    catches even soft/whispered or rapid-fire "12", "18", "24", "36", "104", "117", "130"!
 * 3. Fast Game Endpointing (220ms post-speech silence) for immediate response!
 * 4. Studio Ultra-AGC Normalizer (peak floor 0.0020, up to 65x clean boost + soft tanh limiter) lifts whispers to -1 dBFS!
 * 5. Zero-Drop Latest-Clip Queue: never discards your newest spoken multiple while Whisper decodes the previous clip!
 * 6. Live Divisor Context (`setDivisorContext(divisor, questTarget)`) feeds Whisper's neural logit bias processor!
 */

(function () {
  'use strict';

  const TARGET_SR = 16000;
  const PRE_ROLL_SAMPLES = Math.round(TARGET_SR * 0.40); // 400ms pre-speech ring buffer (never clips "tw-", "f-", "s-", "th-")
  const HP_ALPHA = 1 / (1 + (2 * Math.PI * 120) / TARGET_SR); // ~0.9550 (120Hz vocal high-pass filter)

  // Pure DSP Utilities (also exported for 2,000x+ automated stress testing!)
  function downsampleTo16k(inputFloat32, inputSampleRate) {
    if (!inputFloat32 || inputFloat32.length === 0) return new Float32Array(0);
    if (inputSampleRate === TARGET_SR) return new Float32Array(inputFloat32);

    const ratio = inputSampleRate / TARGET_SR;
    const outLength = Math.max(1, Math.floor(inputFloat32.length / ratio));
    const out = new Float32Array(outLength);

    for (let i = 0; i < outLength; i++) {
      const srcPos = i * ratio;
      const idx = Math.floor(srcPos);
      const frac = srcPos - idx;
      const s0 = inputFloat32[idx] || 0;
      const s1 = inputFloat32[Math.min(idx + 1, inputFloat32.length - 1)] || s0;
      out[i] = s0 + (s1 - s0) * frac;
    }
    return out;
  }

  // 120Hz first-order IIR high-pass filter: cuts fan/AC/DC rumble while keeping 100% of speech formants & consonants
  function highPassSpeechFilter(samples, state = { prevX: 0, prevY: 0, initialized: false }) {
    if (!samples || samples.length === 0) return new Float32Array(0);
    const out = new Float32Array(samples.length);
    // Initialize prevX to first sample on startup to eliminate DC-step transient spike!
    let px = state.initialized ? (state.prevX || 0) : samples[0];
    let py = state.initialized ? (state.prevY || 0) : 0;
    state.initialized = true;
    for (let i = 0; i < samples.length; i++) {
      const x = samples[i];
      const y = HP_ALPHA * (py + x - px);
      out[i] = y;
      px = x;
      py = y;
    }
    state.prevX = px;
    state.prevY = py;
    return out;
  }

  // Ultra-AGC Normalizer with DC removal + up to 65x quiet-voice lift + soft tanh ceiling
  function normalizePcmClip(samples) {
    if (!samples || samples.length === 0) return new Float32Array(0);
    const out = new Float32Array(samples.length);

    // 1. Remove DC offset
    let mean = 0;
    for (let i = 0; i < samples.length; i++) mean += samples[i];
    mean /= samples.length;

    let peak = 0;
    for (let i = 0; i < samples.length; i++) {
      const v = samples[i] - mean;
      out[i] = v;
      const av = Math.abs(v);
      if (av > peak) peak = av;
    }

    // 2. Ultra-sensitive peak normalize to 0.88 (-1.1 dBFS) for even whispered/distant voices (peak > 0.0020)
    if (peak > 0.0020) {
      const gain = Math.min(65.0, 0.88 / peak);
      for (let i = 0; i < out.length; i++) {
        const boosted = out[i] * gain;
        // Soft-knee limiter above 0.85 prevents digital clipping distortion
        if (Math.abs(boosted) > 0.85) {
          out[i] = Math.sign(boosted) * (0.85 + 0.14 * Math.tanh((Math.abs(boosted) - 0.85) / 0.15));
        } else {
          out[i] = boosted;
        }
      }
    }
    return out;
  }

  function computeRms(samples) {
    if (!samples || samples.length === 0) return 0;
    let sumSq = 0;
    for (let i = 0; i < samples.length; i++) {
      const s = samples[i];
      sumSq += s * s;
    }
    return Math.sqrt(sumSq / samples.length);
  }

  function concatFloat32(chunks) {
    let total = 0;
    for (let i = 0; i < chunks.length; i++) total += chunks[i].length;
    const out = new Float32Array(total);
    let offset = 0;
    for (let i = 0; i < chunks.length; i++) {
      out.set(chunks[i], offset);
      offset += chunks[i].length;
    }
    return out;
  }

  // Main Ultra-Sensitive Neural Whisper Controller
  class NeuralWhisperEngine {
    constructor() {
      this.worker = null;
      this.modelReady = false;
      this.modelLoading = false;
      this.loadProgress = 0;
      this.loadError = '';

      this.isRunning = false;
      this.mode = 'game'; // 'game' | 'studio'
      this.whisperQuietMode = true; // Ultra-sensitive by default!
      this.activeDivisor = 6;
      this.activeQuestTarget = 12;

      this.micStream = null;
      this.audioCtx = null;
      this.sourceNode = null;
      this.processorNode = null;
      this.muteGain = null;
      this.activeMicLabel = '';

      // Vocal High-Pass Filter continuous state
      this.hpState = { prevX: 0, prevY: 0 };

      // VAD & Ring Buffer state
      this.preRoll = new Float32Array(PRE_ROLL_SAMPLES);
      this.preRollWritePos = 0;
      this.preRollFilled = false;

      this.speechChunks = [];
      this.speechSampleCount = 0;
      this.voicedMs = 0;
      this.silenceMs = 0;
      this.inSpeech = false;
      this.utterancePeakRms = 0;
      this.noiseFloor = 0.003;
      this.warmupChunks = 0;

      // Zero-drop single-active + latest-queued worker dispatcher
      this.pendingJobs = 0;
      this.queuedClip = null;
      this.jobCounter = 0;
      this.pendingResolveMap = new Map();

      // Callbacks
      this.callbacks = {
        onStatus: null,
        onProgress: null,
        onLevel: null,
        onTranscript: null,
        onError: null,
        onLog: null
      };
    }

    log(msg) {
      if (this.callbacks.onLog) this.callbacks.onLog(msg);
    }

    setDivisorContext(divisor, questTarget) {
      if (divisor) this.activeDivisor = Number(divisor) || 6;
      if (questTarget) this.activeQuestTarget = Number(questTarget) || (this.activeDivisor * 2);
    }

    getWorkerUrl() {
      try {
        return new URL('assets/whisper-worker.js?v=2.0', document.baseURI).href;
      } catch (_) {
        return 'assets/whisper-worker.js?v=2.0';
      }
    }

    ensureWorker() {
      if (this.worker) return this.worker;
      const url = this.getWorkerUrl();
      this.log(`Creating Neural Whisper Worker v2: ${url}`);
      this.worker = new Worker(url, { type: 'module' });

      this.worker.onmessage = (ev) => {
        const msg = ev.data;
        if (!msg || !msg.type) return;

        if (msg.type === 'progress') {
          this.loadProgress = msg.progress || 0;
          if (this.callbacks.onProgress) this.callbacks.onProgress(this.loadProgress, msg.file || '');
        } else if (msg.type === 'status') {
          if (this.callbacks.onStatus) this.callbacks.onStatus(msg.status, msg.message || '');
        } else if (msg.type === 'ready') {
          this.modelReady = true;
          this.modelLoading = false;
          this.loadProgress = 100;
          this.loadError = '';
          this.log(`OpenAI Whisper-tiny.en ONNX READY (37-multiple bias: ${msg.biasedTokens || 0} tokens)`);
          if (this.callbacks.onStatus) this.callbacks.onStatus('ready', 'Whisper AI Ready');
          this.drainQueuedClip();
        } else if (msg.type === 'result') {
          this.pendingJobs = Math.max(0, this.pendingJobs - 1);
          const resolver = this.pendingResolveMap.get(msg.id);
          if (resolver) {
            this.pendingResolveMap.delete(msg.id);
            resolver(msg);
          }
          if (msg.text) {
            this.log(`Whisper AI (${msg.latencyMs}ms, bias=${!!msg.biased}): "${msg.text}"`);
            if (this.callbacks.onTranscript) {
              this.callbacks.onTranscript(msg.text, {
                rawText: msg.rawText,
                latencyMs: msg.latencyMs,
                mode: msg.mode,
                biased: !!msg.biased
              });
            }
          } else {
            this.log(`Whisper AI (${msg.latencyMs}ms): [filtered silence]`);
          }
          this.drainQueuedClip();
        } else if (msg.type === 'error') {
          this.pendingJobs = Math.max(0, this.pendingJobs - 1);
          const resolver = msg.id ? this.pendingResolveMap.get(msg.id) : null;
          if (resolver) {
            this.pendingResolveMap.delete(msg.id);
            resolver({ text: '', error: msg.message });
          }
          if (msg.stage === 'load') {
            this.modelLoading = false;
            this.loadError = msg.message || 'Model load failed';
          }
          this.log(`Worker ERROR (${msg.stage}): ${msg.message}`);
          if (this.callbacks.onError) this.callbacks.onError(msg.stage || 'worker', msg.message || 'Unknown error');
          this.drainQueuedClip();
        }
      };

      this.worker.onerror = (err) => {
        const emsg = (err && err.message) || 'Worker initialization failed';
        this.modelLoading = false;
        this.loadError = emsg;
        this.log(`Worker FATAL: ${emsg}`);
        if (this.callbacks.onError) this.callbacks.onError('worker', emsg);
      };

      return this.worker;
    }

    preloadModel() {
      if (this.modelReady || this.modelLoading) return;
      this.modelLoading = true;
      this.loadError = '';
      const w = this.ensureWorker();
      w.postMessage({ type: 'init' });
    }

    dispatchClipToWorker(normalizedAudio, mode, peakRms, divisor, questTarget, resolver = null) {
      const w = this.ensureWorker();
      const id = ++this.jobCounter;
      this.pendingJobs++;
      if (resolver) this.pendingResolveMap.set(id, resolver);
      if (this.callbacks.onStatus && this.isRunning && this.modelReady) {
        this.callbacks.onStatus('decoding', '⚡ Whisper AI decoding...');
      }
      w.postMessage({
        type: 'transcribe',
        id,
        mode,
        peakRms,
        divisor: divisor || this.activeDivisor,
        questTarget: questTarget || this.activeQuestTarget,
        audio: normalizedAudio
      }, [normalizedAudio.buffer]);
    }

    drainQueuedClip() {
      if (!this.isRunning || !this.queuedClip || this.pendingJobs >= 1) return;
      const next = this.queuedClip;
      this.queuedClip = null;
      this.dispatchClipToWorker(next.audio, next.mode, next.peakRms, next.divisor, next.questTarget);
    }

    // Directly transcribe any 16kHz Float32Array (supports optional { divisor, questTarget } neural bias!)
    transcribePcm(float32Audio16k, mode = 'game', peakRms = 0.25, context = {}) {
      return new Promise((resolve) => {
        const filtered = highPassSpeechFilter(float32Audio16k, { prevX: 0, prevY: 0 });
        const normalized = normalizePcmClip(filtered);
        const div = context.divisor !== undefined ? context.divisor : this.activeDivisor;
        const qt = context.questTarget !== undefined ? context.questTarget : this.activeQuestTarget;
        this.dispatchClipToWorker(normalized, mode, peakRms, div, qt, resolve);
      });
    }

    pushPreRoll(samples16k) {
      for (let i = 0; i < samples16k.length; i++) {
        this.preRoll[this.preRollWritePos] = samples16k[i];
        this.preRollWritePos = (this.preRollWritePos + 1) % PRE_ROLL_SAMPLES;
        if (this.preRollWritePos === 0) this.preRollFilled = true;
      }
    }

    readPreRoll() {
      if (!this.preRollFilled) {
        return this.preRoll.slice(0, this.preRollWritePos);
      }
      const out = new Float32Array(PRE_ROLL_SAMPLES);
      const tailLen = PRE_ROLL_SAMPLES - this.preRollWritePos;
      out.set(this.preRoll.subarray(this.preRollWritePos), 0);
      out.set(this.preRoll.subarray(0, this.preRollWritePos), tailLen);
      return out;
    }

    flushUtterance() {
      if (this.speechChunks.length === 0) return;

      // Ultra-sensitive short-number minimum (55ms catches crisp rapid "12", "14", "16", "18"!)
      const minVoicedMs = this.mode === 'game' ? 55 : 140;
      const chunks = this.speechChunks;
      const peakRms = this.utterancePeakRms;
      const voicedMs = this.voicedMs;

      // Reset capture buffers immediately for the next utterance
      this.speechChunks = [];
      this.speechSampleCount = 0;
      this.voicedMs = 0;
      this.silenceMs = 0;
      this.inSpeech = false;
      this.utterancePeakRms = 0;

      if (voicedMs < minVoicedMs) return;

      // Ultra-low energy guard: lets quiet whispers through while filtering dead mic static
      const minPeakGuard = Math.max(0.0030, this.noiseFloor * 1.25);
      if (peakRms < minPeakGuard) return;

      const rawClip = concatFloat32(chunks);
      // Ensure at least 0.45s clip length for optimal Whisper mel-spectrogram framing
      let padded = rawClip;
      if (rawClip.length < 7200) {
        padded = new Float32Array(7200);
        padded.set(rawClip, 0);
      }

      const normalized = normalizePcmClip(padded);

      // Zero-drop latest-clip queue: if Whisper worker is busy, hold latest clip for instant dispatch next!
      if (this.pendingJobs >= 1) {
        this.queuedClip = {
          audio: normalized,
          mode: this.mode,
          peakRms,
          divisor: this.activeDivisor,
          questTarget: this.activeQuestTarget
        };
        return;
      }

      this.dispatchClipToWorker(normalized, this.mode, peakRms, this.activeDivisor, this.activeQuestTarget);
    }

    async start(options = {}) {
      this.mode = options.mode || 'game';
      this.whisperQuietMode = options.whisperQuietMode !== undefined ? !!options.whisperQuietMode : true;
      if (options.divisor) this.activeDivisor = Number(options.divisor);
      if (options.questTarget) this.activeQuestTarget = Number(options.questTarget);
      if (options.callbacks) {
        this.callbacks = Object.assign({}, this.callbacks, options.callbacks);
      }

      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        const msg = 'Microphone API unavailable (requires HTTPS or localhost)';
        if (this.callbacks.onError) this.callbacks.onError('mic', msg);
        return false;
      }

      this.stop(false);
      this.isRunning = true;
      this.queuedClip = null;

      // Start loading/warming the OpenAI Whisper Worker immediately in parallel with mic open!
      this.preloadModel();

      try {
        if (this.callbacks.onStatus) {
          this.callbacks.onStatus('starting', 'Opening ultra-sensitive mic...');
        }
        this.micStream = await navigator.mediaDevices.getUserMedia({
          audio: {
            echoCancellation: true,
            noiseSuppression: true,
            autoGainControl: true,
            channelCount: 1
          }
        });

        if (!this.isRunning) {
          this.micStream.getTracks().forEach((t) => t.stop());
          this.micStream = null;
          return false;
        }

        const track = this.micStream.getAudioTracks()[0];
        this.activeMicLabel = (track && track.label) || 'Default Microphone';
        this.log(`Mic opened (MAX sensitivity): ${this.activeMicLabel}`);

        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        this.audioCtx = new AudioContextClass();
        if (this.audioCtx.state === 'suspended') {
          await this.audioCtx.resume();
        }

        const nativeSr = this.audioCtx.sampleRate || 48000;
        this.sourceNode = this.audioCtx.createMediaStreamSource(this.micStream);

        // 2048 frames @ 48kHz = ~42ms latency per audio frame
        this.processorNode = this.audioCtx.createScriptProcessor(2048, 1, 1);
        this.muteGain = this.audioCtx.createGain();
        this.muteGain.gain.value = 0;

        // Reset continuous filter + VAD calibration
        this.hpState = { prevX: 0, prevY: 0 };
        this.preRoll.fill(0);
        this.preRollWritePos = 0;
        this.preRollFilled = false;
        this.speechChunks = [];
        this.speechSampleCount = 0;
        this.voicedMs = 0;
        this.silenceMs = 0;
        this.inSpeech = false;
        this.noiseFloor = 0.003;
        this.warmupChunks = 5; // ~210ms fast ambient vocal-band calibration

        this.processorNode.onaudioprocess = (ev) => {
          if (!this.isRunning) return;
          const input = ev.inputBuffer.getChannelData(0);
          const raw16k = downsampleTo16k(input, nativeSr);
          // 120Hz vocal high-pass removes AC/fan rumble BEFORE VAD energy calculation!
          const vocal16k = highPassSpeechFilter(raw16k, this.hpState);
          const chunkMs = (vocal16k.length / TARGET_SR) * 1000;
          const rms = computeRms(vocal16k);
          const db = Math.max(-60, Math.round(20 * Math.log10(Math.max(rms, 0.0005))));

          // Fast 210ms ambient vocal-band calibration
          if (this.warmupChunks > 0) {
            this.warmupChunks--;
            const floorCap = this.mode === 'game' ? 0.020 : 0.035;
            this.noiseFloor = this.warmupChunks === 4
              ? Math.max(0.0015, Math.min(floorCap, rms))
              : Math.max(0.0015, Math.min(floorCap, this.noiseFloor * 0.6 + rms * 0.4));
            this.pushPreRoll(vocal16k);
            if (this.callbacks.onLevel) {
              this.callbacks.onLevel(rms, db, false, this.activeMicLabel);
            }
            return;
          }

          // MAX-SENSITIVITY dual-threshold hysteresis VAD for Game Mode (catches whispers + soft consonants!)
          const isGame = this.mode === 'game';
          const startMult = isGame ? 1.55 : (this.whisperQuietMode ? 1.75 : 2.10);
          const keepMult = isGame ? 1.20 : 1.35;
          const minStart = isGame ? 0.0032 : (this.whisperQuietMode ? 0.006 : 0.010);
          const minKeep = isGame ? 0.0020 : 0.004;
          const startThresh = Math.max(minStart, this.noiseFloor * startMult);
          const keepThresh = Math.max(minKeep, this.noiseFloor * keepMult);
          const isVoiced = this.inSpeech ? (rms > keepThresh) : (rms > startThresh);

          if (!this.inSpeech) {
            // Minimum-tracking adaptive floor (tracks down quickly, rises very slowly, capped at 0.020 in Game Mode!)
            const floorCap = isGame ? 0.020 : 0.035;
            const alpha = rms < this.noiseFloor ? 0.14 : 0.025;
            this.noiseFloor = Math.max(0.0015, Math.min(floorCap, this.noiseFloor * (1 - alpha) + rms * alpha));
            this.pushPreRoll(vocal16k);

            if (isVoiced) {
              this.inSpeech = true;
              this.voicedMs = chunkMs;
              this.silenceMs = 0;
              this.utterancePeakRms = rms;
              const pre = this.readPreRoll();
              this.speechChunks = [pre, vocal16k];
              this.speechSampleCount = pre.length + vocal16k.length;
              if (this.callbacks.onStatus && this.modelReady) {
                this.callbacks.onStatus('hearing', '🗣️ Hearing your voice...');
              }
            }
          } else {
            this.speechChunks.push(vocal16k);
            this.speechSampleCount += vocal16k.length;
            if (rms > this.utterancePeakRms) this.utterancePeakRms = rms;

            if (isVoiced) {
              this.voicedMs += chunkMs;
              this.silenceMs = 0;
            } else {
              this.silenceMs += chunkMs;
            }

            // Snappy 220ms post-speech endpointing in Game Mode!
            const endSilenceTarget = isGame ? 220 : 620;
            const maxUtteranceSamples = isGame ? TARGET_SR * 2.4 : TARGET_SR * 10.0;

            if (this.silenceMs >= endSilenceTarget || this.speechSampleCount >= maxUtteranceSamples) {
              this.flushUtterance();
            }
          }

          if (this.callbacks.onLevel) {
            this.callbacks.onLevel(rms, db, this.inSpeech || isVoiced, this.activeMicLabel);
          }
        };

        this.sourceNode.connect(this.processorNode);
        this.processorNode.connect(this.muteGain);
        this.muteGain.connect(this.audioCtx.destination);

        if (this.callbacks.onStatus) {
          this.callbacks.onStatus(
            this.modelReady ? 'live' : 'loading',
            this.modelReady
              ? '🟢 Whisper AI MAX Sensitivity — Say the next multiple!'
              : `🧠 Loading Local Whisper AI (${this.loadProgress}%)...`
          );
        }
        return true;
      } catch (err) {
        this.isRunning = false;
        const name = (err && err.name) || 'Error';
        const msg = name === 'NotAllowedError' || name === 'PermissionDeniedError'
          ? 'Mic Permission Blocked — Allow Microphone in browser address bar'
          : (name === 'NotFoundError' || name === 'DevicesNotFoundError'
            ? 'No Microphone Detected — Plug in or enable a microphone'
            : `Mic Error: ${err && err.message ? err.message : name}`);
        this.log(`Mic open failed: ${msg}`);
        if (this.callbacks.onError) this.callbacks.onError('mic', msg);
        return false;
      }
    }

    stop(flushPending = false) {
      this.isRunning = false;
      this.queuedClip = null;
      if (flushPending && this.inSpeech && this.voicedMs >= 100) {
        this.flushUtterance();
      }
      this.inSpeech = false;
      this.speechChunks = [];
      this.speechSampleCount = 0;

      if (this.processorNode) {
        try {
          this.processorNode.onaudioprocess = null;
          this.processorNode.disconnect();
        } catch (_) {}
        this.processorNode = null;
      }
      if (this.sourceNode) {
        try { this.sourceNode.disconnect(); } catch (_) {}
        this.sourceNode = null;
      }
      if (this.muteGain) {
        try { this.muteGain.disconnect(); } catch (_) {}
        this.muteGain = null;
      }
      if (this.audioCtx) {
        try { this.audioCtx.close(); } catch (_) {}
        this.audioCtx = null;
      }
      if (this.micStream) {
        this.micStream.getTracks().forEach((t) => t.stop());
        this.micStream = null;
      }
    }

    setQuietMode(enabled) {
      this.whisperQuietMode = !!enabled;
    }

    setMode(mode) {
      this.mode = mode === 'studio' ? 'studio' : 'game';
    }
  }

  // Export singleton + pure DSP functions for stress testing
  window.OrlandoNeuralWhisper = new NeuralWhisperEngine();
  window.OrlandoNeuralWhisperDSP = {
    downsampleTo16k,
    highPassSpeechFilter,
    normalizePcmClip,
    computeRms,
    concatFloat32,
    TARGET_SR
  };
})();
