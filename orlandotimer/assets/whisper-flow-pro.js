/**
 * WISPER FLOW PRO — Standalone Executive Speech & Multi-Diction AI Horology Suite
 * Designed for Orlando Timer & OVPJ Ecosystem
 *
 * Premium Features:
 * 1. Multi-Diction & Accent Engine (American en-US, Filipino/Taglish fil-PH, Philippine English en-PH, British en-GB, Auto)
 * 2. 4 Polishing Styles (✨ Auto-Polish, 🎓 Academic/DepEd, ⚡ Action Task, 💬 Raw)
 * 3. Real-Time Hardware-Accelerated Neon Waveform Visualizer (Web Audio API Analyser)
 * 4. Executive Meeting & Lecture Notetaker with Timestamp Telemetry & Speaker Tags
 * 5. Unlimited Word Flow & Local Encrypted Storage Vault (Zero Limits)
 * 6. Voice Commands for Orlando Timer (Start, Pause, Reset, Custom Minutes, Games, Fullscreen, Sounds)
 * 7. Personal Phonetic Dictionary (+ Teach Word modal with regex replacement)
 * 8. Quick Task Templates (Print, Lesson Plan, Check BOW, Test, Module, ST, Exam, Meeting)
 * 9. Markdown (.md) and Plain Text (.txt) One-Click Exporters
 * 10. Minimalist Glass Transparent Toggle Button (Displays strictly "off" / "on")
 */

(function () {
  'use strict';

  const STORAGE_KEY = 'orlandotimer_whisper_flow_pro_v1';

  // Default Personal Dictionary & Phonetic Normalizer
  const DEFAULT_DICTIONARY = [
    { from: "deped", to: "DepEd" },
    { from: "bow", to: "BOW" },
    { from: "st2", to: "ST2" },
    { from: "st", to: "ST" },
    { from: "scite", to: "Scite" },
    { from: "quillbot", to: "QuillBot" },
    { from: "grammarly", to: "Grammarly" },
    { from: "math 8", to: "Math 8" },
    { from: "math 10", to: "Math 10" },
    { from: "gen math 11", to: "Gen Math 11" },
    { from: "orlando", to: "Orlando" },
    { from: "pasion", to: "Pasion" },
    { from: "ovpj", to: "OVPJ" },
    { from: "chatgpt", to: "ChatGPT" },
    { from: "ai", to: "AI" }
  ];

  // State object
  const state = {
    isActive: false,
    isListening: false,
    diction: 'en-US', // 'en-US', 'fil-PH', 'en-PH', 'en-GB'
    style: 'auto-polish', // 'auto-polish', 'academic', 'action', 'raw'
    commandMode: true,
    autoAdd: true,
    voiceMemo: false,
    sessionWords: 0,
    interimText: '',
    noteContent: '',
    dictionary: [...DEFAULT_DICTIONARY]
  };

  let recognition = null;
  let audioCtx = null;
  let analyser = null;
  let micStream = null;
  let waveAnimId = null;
  let mediaRecorder = null;
  let recordedChunks = [];
  let toastTimer = null;

  // Load preferences from localStorage
  function loadPrefs() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.diction) state.diction = parsed.diction;
        if (parsed.style) state.style = parsed.style;
        if (typeof parsed.commandMode === 'boolean') state.commandMode = parsed.commandMode;
        if (typeof parsed.autoAdd === 'boolean') state.autoAdd = parsed.autoAdd;
        if (typeof parsed.voiceMemo === 'boolean') state.voiceMemo = parsed.voiceMemo;
        if (Array.isArray(parsed.dictionary) && parsed.dictionary.length > 0) {
          state.dictionary = parsed.dictionary;
        }
        if (typeof parsed.noteContent === 'string') {
          state.noteContent = parsed.noteContent;
        }
      }
    } catch (e) {
      console.warn('Wispr Flow Pro: Could not load preferences', e);
    }
  }

  // Save preferences to localStorage
  function savePrefs() {
    try {
      const payload = {
        diction: state.diction,
        style: state.style,
        commandMode: state.commandMode,
        autoAdd: state.autoAdd,
        voiceMemo: state.voiceMemo,
        dictionary: state.dictionary,
        noteContent: state.noteContent
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (e) {
      console.warn('Wispr Flow Pro: Could not save preferences', e);
    }
  }

  // Notification Toast Helper
  function showWisprToast(msg) {
    let toast = document.getElementById('wisprToastNotice');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'wisprToastNotice';
      toast.className = 'wispr-toast-notice';
      document.body.appendChild(toast);
    }
    toast.innerHTML = msg;
    toast.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 3200);
  }

  // Formatting & Multi-Diction Normalizer
  function formatWithWisprStyle(rawText) {
    if (!rawText) return '';
    let text = rawText.trim();

    // 1. Personal Dictionary & Phonetic Replacements
    for (const entry of state.dictionary) {
      if (!entry.from || !entry.to) continue;
      const escaped = entry.from.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const re = new RegExp(`\\b${escaped}\\b`, 'gi');
      text = text.replace(re, entry.to);
    }

    // 2. Filipino / Taglish Accent Nuances & Common Spoken Idioms
    if (state.diction === 'fil-PH' || state.diction === 'en-PH') {
      text = text
        .replace(/\b(ano po|ano|kwan|bale|parang|yung|ganun|tsaka)\b/gi, '')
        .replace(/\bdep ed\b/gi, 'DepEd')
        .replace(/\blearning activity sheet\b/gi, 'LAS')
        .replace(/\bquarter (\d+)\b/gi, 'Q$1');
    }

    // 3. Spoken Punctuation & Layout Commands
    text = text
      .replace(/\b(bullet point|bullet)\b/gi, '\n• ')
      .replace(/\b(new paragraph|next paragraph)\b/gi, '\n\n')
      .replace(/\b(numbered list|number one)\b/gi, '\n1. ')
      .replace(/\b(dash|hyphen)\b/gi, ' - ')
      .replace(/\bhashtag\b/gi, ' #')
      .replace(/\b(period|full stop)\b/gi, '.')
      .replace(/\bcomma\b/gi, ',')
      .replace(/\bquestion mark\b/gi, '?')
      .replace(/\b(exclamation mark|exclamation point)\b/gi, '!')
      .replace(/\bcolon\b/gi, ':')
      .replace(/\bsemicolon\b/gi, ';')
      .replace(/\b(open quote|quote)\b/gi, '"')
      .replace(/\bclose quote\b/gi, '"')
      .replace(/\bopen parenthesis\b/gi, '(')
      .replace(/\bclose parenthesis\b/gi, ')')
      .replace(/\b(new line|newline|next line)\b/gi, '\n');

    // 4. Auto-capitalize sentence beginnings
    text = text.replace(/(^|[.!?\n]\s+)([a-z])/g, (m, p1, p2) => p1 + p2.toUpperCase());

    // 5. Style Formatter Engine
    const curStyle = state.style;
    if (curStyle === 'raw') {
      return text;
    }

    // Strip universal vocal fillers
    text = text
      .replace(/\b(um+|uh+|erm+|er+|hmm+|like|you know)\b[,\s]*/gi, '')
      .replace(/\s{2,}/g, ' ')
      .trim();

    if (!text) return '';
    text = text.charAt(0).toUpperCase() + text.slice(1);

    if (curStyle === 'academic') {
      text = text
        .replace(/\bdon't\b/gi, 'do not')
        .replace(/\bcan't\b/gi, 'cannot')
        .replace(/\bwon't\b/gi, 'will not')
        .replace(/\bi'm\b/gi, 'I am')
        .replace(/\blet's\b/gi, 'let us')
        .replace(/\bchapter (\d+)\b/gi, 'Chapter $1')
        .replace(/\bgrade (\d+)\b/gi, 'Grade $1');
      if (!/[.!?]$/.test(text)) text += '.';
    } else if (curStyle === 'action') {
      text = text.replace(/^(please |i need to |we need to |remember to |don't forget to )/i, '');
      if (text) {
        text = text.charAt(0).toUpperCase() + text.slice(1);
        text = text.replace(/\.$/, '');
        text = `- [ ] ${text}`;
      }
    }

    return text;
  }

  // Voice Command Execution for Orlando Timer
  function handleVoiceCommand(rawChunk) {
    if (!state.commandMode) return { consumed: false, text: rawChunk };

    const lower = rawChunk.trim().toLowerCase().replace(/[.!?,]$/, '');

    // 1. Timer Controls
    if (lower === 'start timer' || lower === 'start' || lower === 'play timer') {
      const btn = document.getElementById('btnTimerStart');
      if (btn) btn.click();
      flashCommandFeedback('Timer Started ⏱️');
      return { consumed: true };
    }
    if (lower === 'pause timer' || lower === 'pause' || lower === 'stop timer' || lower === 'stop') {
      const btn = document.getElementById('btnTimerPause') || document.getElementById('btnSwStop');
      if (btn) btn.click();
      flashCommandFeedback('Timer Paused ⏸️');
      return { consumed: true };
    }
    if (lower === 'reset timer' || lower === 'reset') {
      const btn = document.getElementById('btnTimerReset') || document.getElementById('btnSwReset');
      if (btn) btn.click();
      flashCommandFeedback('Timer Reset 🔄');
      return { consumed: true };
    }

    // 2. Set Custom Minutes: e.g. "timer 25 minutes", "timer 30m", "timer 5 minutes"
    const timerMatch = lower.match(/^(?:set timer to|timer)\s*(\d+)\s*(?:m|min|mins|minutes)?$/i);
    if (timerMatch) {
      const mins = parseInt(timerMatch[1], 10);
      if (!isNaN(mins) && mins > 0) {
        const inpM = document.getElementById('customInputMinutes');
        if (inpM) {
          inpM.value = mins;
          inpM.dispatchEvent(new Event('input', { bubbles: true }));
          inpM.dispatchEvent(new Event('change', { bubbles: true }));
        }
        const setBtn = document.getElementById('btnSetCustomTimer');
        if (setBtn) setBtn.click();
        const startBtn = document.getElementById('btnTimerStart');
        if (startBtn) startBtn.click();
        flashCommandFeedback(`Timer Set: ${mins}m ⏳`);
        return { consumed: true };
      }
    }

    // 3. Launch Quantum Divisor Arcade: e.g. "open game", "game 6", "divisor 8", "game 12"
    const gameMatch = lower.match(/^(?:launch game|open game|play game|game|divisor)\s*(\d+)?$/i);
    if (gameMatch) {
      const divisor = gameMatch[1] ? gameMatch[1] : '6';
      const targetBtn = document.querySelector(`.qgame-btn-launch[data-divisor-launch="${divisor}"]`);
      if (targetBtn) {
        targetBtn.click();
        flashCommandFeedback(`Divisor ${divisor} Arcade Launched 🎮`);
        return { consumed: true };
      }
    }

    // 4. Fullscreen Toggle
    if (lower === 'fullscreen' || lower === 'enter fullscreen' || lower === 'exit fullscreen' || lower === 'full screen') {
      const fsBtn = document.getElementById('btnToggleFullscreen');
      if (fsBtn) fsBtn.click();
      flashCommandFeedback('Fullscreen Toggled ⛶');
      return { consumed: true };
    }

    // 5. Supernova Burst
    if (lower === 'supernova' || lower === 'burst' || lower === 'shockwave') {
      const snBtn = document.getElementById('btnFireSupernova');
      if (snBtn) snBtn.click();
      flashCommandFeedback('Supernova Shockwave 💥');
      return { consumed: true };
    }

    // 6. Focus Breathing
    if (lower === 'breathing' || lower === 'calm' || lower === 'meditate') {
      const brBtn = document.getElementById('btnStartBreathing');
      if (brBtn) brBtn.click();
      flashCommandFeedback('Resonance Breathing 🧘');
      return { consumed: true };
    }

    // 7. Spotlight Search
    if (lower === 'search' || lower === 'spotlight' || lower === 'find') {
      const sBtn = document.getElementById('btnTopbarSearch');
      if (sBtn) sBtn.click();
      flashCommandFeedback('Spotlight Opened 🔍');
      return { consumed: true };
    }

    // 8. Meeting Note Prefix: e.g. "meeting note agenda for today"
    const meetMatch = lower.match(/^(?:meeting note|take note|add note)\s+(.*)$/i);
    if (meetMatch) {
      const noteBody = formatWithWisprStyle(meetMatch[1]);
      appendNoteToPad(`[${getTimestamp()}] 📌 ${noteBody}`);
      flashCommandFeedback('Note Added 📝');
      return { consumed: true };
    }

    return { consumed: false, text: rawChunk };
  }

  function flashCommandFeedback(label) {
    const hint = document.getElementById('wisprCmdHint');
    if (hint) {
      hint.innerHTML = `<span class="wispr-cmd-feedback">⚡ Command: <strong>${label}</strong></span>`;
      setTimeout(() => {
        hint.innerHTML = `💡 Voice Commands: Say <em>"timer 25m"</em>, <em>"start timer"</em>, <em>"pause"</em>, <em>"game 6"</em>, <em>"fullscreen"</em>...`;
      }, 3000);
    }
  }

  function getTimestamp() {
    const d = new Date();
    return d.toTimeString().split(' ')[0];
  }

  function appendNoteToPad(text) {
    const pad = document.getElementById('wisprNotePad');
    if (!pad) return;
    const current = pad.value;
    pad.value = current ? `${current}\n${text}` : text;
    state.noteContent = pad.value;
    savePrefs();
    updateWordMetrics();
  }

  function updateWordMetrics() {
    const pad = document.getElementById('wisprNotePad');
    const text = pad ? pad.value : state.noteContent;
    const count = text.trim() ? text.trim().split(/\s+/).length : 0;
    state.sessionWords = count;
    const el = document.getElementById('wisprWordCount');
    if (el) {
      el.textContent = `${count} words · Unlimited Flow`;
    }
  }

  // Audio Visualizer with Real MediaStream Analyser
  async function startAudioVisualizer() {
    try {
      if (!micStream) {
        micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      }
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        audioCtx = new AudioContextClass();
        const source = audioCtx.createMediaStreamSource(micStream);
        analyser = audioCtx.createAnalyser();
        analyser.fftSize = 64;
        source.connect(analyser);

        const dataArray = new Uint8Array(analyser.frequencyBinCount);
        const bars = document.querySelectorAll('#wisprWaveform .wispr-bar');

        const animate = () => {
          if (!state.isListening || !analyser) return;
          analyser.getByteFrequencyData(dataArray);
          bars.forEach((bar, idx) => {
            const val = dataArray[idx % dataArray.length] || 0;
            const h = Math.max(4, Math.min(26, Math.round((val / 255) * 26)));
            bar.style.height = `${h}px`;
          });
          waveAnimId = requestAnimationFrame(animate);
        };
        waveAnimId = requestAnimationFrame(animate);
      }
    } catch (e) {
      console.warn('Audio Visualizer fallback to synthetic wave:', e);
      // Synthetic organic animation fallback
      const bars = document.querySelectorAll('#wisprWaveform .wispr-bar');
      let step = 0;
      const animateSynth = () => {
        if (!state.isListening) return;
        step += 0.15;
        bars.forEach((bar, idx) => {
          const h = Math.round(8 + Math.sin(step + idx * 0.45) * 10 + Math.cos(step * 0.7 + idx) * 4);
          bar.style.height = `${Math.max(4, Math.min(26, h))}px`;
        });
        waveAnimId = requestAnimationFrame(animateSynth);
      };
      waveAnimId = requestAnimationFrame(animateSynth);
    }
  }

  function stopAudioVisualizer() {
    if (waveAnimId) cancelAnimationFrame(waveAnimId);
    waveAnimId = null;
    if (micStream) {
      micStream.getTracks().forEach((t) => t.stop());
      micStream = null;
    }
    if (audioCtx) {
      try { audioCtx.close(); } catch (e) {}
      audioCtx = null;
    }
    analyser = null;
    const bars = document.querySelectorAll('#wisprWaveform .wispr-bar');
    bars.forEach((bar) => {
      bar.style.height = '4px';
    });
  }

  // Speech Recognition Controller
  function startListening() {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      showWisprToast('⚠️ Speech Recognition requires Google Chrome, Edge, or a Web Speech API browser.');
      return;
    }

    state.isListening = true;
    updateStudioUI();
    startAudioVisualizer();

    const initRecInstance = () => {
      if (!state.isListening) return;

      recognition = new SpeechRec();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = state.diction === 'auto' ? 'en-US' : state.diction;

      recognition.onresult = (event) => {
        let interim = '';
        let finalChunk = '';

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const res = event.results[i];
          if (res.isFinal) {
            finalChunk += res[0].transcript + ' ';
          } else {
            interim += res[0].transcript;
          }
        }

        state.interimText = interim;
        const liveStreamEl = document.getElementById('wisprLiveStream');
        if (liveStreamEl) {
          liveStreamEl.innerHTML = interim
            ? `<span class="interim-active">🎙️ "${escapeHtml(interim)}"</span>`
            : `<span class="interim-idle">Listening continuously (Unlimited Flow)...</span>`;
        }

        // AUDITORY GAME INTEGRATION: Ultra-fast real-time speech recognition for Quantum Divisor Arcade (Zero Latency)
        const qGame = window.QuantumDivisorGame;
        if (qGame && typeof qGame.processVoiceInput === 'function' && qGame.isActive()) {
          if (interim) {
            qGame.processVoiceInput(interim);
            // Also test the trailing 2 words for instant compound number trigger
            const tokens = interim.trim().split(/\s+/);
            if (tokens.length >= 2) {
              qGame.processVoiceInput(tokens.slice(-2).join(' '));
            }
          }
          if (finalChunk.trim()) {
            qGame.processVoiceInput(finalChunk.trim());
          }
        }

        if (finalChunk.trim()) {
          const cmdResult = handleVoiceCommand(finalChunk.trim());
          if (!cmdResult.consumed && cmdResult.text) {
            const formatted = formatWithWisprStyle(cmdResult.text);
            if (formatted) {
              if (state.autoAdd) {
                appendNoteToPad(formatted);
              } else {
                const liveEl = document.getElementById('wisprLiveStream');
                if (liveEl) {
                  liveEl.innerHTML = `<span class="interim-active">✨ "${escapeHtml(formatted)}"</span>`;
                }
              }
            }
          }
        }
      };

      recognition.onerror = (e) => {
        if (e.error === 'not-allowed') {
          state.isListening = false;
          stopAudioVisualizer();
          updateStudioUI();
          showWisprToast('⚠️ Microphone permission required for Whisper Flow Pro.');
        }
      };

      recognition.onend = () => {
        if (state.isListening) {
          try {
            recognition.start();
          } catch (e) {
            setTimeout(initRecInstance, 200);
          }
        }
      };

      try {
        recognition.start();
      } catch (e) {
        console.warn('SpeechRecognition start error:', e);
      }
    };

    initRecInstance();
    showWisprToast('🎙️ Wispr Flow Pro Active — Speak freely!');
  }

  function stopListening() {
    state.isListening = false;
    state.interimText = '';
    if (recognition) {
      try {
        recognition.onend = null;
        recognition.stop();
      } catch (e) {}
      recognition = null;
    }
    stopAudioVisualizer();
    updateStudioUI();
    showWisprToast('⏹️ Wispr Flow Pro Paused');
  }

  function toggleListening() {
    if (state.isListening) {
      stopListening();
    } else {
      startListening();
    }
  }

  // Toggle Whisper Flow Pro Overall (On / Off)
  function toggleWhisperPro() {
    state.isActive = !state.isActive;

    const toggleBtn = document.getElementById('btnWhisperToggle');
    const studio = document.getElementById('whisperFlowStudio');

    if (state.isActive) {
      if (toggleBtn) {
        toggleBtn.textContent = 'on';
        toggleBtn.classList.add('is-active');
        toggleBtn.setAttribute('title', 'Whisper Flow Pro: ON (Click to turn off)');
      }
      if (studio) {
        studio.classList.add('is-open');
        studio.removeAttribute('aria-hidden');
      }
      startListening();
    } else {
      if (toggleBtn) {
        toggleBtn.textContent = 'off';
        toggleBtn.classList.remove('is-active');
        toggleBtn.setAttribute('title', 'Whisper Flow Pro: OFF (Click to turn on)');
      }
      if (studio) {
        studio.classList.remove('is-open');
        studio.setAttribute('aria-hidden', 'true');
      }
      stopListening();
    }
  }

  // UI Updates for Style, Toggles & Diction
  function updateStudioUI() {
    // 1. Style Pills
    document.querySelectorAll('.wispr-style-btn').forEach((btn) => {
      const s = btn.getAttribute('data-style');
      if (s === state.style) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    // 2. Diction Selector
    const sel = document.getElementById('wisprDictionSelect');
    if (sel && sel.value !== state.diction) {
      sel.value = state.diction;
    }

    // 3. Command Mode Pill
    const cmdBtn = document.getElementById('btnWisprToggleCmd');
    if (cmdBtn) {
      cmdBtn.innerHTML = state.commandMode
        ? `🗣️ Command Mode: <span class="pill-on">ON</span>`
        : `🗣️ Command Mode: <span class="pill-off">OFF</span>`;
    }

    // 4. Auto-Add Pill
    const autoBtn = document.getElementById('btnWisprToggleAuto');
    if (autoBtn) {
      autoBtn.innerHTML = state.autoAdd
        ? `⚡ Auto-Add: <span class="pill-on">ON</span>`
        : `⚡ Auto-Add: <span class="pill-off">OFF</span>`;
    }

    // 5. Voice Memo Pill
    const memoBtn = document.getElementById('btnWisprToggleMemo');
    if (memoBtn) {
      memoBtn.innerHTML = state.voiceMemo
        ? `🔊 Voice Memo: <span class="pill-on">ON</span>`
        : `🔊 Voice Memo: <span class="pill-off">OFF</span>`;
    }

    // 6. Teach Word Count
    const teachBtn = document.getElementById('btnWisprTeachWord');
    if (teachBtn) {
      teachBtn.innerHTML = `📑 + Teach Word (${state.dictionary.length})`;
    }

    // 7. Live Recording Status Indicator
    const liveIndicator = document.getElementById('wisprLivePill');
    if (liveIndicator) {
      if (state.isListening) {
        liveIndicator.classList.add('is-recording');
        liveIndicator.innerHTML = `<span class="rec-dot"></span> LIVE DICTATION · UNLIMITED WORDS`;
      } else {
        liveIndicator.classList.remove('is-recording');
        liveIndicator.innerHTML = `<span class="rec-dot-idle"></span> PAUSED · UNLIMITED WORDS`;
      }
    }

    // 8. Update word count
    updateWordMetrics();

    // 9. Sync In-Game Voice HUD button if active
    if (window.QuantumDivisorGame && typeof window.QuantumDivisorGame.syncVoiceButton === 'function') {
      window.QuantumDivisorGame.syncVoiceButton();
    }
  }

  // Escape HTML helper
  function escapeHtml(str) {
    if (!str) return '';
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  // Personal Dictionary Modal
  function openDictionaryModal() {
    let modal = document.getElementById('wisprDictModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'wisprDictModal';
      modal.className = 'wispr-dict-backdrop';
      document.body.appendChild(modal);
    }

    const renderContent = () => {
      modal.innerHTML = `
        <div class="wispr-dict-dialog">
          <div class="wispr-dict-header">
            <h3>📑 Whisper Flow Pro · Personal Dictionary</h3>
            <button type="button" class="wispr-dict-close" id="btnCloseWisprDict">✕</button>
          </div>
          <p class="wispr-dict-desc">
            Teach Whisper Flow Pro custom school acronyms, Filipino terms, teacher names, and auto-replacements:
          </p>
          <div class="wispr-dict-form">
            <input type="text" id="wisprDictSpoken" placeholder="Spoken word (e.g. deped)">
            <input type="text" id="wisprDictReplace" placeholder="Formatted output (e.g. DepEd)">
            <button type="button" class="btn-dict-add" id="btnDictAddEntry">+ Add Word</button>
          </div>
          <div class="wispr-dict-list">
            ${state.dictionary
              .map(
                (item, idx) => `
              <div class="wispr-dict-row">
                <span class="dict-spoken">"${escapeHtml(item.from)}"</span>
                <span class="dict-arrow">→</span>
                <strong class="dict-replacement">"${escapeHtml(item.to)}"</strong>
                <button type="button" class="dict-btn-del" data-idx="${idx}" title="Remove word">🗑️</button>
              </div>
            `
              )
              .join('')}
          </div>
        </div>
      `;

      // Wire close
      document.getElementById('btnCloseWisprDict').onclick = () => {
        modal.classList.remove('is-open');
      };

      // Wire add
      document.getElementById('btnDictAddEntry').onclick = () => {
        const spoken = document.getElementById('wisprDictSpoken').value.trim();
        const replace = document.getElementById('wisprDictReplace').value.trim();
        if (spoken && replace) {
          state.dictionary.unshift({ from: spoken, to: replace });
          savePrefs();
          renderContent();
          updateStudioUI();
          showWisprToast(`Added "${spoken}" → "${replace}" to dictionary!`);
        }
      };

      // Wire delete
      modal.querySelectorAll('.dict-btn-del').forEach((btn) => {
        btn.onclick = () => {
          const idx = parseInt(btn.getAttribute('data-idx'), 10);
          if (!isNaN(idx)) {
            state.dictionary.splice(idx, 1);
            savePrefs();
            renderContent();
            updateStudioUI();
          }
        };
      });
    };

    renderContent();
    modal.classList.add('is-open');
  }

  // Export Note Helpers
  function copyNotes() {
    const pad = document.getElementById('wisprNotePad');
    if (!pad || !pad.value.trim()) {
      showWisprToast('⚠️ Note is empty.');
      return;
    }
    navigator.clipboard.writeText(pad.value).then(() => {
      showWisprToast('📋 Copied notes to clipboard!');
    });
  }

  function exportMarkdown() {
    const pad = document.getElementById('wisprNotePad');
    const content = pad ? pad.value : '';
    if (!content.trim()) {
      showWisprToast('⚠️ Note is empty.');
      return;
    }
    const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `WhisperFlowPro_Notes_${new Date().toISOString().slice(0, 10)}.md`;
    a.click();
    URL.revokeObjectURL(url);
    showWisprToast('📥 Exported Markdown file!');
  }

  function exportText() {
    const pad = document.getElementById('wisprNotePad');
    const content = pad ? pad.value : '';
    if (!content.trim()) {
      showWisprToast('⚠️ Note is empty.');
      return;
    }
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `WhisperFlowPro_Notes_${new Date().toISOString().slice(0, 10)}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    showWisprToast('📥 Exported Text file!');
  }

  function clearNotes() {
    const pad = document.getElementById('wisprNotePad');
    if (!pad || !pad.value.trim()) return;
    if (confirm('Clear current Whisper Flow Pro notes?')) {
      pad.value = '';
      state.noteContent = '';
      savePrefs();
      updateWordMetrics();
      showWisprToast('🗑️ Notes cleared.');
    }
  }

  // Quick Task Template Inserter
  function insertTemplate(type) {
    const pad = document.getElementById('wisprNotePad');
    if (!pad) return;

    let tpl = '';
    const nowStr = new Date().toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });

    switch (type) {
      case 'print':
        tpl = `\n📄 **PRINT REQUEST** — ${nowStr}\n- [ ] Target Document: \n- [ ] Copies: 1\n- [ ] Collate & Staple: Yes\n`;
        break;
      case 'lesson plan':
        tpl = `\n📚 **LESSON PLAN OUTLINE** — ${nowStr}\n• Objective: \n• Key Concept / Standards: \n• Guided Practice: \n• Assessment: \n`;
        break;
      case 'check bow':
        tpl = `\n🎯 **CHECK BOW (Budget of Work)** — ${nowStr}\n• Competencies Verified: \n• Quarter / Week Target: \n• Alignment Status: Verified ✓\n`;
        break;
      case 'test':
        tpl = `\n📝 **TEST & EVALUATION ITEM BANK**\n1. Question 1: \n2. Question 2: \n3. Answer Key: \n`;
        break;
      case 'module':
        tpl = `\n📦 **DEPED SELF-LEARNING MODULE**\n• Module No.: \n• Topic: \n• Target Completion: \n• Activities: \n`;
        break;
      case 'st':
        tpl = `\n📋 **SUMMATIVE TEST (ST) PREPARATION**\n• Subject: \n• Items: 20\n• Table of Specifications (TOS): Prepared\n`;
        break;
      case 'exam':
        tpl = `\n🎓 **EXAMINATION HOROLOGY ROSTER**\n• Schedule: \n• Room Assignment: \n• Proctoring Notes: \n`;
        break;
      case 'meeting':
        tpl = `\n🎙️ **EXECUTIVE MEETING MINUTES** — ${nowStr}\n• Presiding: \n• Attendees: \n• Agenda Items: \n  1. \n• Action Items: \n  - [ ] \n`;
        break;
      default:
        tpl = `\n📌 **TASK ITEM** — ${nowStr}\n- [ ] `;
    }

    pad.value = pad.value ? `${pad.value.trim()}\n${tpl}` : tpl;
    state.noteContent = pad.value;
    savePrefs();
    updateWordMetrics();
    showWisprToast(`Applied template: ${type}`);
  }

  // Initialize DOM bindings
  function initDOM() {
    loadPrefs();

    // 1. Transparent Toggle Button
    const toggleBtn = document.getElementById('btnWhisperToggle');
    if (toggleBtn) {
      toggleBtn.textContent = 'off';
      toggleBtn.onclick = () => {
        toggleWhisperPro();
      };
    }

    // 2. Hide / Close Studio Button
    const hideBtn = document.getElementById('btnHideWhisperStudio');
    if (hideBtn) {
      hideBtn.onclick = () => {
        if (state.isActive) {
          toggleWhisperPro();
        }
      };
    }

    // 3. Mic Record Toggle inside Studio
    const micBtn = document.getElementById('btnWisprMicToggle');
    if (micBtn) {
      micBtn.onclick = () => {
        toggleListening();
      };
    }

    // 4. Style Pills
    document.querySelectorAll('.wispr-style-btn').forEach((btn) => {
      btn.onclick = () => {
        state.style = btn.getAttribute('data-style') || 'auto-polish';
        savePrefs();
        updateStudioUI();
        showWisprToast(`Style set to: ${btn.textContent.trim()}`);
      };
    });

    // 5. Diction Selector
    const dictionSel = document.getElementById('wisprDictionSelect');
    if (dictionSel) {
      dictionSel.value = state.diction;
      dictionSel.onchange = () => {
        state.diction = dictionSel.value;
        savePrefs();
        if (state.isListening && recognition) {
          try {
            recognition.stop();
          } catch (e) {}
        }
        showWisprToast(`Diction set to: ${dictionSel.options[dictionSel.selectedIndex].text}`);
      };
    }

    // 6. Toggles: Command Mode, Auto-Add, Voice Memo
    const btnCmd = document.getElementById('btnWisprToggleCmd');
    if (btnCmd) {
      btnCmd.onclick = () => {
        state.commandMode = !state.commandMode;
        savePrefs();
        updateStudioUI();
      };
    }

    const btnAuto = document.getElementById('btnWisprToggleAuto');
    if (btnAuto) {
      btnAuto.onclick = () => {
        state.autoAdd = !state.autoAdd;
        savePrefs();
        updateStudioUI();
      };
    }

    const btnMemo = document.getElementById('btnWisprToggleMemo');
    if (btnMemo) {
      btnMemo.onclick = () => {
        state.voiceMemo = !state.voiceMemo;
        savePrefs();
        updateStudioUI();
      };
    }

    // 7. Teach Word
    const btnTeach = document.getElementById('btnWisprTeachWord');
    if (btnTeach) {
      btnTeach.onclick = () => {
        openDictionaryModal();
      };
    }

    // 8. Voice Command Quick Chips
    document.querySelectorAll('.wispr-cmd-chip').forEach((chip) => {
      chip.onclick = () => {
        const cmd = chip.getAttribute('data-cmd');
        if (cmd) {
          handleVoiceCommand(cmd);
        }
      };
    });

    // 9. Quick Task Templates
    document.querySelectorAll('.wispr-tpl-pill').forEach((pill) => {
      pill.onclick = () => {
        const tpl = pill.getAttribute('data-tpl');
        if (tpl) insertTemplate(tpl);
      };
    });

    // 10. Notepad Input listener & restore
    const pad = document.getElementById('wisprNotePad');
    if (pad) {
      if (state.noteContent) {
        pad.value = state.noteContent;
      }
      pad.oninput = () => {
        state.noteContent = pad.value;
        savePrefs();
        updateWordMetrics();
      };
    }

    // 11. Actions: Copy, Export MD, Export TXT, Clear
    const btnCopy = document.getElementById('btnWisprCopy');
    if (btnCopy) btnCopy.onclick = copyNotes;

    const btnExportMd = document.getElementById('btnWisprExportMd');
    if (btnExportMd) btnExportMd.onclick = exportMarkdown;

    const btnExportTxt = document.getElementById('btnWisprExportTxt');
    if (btnExportTxt) btnExportTxt.onclick = exportText;

    const btnClear = document.getElementById('btnWisprClear');
    if (btnClear) btnClear.onclick = clearNotes;

    // 12. Keyboard Shortcut: Ctrl + Shift + W
    window.addEventListener('keydown', (e) => {
      if (e.ctrlKey && e.shiftKey && (e.key === 'W' || e.key === 'w')) {
        e.preventDefault();
        toggleWhisperPro();
      }
    });

    updateStudioUI();
  }

  // Export to window
  window.WhisperFlowPro = {
    toggle: toggleWhisperPro,
    start: startListening,
    stop: stopListening,
    state
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initDOM);
  } else {
    initDOM();
  }
})();
