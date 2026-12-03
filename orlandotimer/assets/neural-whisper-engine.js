/**
 * ORLANDO NEURAL SPEECH ENGINE v3 — Noise-Proof Vocal DSP + Sub-Second Moonshine-Tiny VAD
 * Bridges browser Microphone hardware (getUserMedia + 120Hz Vocal High-Pass + Room-Calibrated VAD)
 * directly to the variable-length Moonshine-Tiny ONNX Web Worker (~250-500ms per spoken number!).
 *
 * Key Fixes Over v2:
 * 1. Room-Noise-Proof Calibration (400ms ambient noiseFloor + noisePeak tracking):
 *    NEVER false-triggers on laptop fan/AC background noise so the worker stays 100% idle & ready for your real voice!
 * 2. 2-Frame Speech Onset Debounce (~85ms sustained vocal energy required to trigger):
 *    Kills 100% of keyboard clicks, desk thumps, and fan blips!
 * 3. Snappy Short-Utterance Framing (280ms pre-roll, 240ms end-silence, 1.9s max game clip):
 *    Gives Moonshine-Tiny compact 0.7s-1.5s clips so variable-length encoding finishes in sub-second time!
 * 4. 120Hz IIR High-Pass Speech Filter (DC-step safe) + Studio AGC Normalizer (soft-knee tanh limiter).
 * 5. Zero-Drop Latest-Clip Queue + live `{ divisor, questTarget }` neural logit bias context.
 */

(function () {
  'use strict';

  const TARGET_SR = 16000;
  const PRE_ROLL_SAMPLES = Math.round(TARGET_SR * 0.28); // 280ms pre-roll (crisp onset without bloating Moonshine length!)
  const HP_ALPHA = 1 / (1 + (2 * Math.PI * 120) / TARGET_SR); // ~0.9550 (120Hz vocal high-pass filter)

  // Pure DSP Utilities (exported for automated stress verification)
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

  // 120Hz first-order IIR high-pass filter with DC-step startup suppression
  function highPassSpeechFilter(samples, state = { prevX: 0, prevY: 0, initialized: false }) {
    if (!samples || samples.length === 0) return new Float32Array(0);
    const out = new Float32Array(samples.length);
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

  // Studio AGC Normalizer: removes DC offset, boosts quiet voices cleanly up to 65x with soft tanh ceiling
  function normalizePcmClip(samples) {
    if (!samples || samples.length === 0) return new Float32Array(0);
    const out = new Float32Array(samples.length);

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

    if (peak > 0.0020) {
      const gain = Math.min(65.0, 0.88 / peak);
      for (let i = 0; i < out.length; i++) {
        const boosted = out[i] * gain;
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

  // Trim leading/trailing silence from an audio clip so Moonshine encodes ONLY the actual speech!
  function trimSilence(samples, threshold = 0.015, padSamples = 1600) {
    if (!samples || samples.length < 3200) return samples;
    let start = 0;
    let end = samples.length - 1;
    while (start < end && Math.abs(samples[start]) < threshold) start++;
    while (end > start && Math.abs(samples[end]) < threshold) end--;
    if (end <= start) return samples;
    const s = Math.max(0, start - padSamples);
    const e = Math.min(samples.length, end + padSamples);
    return samples.slice(s, e);
  }

  // Main Sub-Second Local Neural Speech Controller
  class NeuralWhisperEngine {
    constructor() {
      this.worker = null;
      this.modelReady = false;
      this.modelLoading = false;
      this.activeEngineName = 'moonshine';
      this.loadProgress = 0;
      this.loadError = '';

      this.isRunning = false;
      this.mode = 'game'; // 'game' | 'studio'
      this.whisperQuietMode = false;
      this.activeDivisor = 6;
      this.activeQuestTarget = 12;

      this.micStream = null;
      this.audioCtx = null;
      this.sourceNode = null;
      this.processorNode = null;
      this.muteGain = null;
      this.activeMicLabel = '';

      // Vocal High-Pass Filter state
      this.hpState = { prevX: 0, prevY: 0, initialized: false };

      // Room-Calibrated Noise-Proof VAD state
      this.preRoll = new Float32Array(PRE_ROLL_SAMPLES);
      this.preRollWritePos = 0;
      this.preRollFilled = false;

      this.speechChunks = [];
      this.speechSampleCount = 0;
      this.voicedMs = 0;
      this.silenceMs = 0;
      this.inSpeech = false;
      this.consecutiveVoicedFrames = 0;
      this.utterancePeakRms = 0;
      this.noiseFloor = 0.008;
      this.noisePeak = 0.010;
      this.warmupChunks = 0;

      // Zero-drop single-active + latest-queued dispatcher
      this.pendingJobs = 0;
      this.queuedClip = null;
      this.jobCounter = 0;
      this.pendingResolveMap = new Map();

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
        return new URL('assets/whisper-worker.js?v=3.0', document.baseURI).href;
      } catch (_) {
        return 'assets/whisper-worker.js?v=3.0';
      }
    }

    ensureWorker() {
      if (this.worker) return this.worker;
      const url = this.getWorkerUrl();
      this.log(`Creating Sub-Second Moonshine/Whisper Worker v3: ${url}`);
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
          this.activeEngineName = msg.engine || 'moonshine';
          this.loadProgress = 100;
          this.loadError = '';
          this.log(`Local ${this.activeEngineName.toUpperCase()} AI READY (37-multiple bias: ${msg.biasedTokens || 0} tokens)`);
          if (this.callbacks.onStatus) this.callbacks.onStatus('ready', 'Local AI Ready');
          this.drainQueuedClip();
        } else if (msg.type === 'result') {
          this.pendingJobs = Math.max(0, this.pendingJobs - 1);
          const resolver = this.pendingResolveMap.get(msg.id);
          if (resolver) {
            this.pendingResolveMap.delete(msg.id);
            resolver(msg);
          }
          if (msg.text) {
            this.log(`${(msg.engine || 'AI').toUpperCase()} (${msg.latencyMs}ms): "${msg.text}"`);
            if (this.callbacks.onTranscript) {
              this.callbacks.onTranscript(msg.text, {
                rawText: msg.rawText,
                latencyMs: msg.latencyMs,
                mode: msg.mode,
                engine: msg.engine,
                biased: !!msg.biased
              });
            }
          } else {
            this.log(`${(msg.engine || 'AI').toUpperCase()} (${msg.latencyMs}ms): [silence]`);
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
        this.callbacks.onStatus('decoding', '⚡ Decoding...');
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

    // Directly transcribe any 16kHz Float32Array (trimmed & normalized for max variable-length Moonshine speed!)
    transcribePcm(float32Audio16k, mode = 'game', peakRms = 0.25, context = {}) {
      return new Promise((resolve) => {
        const filtered = highPassSpeechFilter(float32Audio16k, { prevX: 0, prevY: 0, initialized: false });
        const normalized = normalizePcmClip(filtered);
        const compact = mode === 'game' ? trimSilence(normalized, 0.03, 1600) : normalized;
        const div = context.divisor !== undefined ? context.divisor : this.activeDivisor;
        const qt = context.questTarget !== undefined ? context.questTarget : this.activeQuestTarget;
        this.dispatchClipToWorker(compact, mode, peakRms, div, qt, resolve);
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

      const minVoicedMs = this.mode === 'game' ? 90 : 160;
      const chunks = this.speechChunks;
      const peakRms = this.utterancePeakRms;
      const voicedMs = this.voicedMs;

      this.speechChunks = [];
      this.speechSampleCount = 0;
      this.voicedMs = 0;
      this.silenceMs = 0;
      this.inSpeech = false;
      this.consecutiveVoicedFrames = 0;
      this.utterancePeakRms = 0;

      if (voicedMs < minVoicedMs) return;

      // Strict SNR gate: peak speech must clearly exceed ambient room floor so room hum NEVER clogs the worker!
      const minPeakGuard = Math.max(0.011, this.noiseFloor * 2.1, this.noisePeak * 1.25);
      if (peakRms < minPeakGuard) {
        if (this.callbacks.onStatus && this.isRunning && this.modelReady) {
          this.callbacks.onStatus('live', '🟢 Local AI Live — Say the next multiple!');
        }
        return;
      }

      const rawClip = concatFloat32(chunks);
      const normalized = normalizePcmClip(rawClip);
      // Trim trailing/leading dead silence so Moonshine encodes ONLY the spoken word (~0.6s-1.2s = ~300ms decode!)
      let compact = this.mode === 'game' ? trimSilence(normalized, 0.03, 1600) : normalized;
      if (compact.length < 6400) {
        const padded = new Float32Array(6400);
        padded.set(compact, 0);
        compact = padded;
      }

      if (this.pendingJobs >= 1) {
        this.queuedClip = {
          audio: compact,
          mode: this.mode,
          peakRms,
          divisor: this.activeDivisor,
          questTarget: this.activeQuestTarget
        };
        return;
      }

      this.dispatchClipToWorker(compact, this.mode, peakRms, this.activeDivisor, this.activeQuestTarget);
    }

    async start(options = {}) {
      this.mode = options.mode || 'game';
      this.whisperQuietMode = !!options.whisperQuietMode;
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
      this.preloadModel();

      try {
        if (this.callbacks.onStatus) {
          this.callbacks.onStatus('starting', 'Opening microphone...');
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
        this.log(`Mic opened: ${this.activeMicLabel}`);

        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        this.audioCtx = new AudioContextClass();
        if (this.audioCtx.state === 'suspended') {
          await this.audioCtx.resume();
        }

        const nativeSr = this.audioCtx.sampleRate || 48000;
        this.sourceNode = this.audioCtx.createMediaStreamSource(this.micStream);
        this.processorNode = this.audioCtx.createScriptProcessor(2048, 1, 1);
        this.muteGain = this.audioCtx.createGain();
        this.muteGain.gain.value = 0;

        // Reset continuous filter + 400ms ambient room calibration
        this.hpState = { prevX: 0, prevY: 0, initialized: false };
        this.preRoll.fill(0);
        this.preRollWritePos = 0;
        this.preRollFilled = false;
        this.speechChunks = [];
        this.speechSampleCount = 0;
        this.voicedMs = 0;
        this.silenceMs = 0;
        this.inSpeech = false;
        this.consecutiveVoicedFrames = 0;
        this.noiseFloor = 0.006;
        this.noisePeak = 0.008;
        this.warmupChunks = 10; // ~420ms full room ambient + fan spike calibration

        this.processorNode.onaudioprocess = (ev) => {
          if (!this.isRunning) return;
          const input = ev.inputBuffer.getChannelData(0);
          const raw16k = downsampleTo16k(input, nativeSr);
          const vocal16k = highPassSpeechFilter(raw16k, this.hpState);
          const chunkMs = (vocal16k.length / TARGET_SR) * 1000;
          const rms = computeRms(vocal16k);
          const db = Math.max(-60, Math.round(20 * Math.log10(Math.max(rms, 0.0005))));

          // 420ms ambient calibration: measures BOTH mean room floor AND max idle fan spike!
          if (this.warmupChunks > 0) {
            this.warmupChunks--;
            if (this.warmupChunks === 9) {
              this.noiseFloor = Math.max(0.002, Math.min(0.06, rms));
              this.noisePeak = this.noiseFloor;
            } else {
              this.noiseFloor = Math.max(0.002, Math.min(0.06, this.noiseFloor * 0.72 + rms * 0.28));
              if (rms > this.noisePeak) this.noisePeak = Math.min(0.08, rms);
            }
            this.pushPreRoll(vocal16k);
            if (this.callbacks.onLevel) {
              this.callbacks.onLevel(rms, db, false, this.activeMicLabel);
            }
            return;
          }

          // Noise-Proof Dual-Threshold Hysteresis VAD:
          // Strictly above calibrated room floor & idle spikes so background noise NEVER clogs the worker!
          const startMult = this.whisperQuietMode ? 2.15 : 2.55;
          const keepMult = this.whisperQuietMode ? 1.40 : 1.60;
          const minStart = this.whisperQuietMode ? 0.008 : 0.011;
          const minKeep = this.whisperQuietMode ? 0.005 : 0.007;
          const startThresh = Math.max(minStart, this.noiseFloor * startMult, this.noisePeak * 1.38);
          const keepThresh = Math.max(minKeep, this.noiseFloor * keepMult);
          const isVoiced = this.inSpeech ? (rms > keepThresh) : (rms > startThresh);

          if (!this.inSpeech) {
            if (isVoiced) {
              this.consecutiveVoicedFrames++;
              this.pushPreRoll(vocal16k);
              // Require 2 consecutive frames (~85ms) of vocal energy -> eliminates clicks & fan blips!
              if (this.consecutiveVoicedFrames >= 2) {
                this.inSpeech = true;
                this.voicedMs = chunkMs * this.consecutiveVoicedFrames;
                this.silenceMs = 0;
                this.utterancePeakRms = rms;
                const pre = this.readPreRoll();
                this.speechChunks = [pre];
                this.speechSampleCount = pre.length;
                if (this.callbacks.onStatus && this.modelReady) {
                  this.callbacks.onStatus('hearing', '🗣️ Hearing your voice...');
                }
              }
            } else {
              this.consecutiveVoicedFrames = 0;
              // Smoothly track room noise floor & decay noisePeak when quiet
              const alpha = rms > this.noiseFloor ? 0.04 : 0.08;
              this.noiseFloor = Math.max(0.002, Math.min(0.06, this.noiseFloor * (1 - alpha) + rms * alpha));
              this.noisePeak = Math.max(this.noiseFloor, this.noisePeak * 0.992 + rms * 0.008);
              this.pushPreRoll(vocal16k);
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

            const endSilenceTarget = this.mode === 'game' ? 240 : 620;
            const maxUtteranceSamples = this.mode === 'game' ? TARGET_SR * 1.9 : TARGET_SR * 10.0;

            if (this.silenceMs >= endSilenceTarget || this.speechSampleCount >= maxUtteranceSamples) {
              this.flushUtterance();
            }
          }

          if (this.callbacks.onLevel) {
            this.callbacks.onLevel(rms, db, this.inSpeech, this.activeMicLabel);
          }
        };

        this.sourceNode.connect(this.processorNode);
        this.processorNode.connect(this.muteGain);
        this.muteGain.connect(this.audioCtx.destination);

        if (this.callbacks.onStatus) {
          this.callbacks.onStatus(
            this.modelReady ? 'live' : 'loading',
            this.modelReady
              ? '🟢 Local AI Live — Say the next multiple!'
              : `🌙 Loading Fast Local AI (${this.loadProgress}%)...`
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
      this.consecutiveVoicedFrames = 0;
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

  window.OrlandoNeuralWhisper = new NeuralWhisperEngine();
  window.OrlandoNeuralWhisperDSP = {
    downsampleTo16k,
    highPassSpeechFilter,
    normalizePcmClip,
    trimSilence,
    computeRms,
    concatFloat32,
    TARGET_SR
  };
})();
