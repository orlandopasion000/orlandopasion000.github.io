/**
 * ORLANDO NEURAL WHISPER WORKER — Real Local OpenAI Whisper AI (ONNX/WASM)
 * Runs 100% locally inside a dedicated ES Module Web Worker:
 * - Zero cloud speech server dependency (works in Chrome, Edge, Brave, Firefox, Safari, WebView, Offline!)
 * - Permanent browser Cache API persistence after first ~31MB quantized model download
 * - Ultra-fast quantized Whisper-tiny.en (q8 encoder + q4 merged decoder) with greedy decoding
 * - Zero-hallucination guard tailored for short spoken numbers & executive dictation
 */

import { pipeline, env } from 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.5.1/dist/transformers.min.js';

// Configure safe browser execution (works with or without SharedArrayBuffer / COOP-COEP headers)
env.allowLocalModels = false;
env.useBrowserCache = true;
if (env.backends && env.backends.onnx && env.backends.onnx.wasm) {
  env.backends.onnx.wasm.numThreads = self.crossOriginIsolated ? Math.min(4, navigator.hardwareConcurrency || 2) : 1;
}

const MODEL_ID = 'onnx-community/whisper-tiny.en';

let transcriber = null;
let loadingPromise = null;
let fileProgress = {};

// Common Whisper non-speech hallucinations on background hum/clicks
const HALLUCINATION_EXACT = new Set([
  'you', 'you.', 'thank you', 'thank you.', 'thanks.', 'thanks for watching', 'thanks for watching.',
  'thank you for watching', 'thank you for watching.', 'bye', 'bye.', 'bye-bye.', 'goodbye.',
  'subscribe', 'subscribe.', 'so', 'so.', 'um', 'uh', 'hmm', 'oh', 'ah', 'the', 'a', 'i',
  'okay.', 'ok.', 'all right.', 'music', 'applause', 'laughter', 'silence', 'blank_audio'
]);

function cleanWhisperTranscript(rawText, peakRms) {
  if (!rawText) return '';
  let text = String(rawText)
    // Remove bracketed/parenthesized Whisper sound tags: [BLANK_AUDIO], (music), [inaudible], ♪
    .replace(/\[[^\]]*\]/g, ' ')
    .replace(/\([^)]*\)/g, ' ')
    .replace(/[♪♫★•]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (!text) return '';

  // Reject pure punctuation
  if (/^[^a-zA-Z0-9]+$/.test(text)) return '';

  // Reject classic Whisper silence hallucinations on low-energy clips
  const low = text.toLowerCase().trim();
  if (HALLUCINATION_EXACT.has(low) && (peakRms === undefined || peakRms < 0.08)) {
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

    // Warm up WASM graph with a tiny 0.25s silent tensor so first real utterance is instant!
    try {
      await transcriber(new Float32Array(4000), {
        max_new_tokens: 4,
        num_beams: 1,
        do_sample: false
      });
    } catch (_) {}

    self.postMessage({ type: 'ready', model: MODEL_ID });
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
    const t0 = performance.now();

    try {
      const asr = await ensureModelLoaded();
      const audioData = msg.audio instanceof Float32Array ? msg.audio : new Float32Array(msg.audio);

      const inferOpts = {
        return_timestamps: false,
        num_beams: 1,
        do_sample: false,
        temperature: 0.0,
        max_new_tokens: mode === 'game' ? 12 : 128
      };
      // Only enable long-form chunking for extended studio clips (> 25s) to eliminate overhead on short numbers
      if (audioData.length > 16000 * 25) {
        inferOpts.chunk_length_s = 20;
        inferOpts.stride_length_s = 4;
      }

      const output = await asr(audioData, inferOpts);

      const rawText = output && typeof output.text === 'string' ? output.text : '';
      const cleaned = cleanWhisperTranscript(rawText, peakRms);
      const latencyMs = Math.round(performance.now() - t0);

      self.postMessage({
        type: 'result',
        id,
        mode,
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
