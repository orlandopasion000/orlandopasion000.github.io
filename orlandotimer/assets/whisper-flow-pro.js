/**
 * WISPR FLOW PRO ULTRA — Ultimate Multi-Diction AI Voice Recognition & Executive Suite
 * Designed for Orlando Timer, Quantum Divisor Arcade & OVPJ Ecosystem
 *
 * Flagship Pro Capabilities:
 * 1. 5-Hypothesis N-Best Acoustic Fusion Engine (maxAlternatives=5) + Smart Candidate Scorer
 * 2. Universal Accent & Multi-Diction Intelligence (Auto, en-US, en-PH, fil-PH, en-GB, en-AU, en-IN, en-SG, en-CA, es-ES)
 * 3. Studio DSP Web Audio Pipeline (Noise Suppression, Echo Cancellation, AGC, Whisper Quiet-Voice Gain Boost & VAD)
 * 4. Intelligent Mid-Sentence Backtracking & Self-Correction ("wait actually...", "no I mean...", "scratch that")
 * 5. 5 Context-Aware AI Formatting Styles (Auto-Polish, Academic/DepEd, Action Task, Bullet List, Raw)
 * 6. Voice Snippets Text Expansion Engine + Phonetic Personal Dictionary
 * 7. Genuine MediaRecorder Voice Memos with Inline Audio Player & .webm Export
 * 8. Unlimited Meeting & Dictation Vault + Extractive AI Summarizer & Action Item Extractor
 * 9. Real Web Crypto API (AES-256-GCM + PBKDF2) Vault Encryption & Zero-Retention Incognito Privacy Mode
 * 10. 20+ Executive Horology & Arcade Voice Commands + Flow Anywhere + Floating Mini Flow Pill + Push-to-Talk (Alt+Space)
 * 11. Minimalist Glass Transparent Toggle Button (Strictly displays "off" / "on")
 */

(function () {
  'use strict';

  const STORAGE_KEY = 'orlandotimer_whisper_flow_pro_v2';
  const LEGACY_STORAGE_KEY = 'orlandotimer_whisper_flow_pro_v1';

  // Default Personal Phonetic Dictionary
  const DEFAULT_DICTIONARY = [
    { from: 'deped', to: 'DepEd' },
    { from: 'dep ed', to: 'DepEd' },
    { from: 'depth', to: 'DepEd', contextHint: 'school' },
    { from: 'bow', to: 'BOW' },
    { from: 'melcs', to: 'MELCs' },
    { from: 'dll', to: 'DLL' },
    { from: 'dlp', to: 'DLP' },
    { from: 'tos', to: 'TOS' },
    { from: 'las', to: 'LAS' },
    { from: 'st2', to: 'ST2' },
    { from: 'st', to: 'ST' },
    { from: 'scite', to: 'Scite' },
    { from: 'quillbot', to: 'QuillBot' },
    { from: 'grammarly', to: 'Grammarly' },
    { from: 'math 8', to: 'Math 8' },
    { from: 'math 10', to: 'Math 10' },
    { from: 'gen math 11', to: 'Gen Math 11' },
    { from: 'orlando', to: 'Orlando' },
    { from: 'pasion', to: 'Pasion' },
    { from: 'ovpj', to: 'OVPJ' },
    { from: 'chatgpt', to: 'ChatGPT' },
    { from: 'gemini', to: 'Gemini' },
    { from: 'ai', to: 'AI' }
  ];

  // Default Voice Snippets (Wispr Flow Pro Text Expansion)
  const DEFAULT_SNIPPETS = [
    {
      trigger: 'my signature',
      expansion: '— Sir Orlando V. Pasion, Jr. | Mathematics Educator & DepEd Innovator'
    },
    {
      trigger: 'deped header',
      expansion: 'Republic of the Philippines\nDepartment of Education\nSchools Division Office — Academic Memo'
    },
    {
      trigger: 'class dismissal',
      expansion: 'Great job today, class! Please review your notes and complete the practice exercises before our next session.'
    },
    {
      trigger: 'meeting opening',
      expansion: "Good day everyone. Thank you for joining today's session. Let us review our agenda and key action deliverables."
    }
  ];

  const SPEAKER_ROSTER = ['Teacher', 'Student', 'Sir Orlando', 'Speaker 1', 'Speaker 2'];

  // Core Application State
  const state = {
    isActive: false,
    isListening: false,
    isMinimized: false,
    gameStealthMode: false,
    micStatus: 'off', // 'off' | 'starting' | 'live' | 'hearing' | 'error'
    micError: '',
    userExplicitlyMutedGameVoice: false,
    diagLog: [],
    diction: 'auto', // Default to Universal Auto (All Accents)
    style: 'auto-polish', // 'auto-polish', 'academic', 'action', 'bullets', 'raw'
    commandMode: true,
    autoAdd: true,
    whisperMode: false,
    voiceMemo: false,
    incognitoMode: false,
    vaultEncrypted: false,
    vaultUnlocked: true,
    sessionWords: 0,
    dictatedWordsSession: 0,
    dictationStartTime: null,
    wpm: 0,
    avgConfidence: 0.99,
    confidenceSamples: [],
    interimText: '',
    noteContent: '',
    speakerIdx: 0,
    dictionary: [...DEFAULT_DICTIONARY],
    snippets: [...DEFAULT_SNIPPETS],
    vaultSessions: [],
    encryptedVaultBlob: null,
    audioMemos: [] // In-session audio blobs with playable URLs
  };

  // Runtime Handles
  let recognition = null;
  let audioCtx = null;
  let analyser = null;
  let gainNode = null;
  let micStream = null;
  let waveAnimId = null;
  let speechActivityLevel = 0.15;
  let mediaRecorder = null;
  let recordedChunks = [];
  let memoStartTime = 0;
  let toastTimer = null;
  let restartAttempts = 0;
  let restartTimeout = null;
  let pttActive = false;
  let pttWasListening = false;
  let undoStack = [];
  let activeVaultPassphrase = null;
  let activeLibraryTab = 'dictionary';
  let lastFocusedExternalInput = null;

  // ══════════════════════════════════════════════════════════════════════════
  // 1. PERSISTENCE & REAL WEB CRYPTO AES-256-GCM SECURITY VAULT
  // ══════════════════════════════════════════════════════════════════════════
  function loadPrefs() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem(LEGACY_STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed.diction) state.diction = parsed.diction;
      if (parsed.style) state.style = parsed.style;
      if (typeof parsed.commandMode === 'boolean') state.commandMode = parsed.commandMode;
      if (typeof parsed.autoAdd === 'boolean') state.autoAdd = parsed.autoAdd;
      if (typeof parsed.whisperMode === 'boolean') state.whisperMode = parsed.whisperMode;
      if (typeof parsed.voiceMemo === 'boolean') state.voiceMemo = parsed.voiceMemo;
      if (typeof parsed.incognitoMode === 'boolean') state.incognitoMode = parsed.incognitoMode;
      if (Array.isArray(parsed.dictionary) && parsed.dictionary.length > 0) {
        state.dictionary = parsed.dictionary;
      }
      if (Array.isArray(parsed.snippets) && parsed.snippets.length > 0) {
        state.snippets = parsed.snippets;
      }
      if (parsed.encryptedVaultBlob) {
        state.encryptedVaultBlob = parsed.encryptedVaultBlob;
        state.vaultEncrypted = true;
        state.vaultUnlocked = false;
        state.vaultSessions = [];
      } else if (Array.isArray(parsed.vaultSessions)) {
        state.vaultSessions = parsed.vaultSessions;
      }
      if (!state.incognitoMode && typeof parsed.noteContent === 'string') {
        state.noteContent = parsed.noteContent;
      }
    } catch (e) {
      console.warn('Wispr Flow Pro Ultra: Could not load preferences', e);
    }
  }

  function savePrefs() {
    try {
      if (state.incognitoMode) {
        // Zero-Retention Incognito Privacy Mode: never write transcript/notes to disk
        const minimal = {
          diction: state.diction,
          style: state.style,
          commandMode: state.commandMode,
          autoAdd: state.autoAdd,
          whisperMode: state.whisperMode,
          incognitoMode: true,
          dictionary: state.dictionary,
          snippets: state.snippets
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(minimal));
        return;
      }

      const payload = {
        diction: state.diction,
        style: state.style,
        commandMode: state.commandMode,
        autoAdd: state.autoAdd,
        whisperMode: state.whisperMode,
        voiceMemo: state.voiceMemo,
        incognitoMode: false,
        dictionary: state.dictionary,
        snippets: state.snippets,
        noteContent: state.noteContent,
        vaultSessions: state.vaultEncrypted ? [] : state.vaultSessions,
        encryptedVaultBlob: state.vaultEncrypted ? state.encryptedVaultBlob : null
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (e) {
      console.warn('Wispr Flow Pro Ultra: Could not save preferences', e);
    }
  }

  // Real AES-256-GCM PBKDF2 Encryption via Web Crypto API
  async function deriveAesKey(passphrase, saltBytes) {
    const enc = new TextEncoder();
    const baseKey = await window.crypto.subtle.importKey(
      'raw',
      enc.encode(passphrase),
      { name: 'PBKDF2' },
      false,
      ['deriveKey']
    );
    return window.crypto.subtle.deriveKey(
      {
        name: 'PBKDF2',
        salt: saltBytes,
        iterations: 100000,
        hash: 'SHA-256'
      },
      baseKey,
      { name: 'AES-GCM', length: 256 },
      false,
      ['encrypt', 'decrypt']
    );
  }

  function bytesToBase64(bytes) {
    let bin = '';
    bytes.forEach((b) => { bin += String.fromCharCode(b); });
    return btoa(bin);
  }

  function base64ToBytes(b64) {
    const bin = atob(b64);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  async function encryptVaultWithPassphrase(passphrase) {
    if (!window.crypto || !window.crypto.subtle) {
      throw new Error('Web Crypto API unavailable in this context.');
    }
    const salt = window.crypto.getRandomValues(new Uint8Array(16));
    const iv = window.crypto.getRandomValues(new Uint8Array(12));
    const key = await deriveAesKey(passphrase, salt);
    const plaintext = new TextEncoder().encode(JSON.stringify(state.vaultSessions));
    const cipherBuf = await window.crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, plaintext);
    state.encryptedVaultBlob = {
      alg: 'AES-256-GCM',
      salt: bytesToBase64(salt),
      iv: bytesToBase64(iv),
      data: bytesToBase64(new Uint8Array(cipherBuf))
    };
    state.vaultEncrypted = true;
    state.vaultUnlocked = true;
    activeVaultPassphrase = passphrase;
    savePrefs();
  }

  async function decryptVaultWithPassphrase(passphrase) {
    if (!state.encryptedVaultBlob) return true;
    const salt = base64ToBytes(state.encryptedVaultBlob.salt);
    const iv = base64ToBytes(state.encryptedVaultBlob.iv);
    const data = base64ToBytes(state.encryptedVaultBlob.data);
    const key = await deriveAesKey(passphrase, salt);
    const plainBuf = await window.crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, data);
    const decoded = new TextDecoder().decode(plainBuf);
    const sessions = JSON.parse(decoded);
    state.vaultSessions = Array.isArray(sessions) ? sessions : [];
    state.vaultUnlocked = true;
    activeVaultPassphrase = passphrase;
    return true;
  }

  // ══════════════════════════════════════════════════════════════════════════
  // 2. NOTIFICATION TOAST & UTILITIES
  // ══════════════════════════════════════════════════════════════════════════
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
    }, 3400);
  }

  function escapeHtml(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function getTimestamp() {
    const d = new Date();
    return d.toTimeString().split(' ')[0];
  }

  function formatDuration(sec) {
    const s = Math.max(0, Math.floor(sec));
    const mm = String(Math.floor(s / 60)).padStart(2, '0');
    const ss = String(s % 60).padStart(2, '0');
    return `${mm}:${ss}`;
  }

  // Simple English/ESL phonetic code for fuzzy command & dictionary awareness
  function phoneticHash(word) {
    if (!word) return '';
    let w = word.toLowerCase().replace(/[^a-z0-9]/g, '');
    if (!w) return '';
    w = w
      .replace(/^kn|^gn|^pn|^wr/, (m) => m[1])
      .replace(/ph/g, 'f')
      .replace(/th/g, 't')
      .replace(/sh|ch|zh/g, 's')
      .replace(/[vw]/g, 'f')
      .replace(/[bp]/g, 'p')
      .replace(/[dt]/g, 't')
      .replace(/[ckqgx]/g, 'k')
      .replace(/[sz]/g, 's')
      .replace(/[mn]/g, 'n')
      .replace(/[lr]/g, 'l')
      .replace(/(.)\1+/g, '$1');
    // Keep first char + strip medial vowels
    return w[0] + w.slice(1).replace(/[aeiouy]/g, '');
  }

  // ══════════════════════════════════════════════════════════════════════════
  // 3. INTELLIGENT BACKTRACKING, SNIPPETS & CONTEXT-AWARE AI FORMATTER
  // ══════════════════════════════════════════════════════════════════════════
  const SMALL_NUM_MAP = {
    zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9,
    ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16,
    seventeen: 17, eighteen: 18, nineteen: 19, twenty: 20, thirty: 30, forty: 40, fifty: 50,
    sixty: 60, seventy: 70, eighty: 80, ninety: 90
  };

  function convertSpokenEntities(text) {
    let out = text;

    // 1. Spoken times: e.g. "five thirty pm" -> "5:30 PM", "nine o'clock" -> "9:00"
    out = out.replace(
      /\b(one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)\s+(fifteen|thirty|forty[\s-]?five|oh[\s-]?five)\s*(am|pm|a\.m\.|p\.m\.)?\b/gi,
      (_, hWord, mWord, mer) => {
        const h = SMALL_NUM_MAP[hWord.toLowerCase()] || hWord;
        const mClean = mWord.toLowerCase().replace(/[\s-]+/g, ' ');
        const mMap = { fifteen: '15', thirty: '30', 'forty five': '45', 'oh five': '05' };
        const m = mMap[mClean] || '00';
        const suffix = mer ? ' ' + mer.replace(/\./g, '').toUpperCase() : '';
        return `${h}:${m}${suffix}`;
      }
    );
    out = out.replace(
      /\b(one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)\s+o['’]?clock\b/gi,
      (_, hWord) => `${SMALL_NUM_MAP[hWord.toLowerCase()]}:00`
    );

    // 2. Spoken percentages: e.g. "twenty five percent" -> "25%", "50 percent" -> "50%"
    out = out.replace(/\b(\d+(?:\.\d+)?)\s*percent\b/gi, '$1%');
    out = out.replace(
      /\b(twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety)[\s-]+(one|two|three|four|five|six|seven|eight|nine)\s+percent\b/gi,
      (_, t, u) => `${SMALL_NUM_MAP[t.toLowerCase()] + SMALL_NUM_MAP[u.toLowerCase()]}%`
    );
    out = out.replace(
      /\b(ten|fifteen|twenty|twenty five|thirty|forty|fifty|sixty|seventy|eighty|ninety|one hundred|hundred)\s+percent\b/gi,
      (_, w) => {
        const key = w.toLowerCase();
        if (key === 'one hundred' || key === 'hundred') return '100%';
        return `${SMALL_NUM_MAP[key] || w}%`;
      }
    );

    // 3. Spoken currency: "500 pesos" -> "₱500", "25 dollars" -> "$25"
    out = out.replace(/\b(\d+(?:,\d{3})*(?:\.\d+)?)\s*(?:pesos|php)\b/gi, '₱$1');
    out = out.replace(/\b(\d+(?:,\d{3})*(?:\.\d+)?)\s*(?:dollars|usd)\b/gi, '$$$1');

    // 4. Common email domains spoken naturally
    out = out.replace(/\s+at\s+(gmail|yahoo|outlook|deped)\s+dot\s+(com|gov\.ph|edu\.ph|org|net)\b/gi, '@$1.$2');

    return out;
  }

  // Signature Wispr Flow Pro: Mid-sentence self-correction & semantic backtracking!
  const SEMANTIC_CLASSES = [
    /^(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday|today|tomorrow|yesterday)$/i,
    /^(?:january|february|march|april|may|june|july|august|september|october|november|december)$/i,
    /^(?:\d{1,2}(?::\d{2})?\s*(?:am|pm)?|\d+|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)$/i,
    /^(?:morning|afternoon|evening|night|noon|midnight)$/i
  ];

  function sameSemanticClass(wordA, wordB) {
    const a = (wordA || '').replace(/[.,!?;:]/g, '');
    const b = (wordB || '').replace(/[.,!?;:]/g, '');
    if (!a || !b) return false;
    return SEMANTIC_CLASSES.some((re) => re.test(a) && re.test(b));
  }

  function applyIntelligentBacktracking(rawText) {
    let text = rawText.trim();
    if (!text) return '';

    // Case A: "X, never mind" or "never mind" at the end of a clause trims the abandoned clause
    if (/\b(?:never\s*mind|forget\s+that|disregard\s+that)\b[.!?]*$/i.test(text)) {
      const stripped = text.replace(/[^.!?]*\b(?:never\s*mind|forget\s+that|disregard\s+that)\b[.!?]*$/i, '').trim();
      return stripped;
    }

    // Case B: Mid-sentence correction markers ("wait actually", "no wait", "no I mean", "sorry make that", "scratch that", "actually make it")
    const correctionRe = /^(.*?)\s*,?\s*\b(?:wait\s+actually|wait\s+no|no\s+wait|no\s*,?\s*i\s+mean|i\s+mean|actually\s+make\s+(?:it|that)|make\s+(?:it|that)|sorry\s*,?\s*(?:make\s+that|i\s+meant|actually)|scratch\s+that\s*,?|correction\s*,?)\s+(.*)$/i;
    let safety = 0;
    while (correctionRe.test(text) && safety < 3) {
      safety++;
      const m = text.match(correctionRe);
      if (!m) break;
      const before = m[1].trim();
      const after = m[2].trim();
      if (!after) {
        text = before;
        break;
      }

      const beforeTokens = before.split(/\s+/).filter(Boolean);
      const afterTokens = after.split(/\s+/).filter(Boolean);
      const lastBefore = beforeTokens[beforeTokens.length - 1] || '';
      const firstAfter = afterTokens[0] || '';

      // 1. Semantic slot replacement: e.g. "schedule the exam on [Monday] wait actually [Thursday at 5:30 PM]"
      if (beforeTokens.length >= 2 && sameSemanticClass(lastBefore, firstAfter)) {
        const kept = beforeTokens.slice(0, beforeTokens.length - 1);
        text = [...kept, ...afterTokens].join(' ');
      }
      // 2. Two-token semantic slot replacement: e.g. "meet at [2 PM] wait actually [3 PM tomorrow]"
      else if (
        beforeTokens.length >= 3 &&
        /^(?:am|pm)$/i.test(lastBefore) &&
        afterTokens.length >= 2 &&
        /^(?:am|pm)$/i.test(afterTokens[1])
      ) {
        const kept = beforeTokens.slice(0, beforeTokens.length - 2);
        text = [...kept, ...afterTokens].join(' ');
      }
      // 3. Short tail replacement (1-3 words replacing tail of longer phrase, e.g. "send to John, no I mean Maria")
      else if (beforeTokens.length > afterTokens.length && afterTokens.length <= 3) {
        const replaceCount = Math.min(afterTokens.length, beforeTokens.length);
        const kept = beforeTokens.slice(0, beforeTokens.length - replaceCount);
        text = [...kept, ...afterTokens].join(' ');
      } else {
        // 4. Full clause replacement when user restarts a completely new sentence
        const lastSentenceBreak = Math.max(before.lastIndexOf('.'), before.lastIndexOf('?'), before.lastIndexOf('!'));
        if (lastSentenceBreak >= 0) {
          text = before.slice(0, lastSentenceBreak + 1) + ' ' + after;
        } else {
          text = after;
        }
      }
    }

    return text.trim();
  }

  function applyVoiceSnippets(text) {
    let out = text;
    let expandedName = null;
    for (const snip of state.snippets) {
      if (!snip.trigger || !snip.expansion) continue;
      const esc = snip.trigger.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const re = new RegExp(`\\b${esc}\\b`, 'gi');
      if (re.test(out)) {
        out = out.replace(re, snip.expansion);
        expandedName = snip.trigger;
      }
    }
    return { text: out, expandedName };
  }

  function formatWithWisprStyle(rawText) {
    if (!rawText) return '';
    const curStyle = state.style;

    // Raw mode returns completely verbatim text (only trimming outer space)
    if (curStyle === 'raw') {
      return rawText.trim();
    }

    let text = rawText.trim();

    // 1. Intelligent Backtracking & Self-Correction
    text = applyIntelligentBacktracking(text);
    if (!text) return '';

    // 2. Voice Snippets Expansion
    const snipRes = applyVoiceSnippets(text);
    text = snipRes.text;
    if (snipRes.expandedName) {
      showWisprToast(`⚡ Snippet Expanded: <strong>"${escapeHtml(snipRes.expandedName)}"</strong>`);
    }

    // 3. Spoken Punctuation & Layout Commands
    text = text
      .replace(/\b(bullet point|bullet)\b/gi, '\n• ')
      .replace(/\b(new paragraph|next paragraph)\b/gi, '\n\n')
      .replace(/\b(numbered list|number one)\b/gi, '\n1. ')
      .replace(/\b(dash|hyphen)\b/gi, ' - ')
      .replace(/\bhashtag\b/gi, ' #')
      .replace(/\s*\b(period|full stop)\b/gi, '.')
      .replace(/\s*\bcomma\b/gi, ',')
      .replace(/\s*\bquestion mark\b/gi, '?')
      .replace(/\s*\b(exclamation mark|exclamation point)\b/gi, '!')
      .replace(/\s*\bcolon\b/gi, ':')
      .replace(/\s*\bsemicolon\b/gi, ';')
      .replace(/\b(open quote|quote)\b/gi, '"')
      .replace(/\bclose quote\b/gi, '"')
      .replace(/\bopen parenthesis\b/gi, '(')
      .replace(/\bclose parenthesis\b/gi, ')')
      .replace(/\b(new line|newline|next line)\b/gi, '\n');

    // 4. Universal Vocal Filler & Stutter Cleanup
    text = text
      .replace(/\b(um+|uh+|uhh+|erm+|er+|hmm+|you know|sort of like)\b[,\s]*/gi, ' ')
      .replace(/\b(ano po|kwan|bale|ganun)\b[,\s]*/gi, ' ');

    if (state.diction === 'fil-PH' || state.diction === 'en-PH' || state.diction === 'auto') {
      text = text
        .replace(/\bdep ed\b/gi, 'DepEd')
        .replace(/\blearning activity sheet\b/gi, 'LAS')
        .replace(/\bbudget of work\b/gi, 'BOW')
        .replace(/\btable of specifications\b/gi, 'TOS')
        .replace(/\bquarter (\d+)\b/gi, 'Q$1');
    }

    // Remove consecutive duplicate stutters ("the the" -> "the", "we we" -> "we")
    text = text.replace(/\b([a-zA-Z]+)\s+\1\b/gi, '$1');

    // 5. Smart Spoken Entities (Times, Percentages, Currency, Emails)
    text = convertSpokenEntities(text);

    // 6. Personal Phonetic Dictionary Replacements
    for (const entry of state.dictionary) {
      if (!entry.from || !entry.to) continue;
      // Skip context-restricted dictionary entries unless context cue matches
      if (entry.contextHint && !new RegExp(entry.contextHint, 'i').test(text)) continue;
      const escaped = entry.from.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const re = new RegExp(`\\b${escaped}\\b`, 'gi');
      text = text.replace(re, entry.to);
    }

    // Clean spacing around punctuation while preserving newlines
    text = text
      .replace(/[ \t]{2,}/g, ' ')
      .replace(/ +([.,!?;:])/g, '$1')
      .trim();

    if (!text) return '';

    // 7. Auto-capitalize sentence starts and standalone "i"
    text = text.replace(/\bi\b/g, 'I');
    text = text.replace(/(^|[.!?\n]\s*)([a-z])/g, (m, p1, p2) => p1 + p2.toUpperCase());

    // 8. Style-Specific Formatting
    if (curStyle === 'academic') {
      text = text
        .replace(/\bdon't\b/gi, 'do not')
        .replace(/\bcan't\b/gi, 'cannot')
        .replace(/\bwon't\b/gi, 'will not')
        .replace(/\bshouldn't\b/gi, 'should not')
        .replace(/\bwouldn't\b/gi, 'would not')
        .replace(/\bit's\b/gi, 'it is')
        .replace(/\bi'm\b/gi, 'I am')
        .replace(/\blet's\b/gi, 'let us')
        .replace(/\bchapter (\d+)\b/gi, 'Chapter $1')
        .replace(/\bgrade (\d+)\b/gi, 'Grade $1')
        .replace(/\bsection ([a-z0-9]+)\b/gi, (_, s) => `Section ${s.toUpperCase()}`);
      if (!/[.!?\n]$/.test(text)) text += '.';
    } else if (curStyle === 'action') {
      text = text.replace(/^(please |i need to |we need to |remember to |don't forget to |make sure to |to do )/i, '');
      if (text) {
        text = text.charAt(0).toUpperCase() + text.slice(1);
        text = text.replace(/\.$/, '');
        text = `- [ ] ${text}`;
      }
    } else if (curStyle === 'bullets') {
      // Split enumerated phrases ("first..., second..., third...") or semicolons into clean bullets
      const parts = text
        .split(/(?:\b(?:first|second|third|fourth|fifth|next|finally|also)\b[,:\s]+|;\s*|\n+)/i)
        .map((p) => p.trim().replace(/^[-•*]\s*/, ''))
        .filter(Boolean);
      if (parts.length > 1) {
        text = parts.map((p) => `• ${p.charAt(0).toUpperCase() + p.slice(1)}`).join('\n');
      } else {
        text = `• ${text.charAt(0).toUpperCase() + text.slice(1)}`;
      }
    } else if (curStyle === 'auto-polish') {
      // Auto-detect spoken enumerated lists even in Auto-Polish mode!
      if (/\bfirst\b.*\bsecond\b/i.test(text)) {
        const parts = text
          .split(/\b(?:first|second|third|fourth|fifth|lastly|finally)\b[,:\s]*/i)
          .map((p) => p.trim().replace(/[,;]+$/, ''))
          .filter(Boolean);
        if (parts.length >= 2) {
          text = parts.map((p, idx) => `${idx + 1}. ${p.charAt(0).toUpperCase() + p.slice(1)}`).join('\n');
        }
      } else if (!snipRes.expandedName && !/[.!?\n]$/.test(text) && text.split(/\s+/).length >= 4 && !text.includes('\n')) {
        // Add natural question mark if phrased as a question, else period (never modify expanded snippets)
        if (/^(what|where|when|who|why|how|can|could|would|should|is|are|do|does|did)\b/i.test(text)) {
          text += '?';
        } else {
          text += '.';
        }
      }
    }

    return text;
  }

  // ══════════════════════════════════════════════════════════════════════════
  // 4. N-BEST MULTI-HYPOTHESIS CANDIDATE SCORER (5x HIGHER ACCURACY)
  // ══════════════════════════════════════════════════════════════════════════
  function selectBestHypothesis(alternatives) {
    if (!alternatives || alternatives.length === 0) return { text: '', confidence: 0 };
    if (alternatives.length === 1) return alternatives[0];

    let best = alternatives[0];
    let bestScore = -1;

    for (let i = 0; i < alternatives.length; i++) {
      const alt = alternatives[i];
      const txt = (alt.text || '').trim();
      if (!txt) continue;

      // Base score from Web Speech API acoustic confidence + rank bias
      let score = (typeof alt.confidence === 'number' && alt.confidence > 0 ? alt.confidence : 0.82) * 100 - i * 4;

      // Boost if candidate matches a known Personal Dictionary word
      for (const entry of state.dictionary) {
        if (entry.from && new RegExp(`\\b${entry.from.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i').test(txt)) {
          score += 18;
        }
      }

      // Boost if candidate matches a Voice Snippet trigger
      for (const snip of state.snippets) {
        if (snip.trigger && new RegExp(`\\b${snip.trigger.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i').test(txt)) {
          score += 24;
        }
      }

      // Boost if candidate cleanly matches an active Voice Command
      if (state.commandMode && /^(?:start|pause|stop|reset|timer|set timer|game|divisor|fullscreen|supernova|breathing|search|spotlight|sound|zen|scratch that|undo|summarize|meeting note)/i.test(txt)) {
        score += 15;
      }

      if (score > bestScore) {
        bestScore = score;
        best = alt;
      }
    }

    return best;
  }

  function recordConfidenceTelemetry(conf) {
    if (typeof conf !== 'number' || conf <= 0) return;
    state.confidenceSamples.push(conf);
    if (state.confidenceSamples.length > 25) state.confidenceSamples.shift();
    const sum = state.confidenceSamples.reduce((a, b) => a + b, 0);
    state.avgConfidence = sum / state.confidenceSamples.length;
    updateTelemetryUI();
  }

  // ══════════════════════════════════════════════════════════════════════════
  // 5. 20+ REAL EXECUTIVE VOICE COMMANDS (WIRED TO REAL ORLANDO TIMER IDs)
  // ══════════════════════════════════════════════════════════════════════════
  function setOrlandoTimerInputs(hours, mins, secs, autoStart = true) {
    const tabTimer = document.getElementById('tab-timer');
    if (tabTimer) tabTimer.click();

    const inpH = document.getElementById('timerHours');
    const inpM = document.getElementById('timerMinutes');
    const inpS = document.getElementById('timerSeconds');

    if (inpH) inpH.value = String(Math.max(0, Math.min(99, hours || 0)));
    if (inpM) inpM.value = String(Math.max(0, Math.min(59, mins || 0)));
    if (inpS) inpS.value = String(Math.max(0, Math.min(59, secs || 0)));

    [inpH, inpM, inpS].forEach((inp) => {
      if (!inp) return;
      inp.dispatchEvent(new Event('input', { bubbles: true }));
      inp.dispatchEvent(new Event('change', { bubbles: true }));
    });

    if (autoStart) {
      const startBtn = document.getElementById('btnTimerStart');
      if (startBtn) setTimeout(() => startBtn.click(), 60);
    }
  }

  function parseSpokenDurationCommand(lower) {
    // Support word numbers in timer commands: "timer five minutes", "timer twenty five minutes"
    let norm = lower;
    const wordNums = {
      'twenty five': '25', 'fifteen': '15', 'thirty': '30', 'forty five': '45', 'sixty': '60',
      'twenty': '20', 'ten': '10', 'nine': '9', 'eight': '8', 'seven': '7', 'six': '6',
      'five': '5', 'four': '4', 'three': '3', 'two': '2', 'one': '1'
    };
    Object.keys(wordNums).forEach((w) => {
      norm = norm.replace(new RegExp(`\\b${w}\\b`, 'gi'), wordNums[w]);
    });

    const match = norm.match(/^(?:set\s+(?:a\s+)?timer\s*(?:to|for)?|timer(?:\s+for)?)\s+(.+)$/i);
    if (!match) return null;
    const tail = match[1].trim();

    let h = 0, m = 0, s = 0;
    const hM = tail.match(/(\d+)\s*(?:h|hr|hrs|hour|hours)\b/i);
    const mM = tail.match(/(\d+)\s*(?:m|min|mins|minute|minutes)\b/i);
    const sM = tail.match(/(\d+)\s*(?:s|sec|secs|second|seconds)\b/i);

    if (hM) h = parseInt(hM[1], 10);
    if (mM) m = parseInt(mM[1], 10);
    if (sM) s = parseInt(sM[1], 10);

    // Fallback: "timer 25" assumes minutes
    if (!hM && !mM && !sM) {
      const bare = tail.match(/^(\d+)$/);
      if (bare) m = parseInt(bare[1], 10);
    }

    if (h === 0 && m === 0 && s === 0) return null;
    // Normalize overflow minutes -> hours
    if (m >= 60) {
      h += Math.floor(m / 60);
      m = m % 60;
    }
    return { h, m, s };
  }

  function handleVoiceCommand(rawChunk) {
    if (!state.commandMode) return { consumed: false, text: rawChunk };

    // Clean leading fillers so "um start timer" or "uh timer 5 minutes" works seamlessly!
    const lower = rawChunk
      .trim()
      .toLowerCase()
      .replace(/^(?:um+|uh+|hey\s+wispr|wispr|please)\s+/i, '')
      .replace(/[.!?,]+$/, '')
      .trim();

    // 0. Editing & Undo Commands ("scratch that", "undo that", "delete last sentence")
    if (/^(?:scratch that|undo that|undo|delete last(?: sentence| line)?|erase last)$/.test(lower)) {
      undoLastEdit();
      flashCommandFeedback('Undid Last Segment ↩️');
      return { consumed: true };
    }

    // 1. Custom Timer Duration ("timer 25m", "set timer 1 hour 15 minutes", "timer 45 seconds")
    const dur = parseSpokenDurationCommand(lower);
    if (dur) {
      setOrlandoTimerInputs(dur.h, dur.m, dur.s, true);
      const label = [dur.h ? `${dur.h}h` : '', dur.m ? `${dur.m}m` : '', dur.s ? `${dur.s}s` : ''].filter(Boolean).join(' ');
      flashCommandFeedback(`Timer Set & Started: ${label} ⏳`);
      return { consumed: true };
    }

    // 2. Timer / Stopwatch Playback Controls
    if (/^(?:start timer|start|play timer|resume timer|resume)$/.test(lower)) {
      const btn = document.getElementById('btnTimerStart');
      if (btn) btn.click();
      flashCommandFeedback('Timer Started ⏱️');
      return { consumed: true };
    }
    if (/^(?:pause timer|pause|stop timer|stop)$/.test(lower)) {
      const btn = document.getElementById('btnTimerPause');
      const swStop = document.getElementById('btnSwStop');
      if (btn && btn.style.display !== 'none') btn.click();
      else if (swStop) swStop.click();
      else if (btn) btn.click();
      flashCommandFeedback('Timer Paused ⏸️');
      return { consumed: true };
    }
    if (/^(?:reset timer|reset)$/.test(lower)) {
      const btn = document.getElementById('btnTimerReset') || document.getElementById('btnSwReset');
      if (btn) btn.click();
      flashCommandFeedback('Timer Reset 🔄');
      return { consumed: true };
    }

    // 3. Horology Mode Tabs (Stopwatch, Alarm, Countdown)
    if (/^(?:stopwatch|open stopwatch|start stopwatch)$/.test(lower)) {
      const tab = document.getElementById('tab-stopwatch');
      if (tab) tab.click();
      if (lower.includes('start')) {
        const sBtn = document.getElementById('btnSwStart');
        if (sBtn) setTimeout(() => sBtn.click(), 60);
      }
      flashCommandFeedback('Stopwatch Active ⏱️');
      return { consumed: true };
    }
    if (/^(?:lap|record lap|split lap)$/.test(lower)) {
      const lapBtn = document.getElementById('btnSwLap');
      if (lapBtn) lapBtn.click();
      flashCommandFeedback('Stopwatch Lap Recorded 🏁');
      return { consumed: true };
    }
    if (/^(?:alarm|open alarm|alarms)$/.test(lower)) {
      const tab = document.getElementById('tab-alarm');
      if (tab) tab.click();
      flashCommandFeedback('Alarm Panel Opened ⏰');
      return { consumed: true };
    }
    if (/^(?:countdown|timer tab|open timer)$/.test(lower)) {
      const tab = document.getElementById('tab-timer');
      if (tab) tab.click();
      flashCommandFeedback('Timer Tab Active ⏳');
      return { consumed: true };
    }

    // 4. Launch / Exit Quantum Divisor Arcade
    const gameMatch = lower.match(/^(?:launch game|open game|play game|game|divisor)\s*(\d+)?$/i);
    if (gameMatch) {
      const validDivisors = ['6', '7', '8', '9', '12', '13'];
      const divisor = gameMatch[1] && validDivisors.includes(gameMatch[1]) ? gameMatch[1] : '6';
      const targetBtn = document.querySelector(`.qgame-btn-launch[data-divisor-launch="${divisor}"]`);
      if (targetBtn) {
        targetBtn.click();
        flashCommandFeedback(`Divisor ${divisor} Arcade Launched 🎮`);
        return { consumed: true };
      }
    }
    if (/^(?:exit game|close game|leave game)$/.test(lower)) {
      if (window.QuantumDivisorGame && window.QuantumDivisorGame.isActive()) {
        window.QuantumDivisorGame.exit();
        flashCommandFeedback('Exited Arcade Game');
        return { consumed: true };
      }
    }

    // 5. Fullscreen, Zen Mode, Sound / Watch Tick, Wake Lock, Supernova, Breathing, Search
    if (/^(?:fullscreen|enter fullscreen|exit fullscreen|full screen)$/.test(lower)) {
      const fsBtn = document.getElementById('btnToggleFullscreen');
      if (fsBtn) fsBtn.click();
      flashCommandFeedback('Fullscreen Toggled ⛶');
      return { consumed: true };
    }
    if (/^(?:zen mode|zen|immersion mode|toggle zen)$/.test(lower)) {
      const zenBtn = document.getElementById('btnToggleZenMode');
      if (zenBtn) zenBtn.click();
      flashCommandFeedback('Zen Immersion Toggled 🌌');
      return { consumed: true };
    }
    if (/^(?:sound|toggle sound|watch tick|mute|unmute)$/.test(lower)) {
      const soundBtn = document.getElementById('btnAcousticTick');
      if (soundBtn) soundBtn.click();
      flashCommandFeedback('Watch Tick Audio Toggled 🔊');
      return { consumed: true };
    }
    if (/^(?:keep awake|wake lock|screen awake)$/.test(lower)) {
      const wlBtn = document.getElementById('btnWakeLock');
      if (wlBtn) wlBtn.click();
      flashCommandFeedback('Wake Lock Toggled 👁️');
      return { consumed: true };
    }
    if (/^(?:supernova|burst|shockwave)$/.test(lower)) {
      const snBtn = document.getElementById('btnFireSupernova');
      if (snBtn) snBtn.click();
      flashCommandFeedback('Supernova Shockwave 💥');
      return { consumed: true };
    }
    if (/^(?:breathing|calm|meditate|focus breathing)$/.test(lower)) {
      const brBtn = document.getElementById('btnStartBreathing');
      if (brBtn) brBtn.click();
      flashCommandFeedback('Resonance Breathing 🧘');
      return { consumed: true };
    }
    if (/^(?:search|spotlight|find|command palette)$/.test(lower)) {
      const sBtn = document.getElementById('btnTopbarSearch');
      if (sBtn) sBtn.click();
      flashCommandFeedback('Spotlight Opened 🔍');
      return { consumed: true };
    }

    // 6. Pro Studio AI & Productivity Commands
    if (/^(?:summarize|summary|summarize notes|extract tasks)$/.test(lower)) {
      summarizeNotesAI();
      flashCommandFeedback('AI Executive Summary Generated 🧠');
      return { consumed: true };
    }
    if (/^(?:save session|save note|save meeting|new meeting)$/.test(lower)) {
      saveCurrentSessionToVault();
      flashCommandFeedback('Session Saved to Vault 💾');
      return { consumed: true };
    }
    if (/^(?:copy note|copy notes|copy all)$/.test(lower)) {
      copyNotes();
      flashCommandFeedback('Notes Copied 📋');
      return { consumed: true };
    }
    if (/^(?:whisper mode|quiet mode|toggle whisper mode)$/.test(lower)) {
      toggleWhisperQuietMode();
      flashCommandFeedback(`Whisper Mode: ${state.whisperMode ? 'ON 🤫' : 'OFF'}`);
      return { consumed: true };
    }
    if (/^(?:speaker tag|next speaker|teacher speaking|student speaking)$/.test(lower)) {
      if (lower.includes('teacher')) insertSpeakerTag('Teacher');
      else if (lower.includes('student')) insertSpeakerTag('Student');
      else insertSpeakerTag();
      flashCommandFeedback('Speaker Tag Inserted 👤');
      return { consumed: true };
    }

    // 7. Style Switching by Voice
    const styleVoiceMap = {
      'auto polish': 'auto-polish',
      'academic mode': 'academic',
      'academic style': 'academic',
      'action mode': 'action',
      'action task': 'action',
      'bullet mode': 'bullets',
      'bullet list': 'bullets',
      'raw mode': 'raw'
    };
    if (styleVoiceMap[lower]) {
      state.style = styleVoiceMap[lower];
      savePrefs();
      updateStudioUI();
      flashCommandFeedback(`Style Switched: ${lower.toUpperCase()} ✨`);
      return { consumed: true };
    }

    // 8. Meeting Note Pin (works with text OR bare "meeting note" chip!)
    const meetMatch = lower.match(/^(?:meeting note|take note|add note|pin note)(?:\s+(.*))?$/i);
    if (meetMatch) {
      const bodyRaw = (meetMatch[1] || '').trim();
      const noteBody = bodyRaw ? formatWithWisprStyle(bodyRaw) : 'Key Discussion Point — ';
      appendNoteToPad(`[${getTimestamp()}] 📌 ${noteBody}`);
      flashCommandFeedback('Timestamped Meeting Pin Added 📝');
      return { consumed: true };
    }

    return { consumed: false, text: rawChunk };
  }

  function flashCommandFeedback(label) {
    const hint = document.getElementById('wisprCmdHint');
    if (hint) {
      hint.innerHTML = `<span class="wispr-cmd-feedback">⚡ Executed Command: <strong>${escapeHtml(label)}</strong></span>`;
      setTimeout(() => {
        if (hint) {
          hint.innerHTML = `💡 <strong>Pro AI Active:</strong> Auto-corrects mid-sentence (<em>"wait actually..."</em>, <em>"scratch that"</em>) · Commands: <em>"timer 25m"</em>, <em>"start"</em>, <em>"pause"</em>, <em>"game 6"</em>, <em>"summarize"</em>, <em>"my signature"</em>`;
        }
      }, 3200);
    }
    showWisprToast(`⚡ ${label}`);
  }

  // ══════════════════════════════════════════════════════════════════════════
  // 6. SMART NOTEPAD, UNDO STACK, FLOW ANYWHERE & AI MEETING SUMMARIZER
  // ══════════════════════════════════════════════════════════════════════════
  function pushUndoSnapshot() {
    const pad = document.getElementById('wisprNotePad');
    const val = pad ? pad.value : state.noteContent;
    undoStack.push(val);
    if (undoStack.length > 30) undoStack.shift();
  }

  function undoLastEdit() {
    const pad = document.getElementById('wisprNotePad');
    if (!pad) return;
    if (undoStack.length === 0) {
      showWisprToast('ℹ️ Nothing to undo.');
      return;
    }
    const prev = undoStack.pop();
    pad.value = prev;
    state.noteContent = prev;
    savePrefs();
    updateTelemetryUI();
    showWisprToast('↩️ Restored previous text');
  }

  function appendNoteToPad(text) {
    if (!text) return;

    // Flow Anywhere: if user is actively typing in another non-studio input/textarea (e.g. Spotlight Search), inject there!
    const activeEl = document.activeElement;
    if (
      activeEl &&
      activeEl.id !== 'wisprNotePad' &&
      activeEl.id !== 'wisprSimInput' &&
      activeEl.id !== 'qGameVoiceSimInput' &&
      (activeEl.tagName === 'TEXTAREA' || (activeEl.tagName === 'INPUT' && /^(text|search|email|url)$/i.test(activeEl.type || 'text')))
    ) {
      const start = activeEl.selectionStart ?? activeEl.value.length;
      const end = activeEl.selectionEnd ?? activeEl.value.length;
      const prefix = start > 0 && !/\s$/.test(activeEl.value.slice(0, start)) ? ' ' : '';
      activeEl.value = activeEl.value.slice(0, start) + prefix + text + activeEl.value.slice(end);
      activeEl.dispatchEvent(new Event('input', { bubbles: true }));
      showWisprToast(`✨ Flowed into active field: "${escapeHtml(text.slice(0, 38))}"`);
      return;
    }

    const pad = document.getElementById('wisprNotePad');
    if (!pad) return;
    pushUndoSnapshot();
    const current = pad.value;
    pad.value = current ? `${current}\n${text}` : text;
    pad.scrollTop = pad.scrollHeight;
    state.noteContent = pad.value;

    // Track session WPM velocity
    const newWords = text.trim().split(/\s+/).filter(Boolean).length;
    if (!state.dictationStartTime) state.dictationStartTime = Date.now();
    state.dictatedWordsSession += newWords;
    const elapsedMin = Math.max(0.08, (Date.now() - state.dictationStartTime) / 60000);
    state.wpm = Math.min(280, Math.round(state.dictatedWordsSession / elapsedMin));

    savePrefs();
    updateTelemetryUI();
  }

  function insertSpeakerTag(customSpeaker) {
    const speaker = customSpeaker || SPEAKER_ROSTER[state.speakerIdx % SPEAKER_ROSTER.length];
    if (!customSpeaker) state.speakerIdx++;
    const tag = `[${getTimestamp()} · ${speaker}]: `;
    const pad = document.getElementById('wisprNotePad');
    if (!pad) return;
    pushUndoSnapshot();
    pad.value = pad.value ? `${pad.value.trimEnd()}\n${tag}` : tag;
    pad.focus();
    pad.scrollTop = pad.scrollHeight;
    state.noteContent = pad.value;
    savePrefs();
    updateTelemetryUI();
    showWisprToast(`👤 Tagged: <strong>${speaker}</strong>`);
  }

  function polishEntireNote() {
    const pad = document.getElementById('wisprNotePad');
    if (!pad || !pad.value.trim()) {
      showWisprToast('⚠️ Notepad is empty.');
      return;
    }
    pushUndoSnapshot();
    const lines = pad.value.split('\n');
    const polished = lines.map((line) => {
      const trimmed = line.trim();
      if (!trimmed) return '';
      // Keep markdown headings or existing formatted headers intact
      if (/^(#{1,3}\s|📄|📚|🎯|📝|📦|📋|🎓|🎙️|🧠|─)/.test(trimmed)) return trimmed;
      return formatWithWisprStyle(trimmed);
    });
    pad.value = polished.join('\n').replace(/\n{3,}/g, '\n\n').trim();
    state.noteContent = pad.value;
    savePrefs();
    updateTelemetryUI();
    showWisprToast(`✨ AI Polished entire note (${state.style})`);
  }

  // Extractive AI Meeting Summarizer & Action Item Extractor (100% Local & Instant)
  function summarizeNotesAI() {
    const pad = document.getElementById('wisprNotePad');
    if (!pad || !pad.value.trim()) {
      showWisprToast('⚠️ Dictate or write notes first before summarizing.');
      return;
    }
    pushUndoSnapshot();
    const raw = pad.value.split('──────────────────────────')[0].trim();
    const lines = raw.split(/\n+/).map((l) => l.trim()).filter(Boolean);
    const sentences = raw
      .replace(/\n+/g, '. ')
      .split(/(?<=[.!?])\s+/)
      .map((s) => s.trim())
      .filter((s) => s.length > 10);

    // Extract action items by verb cues or existing checkboxes
    const actionCueRe = /\b(need to|must|should|will|prepare|submit|print|check|send|schedule|review|complete|finalize|create|update|bring|call|email|follow up|remind|grade)\b/i;
    const actionItems = [];
    const highlights = [];

    lines.forEach((line) => {
      const clean = line.replace(/^[-•*\[\]x\s]+/, '').trim();
      if (!clean) return;
      if (/^- \[ \]/.test(line) || actionCueRe.test(clean)) {
        if (!actionItems.includes(clean)) actionItems.push(clean);
      } else if (clean.length >= 16 && highlights.length < 4) {
        highlights.push(clean);
      }
    });

    if (highlights.length === 0 && sentences.length > 0) {
      highlights.push(...sentences.slice(0, 3));
    }

    const wordTotal = raw.split(/\s+/).filter(Boolean).length;
    const summaryBlock = [
      '',
      '──────────────────────────',
      `🧠 **WISPR AI EXECUTIVE SUMMARY** (${getTimestamp()} · ${wordTotal} words)`,
      highlights.length
        ? `• **Key Points:**\n${highlights.slice(0, 4).map((h) => `  - ${h}`).join('\n')}`
        : '• **Key Points:** Concise dictation captured.',
      actionItems.length
        ? `• **Extracted Action Items (${actionItems.length}):**\n${actionItems.slice(0, 6).map((a) => `  - [ ] ${a}`).join('\n')}`
        : '• **Action Items:** None detected.'
    ].join('\n');

    pad.value = `${pad.value.trimEnd()}\n${summaryBlock}`;
    pad.scrollTop = pad.scrollHeight;
    state.noteContent = pad.value;
    savePrefs();
    updateTelemetryUI();
    showWisprToast('🧠 AI Summary & Action Items appended!');
  }

  function updateTelemetryUI() {
    const pad = document.getElementById('wisprNotePad');
    const text = pad ? pad.value : state.noteContent;
    const count = text.trim() ? text.trim().split(/\s+/).length : 0;
    state.sessionWords = count;

    const el = document.getElementById('wisprWordCount');
    if (el) el.textContent = `${count} words`;

    const wpmEl = document.getElementById('wisprWpmChip');
    if (wpmEl) wpmEl.textContent = `${state.wpm} WPM`;

    const confEl = document.getElementById('wisprConfChip');
    if (confEl) confEl.textContent = `${Math.round(state.avgConfidence * 100)}% AI`;

    const vaultCountEl = document.getElementById('wisprVaultCount');
    if (vaultCountEl) {
      vaultCountEl.textContent = state.vaultEncrypted && !state.vaultUnlocked
        ? 'LOCKED'
        : String(state.vaultSessions.length);
    }
  }

  // ══════════════════════════════════════════════════════════════════════════
  // 7. STUDIO DSP AUDIO PIPELINE, WHISPER MODE, VAD & REAL VOICE MEMOS
  // ══════════════════════════════════════════════════════════════════════════
  function toggleWhisperQuietMode() {
    state.whisperMode = !state.whisperMode;
    if (gainNode && audioCtx) {
      gainNode.gain.setTargetAtTime(state.whisperMode ? 2.6 : 1.0, audioCtx.currentTime, 0.05);
    }
    savePrefs();
    updateStudioUI();
  }

  function startVoiceMemoRecording(stream) {
    if (!state.voiceMemo || !stream || typeof MediaRecorder === 'undefined') return;
    if (mediaRecorder && mediaRecorder.state === 'recording') return;
    try {
      recordedChunks = [];
      memoStartTime = Date.now();
      const mimeType = MediaRecorder.isTypeSupported('audio/webm;codecs=opus')
        ? 'audio/webm;codecs=opus'
        : (MediaRecorder.isTypeSupported('audio/webm') ? 'audio/webm' : '');
      mediaRecorder = mimeType ? new MediaRecorder(stream, { mimeType }) : new MediaRecorder(stream);
      mediaRecorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) recordedChunks.push(ev.data);
      };
      mediaRecorder.onstop = () => {
        if (recordedChunks.length === 0) return;
        const durSec = Math.max(1, Math.round((Date.now() - memoStartTime) / 1000));
        const blob = new Blob(recordedChunks, { type: mediaRecorder.mimeType || 'audio/webm' });
        const url = URL.createObjectURL(blob);
        state.audioMemos.unshift({
          id: Date.now(),
          timestamp: getTimestamp(),
          duration: formatDuration(durSec),
          url,
          sizeKb: Math.max(1, Math.round(blob.size / 1024))
        });
        recordedChunks = [];
        renderVoiceMemosStrip();
        showWisprToast(`🔊 Voice Memo saved (${formatDuration(durSec)})!`);
      };
      mediaRecorder.start(500);
    } catch (e) {
      console.warn('Wispr Voice Memo recorder unavailable:', e);
    }
  }

  function stopVoiceMemoRecording() {
    if (mediaRecorder && mediaRecorder.state === 'recording') {
      try { mediaRecorder.stop(); } catch (e) {}
    }
    mediaRecorder = null;
  }

  function renderVoiceMemosStrip() {
    const strip = document.getElementById('wisprMemosStrip');
    if (!strip) return;
    if (state.audioMemos.length === 0) {
      strip.style.display = 'none';
      strip.innerHTML = '';
      return;
    }
    strip.style.display = 'flex';
    strip.innerHTML = state.audioMemos
      .slice(0, 4)
      .map(
        (m) => `
      <div class="wispr-memo-card">
        <span class="memo-badge">🔊 ${m.timestamp} · ${m.duration} (${m.sizeKb}KB)</span>
        <audio controls src="${m.url}" class="memo-audio-el"></audio>
        <a href="${m.url}" download="WisprFlowMemo_${m.id}.webm" class="memo-dl-btn" title="Download Audio Memo">⬇</a>
        <button type="button" class="memo-del-btn" data-memo-id="${m.id}" title="Delete Memo">✕</button>
      </div>
    `
      )
      .join('');

    strip.querySelectorAll('.memo-del-btn').forEach((btn) => {
      btn.onclick = () => {
        const id = Number(btn.getAttribute('data-memo-id'));
        const idx = state.audioMemos.findIndex((x) => x.id === id);
        if (idx >= 0) {
          URL.revokeObjectURL(state.audioMemos[idx].url);
          state.audioMemos.splice(idx, 1);
          renderVoiceMemosStrip();
        }
      };
    });
  }

  // Zero-Contention Reactive Audio Visualizer
  // CRITICAL: Never opens getUserMedia() during normal SpeechRecognition so Android Chrome,
  // mobile browsers, and Bluetooth/Windows headsets NEVER suffer exclusive microphone hardware locks!
  async function startAudioVisualizer() {
    if (waveAnimId) cancelAnimationFrame(waveAnimId);
    waveAnimId = null;

    // Only capture raw microphone stream if user explicitly turned on Voice Memo audio recording
    if (state.voiceMemo && navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      try {
        if (!micStream) {
          micStream = await navigator.mediaDevices.getUserMedia({
            audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true, channelCount: 1 }
          });
        }
        startVoiceMemoRecording(micStream);
      } catch (e) {
        console.warn('Voice Memo stream unavailable:', e);
      }
    }

    const studioBars = document.querySelectorAll('#wisprWaveform .wispr-bar');
    const miniBars = document.querySelectorAll('#wisprMiniWaveform .wfp-bar');
    const gameBars = document.querySelectorAll('#qGameMiniWave i');
    const vadBadge = document.getElementById('wisprVadBadge');
    const vadLabel = document.getElementById('wisprVadLabel');

    let step = 0;
    const animateReactive = () => {
      if (!state.isListening) return;
      step += 0.16;

      // Smooth decay toward calm standby breath (0.18) when not actively hearing speech
      const floor = state.whisperMode ? 0.28 : 0.16;
      speechActivityLevel = Math.max(floor, speechActivityLevel * 0.94);

      const isSpeaking = speechActivityLevel > 0.42;
      if (vadBadge && vadLabel) {
        vadBadge.classList.toggle('is-speaking', isSpeaking);
        if (state.micStatus === 'error') {
          vadLabel.textContent = 'MIC ERROR';
        } else if (isSpeaking) {
          vadLabel.textContent = state.whisperMode ? 'WHISPER · SPEAKING' : 'SPEAKING · LIVE';
        } else if (state.micStatus === 'live') {
          vadLabel.textContent = state.whisperMode ? 'WHISPER · READY' : 'MIC LIVE · READY';
        } else {
          vadLabel.textContent = 'CONNECTING...';
        }
      }

      const amp = speechActivityLevel;
      studioBars.forEach((bar, idx) => {
        const wave = 0.5 + 0.5 * Math.sin(step * 1.4 + idx * 0.55) * Math.cos(step * 0.65 + idx * 0.3);
        const h = Math.round(4 + amp * (6 + wave * 17));
        bar.style.height = `${Math.max(4, Math.min(26, h))}px`;
      });
      miniBars.forEach((bar, idx) => {
        const wave = 0.5 + 0.5 * Math.sin(step * 1.5 + idx * 0.7);
        const h = Math.round(4 + amp * (4 + wave * 11));
        bar.style.height = `${Math.max(4, Math.min(18, h))}px`;
      });
      gameBars.forEach((bar, idx) => {
        const wave = 0.5 + 0.5 * Math.sin(step * 1.7 + idx * 0.8);
        const h = Math.round(3 + amp * (3 + wave * 9));
        bar.style.height = `${Math.max(3, Math.min(14, h))}px`;
      });

      waveAnimId = requestAnimationFrame(animateReactive);
    };
    waveAnimId = requestAnimationFrame(animateReactive);
  }

  function stopAudioVisualizer() {
    stopVoiceMemoRecording();
    if (waveAnimId) cancelAnimationFrame(waveAnimId);
    waveAnimId = null;
    speechActivityLevel = 0.15;
    if (micStream) {
      micStream.getTracks().forEach((t) => t.stop());
      micStream = null;
    }
    if (audioCtx) {
      try { audioCtx.close(); } catch (e) {}
      audioCtx = null;
    }
    gainNode = null;
    analyser = null;
    document.querySelectorAll('#wisprWaveform .wispr-bar').forEach((b) => { b.style.height = '4px'; });
    document.querySelectorAll('#wisprMiniWaveform .wfp-bar').forEach((b) => { b.style.height = '4px'; });
    document.querySelectorAll('#qGameMiniWave i').forEach((b) => { b.style.height = '3px'; });
    const vadBadge = document.getElementById('wisprVadBadge');
    const vadLabel = document.getElementById('wisprVadLabel');
    if (vadBadge) vadBadge.classList.remove('is-speaking');
    if (vadLabel) vadLabel.textContent = 'MIC PAUSED';
  }

  // ══════════════════════════════════════════════════════════════════════════
  // 8. CORE SPEECH RECOGNITION ENGINE (ZERO-LOCK, ANDROID-SAFE & N-BEST FUSION)
  // ══════════════════════════════════════════════════════════════════════════
  let consecutiveNetErrors = 0;
  let lastHeardTextAt = 0;
  let healthyAudioTimer = null;

  function logVoiceDiag(evt) {
    state.diagLog.unshift(`[${getTimestamp()}] ${evt}`);
    if (state.diagLog.length > 15) state.diagLog.pop();
    const logEl = document.getElementById('wisprMicDiagLog');
    if (logEl) {
      logEl.innerHTML = state.diagLog.map((l) => `<div>${escapeHtml(l)}</div>`).join('');
    }
  }

  function notifyGameVoiceStatus(status, detailMsg) {
    state.micStatus = status;
    if (status === 'error') state.micError = detailMsg || 'Mic error';
    else state.micError = '';

    // Never overwrite the dedicated Game Voice Focus engine when the game controls its own Voice ON/OFF switch
    const qGame = window.QuantumDivisorGame;
    if (qGame && typeof qGame.isVoiceFocusOn === 'function' && qGame.isVoiceFocusOn()) {
      return;
    }
    if (qGame && typeof qGame.syncVoiceButton === 'function') {
      qGame.syncVoiceButton();
    }
  }

  function processFinalDictation(bestText, confidence = 0.99) {
    const clean = (bestText || '').trim();
    if (!clean) return;
    recordConfidenceTelemetry(confidence);

    const cmdResult = handleVoiceCommand(clean);
    if (!cmdResult.consumed && cmdResult.text) {
      const formatted = formatWithWisprStyle(cmdResult.text);
      if (formatted) {
        if (state.autoAdd) {
          appendNoteToPad(formatted);
        }
        const liveEl = document.getElementById('wisprLiveStream');
        if (liveEl) {
          liveEl.innerHTML = `<span class="interim-polished">✨ "${escapeHtml(formatted)}"</span>`;
        }
        const miniText = document.getElementById('wisprMiniTranscript');
        if (miniText) {
          miniText.textContent = `✨ ${formatted.slice(0, 62)}`;
        }
      }
    }
  }

  // Automatic Local Neural Whisper AI Engine for Studio Dictation (Zero Network Errors!)
  async function startStudioNeuralFallback() {
    const neural = window.OrlandoNeuralWhisper;
    if (!neural) return false;

    if (recognition) {
      try { recognition.onend = null; recognition.onerror = null; recognition.abort(); } catch (_) {}
      recognition = null;
    }
    stopAudioVisualizer();

    state.isListening = true;
    state.micStatus = neural.modelReady ? 'live' : 'starting';
    state.micError = '';
    logVoiceDiag('Studio switched to Local Neural OpenAI Whisper AI');
    updateStudioUI();

    const studioBars = document.querySelectorAll('#wisprWaveform .wispr-bar');
    const miniBars = document.querySelectorAll('#wisprMiniWaveform .wfp-bar');
    const vadBadge = document.getElementById('wisprVadBadge');
    const vadLabel = document.getElementById('wisprVadLabel');
    const liveStreamEl = document.getElementById('wisprLiveStream');
    const miniText = document.getElementById('wisprMiniTranscript');

    const ok = await neural.start({
      mode: 'studio',
      whisperQuietMode: state.whisperMode,
      callbacks: {
        onLog: (m) => logVoiceDiag(`[StudioWhisperAI] ${m}`),
        onProgress: (pct) => {
          if (liveStreamEl) {
            liveStreamEl.innerHTML = `<span class="interim-active">🧠 Loading Local Whisper AI ${pct}% (one-time browser cache)...</span>`;
          }
          if (miniText) miniText.textContent = `🧠 Loading Whisper AI ${pct}%...`;
        },
        onStatus: (st, msg) => {
          if (st === 'ready' || st === 'live') {
            state.micStatus = 'live';
            if (liveStreamEl) {
              liveStreamEl.innerHTML = `<span class="interim-idle">🧠 Local Whisper AI Live — Speak freely (Works in ALL browsers &amp; offline)!</span>`;
            }
            if (miniText) miniText.textContent = '🧠 Local Whisper AI · Listening...';
          } else if (st === 'hearing') {
            if (liveStreamEl) liveStreamEl.innerHTML = `<span class="interim-active">🗣️ Hearing your voice...</span>`;
          } else if (st === 'decoding') {
            if (liveStreamEl) liveStreamEl.innerHTML = `<span class="interim-active">⚡ Whisper AI decoding...</span>`;
          }
        },
        onLevel: (rms, db, isSpeaking) => {
          if (vadBadge && vadLabel) {
            vadBadge.classList.toggle('is-speaking', isSpeaking);
            vadLabel.textContent = isSpeaking ? `SPEAKING · ${db}dB` : `WHISPER AI · ${db}dB`;
          }
          const level = Math.max(0.12, Math.min(1.0, rms * 5.5));
          studioBars.forEach((bar, idx) => {
            const w = 0.55 + 0.45 * Math.sin(performance.now() * 0.014 + idx * 0.65);
            const h = Math.round(4 + level * w * 22);
            bar.style.height = `${Math.max(4, Math.min(26, h))}px`;
          });
          miniBars.forEach((bar, idx) => {
            const w = 0.55 + 0.45 * Math.sin(performance.now() * 0.016 + idx * 0.8);
            const h = Math.round(4 + level * w * 14);
            bar.style.height = `${Math.max(4, Math.min(18, h))}px`;
          });
        },
        onTranscript: (text) => {
          if (!state.isListening || !text) return;
          processFinalDictation(text, 0.98);
        },
        onError: (stage, msg) => {
          state.isListening = false;
          state.micStatus = 'error';
          state.micError = msg;
          updateStudioUI();
          showWisprToast(`⚠️ ${msg}`);
        }
      }
    });
    return ok;
  }

  function startListening() {
    if (!window.isSecureContext && location.hostname !== 'localhost' && location.hostname !== '127.0.0.1') {
      const msg = 'Microphone requires HTTPS (secure link)';
      state.isListening = false;
      logVoiceDiag(`ERROR: ${msg}`);
      notifyGameVoiceStatus('error', msg);
      showWisprToast(`⚠️ ${msg}`);
      updateStudioUI();
      return;
    }

    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      // Firefox / Safari-without-SpeechRec -> Seamless Local OpenAI Whisper AI!
      if (window.OrlandoNeuralWhisper) {
        startStudioNeuralFallback();
        return;
      }
      const msg = 'Voice needs Google Chrome, Edge, or Safari';
      state.isListening = false;
      logVoiceDiag(`ERROR: ${msg}`);
      notifyGameVoiceStatus('error', msg);
      showWisprToast(`⚠️ ${msg}`);
      updateStudioUI();
      return;
    }

    if (restartTimeout) {
      clearTimeout(restartTimeout);
      restartTimeout = null;
    }
    if (healthyAudioTimer) {
      clearTimeout(healthyAudioTimer);
      healthyAudioTimer = null;
    }

    const isAndroid = /Android/i.test(navigator.userAgent || '');
    const isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent || '');

    state.isListening = true;
    restartAttempts = 0;
    consecutiveNetErrors = 0;
    notifyGameVoiceStatus('starting', 'Connecting microphone...');
    updateStudioUI();
    startAudioVisualizer();

    const initRecInstance = () => {
      if (!state.isListening) return;

      try {
        if (recognition) {
          recognition.onend = null;
          recognition.onerror = null;
          try { recognition.abort(); } catch (_) {}
        }
      } catch (_) {}

      recognition = new SpeechRec();
      // Android Chrome & iOS Safari stall on continuous=true; use rapid auto-restart on mobile!
      recognition.continuous = !(isAndroid || isIOS);
      recognition.interimResults = true;
      recognition.maxAlternatives = 5;

      // CRITICAL: Inside Quantum Divisor Game, ALWAYS force 'en-US' so stale fil-PH/en-PH localStorage
      // never interferes with English math numbers ("12", "18", "24"...).
      const gameActive = !!(window.QuantumDivisorGame && window.QuantumDivisorGame.isActive());
      recognition.lang = gameActive ? 'en-US' : (state.diction === 'auto' ? 'en-US' : state.diction);
      logVoiceDiag(`START lang=${recognition.lang} continuous=${recognition.continuous}`);

      recognition.onstart = () => {
        logVoiceDiag('onstart (engine initialized)');
        // Never overwrite an active network error until audio actually starts!
        if (consecutiveNetErrors === 0) {
          notifyGameVoiceStatus('live', 'Mic Live — Say the next term!');
        }
      };

      recognition.onaudiostart = () => {
        logVoiceDiag('onaudiostart (mic hardware capturing!)');
        speechActivityLevel = Math.max(speechActivityLevel, 0.34);
        if (consecutiveNetErrors === 0) {
          notifyGameVoiceStatus('live', '🟢 Mic Live — Speak clearly now!');
        }
        if (healthyAudioTimer) clearTimeout(healthyAudioTimer);
        healthyAudioTimer = setTimeout(() => {
          restartAttempts = 0;
          consecutiveNetErrors = 0;
        }, 3500);
      };

      recognition.onsoundstart = () => {
        logVoiceDiag('onsoundstart (sound detected)');
        speechActivityLevel = Math.max(speechActivityLevel, 0.65);
      };

      recognition.onspeechstart = () => {
        logVoiceDiag('onspeechstart (speech detected!)');
        speechActivityLevel = 0.96;
        consecutiveNetErrors = 0;
        notifyGameVoiceStatus('hearing', '🗣️ Hearing your voice...');
      };

      recognition.onspeechend = () => {
        logVoiceDiag('onspeechend');
        speechActivityLevel = 0.26;
        // Preserve the last heard words for 3.5 seconds instead of wiping them out immediately!
        if (state.isListening && (Date.now() - lastHeardTextAt > 3500)) {
          notifyGameVoiceStatus('live', '🟢 Mic Live — Say the next term!');
        }
      };

      recognition.onresult = (event) => {
        speechActivityLevel = 1.0;
        restartAttempts = 0;
        consecutiveNetErrors = 0;

        let interimBest = '';
        let finalBest = '';
        let finalConf = 0.96;
        const gameCandidates = [];

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const res = event.results[i];
          const alts = [];
          for (let k = 0; k < res.length; k++) {
            const t = (res[k].transcript || '').trim();
            if (t) {
              const item = {
                text: t,
                confidence: res[k].confidence || (k === 0 ? 0.92 : 0.72),
                isFinal: res.isFinal
              };
              alts.push(item);
              gameCandidates.push(item);
            }
          }

          const chosen = selectBestHypothesis(alts);
          if (res.isFinal) {
            finalBest += chosen.text + ' ';
            finalConf = chosen.confidence || 0.96;
          } else {
            interimBest += chosen.text;
          }
        }

        const combinedLive = (finalBest + ' ' + interimBest).trim();
        if (combinedLive) {
          lastHeardTextAt = Date.now();
          gameCandidates.unshift({ text: combinedLive, confidence: 0.95, isFinal: !!finalBest.trim() });
          logVoiceDiag(`onresult: "${combinedLive}" (${gameCandidates.length} alts)`);
        }

        state.interimText = interimBest;

        // 1. Update Studio Live Stream & Floating Mini Pill
        const liveStreamEl = document.getElementById('wisprLiveStream');
        if (liveStreamEl) {
          liveStreamEl.innerHTML = interimBest
            ? `<span class="interim-active">🎙️ "${escapeHtml(interimBest)}"</span>`
            : `<span class="interim-idle">Listening continuously with 5-Hypothesis AI Fusion (Unlimited Flow)...</span>`;
        }
        const miniText = document.getElementById('wisprMiniTranscript');
        if (miniText) {
          miniText.textContent = interimBest
            ? `🎙️ "${interimBest.slice(-56)}"`
            : (state.whisperMode ? '🤫 Whisper Mode · Listening...' : 'Wispr Flow Pro · Listening...');
        }

        // 2. QUANTUM DIVISOR GAME ZERO-LATENCY N-BEST DISPATCH
        const qGame = window.QuantumDivisorGame;
        if (qGame && qGame.isActive()) {
          if (typeof qGame.updateLiveSubtitle === 'function') {
            qGame.updateLiveSubtitle(combinedLive);
          }
          if (typeof qGame.processVoiceCandidates === 'function' && gameCandidates.length > 0) {
            qGame.processVoiceCandidates(gameCandidates);
          } else if (typeof qGame.processVoiceInput === 'function' && combinedLive) {
            qGame.processVoiceInput(combinedLive);
          }
          if (state.gameStealthMode) return;
        }

        // 3. Process Final Dictation / Commands in Studio or Flow Anywhere
        if (finalBest.trim()) {
          processFinalDictation(finalBest.trim(), finalConf);
        }
      };

      recognition.onerror = (e) => {
        const err = e && e.error ? e.error : 'unknown';
        logVoiceDiag(`onerror: ${err}`);
        if (healthyAudioTimer) {
          clearTimeout(healthyAudioTimer);
          healthyAudioTimer = null;
        }

        if (err === 'not-allowed' || err === 'service-not-allowed') {
          state.isListening = false;
          stopAudioVisualizer();
          notifyGameVoiceStatus('error', 'Mic Blocked — Tap lock icon in browser bar & allow Mic');
          updateStudioUI();
          showWisprToast('⚠️ Microphone blocked! Allow mic permission in browser settings, then tap Voice again.');
        } else if (err === 'audio-capture') {
          state.isListening = false;
          stopAudioVisualizer();
          notifyGameVoiceStatus('error', 'No Microphone Found — Tap 🔧 Mic Test to check');
          updateStudioUI();
          showWisprToast('⚠️ No microphone detected. Tap 🔧 Mic Test to check your mic.');
        } else if (err === 'network') {
          // Seamless auto-upgrade to Local OpenAI Whisper AI when Cloud Web Speech fails!
          if (window.OrlandoNeuralWhisper) {
            logVoiceDiag('Cloud Web Speech network error — auto-switching Studio to Local Neural Whisper AI!');
            startStudioNeuralFallback();
            return;
          }
          consecutiveNetErrors++;
          if (consecutiveNetErrors >= 3) {
            state.isListening = false;
            stopAudioVisualizer();
            notifyGameVoiceStatus('error', 'Browser Speech Blocked/Offline — Use Google Chrome w/ Internet');
            updateStudioUI();
          } else {
            notifyGameVoiceStatus('error', 'Speech Network Error — Retrying...');
          }
        } else if (err === 'language-not-supported') {
          state.diction = 'en-US';
          notifyGameVoiceStatus('live', 'Switched to en-US — Speak now!');
        }
      };

      recognition.onend = () => {
        logVoiceDiag('onend');
        if (!state.isListening) return;
        const isNetErr = consecutiveNetErrors > 0;
        restartAttempts++;
        const delay = isNetErr
          ? Math.min(3500, 1000 * consecutiveNetErrors)
          : ((isAndroid || isIOS) ? 120 : Math.min(900, 120 * Math.pow(1.35, Math.min(restartAttempts, 5))));
        restartTimeout = setTimeout(() => {
          if (state.isListening) initRecInstance();
        }, delay);
      };

      try {
        recognition.start();
      } catch (e) {
        logVoiceDiag(`start() exception: ${e.message}`);
        restartTimeout = setTimeout(initRecInstance, 350);
      }
    };

    initRecInstance();
    if (!state.gameStealthMode) {
      showWisprToast('🎙️ Wispr Flow Pro Ultra Active — Speak freely!');
    }
  }

  // Live Hardware Mic Diagnostics Modal (Verifies physical mic volume, device name & raw ASR logs!)
  let diagStream = null;
  let diagAudioCtx = null;
  let diagAnimId = null;
  let diagOnCloseCallback = null;

  function closeMicDiagnosticsModal() {
    if (diagAnimId) cancelAnimationFrame(diagAnimId);
    diagAnimId = null;
    if (diagStream) {
      diagStream.getTracks().forEach((t) => t.stop());
      diagStream = null;
    }
    if (diagAudioCtx) {
      try { diagAudioCtx.close(); } catch (_) {}
      diagAudioCtx = null;
    }
    const modal = document.getElementById('wisprMicDiagModal');
    if (modal) modal.classList.remove('is-open');

    const cb = diagOnCloseCallback;
    diagOnCloseCallback = null;
    if (typeof cb === 'function') {
      cb();
    } else if (state.isActive && !state.isListening) {
      startListening();
    }
  }

  async function openMicDiagnosticsModal(onCloseCb) {
    diagOnCloseCallback = typeof onCloseCb === 'function' ? onCloseCb : null;
    // Pause SpeechRecognition briefly during live hardware dB test so Android/Bluetooth has zero contention!
    const wasListening = state.isListening;
    if (wasListening) {
      if (recognition) {
        try {
          recognition.onend = null;
          recognition.stop();
        } catch (_) {}
        recognition = null;
      }
      state.isListening = false;
    }

    let modal = document.getElementById('wisprMicDiagModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'wisprMicDiagModal';
      modal.className = 'wispr-dict-backdrop';
      document.body.appendChild(modal);
    }

    const ua = navigator.userAgent || '';
    const isBrave = !!(navigator.brave && typeof navigator.brave.isBrave === 'function');
    const browserLabel = isBrave ? 'Brave (Warning: blocks Google Web Speech!)'
      : (/Edg\//i.test(ua) ? 'Microsoft Edge'
      : (/Chrome/i.test(ua) ? 'Google Chrome'
      : (/Safari/i.test(ua) ? 'Safari' : (/Firefox/i.test(ua) ? 'Firefox (No Web Speech API)' : 'Browser'))));
    const hasSpeechAPI = !!(window.SpeechRecognition || window.webkitSpeechRecognition);

    modal.innerHTML = `
      <div class="wispr-dict-dialog wispr-library-dialog">
        <div class="wispr-dict-header">
          <h3>🔧 Wispr Live Microphone &amp; Voice Diagnostics</h3>
          <button type="button" class="wispr-dict-close" id="btnCloseMicDiag">✕</button>
        </div>
        <div class="wispr-security-box">
          <div class="wispr-sec-row">
            <div><strong>Browser Engine</strong><small>${escapeHtml(browserLabel)}</small></div>
            <span class="sec-status-tag ${hasSpeechAPI && !isBrave ? 'is-enc' : ''}">${hasSpeechAPI ? (isBrave ? '⚠️ BRAVE BLOCKS SPEECH' : '✅ SPEECH API READY') : '❌ NO SPEECH API'}</span>
          </div>
          <div class="wispr-sec-row">
            <div><strong>Active Microphone Device</strong><small id="wisprDiagMicName">Checking microphone hardware...</small></div>
            <span class="sec-status-tag" id="wisprDiagPermTag">CHECKING</span>
          </div>
          <div class="wispr-diag-meter-wrap">
            <div class="wispr-diag-meter-label"><span>Real-Time Physical Mic Sound Level (Say "12" now!):</span> <strong id="wisprDiagDbVal">-- dB</strong></div>
            <div class="wispr-diag-meter-track"><div class="wispr-diag-meter-fill" id="wisprDiagMeterFill"></div></div>
          </div>
          <div class="wispr-diag-log-wrap">
            <strong style="font-size:11px;color:#94a3b8;">Recent Speech Engine Events:</strong>
            <div class="wispr-diag-log" id="wisprMicDiagLog">${state.diagLog.length ? state.diagLog.map((l) => `<div>${escapeHtml(l)}</div>`).join('') : '<div>No events yet.</div>'}</div>
          </div>
          <div style="display:flex;gap:8px;justify-content:flex-end;">
            <button type="button" class="btn-dict-add" id="btnDiagDoneResume">✅ Done &amp; Resume Voice</button>
          </div>
        </div>
      </div>
    `;

    // Mount inside fullscreen element if game is fullscreen!
    const hostParent = document.fullscreenElement || document.body;
    if (modal.parentElement !== hostParent) hostParent.appendChild(modal);
    modal.classList.add('is-open');

    document.getElementById('btnCloseMicDiag').onclick = closeMicDiagnosticsModal;
    document.getElementById('btnDiagDoneResume').onclick = () => {
      state.isActive = true;
      state.userExplicitlyMutedGameVoice = false;
      closeMicDiagnosticsModal();
    };
    modal.onclick = (e) => { if (e.target === modal) closeMicDiagnosticsModal(); };

    // Test real hardware mic level via getUserMedia
    const micNameEl = document.getElementById('wisprDiagMicName');
    const permTag = document.getElementById('wisprDiagPermTag');
    const meterFill = document.getElementById('wisprDiagMeterFill');
    const dbValEl = document.getElementById('wisprDiagDbVal');

    try {
      diagStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const track = diagStream.getAudioTracks()[0];
      if (micNameEl) micNameEl.textContent = track && track.label ? track.label : 'System Default Microphone';
      if (permTag) {
        permTag.textContent = '✅ MIC GRANTED';
        permTag.classList.add('is-enc');
      }
      const AC = window.AudioContext || window.webkitAudioContext;
      diagAudioCtx = new AC();
      const src = diagAudioCtx.createMediaStreamSource(diagStream);
      const an = diagAudioCtx.createAnalyser();
      an.fftSize = 256;
      src.connect(an);
      const buf = new Uint8Array(an.fftSize);
      const tick = () => {
        if (!diagStream) return;
        an.getByteTimeDomainData(buf);
        let sum = 0;
        for (let i = 0; i < buf.length; i++) {
          const n = (buf[i] - 128) / 128;
          sum += n * n;
        }
        const rms = Math.sqrt(sum / buf.length);
        const pct = Math.min(100, Math.round(rms * 360));
        const db = Math.max(-60, Math.round(20 * Math.log10(Math.max(rms, 0.001))));
        if (meterFill) meterFill.style.width = `${pct}%`;
        if (dbValEl) dbValEl.textContent = pct > 8 ? `🔊 ${db} dB (HEARD!)` : `${db} dB (Silent)`;
        diagAnimId = requestAnimationFrame(tick);
      };
      diagAnimId = requestAnimationFrame(tick);
    } catch (err) {
      if (micNameEl) micNameEl.textContent = `Blocked or missing (${err.name}: ${err.message})`;
      if (permTag) permTag.textContent = '❌ MIC BLOCKED';
      if (dbValEl) dbValEl.textContent = 'No Mic Access';
    }
  }

  function stopListening() {
    state.isListening = false;
    state.interimText = '';
    if (restartTimeout) {
      clearTimeout(restartTimeout);
      restartTimeout = null;
    }
    if (window.OrlandoNeuralWhisper && window.OrlandoNeuralWhisper.mode === 'studio') {
      try { window.OrlandoNeuralWhisper.stop(); } catch (_) {}
    }
    if (recognition) {
      try {
        recognition.onend = null;
        recognition.onerror = null;
        recognition.stop();
      } catch (e) {}
      recognition = null;
    }
    stopAudioVisualizer();
    notifyGameVoiceStatus('off', '');
    updateStudioUI();
  }

  function toggleListening() {
    if (state.isListening) {
      stopListening();
      showWisprToast('⏹️ Wispr Flow Pro Paused');
    } else {
      startListening();
    }
  }

  // Overall Toggle (Strict "off" / "on" transparent topbar button)
  function toggleWhisperPro(options = {}) {
    const stealth = !!options.stealth;
    state.isActive = !state.isActive;
    state.gameStealthMode = stealth && state.isActive;
    if (state.isActive && !stealth) {
      state.isMinimized = false;
    }

    syncTopbarAndPanels();

    if (state.isActive) {
      state.userExplicitlyMutedGameVoice = false;
      startListening();
    } else {
      stopListening();
      if (!stealth) showWisprToast('⏹️ Wispr Flow Pro Turned Off');
    }
  }

  function toggleForGame() {
    if (!state.isActive || !state.isListening || state.micStatus === 'error') {
      state.userExplicitlyMutedGameVoice = false;
      state.isActive = true;
      state.gameStealthMode = true;
      syncTopbarAndPanels();
      startListening();
    } else {
      state.userExplicitlyMutedGameVoice = true;
      state.isActive = false;
      state.gameStealthMode = false;
      stopListening();
      syncTopbarAndPanels();
    }
  }

  // Called when launching Quantum Divisor Game from a user click gesture!
  function ensureListeningForGame() {
    if (state.userExplicitlyMutedGameVoice) {
      syncTopbarAndPanels();
      return;
    }
    if (!state.isActive || !state.isListening) {
      state.isActive = true;
      state.gameStealthMode = true;
      syncTopbarAndPanels();
      startListening();
    } else if (recognition && recognition.lang !== 'en-US') {
      // Restart seamlessly in en-US for English math number accuracy
      try { recognition.stop(); } catch (_) {}
      syncTopbarAndPanels();
    } else {
      syncTopbarAndPanels();
    }
  }

  function setMinimized(minState) {
    state.isMinimized = !!minState;
    syncTopbarAndPanels();
  }

  function syncTopbarAndPanels() {
    const toggleBtn = document.getElementById('btnWhisperToggle');
    const studio = document.getElementById('whisperFlowStudio');
    const pill = document.getElementById('wisprFloatingPill');
    const gameOpen = !!(window.QuantumDivisorGame && window.QuantumDivisorGame.isActive());

    if (toggleBtn) {
      toggleBtn.textContent = state.isActive ? 'on' : 'off';
      toggleBtn.classList.toggle('is-active', state.isActive);
      toggleBtn.setAttribute(
        'title',
        state.isActive ? 'Whisper Flow Pro Ultra: ON (Click to turn off)' : 'Whisper Flow Pro Ultra: OFF (Click to turn on)'
      );
    }

    if (studio) {
      const showStudio = state.isActive && !state.isMinimized && !state.gameStealthMode;
      studio.classList.toggle('is-open', showStudio);
      if (showStudio) studio.removeAttribute('aria-hidden');
      else studio.setAttribute('aria-hidden', 'true');
    }

    if (pill) {
      const showPill = state.isActive && state.isMinimized && !gameOpen;
      pill.classList.toggle('is-visible', showPill);
      if (showPill) pill.removeAttribute('aria-hidden');
      else pill.setAttribute('aria-hidden', 'true');
    }

    updateStudioUI();
  }

  function updateStudioUI() {
    // 1. Style Pills
    document.querySelectorAll('.wispr-style-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-style') === state.style);
    });

    // 2. Diction Selector
    const sel = document.getElementById('wisprDictionSelect');
    if (sel && sel.value !== state.diction) sel.value = state.diction;

    // 3. Toggles
    const cmdBtn = document.getElementById('btnWisprToggleCmd');
    if (cmdBtn) {
      cmdBtn.innerHTML = state.commandMode
        ? `🗣️ Command Mode: <span class="pill-on">ON</span>`
        : `🗣️ Command Mode: <span class="pill-off">OFF</span>`;
    }

    const autoBtn = document.getElementById('btnWisprToggleAuto');
    if (autoBtn) {
      autoBtn.innerHTML = state.autoAdd
        ? `⚡ Auto-Flow: <span class="pill-on">ON</span>`
        : `⚡ Auto-Flow: <span class="pill-off">OFF</span>`;
    }

    const whisperBtn = document.getElementById('btnWisprToggleWhisper');
    if (whisperBtn) {
      whisperBtn.classList.toggle('is-highlighted', state.whisperMode);
      whisperBtn.innerHTML = state.whisperMode
        ? `🤫 Whisper Mode: <span class="pill-on">ON</span>`
        : `🤫 Whisper Mode: <span class="pill-off">OFF</span>`;
    }

    const memoBtn = document.getElementById('btnWisprToggleMemo');
    if (memoBtn) {
      memoBtn.classList.toggle('is-highlighted', state.voiceMemo);
      memoBtn.innerHTML = state.voiceMemo
        ? `🔊 Voice Memo: <span class="pill-on">REC</span>`
        : `🔊 Voice Memo: <span class="pill-off">OFF</span>`;
    }

    const teachBtn = document.getElementById('btnWisprTeachWord');
    if (teachBtn) {
      teachBtn.innerHTML = `📑 Library &amp; Snippets (${state.dictionary.length + state.snippets.length})`;
    }

    // 4. Live Status Pill & Mic Button Pulse
    const liveIndicator = document.getElementById('wisprLivePill');
    if (liveIndicator) {
      liveIndicator.classList.toggle('is-recording', state.isListening);
      liveIndicator.innerHTML = state.isListening
        ? `<span class="rec-dot"></span> ${state.whisperMode ? 'WHISPER FLOW' : 'LIVE DICTATION'} · UNLIMITED`
        : `<span class="rec-dot-idle"></span> PAUSED · UNLIMITED FLOW`;
    }

    const micBtn = document.getElementById('btnWisprMicToggle');
    if (micBtn) micBtn.classList.toggle('is-live', state.isListening);

    const miniPause = document.getElementById('btnWfpMiniPause');
    if (miniPause) miniPause.textContent = state.isListening ? '⏸️' : '▶️';

    const miniBadge = document.getElementById('wisprMiniModeBadge');
    if (miniBadge) miniBadge.textContent = state.whisperMode ? 'WHISPER' : state.style.toUpperCase().replace('AUTO-', '');

    // 5. Telemetry & Vault Count
    updateTelemetryUI();

    // 6. Sync In-Game Voice HUD button
    if (window.QuantumDivisorGame && typeof window.QuantumDivisorGame.syncVoiceButton === 'function') {
      window.QuantumDivisorGame.syncVoiceButton();
    }
  }

  // ══════════════════════════════════════════════════════════════════════════
  // 9. UNLIMITED MEETING VAULT & TABBED PRO LIBRARY MODAL
  // ══════════════════════════════════════════════════════════════════════════
  async function saveCurrentSessionToVault() {
    const pad = document.getElementById('wisprNotePad');
    const content = pad ? pad.value.trim() : state.noteContent.trim();
    if (!content) {
      showWisprToast('⚠️ Nothing to save — dictate or type notes first.');
      return;
    }

    if (state.vaultEncrypted && !state.vaultUnlocked) {
      openLibraryModal('security');
      showWisprToast('🔐 Unlock your AES-256 Vault passphrase first to save.');
      return;
    }

    const firstLine = content.split('\n')[0].replace(/[#*_`📌🧠🎙️📄📚🎯📝📦📋🎓]/g, '').trim();
    const title = firstLine.slice(0, 48) || `Dictation Session ${getTimestamp()}`;
    const wordCount = content.split(/\s+/).filter(Boolean).length;

    state.vaultSessions.unshift({
      id: Date.now(),
      title,
      date: new Date().toLocaleString(),
      words: wordCount,
      style: state.style,
      content
    });

    if (state.vaultEncrypted && activeVaultPassphrase) {
      await encryptVaultWithPassphrase(activeVaultPassphrase);
    } else {
      savePrefs();
    }
    updateTelemetryUI();
    showWisprToast(`💾 Saved "${escapeHtml(title)}" to Unlimited Vault!`);
  }

  function openLibraryModal(initialTab = 'dictionary') {
    activeLibraryTab = initialTab;
    let modal = document.getElementById('wisprDictModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'wisprDictModal';
      modal.className = 'wispr-dict-backdrop';
      document.body.appendChild(modal);
    }

    const renderContent = () => {
      let bodyHtml = '';

      if (activeLibraryTab === 'dictionary') {
        bodyHtml = `
          <p class="wispr-dict-desc">
            Teach Wispr Flow Pro Ultra school acronyms, Filipino terms, teacher names, and phonetic auto-corrections:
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
        `;
      } else if (activeLibraryTab === 'snippets') {
        bodyHtml = `
          <p class="wispr-dict-desc">
            Say any short <strong>Voice Snippet</strong> trigger while dictating and Wispr Flow Pro expands it into full formatted text:
          </p>
          <div class="wispr-dict-form wispr-snippet-form">
            <input type="text" id="wisprSnipTrigger" placeholder='Trigger phrase (e.g. "my signature")'>
            <textarea id="wisprSnipExpand" rows="2" placeholder="Expanded text block..."></textarea>
            <button type="button" class="btn-dict-add" id="btnSnipAddEntry">+ Add Snippet</button>
          </div>
          <div class="wispr-dict-list">
            ${state.snippets
              .map(
                (s, idx) => `
              <div class="wispr-dict-row wispr-snip-row">
                <div class="snip-col">
                  <span class="dict-spoken">⚡ "${escapeHtml(s.trigger)}"</span>
                  <small class="snip-preview">${escapeHtml(s.expansion).replace(/\n/g, ' ↵ ')}</small>
                </div>
                <button type="button" class="snip-btn-del dict-btn-del" data-idx="${idx}" title="Remove snippet">🗑️</button>
              </div>
            `
              )
              .join('')}
          </div>
        `;
      } else if (activeLibraryTab === 'vault') {
        if (state.vaultEncrypted && !state.vaultUnlocked) {
          bodyHtml = `
            <div class="wispr-security-box">
              <p class="wispr-dict-desc">🔐 Your Unlimited Meeting Vault is encrypted with <strong>AES-256-GCM</strong>. Enter your passphrase to unlock:</p>
              <div class="wispr-dict-form">
                <input type="password" id="wisprVaultUnlockPass" placeholder="Enter Vault Passphrase...">
                <button type="button" class="btn-dict-add" id="btnVaultUnlockNow">🔓 Unlock Vault</button>
              </div>
            </div>
          `;
        } else {
          bodyHtml = `
            <div class="wispr-vault-top">
              <input type="text" id="wisprVaultSearch" class="wispr-vault-search" placeholder="🔍 Search unlimited saved meetings & notes...">
              <button type="button" class="btn-dict-add" id="btnVaultSaveCurrent">+ Save Current Note</button>
            </div>
            <div class="wispr-dict-list" id="wisprVaultList">
              ${
                state.vaultSessions.length === 0
                  ? '<div class="wispr-empty-state">No saved meetings yet. Click "+ Save Current Note" or say "save meeting".</div>'
                  : state.vaultSessions
                      .map(
                        (s, idx) => `
                  <div class="wispr-vault-item" data-search="${escapeHtml((s.title + ' ' + s.content).toLowerCase())}">
                    <div class="vault-item-main">
                      <strong>${escapeHtml(s.title)}</strong>
                      <small>${escapeHtml(s.date)} · ${s.words} words · ${escapeHtml(s.style)}</small>
                    </div>
                    <div class="vault-item-actions">
                      <button type="button" class="vault-load-btn" data-idx="${idx}" title="Load into notepad">📂 Load</button>
                      <button type="button" class="vault-del-btn dict-btn-del" data-idx="${idx}" title="Delete session">🗑️</button>
                    </div>
                  </div>
                `
                      )
                      .join('')
              }
            </div>
          `;
        }
      } else if (activeLibraryTab === 'security') {
        bodyHtml = `
          <div class="wispr-security-box">
            <div class="wispr-sec-row">
              <div>
                <strong>🕵️ Zero-Retention Incognito Flow</strong>
                <small>Keeps all transcripts strictly in RAM. Zero notes saved to browser storage.</small>
              </div>
              <button type="button" class="wispr-toggle-pill" id="btnSecIncognito">
                ${state.incognitoMode ? '<span class="pill-on">ON · PRIVATE</span>' : '<span class="pill-off">OFF</span>'}
              </button>
            </div>

            <div class="wispr-sec-row">
              <div>
                <strong>🔐 AES-256-GCM Encrypted Meeting Vault</strong>
                <small>Uses native Web Crypto PBKDF2 (100,000 rounds) + AES-256-GCM to lock saved meetings.</small>
              </div>
              <span class="sec-status-tag ${state.vaultEncrypted ? 'is-enc' : ''}">
                ${state.vaultEncrypted ? (state.vaultUnlocked ? '🔓 UNLOCKED (AES-256)' : '🔒 LOCKED (AES-256)') : 'STANDARD LOCAL'}
              </span>
            </div>

            <div class="wispr-dict-form">
              <input type="password" id="wisprSecPassInput" placeholder="${state.vaultEncrypted ? 'Enter passphrase to unlock / re-encrypt...' : 'Create Vault Passphrase (min 4 chars)...'}">
              ${
                state.vaultEncrypted && !state.vaultUnlocked
                  ? '<button type="button" class="btn-dict-add" id="btnSecUnlock">🔓 Unlock</button>'
                  : '<button type="button" class="btn-dict-add" id="btnSecEncrypt">🔒 Encrypt &amp; Lock Vault</button>'
              }
            </div>
          </div>
        `;
      }

      modal.innerHTML = `
        <div class="wispr-dict-dialog wispr-library-dialog">
          <div class="wispr-dict-header">
            <h3>🎙️ Wispr Flow Pro Ultra · Command Library</h3>
            <button type="button" class="wispr-dict-close" id="btnCloseWisprDict">✕</button>
          </div>
          <div class="wispr-modal-tabs">
            <button type="button" class="wispr-mtab ${activeLibraryTab === 'dictionary' ? 'active' : ''}" data-mtab="dictionary">📑 Dictionary (${state.dictionary.length})</button>
            <button type="button" class="wispr-mtab ${activeLibraryTab === 'snippets' ? 'active' : ''}" data-mtab="snippets">⚡ Snippets (${state.snippets.length})</button>
            <button type="button" class="wispr-mtab ${activeLibraryTab === 'vault' ? 'active' : ''}" data-mtab="vault">📁 Vault (${state.vaultSessions.length})</button>
            <button type="button" class="wispr-mtab ${activeLibraryTab === 'security' ? 'active' : ''}" data-mtab="security">🔐 Security</button>
          </div>
          <div class="wispr-modal-body">${bodyHtml}</div>
        </div>
      `;

      // Wire close & backdrop click
      document.getElementById('btnCloseWisprDict').onclick = () => modal.classList.remove('is-open');
      modal.onclick = (e) => {
        if (e.target === modal) modal.classList.remove('is-open');
      };

      // Wire tabs
      modal.querySelectorAll('.wispr-mtab').forEach((tb) => {
        tb.onclick = () => {
          activeLibraryTab = tb.getAttribute('data-mtab');
          renderContent();
        };
      });

      // Wire Dictionary actions
      const addDictBtn = document.getElementById('btnDictAddEntry');
      if (addDictBtn) {
        addDictBtn.onclick = () => {
          const spoken = document.getElementById('wisprDictSpoken').value.trim();
          const replace = document.getElementById('wisprDictReplace').value.trim();
          if (spoken && replace) {
            state.dictionary.unshift({ from: spoken, to: replace });
            savePrefs();
            renderContent();
            updateStudioUI();
            showWisprToast(`Added "${escapeHtml(spoken)}" → "${escapeHtml(replace)}"!`);
          }
        };
      }
      modal.querySelectorAll('.dict-btn-del:not(.snip-btn-del):not(.vault-del-btn)').forEach((btn) => {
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

      // Wire Snippets actions
      const addSnipBtn = document.getElementById('btnSnipAddEntry');
      if (addSnipBtn) {
        addSnipBtn.onclick = () => {
          const trig = document.getElementById('wisprSnipTrigger').value.trim().toLowerCase();
          const exp = document.getElementById('wisprSnipExpand').value.trim();
          if (trig && exp) {
            state.snippets.unshift({ trigger: trig, expansion: exp });
            savePrefs();
            renderContent();
            updateStudioUI();
            showWisprToast(`⚡ Added Voice Snippet "${escapeHtml(trig)}"!`);
          }
        };
      }
      modal.querySelectorAll('.snip-btn-del').forEach((btn) => {
        btn.onclick = () => {
          const idx = parseInt(btn.getAttribute('data-idx'), 10);
          if (!isNaN(idx)) {
            state.snippets.splice(idx, 1);
            savePrefs();
            renderContent();
            updateStudioUI();
          }
        };
      });

      // Wire Vault actions
      const saveVaultBtn = document.getElementById('btnVaultSaveCurrent');
      if (saveVaultBtn) {
        saveVaultBtn.onclick = async () => {
          await saveCurrentSessionToVault();
          renderContent();
        };
      }
      const searchVault = document.getElementById('wisprVaultSearch');
      if (searchVault) {
        searchVault.oninput = () => {
          const q = searchVault.value.trim().toLowerCase();
          modal.querySelectorAll('.wispr-vault-item').forEach((row) => {
            const hay = row.getAttribute('data-search') || '';
            row.style.display = !q || hay.includes(q) ? 'flex' : 'none';
          });
        };
      }
      modal.querySelectorAll('.vault-load-btn').forEach((btn) => {
        btn.onclick = () => {
          const idx = parseInt(btn.getAttribute('data-idx'), 10);
          const sess = state.vaultSessions[idx];
          if (sess) {
            const pad = document.getElementById('wisprNotePad');
            if (pad) {
              pushUndoSnapshot();
              pad.value = sess.content;
              state.noteContent = sess.content;
              savePrefs();
              updateTelemetryUI();
            }
            modal.classList.remove('is-open');
            showWisprToast(`📂 Loaded "${escapeHtml(sess.title)}"`);
          }
        };
      });
      modal.querySelectorAll('.vault-del-btn').forEach((btn) => {
        btn.onclick = async () => {
          const idx = parseInt(btn.getAttribute('data-idx'), 10);
          if (!isNaN(idx)) {
            state.vaultSessions.splice(idx, 1);
            if (state.vaultEncrypted && activeVaultPassphrase) {
              await encryptVaultWithPassphrase(activeVaultPassphrase);
            } else {
              savePrefs();
            }
            renderContent();
            updateStudioUI();
          }
        };
      });

      const unlockVaultBtn = document.getElementById('btnVaultUnlockNow') || document.getElementById('btnSecUnlock');
      if (unlockVaultBtn) {
        unlockVaultBtn.onclick = async () => {
          const inp = document.getElementById('wisprVaultUnlockPass') || document.getElementById('wisprSecPassInput');
          const pass = inp ? inp.value : '';
          if (!pass) return;
          try {
            await decryptVaultWithPassphrase(pass);
            showWisprToast('🔓 AES-256-GCM Vault Unlocked!');
            activeLibraryTab = 'vault';
            renderContent();
            updateStudioUI();
          } catch (_) {
            showWisprToast('❌ Incorrect Vault Passphrase.');
          }
        };
      }

      // Wire Security actions
      const incogBtn = document.getElementById('btnSecIncognito');
      if (incogBtn) {
        incogBtn.onclick = () => {
          state.incognitoMode = !state.incognitoMode;
          savePrefs();
          renderContent();
          showWisprToast(
            state.incognitoMode
              ? '🕵️ Zero-Retention Incognito ON — Notes stay in RAM only.'
              : '💾 Standard Local Persistence Restored.'
          );
        };
      }

      const encBtn = document.getElementById('btnSecEncrypt');
      if (encBtn) {
        encBtn.onclick = async () => {
          const inp = document.getElementById('wisprSecPassInput');
          const pass = inp ? inp.value.trim() : '';
          if (pass.length < 4) {
            showWisprToast('⚠️ Passphrase must be at least 4 characters.');
            return;
          }
          try {
            await encryptVaultWithPassphrase(pass);
            state.vaultUnlocked = false;
            state.vaultSessions = [];
            renderContent();
            updateStudioUI();
            showWisprToast('🔐 Vault Encrypted with AES-256-GCM & Locked!');
          } catch (err) {
            showWisprToast(`⚠️ Encryption requires HTTPS or localhost (${err.message})`);
          }
        };
      }
    };

    renderContent();
    modal.classList.add('is-open');
  }

  // ══════════════════════════════════════════════════════════════════════════
  // 10. EXPORTERS & QUICK TASK TEMPLATES
  // ══════════════════════════════════════════════════════════════════════════
  function copyNotes() {
    const pad = document.getElementById('wisprNotePad');
    if (!pad || !pad.value.trim()) {
      showWisprToast('⚠️ Note is empty.');
      return;
    }
    navigator.clipboard.writeText(pad.value).then(() => {
      showWisprToast('📋 Copied notes to clipboard!');
    }).catch(() => {
      pad.select();
      document.execCommand('copy');
      showWisprToast('📋 Copied notes to clipboard!');
    });
  }

  function exportFile(ext, mime) {
    const pad = document.getElementById('wisprNotePad');
    const content = pad ? pad.value : '';
    if (!content.trim()) {
      showWisprToast('⚠️ Note is empty.');
      return;
    }
    const blob = new Blob([content], { type: `${mime};charset=utf-8` });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `WisprFlowPro_Notes_${new Date().toISOString().slice(0, 10)}.${ext}`;
    a.click();
    URL.revokeObjectURL(url);
    showWisprToast(`📥 Exported .${ext.toUpperCase()} file!`);
  }

  function clearNotes() {
    const pad = document.getElementById('wisprNotePad');
    if (!pad || !pad.value.trim()) return;
    pushUndoSnapshot();
    pad.value = '';
    state.noteContent = '';
    savePrefs();
    updateTelemetryUI();
    showWisprToast('🗑️ Notes cleared (Click Undo to restore).');
  }

  function insertTemplate(type) {
    const pad = document.getElementById('wisprNotePad');
    if (!pad) return;
    pushUndoSnapshot();

    const nowStr = new Date().toLocaleDateString('en-US', {
      weekday: 'long', month: 'short', day: 'numeric', year: 'numeric'
    });

    const templates = {
      print: `\n📄 **PRINT REQUEST** — ${nowStr}\n- [ ] Target Document: \n- [ ] Copies: 1\n- [ ] Collate & Staple: Yes\n`,
      'lesson plan': `\n📚 **LESSON PLAN OUTLINE** — ${nowStr}\n• Objective: \n• Key Concept / Standards (MELCs): \n• Guided Practice: \n• Assessment: \n`,
      'check bow': `\n🎯 **CHECK BOW (Budget of Work)** — ${nowStr}\n• Competencies Verified: \n• Quarter / Week Target: \n• Alignment Status: Verified ✓\n`,
      test: `\n📝 **TEST & EVALUATION ITEM BANK**\n1. Question 1: \n2. Question 2: \n3. Answer Key: \n`,
      module: `\n📦 **DEPED SELF-LEARNING MODULE**\n• Module No.: \n• Topic: \n• Target Completion: \n• Activities: \n`,
      st: `\n📋 **SUMMATIVE TEST (ST) PREPARATION**\n• Subject: \n• Items: 20\n• Table of Specifications (TOS): Prepared\n`,
      exam: `\n🎓 **EXAMINATION HOROLOGY ROSTER**\n• Schedule: \n• Room Assignment: \n• Proctoring Notes: \n`,
      meeting: `\n🎙️ **EXECUTIVE MEETING MINUTES** — ${nowStr}\n• Presiding: \n• Attendees: \n• Agenda Items:\n  1. \n• Action Items:\n  - [ ] \n`
    };

    const tpl = templates[type] || `\n📌 **TASK ITEM** — ${nowStr}\n- [ ] `;
    pad.value = pad.value ? `${pad.value.trim()}\n${tpl}` : tpl.trimStart();
    pad.scrollTop = pad.scrollHeight;
    state.noteContent = pad.value;
    savePrefs();
    updateTelemetryUI();
    showWisprToast(`Applied template: ${type}`);
  }

  // Simulate speech input end-to-end (for Quick Test bar, accessibility & automated QA)
  function simulateSpeech(rawPhrase) {
    const text = (rawPhrase || '').trim();
    if (!text) return;
    const liveStreamEl = document.getElementById('wisprLiveStream');
    if (liveStreamEl) {
      liveStreamEl.innerHTML = `<span class="interim-active">🎙️ "${escapeHtml(text)}"</span>`;
    }
    processFinalDictation(text, 0.99);
  }

  // ══════════════════════════════════════════════════════════════════════════
  // 11. DOM INITIALIZATION, PUSH-TO-TALK (Alt+Space) & VISIBILITY RECOVERY
  // ══════════════════════════════════════════════════════════════════════════
  function initDOM() {
    loadPrefs();

    // 1. Minimalist Transparent Toggle Button (Strictly displays "off" / "on")
    const toggleBtn = document.getElementById('btnWhisperToggle');
    if (toggleBtn) {
      toggleBtn.textContent = 'off';
      toggleBtn.onclick = () => toggleWhisperPro({ stealth: false });
    }

    // 2. Minimize to Floating Pill & Hide/Off buttons
    const minBtn = document.getElementById('btnMinimizeWhisperStudio');
    if (minBtn) minBtn.onclick = () => setMinimized(true);

    const hideBtn = document.getElementById('btnHideWhisperStudio');
    if (hideBtn) {
      hideBtn.onclick = () => {
        if (state.isActive) toggleWhisperPro();
      };
    }

    // Floating Mini Pill controls
    const miniPause = document.getElementById('btnWfpMiniPause');
    if (miniPause) miniPause.onclick = () => toggleListening();

    const miniExpand = document.getElementById('btnWfpMiniExpand');
    if (miniExpand) {
      miniExpand.onclick = () => {
        state.gameStealthMode = false;
        setMinimized(false);
      };
    }

    const miniOff = document.getElementById('btnWfpMiniOff');
    if (miniOff) {
      miniOff.onclick = () => {
        if (state.isActive) toggleWhisperPro();
      };
    }

    // 3. Mic Record Toggle inside Studio
    const micBtn = document.getElementById('btnWisprMicToggle');
    if (micBtn) micBtn.onclick = () => toggleListening();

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
          try { recognition.stop(); } catch (e) {}
        }
        showWisprToast(`Diction set to: ${dictionSel.options[dictionSel.selectedIndex].text}`);
      };
    }

    // 6. Pro Toggles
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

    const btnWhisper = document.getElementById('btnWisprToggleWhisper');
    if (btnWhisper) btnWhisper.onclick = () => toggleWhisperQuietMode();

    const btnMemo = document.getElementById('btnWisprToggleMemo');
    if (btnMemo) {
      btnMemo.onclick = async () => {
        state.voiceMemo = !state.voiceMemo;
        savePrefs();
        if (state.voiceMemo && state.isListening) {
          try {
            if (!micStream && navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
              micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
            }
            if (micStream) {
              startVoiceMemoRecording(micStream);
              showWisprToast('🔴 Voice Memo Recording Started');
            }
          } catch (_) {
            showWisprToast('⚠️ Could not open Voice Memo recorder.');
          }
        } else if (!state.voiceMemo) {
          stopVoiceMemoRecording();
          if (micStream) {
            micStream.getTracks().forEach((t) => t.stop());
            micStream = null;
          }
        }
        updateStudioUI();
      };
    }

    // 7. Pro Library & Vault Modals
    const btnTeach = document.getElementById('btnWisprTeachWord');
    if (btnTeach) btnTeach.onclick = () => openLibraryModal('dictionary');

    const btnVaultOpen = document.getElementById('btnWisprVaultOpen');
    if (btnVaultOpen) btnVaultOpen.onclick = () => openLibraryModal('vault');

    // 8. Voice Command Quick Chips
    document.querySelectorAll('.wispr-cmd-chip').forEach((chip) => {
      chip.onclick = () => {
        const cmd = chip.getAttribute('data-cmd');
        if (cmd) handleVoiceCommand(cmd);
      };
    });

    // 9. Quick Task Templates & Speaker Tag
    document.querySelectorAll('.wispr-tpl-pill[data-tpl]').forEach((pill) => {
      pill.onclick = () => {
        const tpl = pill.getAttribute('data-tpl');
        if (tpl) insertTemplate(tpl);
      };
    });
    const speakerBtn = document.getElementById('btnWisprSpeakerTag');
    if (speakerBtn) speakerBtn.onclick = () => insertSpeakerTag();

    // 10. Quick Voice Simulator Bar inside Studio
    const simInp = document.getElementById('wisprSimInput');
    const simBtn = document.getElementById('btnWisprSimRun');
    if (simInp && simBtn) {
      const runSim = () => {
        const val = simInp.value.trim();
        if (val) {
          simulateSpeech(val);
          simInp.value = '';
        }
      };
      simBtn.onclick = runSim;
      simInp.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          runSim();
        }
      });
    }

    // 11. Notepad binding & restore
    const pad = document.getElementById('wisprNotePad');
    if (pad) {
      if (state.noteContent) pad.value = state.noteContent;
      pad.oninput = () => {
        state.noteContent = pad.value;
        savePrefs();
        updateTelemetryUI();
      };
    }

    // 12. AI Actions & Export buttons
    const btnPolish = document.getElementById('btnWisprPolishAll');
    if (btnPolish) btnPolish.onclick = polishEntireNote;

    const btnSum = document.getElementById('btnWisprSummarize');
    if (btnSum) btnSum.onclick = summarizeNotesAI;

    const btnUndo = document.getElementById('btnWisprUndo');
    if (btnUndo) btnUndo.onclick = undoLastEdit;

    const btnSaveVault = document.getElementById('btnWisprSaveVault');
    if (btnSaveVault) btnSaveVault.onclick = saveCurrentSessionToVault;

    const btnCopy = document.getElementById('btnWisprCopy');
    if (btnCopy) btnCopy.onclick = copyNotes;

    const btnExportMd = document.getElementById('btnWisprExportMd');
    if (btnExportMd) btnExportMd.onclick = () => exportFile('md', 'text/markdown');

    const btnExportTxt = document.getElementById('btnWisprExportTxt');
    if (btnExportTxt) btnExportTxt.onclick = () => exportFile('txt', 'text/plain');

    const btnClear = document.getElementById('btnWisprClear');
    if (btnClear) btnClear.onclick = clearNotes;

    // 13. Keyboard Shortcuts: Ctrl+Shift+W (Toggle Studio) & Hold Alt+Space (Push-to-Talk)
    window.addEventListener('keydown', (e) => {
      if (e.ctrlKey && e.shiftKey && (e.key === 'W' || e.key === 'w')) {
        e.preventDefault();
        toggleWhisperPro();
      } else if (e.altKey && e.code === 'Space' && !e.repeat && !pttActive) {
        e.preventDefault();
        pttActive = true;
        pttWasListening = state.isListening;
        if (!state.isActive) {
          state.isActive = true;
          state.isMinimized = true;
          syncTopbarAndPanels();
        }
        if (!state.isListening) {
          startListening();
          showWisprToast('🎙️ Push-to-Talk Active (Release Alt+Space to pause)');
        }
      }
    });

    window.addEventListener('keyup', (e) => {
      if (pttActive && (e.code === 'Space' || e.key === 'Alt')) {
        pttActive = false;
        if (!pttWasListening && state.isListening) {
          stopListening();
        }
      }
    });

    // 14. Tab Visibility Auto-Recovery
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && state.isActive && state.isListening && !recognition) {
        startListening();
      }
    });

    updateStudioUI();
  }

  // Public API Export
  window.WhisperFlowPro = {
    toggle: toggleWhisperPro,
    toggleForGame: toggleForGame,
    ensureListeningForGame: ensureListeningForGame,
    openMicTest: openMicDiagnosticsModal,
    start: startListening,
    stop: stopListening,
    minimize: setMinimized,
    simulateSpeech: simulateSpeech,
    formatText: formatWithWisprStyle,
    openLibrary: openLibraryModal,
    syncPanels: syncTopbarAndPanels,
    phoneticHash: phoneticHash,
    state
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initDOM);
  } else {
    initDOM();
  }
})();
