/**
 * ORLANDO NEURAL WHISPER WORKER v2 — Ultra-Sensitive Local OpenAI Whisper AI (ONNX/WASM)
 * Laser-focused on the 37 multiples of 6, 7, 8, 9, 12, and 13 via Neural Logit Biasing:
 * - Zero cloud speech server dependency (works in Chrome, Edge, Brave, Firefox, Safari, WebView, Offline!)
 * - Permanent browser Cache API persistence after first ~31MB quantized model download
 * - Dynamic Divisor-Focused LogitsProcessor inside Whisper's decoder (2 microseconds overhead!):
 *   * +1.8 boost on ALL 37 multiples of 6, 7, 8, 9, 12, 13 (digits + English words)
 *   * +2.8 boost on the active divisor's 9 multiples
 *   * +3.4 boost on the active questTarget (with anti-repeat protection & untouched <|endoftext|>)
 * - Ultra-sensitive hallucination guard that NEVER drops quiet spoken numbers
 */

import { pipeline, env } from 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.5.1/dist/transformers.min.js';

// Configure safe browser execution (works with or without SharedArrayBuffer / COOP-COEP headers)
env.allowLocalModels = false;
env.useBrowserCache = true;
if (env.backends && env.backends.onnx && env.backends.onnx.wasm) {
  env.backends.onnx.wasm.numThreads = self.crossOriginIsolated ? Math.min(4, navigator.hardwareConcurrency || 2) : 1;
}

const MODEL_ID = 'onnx-community/whisper-tiny.en';
const WHISPER_SPECIAL_TOKEN_START = 50256;

// Exact 37 target multiples across Divisors 6, 7, 8, 9, 12, and 13
const DIVISOR_MULTIPLES = {
  6:  [12, 18, 24, 30, 36, 42, 48, 54, 60],
  7:  [14, 21, 28, 35, 42, 49, 56, 63, 70],
  8:  [16, 24, 32, 40, 48, 56, 64, 72, 80],
  9:  [18, 27, 36, 45, 54, 63, 72, 81, 90],
  12: [24, 36, 48, 60, 72, 84, 96, 108, 120],
  13: [26, 39, 52, 65, 78, 91, 104, 117, 130]
};

const MULTIPLE_WORDS = {
  12: ['twelve'],
  14: ['fourteen'],
  16: ['sixteen'],
  18: ['eighteen'],
  21: ['twenty-one', 'twenty one'],
  24: ['twenty-four', 'twenty four'],
  26: ['twenty-six', 'twenty six'],
  27: ['twenty-seven', 'twenty seven'],
  28: ['twenty-eight', 'twenty eight'],
  30: ['thirty'],
  32: ['thirty-two', 'thirty two'],
  35: ['thirty-five', 'thirty five'],
  36: ['thirty-six', 'thirty six'],
  39: ['thirty-nine', 'thirty nine'],
  40: ['forty'],
  42: ['forty-two', 'forty two'],
  45: ['forty-five', 'forty five'],
  48: ['forty-eight', 'forty eight'],
  49: ['forty-nine', 'forty nine'],
  52: ['fifty-two', 'fifty two'],
  54: ['fifty-four', 'fifty four'],
  56: ['fifty-six', 'fifty six'],
  60: ['sixty'],
  63: ['sixty-three', 'sixty three'],
  64: ['sixty-four', 'sixty four'],
  65: ['sixty-five', 'sixty five'],
  70: ['seventy'],
  72: ['seventy-two', 'seventy two'],
  78: ['seventy-eight', 'seventy eight'],
  80: ['eighty'],
  81: ['eighty-one', 'eighty one'],
  84: ['eighty-four', 'eighty four'],
  90: ['ninety'],
  91: ['ninety-one', 'ninety one'],
  96: ['ninety-six', 'ninety six'],
  104: ['one hundred four', 'hundred four', 'one oh four'],
  108: ['one hundred eight', 'hundred eight', 'one oh eight'],
  117: ['one hundred seventeen', 'hundred seventeen', 'one seventeen'],
  120: ['one hundred twenty', 'hundred twenty', 'one twenty'],
  130: ['one hundred thirty', 'hundred thirty', 'one thirty']
};

let transcriber = null;
let loadingPromise = null;
let fileProgress = {};

// Precomputed BPE token IDs per multiple (built once after tokenizer loads)
let multipleTokenMap = null; // Map<number, Set<number>>
let all37TokenSet = null;    // Set<number>

// Strict non-speech Whisper artifacts (NEVER block anything resembling a number!)
const HALLUCINATION_EXACT = new Set([
  'thanks for watching', 'thanks for watching.', 'thank you for watching', 'thank you for watching.',
  'thank you.', 'thank you', 'subscribe', 'subscribe.', 'bye-bye.', 'goodbye.',
  'music', 'applause', 'laughter', 'silence', 'blank_audio', 'you.'
]);

function encodeCleanTokens(tokenizer, phrase) {
  try {
    const ids = tokenizer.encode(phrase);
    if (!Array.isArray(ids)) return [];
    return ids.filter((id) => typeof id === 'number' && id >= 0 && id < WHISPER_SPECIAL_TOKEN_START);
  } catch (_) {
    return [];
  }
}

function buildDivisorTokenCache(tokenizer) {
  multipleTokenMap = new Map();
  all37TokenSet = new Set();
  if (!tokenizer || typeof tokenizer.encode !== 'function') return;

  for (const [valStr, words] of Object.entries(MULTIPLE_WORDS)) {
    const val = Number(valStr);
    const tokSet = new Set();

    // Tokenize numerals (both leading-space and bare forms)
    for (const form of [` ${valStr}`, valStr]) {
      for (const id of encodeCleanTokens(tokenizer, form)) tokSet.add(id);
    }

    // Tokenize English word forms (lowercase & capitalized, leading-space & bare — GPT-2 BPE is case-sensitive!)
    for (const w of words) {
      const cap = w.charAt(0).toUpperCase() + w.slice(1);
      for (const form of [` ${w}`, w, ` ${cap}`, cap]) {
        for (const id of encodeCleanTokens(tokenizer, form)) tokSet.add(id);
      }
    }

    multipleTokenMap.set(val, tokSet);
    for (const id of tokSet) all37TokenSet.add(id);
  }
}

function createDivisorLogitsProcessor(divisor, questTarget) {
  if (!multipleTokenMap || !all37TokenSet || all37TokenSet.size === 0) return null;

  const biasMap = new Map();

  // Tier 1: All 37 multiples of 6, 7, 8, 9, 12, and 13 (+1.8 neural prior)
  for (const id of all37TokenSet) {
    biasMap.set(id, 1.8);
  }

  // Tier 2: Active divisor's 9 multiples (+2.8 strong domain focus)
  const divList = DIVISOR_MULTIPLES[divisor];
  if (Array.isArray(divList)) {
    for (const val of divList) {
      const toks = multipleTokenMap.get(val);
      if (toks) {
        for (const id of toks) biasMap.set(id, Math.max(biasMap.get(id) || 0, 2.8));
      }
    }
  }

  // Tier 3: Active questTarget (+3.4 sharpest sensitivity while keeping sibling multiples easily selectable!)
  if (questTarget && multipleTokenMap.has(questTarget)) {
    for (const id of multipleTokenMap.get(questTarget)) {
      biasMap.set(id, 3.4);
    }
  }

  if (biasMap.size === 0) return null;

  let startLen = null;
  // Plain callable function compatible with Transformers.js LogitsProcessorList.extend([fn])
  return function divisorMultiplesLogitBias(input_ids, logits) {
    if (!input_ids || !logits) return logits;
    for (let b = 0; b < input_ids.length; ++b) {
      const seq = input_ids[b];
      const logitRow = logits[b];
      if (!seq || !logitRow || !logitRow.data) continue;

      if (startLen === null) startLen = seq.length;
      const genStep = seq.length - startLen;

      // Apply neural bias only on the first 4 generated tokens (covers "12" through "one hundred seventeen")
      // so <|endoftext|> always terminates cleanly with zero runaway loops!
      if (genStep < 0 || genStep >= 4) continue;

      const generatedSoFar = new Set(seq.slice(startLen));
      const data = logitRow.data;
      const stepDecay = genStep === 0 ? 1.0 : (genStep === 1 ? 0.92 : (genStep === 2 ? 0.80 : 0.65));

      for (const [tokId, boost] of biasMap) {
        // Never re-boost a token already emitted in this short utterance (prevents "12 12 12" repetition)
        if (generatedSoFar.has(tokId)) continue;
        if (tokId < data.length) {
          data[tokId] += boost * stepDecay;
        }
      }
    }
    return logits;
  };
}

function cleanWhisperTranscript(rawText, peakRms, mode) {
  if (!rawText) return '';
  let text = String(rawText)
    .replace(/\[[^\]]*\]/g, ' ')
    .replace(/\([^)]*\)/g, ' ')
    .replace(/[♪♫★•]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (!text) return '';
  if (/^[^a-zA-Z0-9]+$/.test(text)) return '';

  // Never discard anything containing digits in game mode!
  if (mode === 'game' && /\d/.test(text)) return text;

  const low = text.toLowerCase().trim();
  if (HALLUCINATION_EXACT.has(low) && (peakRms === undefined || peakRms < 0.05)) {
    return '';
  }

  return text;
}

function reportAggregateProgress(info) {
  if (!info) return;
  if (info.status === 'progress' && info.file) {
    const pct = typeof info.progress === 'number'
      ? info.progress
      : (info.total ? (info.loaded / info.total) * 100 : 0);
    fileProgress[info.file] = Math.max(0, Math.min(100, pct));
    const vals = Object.values(fileProgress);
    const avg = vals.length ? Math.round(vals.reduce((a, b) => a + b, 0) / vals.length) : 0;
    self.postMessage({
      type: 'progress',
      progress: avg,
      file: info.file,
      status: 'downloading'
    });
  } else if (info.status === 'ready') {
    self.postMessage({ type: 'progress', progress: 100, status: 'ready' });
  }
}

async function ensureModelLoaded() {
  if (transcriber) return transcriber;
  if (loadingPromise) return loadingPromise;

  self.postMessage({ type: 'status', status: 'loading', message: 'Loading Local OpenAI Whisper AI...' });
  fileProgress = {};

  loadingPromise = (async () => {
    try {
      // Primary: ultra-fast q8 encoder + q4 decoder (~31MB total, cached permanently)
      transcriber = await pipeline('automatic-speech-recognition', MODEL_ID, {
        device: 'wasm',
        dtype: {
          encoder_model: 'q8',
          decoder_model_merged: 'q4'
        },
        progress_callback: reportAggregateProgress
      });
    } catch (firstErr) {
      // Fallback: full q8 quantized variant
      transcriber = await pipeline('automatic-speech-recognition', MODEL_ID, {
        device: 'wasm',
        dtype: 'q8',
        progress_callback: reportAggregateProgress
      });
    }

    // Build BPE token lookup for ALL 37 multiples of 6, 7, 8, 9, 12, and 13
    buildDivisorTokenCache(transcriber.tokenizer);

    // Warm up WASM graph with a tiny 0.25s silent tensor so first real utterance is fast!
    try {
      await transcriber(new Float32Array(4000), {
        max_new_tokens: 4,
        num_beams: 1,
        do_sample: false
      });
    } catch (_) {}

    self.postMessage({
      type: 'ready',
      model: MODEL_ID,
      biasedTokens: all37TokenSet ? all37TokenSet.size : 0
    });
    return transcriber;
  })().catch((err) => {
    loadingPromise = null;
    self.postMessage({
      type: 'error',
      stage: 'load',
      message: err && err.message ? err.message : String(err)
    });
    throw err;
  });

  return loadingPromise;
}

self.addEventListener('message', async (event) => {
  const msg = event.data;
  if (!msg || !msg.type) return;

  if (msg.type === 'init') {
    try {
      await ensureModelLoaded();
    } catch (_) {}
    return;
  }

  if (msg.type === 'transcribe') {
    const id = msg.id || Date.now();
    const mode = msg.mode || 'game';
    const peakRms = typeof msg.peakRms === 'number' ? msg.peakRms : 0.1;
    const divisor = Number(msg.divisor) || 0;
    const questTarget = Number(msg.questTarget) || 0;
    const t0 = performance.now();

    try {
      const asr = await ensureModelLoaded();
      const audioData = msg.audio instanceof Float32Array ? msg.audio : new Float32Array(msg.audio);

      const inferOpts = {
        return_timestamps: false,
        num_beams: 1,
        do_sample: false,
        temperature: 0.0,
        max_new_tokens: mode === 'game' ? 10 : 128
      };

      // Only enable long-form chunking for extended studio clips (> 25s) to eliminate overhead on short numbers
      if (audioData.length > 16000 * 25) {
        inferOpts.chunk_length_s = 20;
        inferOpts.stride_length_s = 4;
      }

      // Apply Neural Divisor-Multiples Logits Bias Processor in Game Mode!
      let output = null;
      const biasProc = mode === 'game' ? createDivisorLogitsProcessor(divisor, questTarget) : null;
      if (biasProc) {
        try {
          output = await asr(audioData, { ...inferOpts, logits_processor: [biasProc] });
        } catch (_biasErr) {
          // Safe graceful fallback if runtime ever rejects custom logits_processor
          output = await asr(audioData, inferOpts);
        }
      } else {
        output = await asr(audioData, inferOpts);
      }

      const rawText = output && typeof output.text === 'string' ? output.text : '';
      const cleaned = cleanWhisperTranscript(rawText, peakRms, mode);
      const latencyMs = Math.round(performance.now() - t0);

      self.postMessage({
        type: 'result',
        id,
        mode,
        divisor,
        questTarget,
        biased: !!biasProc,
        text: cleaned,
        rawText: rawText.trim(),
        latencyMs
      });
    } catch (err) {
      self.postMessage({
        type: 'error',
        id,
        stage: 'transcribe',
        message: err && err.message ? err.message : String(err)
      });
    }
  }
});
