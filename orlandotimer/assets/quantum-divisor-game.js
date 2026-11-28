/**
 * Quantum Divisor Arcade — Grand Cosmic Mathematical Odyssey (v6.0 Pure Sequence & Unique Roamer Edition)
 * Fusion of God-Tier VFX: [ DYNAMO ] [ HELIX ] [ METEOR ] [ COMET ] [ ORB ] [ MOLTEN ]
 * Featuring 6 Interactive Celestial Multiplication & Divisibility Games:
 * [ 6 ]  [ 7 ]  [ 8 ]  [ 9 ]  [ 12 ]  [ 13 ]
 *
 * Requirements Met:
 * 1. Exactly 20 Roaming Spheres (No change in quantity)
 * 2. All 9 sequential terms (2nd to 10th term) present from the start
 * 3. 100% UNIQUE NUMBERS — Strictly ZERO duplicate numbers on screen at all times
 * 4. Pairwise Non-Overlapping Elastic Physics (Spheres gently deflect and NEVER overlap)
 * 5. Slower, Serene Cosmic Drift (0.22 - 0.36 px/frame for peaceful observation)
 * 6. The Final 10th Term Number is THE SAME AS THE OTHERS (Regular sphere size, gemstone gradient, no giant boss body)
 * 7. Compressed Single-Row Luxury HUD (44px slimline bar, smaller refined font)
 * 8. Zero Answer Revealed (Displays "TERM 2/10: 6 × 2 = ?" without spoiler text)
 * 9. Maximized Screen Width & Free-Roaming across 100% of the canvas expanse
 * 10. God-Tier Radiant Gemstone Visuals & The Codex of Orlando
 */

(function () {
  'use strict';

  // ══════════════════════════════════════════════════════════════════════════
  // 1. GAME DATA & MATHEMATICAL CONFIGURATIONS (ALL NUMBERS UNIQUE)
  // ══════════════════════════════════════════════════════════════════════════
  const GAME_CONFIGS = {
    6: {
      divisor: 6,
      name: 'Dynamo Singularity',
      subtitle: 'Multiples of 6 (Terms 2 to 10: 12 to 60)',
      theme: 'dynamo',
      maxTerm: 10,
      targetMultiples: [12, 18, 24, 30, 36, 42, 48, 54, 60], // Exactly 9 targets
      initialNonMultiples: [7, 13, 17, 23, 29, 35, 41, 47, 53, 59, 65], // Exactly 11 non-multiples -> Total = 20 Unique!
      reserveNonMultiples: [8, 14, 16, 20, 22, 25, 28, 32, 34, 38, 40, 44, 46, 50, 52, 56, 58, 62, 64, 68],
      palette: {
        primary: '#38bdf8', // Electric Sapphire
        secondary: '#38bdf8', // Cyan Spark
        highlightTint: '#e0f2fe',
        aura: 'rgba(56, 189, 248, 0.45)',
        coreGradStart: '#0284c7',
        coreGradEnd: '#082f49',
        ringColor: '#38bdf8',
        bohrRingA: 'rgba(56, 189, 248, 0.45)',
        bohrRingB: 'rgba(56, 189, 248, 0.35)',
        particleHue: 200,
        lightningColor: '#e0f2fe'
      }
    },
    7: {
      divisor: 7,
      name: 'Prism Helix',
      subtitle: 'Multiples of 7 (Terms 2 to 10: 14 to 70)',
      theme: 'helix',
      maxTerm: 10,
      targetMultiples: [14, 21, 28, 35, 42, 49, 56, 63, 70],
      initialNonMultiples: [9, 13, 19, 25, 31, 37, 43, 51, 58, 65, 72],
      reserveNonMultiples: [10, 15, 16, 18, 20, 22, 26, 29, 32, 36, 38, 40, 44, 46, 48, 52, 55, 60, 64, 68],
      palette: {
        primary: '#c084fc', // Violet Strand
        secondary: '#22d3ee', // Cyan Strand
        highlightTint: '#f5d0fe',
        aura: 'rgba(192, 132, 252, 0.45)',
        coreGradStart: '#9333ea',
        coreGradEnd: '#3b0764',
        ringColor: '#22d3ee',
        bohrRingA: '#c084fc',
        bohrRingB: '#22d3ee',
        particleHue: 280,
        lightningColor: '#f5d0fe'
      }
    },
    8: {
      divisor: 8,
      name: 'Volcanic Meteor',
      subtitle: 'Multiples of 8 (Terms 2 to 10: 16 to 80)',
      theme: 'meteor',
      maxTerm: 10,
      targetMultiples: [16, 24, 32, 40, 48, 56, 64, 72, 80],
      initialNonMultiples: [10, 15, 21, 27, 34, 43, 50, 58, 67, 75, 83],
      reserveNonMultiples: [11, 14, 18, 22, 26, 30, 35, 38, 42, 45, 52, 54, 60, 62, 69, 74, 78, 82, 86, 90],
      palette: {
        primary: '#f97316', // Blazing Orange
        secondary: '#f97316', // Orange Flare
        highlightTint: '#fef3c7',
        aura: 'rgba(249, 115, 22, 0.45)',
        coreGradStart: '#ea580c',
        coreGradEnd: '#431407',
        ringColor: '#f97316',
        bohrRingA: 'rgba(56, 189, 248, 0.45)',
        bohrRingB: '#fb923c',
        particleHue: 25,
        lightningColor: '#fed7aa'
      }
    },
    9: {
      divisor: 9,
      name: 'Plasma Comet',
      subtitle: 'Multiples of 9 (Terms 2 to 10: 18 to 90)',
      theme: 'comet',
      maxTerm: 10,
      targetMultiples: [18, 27, 36, 45, 54, 63, 72, 81, 90],
      initialNonMultiples: [11, 16, 23, 31, 40, 49, 58, 67, 76, 85, 94],
      reserveNonMultiples: [12, 14, 20, 25, 32, 38, 42, 47, 52, 56, 60, 65, 70, 74, 78, 83, 88, 92, 96, 100],
      palette: {
        primary: '#818cf8', // Indigo Starlight
        secondary: '#2dd4bf', // Ion Cyan
        highlightTint: '#e0e7ff',
        aura: 'rgba(129, 140, 248, 0.45)',
        coreGradStart: '#6366f1',
        coreGradEnd: '#1e1b4b',
        ringColor: '#2dd4bf',
        bohrRingA: '#818cf8',
        bohrRingB: '#38bdf8',
        particleHue: 240,
        lightningColor: '#e0e7ff'
      }
    },
    12: {
      divisor: 12,
      name: 'Crystal Orb',
      subtitle: 'Multiples of 12 (Terms 2 to 10: 24 to 120)',
      theme: 'orb',
      maxTerm: 10,
      targetMultiples: [24, 36, 48, 60, 72, 84, 96, 108, 120],
      initialNonMultiples: [14, 26, 38, 50, 62, 74, 86, 98, 110, 122, 134],
      reserveNonMultiples: [15, 20, 28, 32, 40, 44, 52, 56, 64, 68, 76, 80, 88, 92, 100, 104, 112, 116, 124, 128],
      palette: {
        primary: '#34d399', // Emerald Glow
        secondary: '#e879f9', // Prismatic Magenta
        highlightTint: '#d1fae5',
        aura: 'rgba(52, 211, 153, 0.45)',
        coreGradStart: '#059669',
        coreGradEnd: '#022c22',
        ringColor: '#e879f9',
        bohrRingA: '#34d399',
        bohrRingB: '#6ee7b7',
        particleHue: 155,
        lightningColor: '#d1fae5'
      }
    },
    13: {
      divisor: 13,
      name: 'Thermonuclear Molten',
      subtitle: 'Multiples of 13 (Terms 2 to 10: 26 to 130)',
      theme: 'molten',
      maxTerm: 10,
      targetMultiples: [26, 39, 52, 65, 78, 91, 104, 117, 130],
      initialNonMultiples: [15, 28, 41, 54, 67, 80, 93, 106, 119, 132, 145],
      reserveNonMultiples: [16, 22, 30, 35, 44, 48, 58, 62, 70, 74, 82, 86, 95, 98, 108, 112, 122, 125, 135, 140],
      palette: {
        primary: '#ef4444', // Magma Red
        secondary: '#f59e0b', // Solar Flare Amber
        highlightTint: '#fee2e2',
        aura: 'rgba(239, 68, 68, 0.45)',
        coreGradStart: '#b91c1c',
        coreGradEnd: '#450a0a',
        ringColor: '#f59e0b',
        bohrRingA: '#ef4444',
        bohrRingB: '#f97316',
        particleHue: 10,
        lightningColor: '#fee2e2'
      }
    }
  };

  const CODEX_LORE = {
    6: {
      title: "📜 THE CODEX OF ORLANDO · WISDOM OF 6 (HEXAGONAL HARMONY)",
      text: "The number 6 is the first 'Perfect Number' in mathematics, equal to the sum of its proper positive divisors (1 + 2 + 3 = 6). In ancient Babylonian astronomy, 6 formed the bedrock of sexagesimal timekeeping (base-60), gifting civilization 60 seconds in a minute, 60 minutes in an hour, and 360 degrees in a circle. In nature, 6 forms the hexagonal lattice of honeycombs, snow crystals, and carbon rings—the most space-efficient packing geometry in the cosmos."
    },
    7: {
      title: "📜 THE CODEX OF ORLANDO · WISDOM OF 7 (THE SACRED HEPTAD)",
      text: "The number 7 is the classical arithmological Heptad, representing cosmic rhythm and cyclical completeness across human cultures. It dictates our 7-day weekly calendar, mirrors the 7 classical celestial bodies visible to the naked eye (Sun, Moon, Mercury, Venus, Mars, Jupiter, Saturn), and governs Western music's 7-note diatonic octave (Do-Re-Mi-Fa-Sol-La-Ti). In geometry, 7 is the smallest positive integer that cannot be constructed with classical compass and straightedge."
    },
    8: {
      title: "📜 THE CODEX OF ORLANDO · WISDOM OF 8 (THE CUBIC FOUNDATION)",
      text: "The number 8 is the first non-trivial cube in mathematics (2³ = 8). In modern digital computing, 8 bits form exactly 1 Byte—the fundamental quantum of electronic information capable of encoding 256 unique symbols. In quantum chemistry, the Nobel-winning 'Octet Rule' governs atomic stability, stating that main-group atoms achieve chemical peace when their valence shell holds exactly 8 electrons."
    },
    9: {
      title: "📜 THE CODEX OF ORLANDO · WISDOM OF 9 (THE CELESTIAL ENNEAD)",
      text: "The number 9 is the ultimate single-digit integer in decimal mathematics, renowned for the magical theorem of 'Casting Out Nines'. The sum of digits of any multiple of 9 is always divisible by 9 (e.g. 54 → 5+4=9, 81 → 8+1=9). In ancient philosophy, the Ennead represented the 9 Muses of arts and sciences, and in geometry, the 9-point circle harmonizes nine distinct triangle centers into one elegant locus."
    },
    12: {
      title: "📜 THE CODEX OF ORLANDO · WISDOM OF 12 (THE SUBLIME DUODECIMAL)",
      text: "The number 12 is a Sublime Highly Composite Number, possessing more divisors (1, 2, 3, 4, 6, 12) than any number of equal or smaller size. Because 12 divides evenly into halves, thirds, and quarters, ancient chronologers divided the day into 12 hours of light and 12 hours of darkness, segmented the year into 12 solar months, and mapped the celestial zodiac into 12 constellations. It remains the bedrock of human horology."
    },
    13: {
      title: "📜 THE CODEX OF ORLANDO · WISDOM OF 13 (THE FIBONACCI PRIME)",
      text: "The number 13 is a powerful Prime and the 7th Fibonacci number (1, 1, 2, 3, 5, 8, 13). In celestial mechanics, the Moon completes approximately 13 orbital revolutions around Earth in one solar year (365 ÷ 28 ≈ 13), creating 13 lunar months. In geometry, there exist exactly 13 Archimedean semi-regular polyhedra, showcasing spatial symmetries that bridge classical Greek polyhedra to modern nano-crystallography."
    }
  };

  const TOTAL_SPHERES = 20;

  // ══════════════════════════════════════════════════════════════════════════
  // 2. STATE MANAGEMENT
  // ══════════════════════════════════════════════════════════════════════════
  let activeGame = null;
  let currentDivisor = 6;
  let score = 0;
  let combo = 1;
  let caughtMultiples = new Set();
  let animationId = null;
  let audioCtx = null;
  let audioMuted = false;
  let gamePaused = false;
  let gameCleared = false;

  // Pure Sequential Progression: Term 2 to Term 10 (Total 9 Terms)
  let questFactor = 2;
  let questTarget = 12;
  let shields = 3;
  let consecutiveCorrect = 0;

  // Stasis & Wisdom State
  let stasisFactor = 1.0;
  let lastCursorX = 0;
  let lastCursorY = 0;
  let lastMoveTimestamp = performance.now();
  let wisdomVisionMode = 'ALL'; // 'ALL' | 'PARITY' | 'DIGIT_SUM'
  let targetedSphere = null;
  let mistakesMade = 0;
  let totalCaptures = 0;
  let chainHighlightSpheres = new Map();

  // Canvas & Render Context
  let canvas = null;
  let ctx = null;
  let width = 0;
  let height = 0;

  // Player Cursor Physics
  const cursor = {
    x: 0,
    y: 0,
    targetX: 0,
    targetY: 0,
    radius: 36,
    active: false
  };

  // Free-Roaming Spheres & VFX
  let spheres = [];
  let supernovas = [];
  let floatingTexts = [];
  let shockwaves = [];
  let cosmicDust = [];
  let cosmicNebulae = [];

  // ══════════════════════════════════════════════════════════════════════════
  // 3. SOUND SYNTHESIZER (JOYFUL & FRIENDLY WEB AUDIO API)
  // ══════════════════════════════════════════════════════════════════════════
  function initAudio() {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        audioCtx = new AudioContextClass();
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
  }

  function playTone(freq, duration = 0.15, type = 'sine', gainVal = 0.12) {
    if (audioMuted || !audioCtx) return;
    try {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      gain.gain.setValueAtTime(gainVal, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    } catch (_) {}
  }

  // Joyful, Friendly & Sparkling Success Chime (Warm Glockenspiel / Bell Arpeggio)
  function playHappySuccessChime(comboLevel = 1) {
    if (audioMuted || !audioCtx) return;
    try {
      const pitchScale = 1 + Math.min(5, comboLevel - 1) * 0.04;
      // Joyful E-Major Sparkle Bell Arpeggio: E5 -> G#5 -> B5 -> E6 -> B6
      const notes = [
        { freq: 659.25 * pitchScale, delay: 0, dur: 0.26, gain: 0.14 },    // E5
        { freq: 830.61 * pitchScale, delay: 50, dur: 0.28, gain: 0.15 },   // G#5
        { freq: 987.77 * pitchScale, delay: 100, dur: 0.32, gain: 0.16 },  // B5
        { freq: 1318.51 * pitchScale, delay: 155, dur: 0.42, gain: 0.18 }, // E6 (Joyful high sparkle!)
        { freq: 1975.53 * pitchScale, delay: 215, dur: 0.32, gain: 0.11 }  // B6 (Magical fairy dust)
      ];

      notes.forEach(n => {
        setTimeout(() => {
          if (audioMuted || !audioCtx) return;
          try {
            const now = audioCtx.currentTime;
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();

            osc.type = 'sine';
            osc.frequency.setValueAtTime(n.freq, now);

            // Smooth musical bell envelope (soft attack, singing decay)
            gain.gain.setValueAtTime(0.001, now);
            gain.gain.linearRampToValueAtTime(n.gain, now + 0.015);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + n.dur);

            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start(now);
            osc.stop(now + n.dur);
          } catch (_) {}
        }, n.delay);
      });
    } catch (_) {}
  }

  function playCriticalChord(multiplier = 1) {
    playHappySuccessChime(multiplier);
  }

  function playErrorTone() {
    playTone(180, 0.25, 'triangle', 0.14);
  }

  function playVictoryFanfare() {
    const notes = [523.25, 659.25, 783.99, 1046.50, 1318.51, 1567.98];
    notes.forEach((freq, idx) => {
      setTimeout(() => playTone(freq, 0.45, 'sine', 0.16), idx * 80);
    });
  }

  // Auditory Voice Recognition Chime (Sweet, encouraging harp duo G5 -> C6)
  function playAuditoryChime() {
    if (audioMuted || !audioCtx) return;
    try {
      const now = audioCtx.currentTime;
      const osc1 = audioCtx.createOscillator();
      const osc2 = audioCtx.createOscillator();
      const gain1 = audioCtx.createGain();
      const gain2 = audioCtx.createGain();

      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(783.99, now); // G5
      gain1.gain.setValueAtTime(0.14, now);
      gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(1046.50, now + 0.08); // C6
      gain2.gain.setValueAtTime(0.001, now);
      gain2.gain.setValueAtTime(0.16, now + 0.08);
      gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.55);

      osc1.connect(gain1);
      gain1.connect(audioCtx.destination);
      osc2.connect(gain2);
      gain2.connect(audioCtx.destination);

      osc1.start(now);
      osc1.stop(now + 0.35);
      osc2.start(now + 0.08);
      osc2.stop(now + 0.55);
    } catch (_) {}
  }

  // ══════════════════════════════════════════════════════════════════════════
  // 3B. AUDITORY SPEECH NUMBER DICTIONARY (ENGLISH & FILIPINO / TAGALOG)
  // ══════════════════════════════════════════════════════════════════════════
  const WORD_TO_NUMBER = {
    // English numbers
    'zero': 0, 'one': 1, 'two': 2, 'three': 3, 'four': 4, 'five': 5, 'six': 6, 'seven': 7, 'eight': 8, 'nine': 9, 'ten': 10,
    'eleven': 11, 'twelve': 12, 'thirteen': 13, 'fourteen': 14, 'fifteen': 15, 'sixteen': 16, 'seventeen': 17, 'eighteen': 18, 'nineteen': 19,
    'twenty': 20, 'twenty one': 21, 'twenty-one': 21, 'twenty two': 22, 'twenty-two': 22, 'twenty three': 23, 'twenty-three': 23,
    'twenty four': 24, 'twenty-four': 24, 'twenty five': 25, 'twenty-five': 25, 'twenty six': 26, 'twenty-six': 26,
    'twenty seven': 27, 'twenty-seven': 27, 'twenty eight': 28, 'twenty-eight': 28, 'twenty nine': 29, 'twenty-nine': 29,
    'thirty': 30, 'thirty one': 31, 'thirty two': 32, 'thirty three': 33, 'thirty four': 34, 'thirty five': 35,
    'thirty six': 36, 'thirty-six': 36, 'thirty seven': 37, 'thirty eight': 38, 'thirty nine': 39,
    'forty': 40, 'forty one': 41, 'forty two': 42, 'forty-two': 42, 'forty three': 43, 'forty four': 44, 'forty five': 45,
    'forty six': 46, 'forty seven': 47, 'forty eight': 48, 'forty-eight': 48, 'forty nine': 49,
    'fifty': 50, 'fifty one': 51, 'fifty two': 52, 'fifty three': 53, 'fifty four': 54, 'fifty-four': 54, 'fifty five': 55,
    'fifty six': 56, 'fifty seven': 57, 'fifty eight': 58, 'fifty nine': 59,
    'sixty': 60, 'sixty three': 63, 'sixty-three': 63, 'sixty five': 65,
    'seventy': 70, 'seventy two': 72, 'seventy-two': 72,
    'eighty': 80, 'eighty one': 81, 'eighty-one': 81, 'eighty four': 84, 'eighty-four': 84,
    'ninety': 90, 'ninety one': 91, 'ninety-one': 91, 'ninety six': 96, 'ninety-six': 96,
    'one hundred': 100, 'hundred': 100, 'one hundred four': 104, 'one hundred eight': 108,
    'one hundred ten': 110, 'one hundred twelve': 112, 'one hundred thirteen': 113,
    'one hundred seventeen': 117, 'one hundred twenty': 120, 'one hundred thirty': 130,

    // Filipino / Tagalog numbers
    'isa': 1, 'dalawa': 2, 'tatlo': 3, 'apat': 4, 'lima': 5, 'anim': 6, 'pito': 7, 'walo': 8, 'siyam': 9, 'sampu': 10,
    'labing-isa': 11, 'labing isa': 11, 'labindalawa': 12, 'labing dalawa': 12, 'dose': 12,
    'labintatlo': 13, 'labing tatlo': 13, 'trese': 13,
    'labing-apat': 14, 'labing apat': 14, 'katorse': 14,
    'labinlima': 15, 'labing lima': 15, 'kinse': 15,
    'labing-anim': 16, 'labing anim': 16, 'disisais': 16,
    'labimpito': 17, 'labing pito': 17, 'disisiyete': 17,
    'labing-walo': 18, 'labing walo': 18, 'disiotso': 18,
    'labinsiyam': 19, 'labing siyam': 19, 'disinuwebe': 19,
    'dalawampu': 20, 'bente': 20,
    'dalawampu\'t isa': 21, 'dalawampu at isa': 21, 'bente uno': 21,
    'dalawampu\'t dalawa': 22, 'dalawampu at dalawa': 22, 'bente dos': 22,
    'dalawampu\'t tatlo': 23, 'dalawampu at tatlo': 23, 'bente tres': 23,
    'dalawampu\'t apat': 24, 'dalawampu at apat': 24, 'bente kwatro': 24,
    'dalawampu\'t lima': 25, 'dalawampu at lima': 25, 'bente singko': 25,
    'dalawampu\'t anim': 26, 'dalawampu at anim': 26, 'bente sais': 26,
    'dalawampu\'t pito': 27, 'dalawampu at pito': 27, 'bente siyete': 27,
    'dalawampu\'t walo': 28, 'dalawampu at walo': 28, 'bente otso': 28,
    'tatlumpu': 30, 'trenta': 30,
    'tatlumpu\'t dalawa': 32, 'tatlumpu at dalawa': 32,
    'tatlumpu\'t lima': 35,
    'tatlumpu\'t anim': 36, 'tatlumpu at anim': 36, 'trenta y sais': 36,
    'tatlumpu\'t siyam': 39,
    'apatnapu': 40, 'kuwarenta': 40,
    'apatnapu\'t dalawa': 42, 'apatnapu at dalawa': 42, 'kuwarenta y dos': 42,
    'apatnapu\'t lima': 45,
    'apatnapu\'t walo': 48, 'apatnapu at walo': 48, 'kuwarenta y otso': 48,
    'limampu': 50, 'singkuwenta': 50,
    'limampu\'t apat': 54, 'limampu at apat': 54, 'singkuwenta y kwatro': 54,
    'animnapu': 60, 'sisenta': 60,
    'animnapu\'t tatlo': 63,
    'pitumpu': 70, 'setenta': 70,
    'pitumpu\'t dalawa': 72,
    'walumpu': 80, 'otsenta': 80,
    'walumpu\'t isa': 81,
    'walumpu\'t apat': 84,
    'siyamnapu': 90, 'nobenta': 90,
    'siyamnapu\'t isa': 91,
    'siyamnapu\'t anim': 96,
    'isang daan': 100, 'daan': 100
  };

  function parseNumberFromSpeech(transcript) {
    if (!transcript) return null;
    const text = transcript.toLowerCase().trim();

    // 1. Direct digits (e.g. "12", "18", "24", "60")
    const digitMatches = text.match(/\b(\d+)\b/g);
    if (digitMatches) {
      for (const m of digitMatches) {
        const num = parseInt(m, 10);
        if (!isNaN(num)) return { number: num, label: String(num) };
      }
    }

    // 2. Semantic keywords: "next term", "next", "sunod", "sagot", "answer" -> points directly to questTarget!
    if (/\b(?:next term|next|sunod|sagot|answer|is)\b/i.test(text)) {
      return { number: questTarget, label: `${questTarget}` };
    }

    // 3. Spoken phrase / word lookup
    const sortedWords = Object.keys(WORD_TO_NUMBER).sort((a, b) => b.length - a.length);
    for (const w of sortedWords) {
      const escaped = w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/'/g, "['’]?");
      const re = new RegExp(`\\b${escaped}\\b`, 'i');
      if (re.test(text)) {
        return { number: WORD_TO_NUMBER[w], label: w.toUpperCase() };
      }
    }

    return null;
  }

  function handleSpokenTerm(spokenText) {
    if (!activeGame || gameCleared || gamePaused) return false;
    const parsed = parseNumberFromSpeech(spokenText);
    if (!parsed) return false;

    const targetVal = parsed.number;
    // Find sphere with this value on the current board
    const matched = spheres.find(s => s.value === targetVal);
    if (matched) {
      highlightAuditorySphere(matched, parsed.label || String(targetVal));
      return true;
    }

    // If spoken value matches questTarget, highlight questTarget
    if (targetVal === questTarget) {
      const qSphere = spheres.find(s => s.value === questTarget);
      if (qSphere) {
        highlightAuditorySphere(qSphere, String(questTarget));
        return true;
      }
    }

    return false;
  }

  function highlightAuditorySphere(targetSphere, spokenLabel = '') {
    if (!targetSphere) return;

    // Reset previous auditory highlights
    spheres.forEach(s => { s.auditoryHighlight = 0; });

    targetSphere.auditoryHighlight = 240; // 4 seconds of radiant acoustic beacon
    targetSphere.auditoryLabel = spokenLabel || String(targetSphere.value);

    // Play joyful auditory recognition chime
    playAuditoryChime();

    // Show feedback banner in HUD
    showVoiceFeedbackHUD(targetSphere.auditoryLabel);
  }

  let voiceFeedbackTimer = null;
  function showVoiceFeedbackHUD(label) {
    const fb = document.getElementById('qGameVoiceFeedback');
    const fbText = document.getElementById('qGameVoiceFeedbackText');
    if (fb && fbText) {
      fbText.innerHTML = `Heard: "<strong>${escapeHtml(label)}</strong>" ➔ Highlighted!`;
      fb.style.display = 'inline-flex';
      fb.classList.add('pulse');
      if (voiceFeedbackTimer) clearTimeout(voiceFeedbackTimer);
      voiceFeedbackTimer = setTimeout(() => {
        if (fb) {
          fb.style.display = 'none';
          fb.classList.remove('pulse');
        }
      }, 3500);
    }
  }

  function escapeHtml(str) {
    if (!str) return '';
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  // ══════════════════════════════════════════════════════════════════════════
  // 4. FREE-ROAMING COSMIC SPHERE GENERATOR (NO DUPLICATES & SLOWER DRIFT)
  // ══════════════════════════════════════════════════════════════════════════
  function getUniqueReplacementValue() {
    const cfg = GAME_CONFIGS[currentDivisor];
    const onScreenValues = new Set(spheres.map(s => s.value));

    // First try unused reserve non-multiples
    for (const val of cfg.reserveNonMultiples) {
      if (!onScreenValues.has(val)) {
        return val;
      }
    }
    // Fallback: pick any safe number not on screen
    let candidate = 67;
    while (candidate % currentDivisor === 0 || onScreenValues.has(candidate)) {
      candidate++;
    }
    return candidate;
  }

  function createSphere(value, spawnX = null, spawnY = null) {
    const cfg = GAME_CONFIGS[currentDivisor];
    const radius = Math.max(26, Math.min(32, width * 0.026));
    const pad = radius + 25;
    const topMargin = 60;

    let x = spawnX !== null ? spawnX : pad + Math.random() * (width - pad * 2);
    let y = spawnY !== null ? spawnY : topMargin + pad + Math.random() * (height - topMargin - pad * 2);

    // Slower, majestic, serene drift (0.20 to 0.36 px/frame)
    const speed = 0.20 + Math.random() * 0.16;
    const angle = Math.random() * Math.PI * 2;
    const isTarget = cfg.targetMultiples.includes(value);

    return {
      value: value,
      isTarget: isTarget,
      x: x,
      y: y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      radius: radius,
      rotation: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.008,
      pulsePhase: Math.random() * Math.PI * 2,
      scale: 1,
      auditoryHighlight: 0,
      auditoryLabel: ''
    };
  }

  // Spawns exactly 20 unique spheres distributed across full canvas without overlapping
  function initSpheres() {
    spheres = [];
    const cfg = GAME_CONFIGS[currentDivisor];

    // Combine all 9 target terms (including Term 10!) + 11 distinct non-multiples
    // Total = exactly 20 unique numbers!
    const all20Unique = [...cfg.targetMultiples, ...cfg.initialNonMultiples];
    // Shuffle values so targets are naturally dispersed
    all20Unique.sort(() => Math.random() - 0.5);

    const radius = Math.max(26, Math.min(32, width * 0.026));
    const topMargin = 65;
    const pad = radius + 20;
    const minDistance = radius * 2 + 18; // Strict non-overlapping buffer

    for (let i = 0; i < all20Unique.length; i++) {
      const val = all20Unique[i];
      let placed = false;
      let x = 0, y = 0;

      for (let attempt = 0; attempt < 80; attempt++) {
        x = pad + Math.random() * (width - pad * 2);
        y = topMargin + pad + Math.random() * (height - topMargin - pad * 2);

        // Check distance against all already-placed spheres
        let collision = false;
        for (let j = 0; j < spheres.length; j++) {
          if (Math.hypot(x - spheres[j].x, y - spheres[j].y) < minDistance) {
            collision = true;
            break;
          }
        }
        if (!collision) {
          placed = true;
          break;
        }
      }

      // If crowded, fallback to grid cell position
      if (!placed) {
        const cols = 5;
        const cellW = (width - pad * 2) / cols;
        const cellH = (height - topMargin - pad * 2) / 4;
        const c = i % cols;
        const r = Math.floor(i / cols);
        x = pad + (c + 0.5) * cellW;
        y = topMargin + pad + (r + 0.5) * cellH;
      }

      spheres.push(createSphere(val, x, y));
    }

    cosmicNebulae = [
      { x: width * 0.2, y: height * 0.35, r: Math.max(width, height) * 0.45, color: 'rgba(56, 189, 248, 0.06)' },
      { x: width * 0.78, y: height * 0.65, r: Math.max(width, height) * 0.5, color: 'rgba(168, 85, 247, 0.05)' },
      { x: width * 0.5, y: height * 0.85, r: Math.max(width, height) * 0.38, color: 'rgba(239, 68, 68, 0.04)' }
    ];
  }

  // ══════════════════════════════════════════════════════════════════════════
  // 5. RADIANT GEMSTONE SPHERE GRAPHICS (ALL 20 SPHERES IDENTICAL IN DESIGN)
  // ══════════════════════════════════════════════════════════════════════════
  function drawSphere(s, time) {
    const cfg = GAME_CONFIGS[currentDivisor];
    const isChained = chainHighlightSpheres.has(s);
    const isAuditoryHighlight = s.auditoryHighlight && s.auditoryHighlight > 0;

    ctx.save();
    ctx.translate(s.x, s.y);

    let effectiveScale = s.scale;
    if (isAuditoryHighlight) {
      effectiveScale *= (1 + 0.12 * Math.sin(time * 0.018));
    }
    ctx.scale(effectiveScale, effectiveScale);

    const r = s.radius;

    // --- AUDITORY VOICE RECOGNITION HIGHLIGHT BEACON ---
    if (isAuditoryHighlight) {
      ctx.save();
      const wavePhase = (time * 0.0035) % 1;
      const rippleR1 = r * (1.18 + wavePhase * 0.95);
      const rippleR2 = r * (1.18 + ((wavePhase + 0.5) % 1) * 0.95);

      // Acoustic ripple ring 1 (Emerald resonance)
      ctx.strokeStyle = `rgba(52, 211, 153, ${(1 - wavePhase) * 0.85})`;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, 0, rippleR1, 0, Math.PI * 2);
      ctx.stroke();

      // Acoustic ripple ring 2 (Golden starburst)
      const wavePhase2 = (wavePhase + 0.5) % 1;
      ctx.strokeStyle = `rgba(251, 191, 36, ${(1 - wavePhase2) * 0.85})`;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(0, 0, rippleR2, 0, Math.PI * 2);
      ctx.stroke();

      // Luminous acoustic radial beacon glow
      const voiceGlow = ctx.createRadialGradient(0, 0, r * 0.7, 0, 0, r * 1.75);
      voiceGlow.addColorStop(0, 'rgba(52, 211, 153, 0.55)');
      voiceGlow.addColorStop(0.45, 'rgba(251, 191, 36, 0.4)');
      voiceGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = voiceGlow;
      ctx.beginPath();
      ctx.arc(0, 0, r * 1.75, 0, Math.PI * 2);
      ctx.fill();

      // 4 Orbiting acoustic beacon satellite dots
      const orbitAng = time * 0.0025;
      for (let i = 0; i < 4; i++) {
        const a = orbitAng + (i * Math.PI / 2);
        const bx = Math.cos(a) * (r * 1.38);
        const by = Math.sin(a) * (r * 1.38);
        ctx.beginPath();
        ctx.arc(bx, by, 3.5, 0, Math.PI * 2);
        ctx.fillStyle = i % 2 === 0 ? '#34d399' : '#fbbf24';
        ctx.shadowColor = i % 2 === 0 ? '#34d399' : '#fbbf24';
        ctx.shadowBlur = 6;
        ctx.fill();
        ctx.shadowBlur = 0;
      }
      ctx.restore();
    }

    // Wisdom Vision: Parity Filter (Dims odd numbers only when explicitly requested by user)
    if (wisdomVisionMode === 'PARITY' && currentDivisor % 2 === 0) {
      if (s.value % 2 !== 0) {
        ctx.globalAlpha = 0.22;
      }
    }

    // 1. Tight Specular Rim Glow (Significantly reduced glow, 100% OLED clean)
    const auraGrad = ctx.createRadialGradient(0, 0, r * 0.85, 0, 0, r * 1.15);
    auraGrad.addColorStop(0, 'rgba(56, 189, 248, 0.08)');
    auraGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = auraGrad;
    ctx.beginPath();
    ctx.arc(0, 0, r * 1.15, 0, Math.PI * 2);
    ctx.fill();

    // 2. 6-Stop Radiant Gemstone Volumetric 3D Gradient (100% Identical for ALL choices, including Term 10!)
    const sphereGrad = ctx.createRadialGradient(-r * 0.38, -r * 0.4, r * 0.05, 0, 0, r);
    sphereGrad.addColorStop(0, '#ffffff');
    sphereGrad.addColorStop(0.18, cfg.palette.highlightTint);
    sphereGrad.addColorStop(0.42, cfg.palette.primary);
    sphereGrad.addColorStop(0.72, cfg.palette.coreGradStart);
    sphereGrad.addColorStop(0.9, cfg.palette.coreGradEnd);
    sphereGrad.addColorStop(1, '#020617');

    ctx.fillStyle = sphereGrad;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();

    // 3. Subsurface Caustic Crescent Light Arc (High-end optical refraction depth)
    ctx.save();
    ctx.beginPath();
    ctx.arc(0, r * 0.15, r * 0.85, 0.22 * Math.PI, 0.78 * Math.PI);
    ctx.strokeStyle = cfg.palette.primary;
    ctx.lineWidth = 2.8;
    ctx.shadowColor = cfg.palette.primary;
    ctx.shadowBlur = 0;
    ctx.stroke();
    ctx.restore();

    // 4. Primary Specular Gloss Glare & Diamond Micro-Flare
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(-r * 0.32, -r * 0.36, r * 0.44, r * 0.22, -Math.PI / 4, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
    ctx.fill();

    ctx.beginPath();
    ctx.arc(-r * 0.52, -r * 0.52, 2.2, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.restore();

    // 5. Outer Metallic Edge Rim
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.42)';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.stroke();

    // 6. High-Contrast Dark Backing Disc for Ultra-Visibility
    ctx.fillStyle = 'rgba(3, 7, 18, 0.7)';
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.72, 0, Math.PI * 2);
    ctx.fill();

    // 7. Razor-Sharp Ultra-Visible Typography (Zero clutter, pristine legibility)
    const strVal = String(s.value);
    const fontSize = strVal.length >= 3 ? Math.round(r * 0.78) : Math.round(r * 0.98);
    ctx.fillStyle = '#ffffff';
    ctx.font = `900 ${fontSize}px 'Space Grotesk', system-ui, -apple-system, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = 'rgba(0, 0, 0, 0.98)';
    ctx.shadowBlur = 2;
    ctx.shadowOffsetY = 1.5;
    ctx.fillText(strVal, 0, 1.5);
    ctx.shadowBlur = 0;

    // Wisdom Vision: Digit Sum Pill (Σ)
    if (wisdomVisionMode === 'DIGIT_SUM') {
      const digitSum = String(s.value).split('').reduce((a, b) => a + Number(b), 0);
      const isSpecialSum = (currentDivisor === 9 && digitSum % 9 === 0) || (currentDivisor === 6 && digitSum % 3 === 0);
      ctx.fillStyle = isSpecialSum ? 'rgba(251, 191, 36, 0.95)' : 'rgba(30, 41, 59, 0.85)';
      ctx.strokeStyle = isSpecialSum ? '#fbbf24' : 'rgba(255, 255, 255, 0.3)';
      ctx.lineWidth = 1;
      
      const badgeW = 38;
      const badgeH = 16;
      ctx.beginPath();
      ctx.roundRect(-badgeW / 2, -r - 18, badgeW, badgeH, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isSpecialSum ? '#030712' : '#f8fafc';
      ctx.font = "800 10px monospace";
      ctx.fillText(`Σ=${digitSum}`, 0, -r - 10);
    }

    // Wisdom Vision: Parity Tag
    if (wisdomVisionMode === 'PARITY' && currentDivisor % 2 === 0 && s.value % 2 !== 0) {
      ctx.fillStyle = 'rgba(244, 63, 94, 0.9)';
      ctx.font = "800 10px monospace";
      ctx.fillText("ODD ✗", 0, -r - 10);
    }

    // Floating Auditory Speech Pill above the sphere
    if (isAuditoryHighlight) {
      ctx.save();
      const badgeText = `🎙️ "${s.auditoryLabel}"`;
      ctx.font = "900 11px 'Space Grotesk', system-ui, sans-serif";
      const tw = ctx.measureText(badgeText).width;
      const bw = tw + 18;
      const bh = 22;
      const by = -r - 26;

      ctx.fillStyle = 'rgba(6, 12, 24, 0.94)';
      ctx.strokeStyle = '#34d399';
      ctx.lineWidth = 1.8;
      ctx.shadowColor = '#34d399';
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.roundRect(-bw / 2, by, bw, bh, 10);
      ctx.fill();
      ctx.stroke();

      ctx.shadowBlur = 0;
      ctx.fillStyle = '#6ee7b7';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(badgeText, 0, by + bh / 2 + 0.5);
      ctx.restore();
    }

    ctx.restore();
  }

  // Draw Grand Player Divisor Cursor
  function drawCursor(time) {
    if (!cursor.active && cursor.x === 0 && cursor.y === 0) {
      cursor.x = width / 2;
      cursor.y = height / 2;
      cursor.targetX = width / 2;
      cursor.targetY = height / 2;
    }

    cursor.x += (cursor.targetX - cursor.x) * 0.25;
    cursor.y += (cursor.targetY - cursor.y) * 0.25;

    const cfg = GAME_CONFIGS[currentDivisor];
    const cx = cursor.x;
    const cy = cursor.y;
    const r = cursor.radius;

    ctx.save();
    ctx.translate(cx, cy);

    // 1. Pristine Gemstone Core (Rich jewel gradient without white center glare)
    const coreGrad = ctx.createRadialGradient(-r * 0.35, -r * 0.35, r * 0.05, 0, 0, r);
    coreGrad.addColorStop(0, cfg.palette.highlightTint);
    coreGrad.addColorStop(0.3, cfg.palette.primary);
    coreGrad.addColorStop(0.7, cfg.palette.coreGradStart);
    coreGrad.addColorStop(0.9, cfg.palette.coreGradEnd);
    coreGrad.addColorStop(1, '#020617');

    ctx.fillStyle = coreGrad;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();

    // 2. Peripheral Specular Edge Rim (Strictly on upper rim, NEVER overlaps the number)
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(-r * 0.54, -r * 0.54, r * 0.26, r * 0.10, -Math.PI / 4, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
    ctx.fill();
    ctx.restore();

    // 3. Metallic Outer Edge Rim
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.75)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.stroke();

    // 4. High-Contrast Dark Backing Disc (Ensures 100% crystal-clear number visibility)
    ctx.fillStyle = 'rgba(2, 6, 23, 0.82)';
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.72, 0, Math.PI * 2);
    ctx.fill();

    // 5. Core Divisor Number Glyph (Razor-sharp, pristine contrast)
    ctx.fillStyle = '#ffffff';
    ctx.font = `900 ${Math.round(r * 1.05)}px 'Space Grotesk', system-ui, -apple-system, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = 'rgba(0, 0, 0, 0.95)';
    ctx.shadowBlur = 4;
    ctx.shadowOffsetY = 1.5;
    ctx.fillText(currentDivisor, 0, 1.5);
    ctx.shadowBlur = 0;

    ctx.restore();
  }

  // Draw Quantum Telekinesis Laser Tractor Beam & Lock-on Reticle
  function drawTractorBeam(targetX, targetY, time) {
    ctx.save();

    // 1. Sleek laser targeting line from player cursor to locked sphere
    ctx.beginPath();
    ctx.moveTo(cursor.x, cursor.y);
    ctx.lineTo(targetX, targetY);
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.75)';
    ctx.lineWidth = 1.8;
    ctx.stroke();

    // 2. Rotating 4 Arrows pointing inward at the locked sphere
    const reticleR = 36;
    ctx.translate(targetX, targetY);
    ctx.rotate(time * 0.0025);

    ctx.fillStyle = '#38bdf8';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.2;

    for (let a = 0; a < 4; a++) {
      ctx.save();
      ctx.rotate(a * Math.PI / 2);
      ctx.beginPath();
      // Arrowhead pointing directly inward toward center
      ctx.moveTo(0, -reticleR);
      ctx.lineTo(-6, -reticleR - 9);
      ctx.lineTo(6, -reticleR - 9);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    ctx.restore();
  }

  // Draw Deep Celestial Cosmos with Radiant Nebulae (Across Full Canvas)
  function drawBackground() {
    // Pure OLED True Black Canvas (Turns off OLED pixels completely)
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, width, height);

    // Crisp, subtle pinpoint stars (Zero cloudy nebulae for true OLED black)
    ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
    for (let i = 0; i < cosmicDust.length; i++) {
      const d = cosmicDust[i];
      d.y += d.speed * stasisFactor;
      if (d.y > height) d.y = 0;
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.size * 0.8, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // ══════════════════════════════════════════════════════════════════════════
  // 6. PARTICLE PHYSICS & SHOCKWAVES
  // ══════════════════════════════════════════════════════════════════════════
  function spawnSupernova(x, y, count = 35) {
    const cfg = GAME_CONFIGS[currentDivisor];
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2 + Math.random() * 8;
      supernovas.push({
        x: x,
        y: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: 2 + Math.random() * 4,
        alpha: 1,
        decay: 0.015 + Math.random() * 0.02,
        color: Math.random() < 0.6 ? cfg.palette.primary : cfg.palette.secondary
      });
    }
    shockwaves.push({ x: x, y: y, radius: 10, maxRadius: 130, alpha: 0.9 });
  }

  function spawnFloatingText() {}

  function updateAndDrawFX() {
    for (let i = supernovas.length - 1; i >= 0; i--) {
      const p = supernovas[i];
      p.x += p.vx * stasisFactor;
      p.y += p.vy * stasisFactor;
      p.alpha -= p.decay * Math.max(0.2, stasisFactor);

      if (p.alpha <= 0) {
        supernovas.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.shadowColor = p.color;
      ctx.shadowBlur = 8;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    for (let i = shockwaves.length - 1; i >= 0; i--) {
      const w = shockwaves[i];
      w.radius += 4 * stasisFactor;
      w.alpha -= 0.025 * Math.max(0.2, stasisFactor);

      if (w.alpha <= 0 || w.radius >= w.maxRadius) {
        shockwaves.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = w.alpha;
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(w.x, w.y, w.radius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    floatingTexts = [];
  }

  // ══════════════════════════════════════════════════════════════════════════
  // 7. SEQUENTIAL TERM PROGRESSION LOGIC (2nd to 10th Term, Final is Same Sphere)
  // ══════════════════════════════════════════════════════════════════════════
  function triggerRemoteAbsorption() {
    if (gameCleared || gamePaused) return;

    if (targetedSphere) {
      const idx = spheres.indexOf(targetedSphere);
      if (idx !== -1) {
        if (targetedSphere.value === questTarget) {
          // ACTIVE SEQUENTIAL TERM HIT!
          handleQuestTargetHit(targetedSphere, idx);
        } else if (targetedSphere.isTarget) {
          // MULTIPLE, BUT OUT OF SEQUENCE
          handleOutOfSequenceMultiple(targetedSphere);
        } else {
          // NON-DIVISIBLE HIT
          mistakesMade++;
          handleNonDivisibleHit(targetedSphere);
        }
      }
    }
  }

  function handleQuestTargetHit(s, index) {
    const val = s.value;
    const factor = questFactor;

    totalCaptures++;
    spawnSupernova(s.x, s.y, 45);
    playCriticalChord(combo);

    caughtMultiples.add(val);
    score += 300 * combo;
    combo = Math.min(10, combo + 1);
    consecutiveCorrect++;

    // Harmonic Chain Reaction: (No yellow circles)

    // Shield Restoration on 2 consecutive correct catches
    if (consecutiveCorrect >= 2 && shields < 3) {
      shields++;
      consecutiveCorrect = 0;
      playHappySuccessChime(combo);
    }

    // If Term 10 (Final Term) was just caught: VICTORY!
    if (questFactor >= 10) {
      triggerVictory();
      return;
    }

    // Advance sequence: 2 -> 3 -> 4 ... -> 10
    questFactor++;
    questTarget = currentDivisor * questFactor;

    // Replace the caught sphere with a UNIQUE non-multiple from reserve so total remains 20!
    const replacementVal = getUniqueReplacementValue();
    spheres[index] = createSphere(replacementVal, s.x, s.y);

    updateHUD();
  }

  function handleOutOfSequenceMultiple(s) {
    spawnFloatingText(`⚠️ Follow Sequence! Find Term ${questFactor}: ${currentDivisor} × ${questFactor} = ?`, s.x, s.y, '#f97316', 16);
    playTone(330, 0.18, 'triangle', 0.12);
  }

  function handleNonDivisibleHit(s) {
    const val = s.value;
    const quotient = Math.floor(val / currentDivisor);
    const rem = val % currentDivisor;

    combo = 1;
    consecutiveCorrect = 0;
    shields--;

    playErrorTone();
    showRemainderToast(val, quotient, rem);

    if (shields <= 0) {
      triggerReviveModal();
    } else {
      updateHUD();
    }
  }

  function showRemainderToast() {}

  function triggerReviveModal() {
    gamePaused = true;
    const modal = document.getElementById('qGameReviveModal');
    if (!modal) return;

    const divEl = document.getElementById('qDefeatDivisor');
    const progEl = document.getElementById('qDefeatProgress');
    const scoreEl = document.getElementById('qDefeatScore');

    if (divEl) divEl.textContent = currentDivisor;
    if (progEl) progEl.textContent = `TERM ${questFactor}/10`;
    if (scoreEl) scoreEl.textContent = score.toLocaleString();

    modal.style.display = 'flex';
  }

  function triggerVictory() {
    gameCleared = true;
    playVictoryFanfare();

    for (let f = 0; f < 4; f++) {
      setTimeout(() => {
        const fx = width * (0.2 + Math.random() * 0.6);
        const fy = height * (0.25 + Math.random() * 0.5);
        spawnSupernova(fx, fy, 40);
      }, f * 180);
    }

    const modal = document.getElementById('qDivisorVictoryModal');
    if (modal) {
      const cfg = GAME_CONFIGS[currentDivisor];
      const titleEl = document.getElementById('qVictoryTitle');
      const subtitleEl = document.getElementById('qVictorySubtitle');
      const scoreEl = document.getElementById('qVictoryScore');
      const accuracyEl = document.getElementById('qVictoryAccuracy');
      const rankEl = document.getElementById('qVictoryRank');
      const tableEl = document.getElementById('qVictoryTable');

      if (titleEl) titleEl.textContent = `DIVISOR ${currentDivisor} MASTERED!`;
      if (subtitleEl) subtitleEl.textContent = `ALL 10 TERMS COMPLETED · ${cfg.name.toUpperCase()}`;
      if (scoreEl) scoreEl.textContent = `${score.toLocaleString()}`;
      if (accuracyEl) {
        accuracyEl.textContent = mistakesMade === 0 ? '0 MISTAKES' : `${mistakesMade} MISTAKE${mistakesMade > 1 ? 'S' : ''}`;
      }

      if (rankEl) {
        if (mistakesMade === 0) {
          rankEl.textContent = '★★★ GRANDMASTER';
        } else if (mistakesMade === 1) {
          rankEl.textContent = '⭐⭐ SCHOLAR';
        } else {
          rankEl.textContent = '⭐ APPRENTICE';
        }
      }

      if (tableEl) {
        let seqHtml = '';
        cfg.targetMultiples.forEach(m => {
          seqHtml += `<span class="qg-seq-pill">${m} ✓</span>`;
        });
        tableEl.innerHTML = seqHtml;
      }

      modal.style.display = 'flex';
    }
  }

  // ══════════════════════════════════════════════════════════════════════════
  // 8. COMPRESSED HUD MANAGEMENT (ZERO ANSWER REVEAL)
  // ══════════════════════════════════════════════════════════════════════════
  function updateHUD() {
    const cfg = GAME_CONFIGS[currentDivisor];

    const levelTitle = document.getElementById('qGameLevelTitle');
    const questLabel = document.getElementById('qGameQuestLabel');
    const questFormula = document.getElementById('qGameQuestFormula');
    const scoreVal = document.getElementById('qGameScoreVal');
    const comboVal = document.getElementById('qGameComboVal');

    if (levelTitle) levelTitle.textContent = `DIVISOR ${currentDivisor} · ${cfg.name.toUpperCase()}`;

    if (questFormula && questLabel) {
      questLabel.textContent = `TERM ${questFactor}/10:`;
      questFormula.textContent = `${currentDivisor} × ${questFactor} = ?`;
      questFormula.style.color = '#ffffff';
    }

    if (scoreVal) scoreVal.textContent = score.toLocaleString();
    if (comboVal) comboVal.textContent = `x${combo}`;

    for (let i = 1; i <= 3; i++) {
      const sEl = document.getElementById(`qShield${i}`);
      if (sEl) {
        if (i <= shields) {
          sEl.textContent = '🛡️';
          sEl.style.opacity = '1';
        } else {
          sEl.textContent = '🖤';
          sEl.style.opacity = '0.4';
        }
      }
    }
  }

  // ══════════════════════════════════════════════════════════════════════════
  // 9. ANIMATION LOOP (SLOWER MOTION & STRICT NON-OVERLAPPING COLLISION RESOLUTION)
  // ══════════════════════════════════════════════════════════════════════════
  function loop(time) {
    if (!activeGame) return;

    if (!gamePaused) {
      // Superhot Stasis
      const timeSinceMove = performance.now() - lastMoveTimestamp;
      const targetStasis = timeSinceMove > 160 ? 0.02 : 1.0;
      stasisFactor += (targetStasis - stasisFactor) * 0.12;

      const stasisBadge = document.getElementById('qGameStasisBadge');
      const stasisText = document.getElementById('qStasisStateText');
      if (stasisBadge && stasisText) {
        if (stasisFactor < 0.25) {
          stasisBadge.classList.remove('qg-stasis-active');
          stasisText.textContent = '❄️ FROZEN';
          stasisText.style.color = '#4ade80';
        } else {
          stasisBadge.classList.add('qg-stasis-active');
          stasisText.textContent = '⚡ FLUID';
          stasisText.style.color = '#38bdf8';
        }
      }

      for (const [s, frames] of chainHighlightSpheres.entries()) {
        if (frames <= 1) chainHighlightSpheres.delete(s);
        else chainHighlightSpheres.set(s, frames - 1);
      }

      ctx.clearRect(0, 0, width, height);
      drawBackground();

      const topMargin = 58;
      const padB = 25;
      const padSide = 25;

      // 1. Advance slow roaming positions
      for (let i = 0; i < spheres.length; i++) {
        const s = spheres[i];
        s.x += s.vx * stasisFactor;
        s.y += s.vy * stasisFactor;
        s.rotation += s.rotSpeed * stasisFactor;

        // Decrement auditory speech highlight timer
        if (s.auditoryHighlight && s.auditoryHighlight > 0) {
          s.auditoryHighlight--;
        }

        // Screen edge bounds
        if (s.x - s.radius < padSide) {
          s.x = padSide + s.radius;
          s.vx = Math.abs(s.vx);
        } else if (s.x + s.radius > width - padSide) {
          s.x = width - padSide - s.radius;
          s.vx = -Math.abs(s.vx);
        }

        if (s.y - s.radius < topMargin) {
          s.y = topMargin + s.radius;
          s.vy = Math.abs(s.vy);
        } else if (s.y + s.radius > height - padB) {
          s.y = height - padB - s.radius;
          s.vy = -Math.abs(s.vy);
        }
      }

      // 2. Pairwise Non-Overlapping Collision Separation (Numbers will NOT overlap each other)
      for (let i = 0; i < spheres.length; i++) {
        for (let j = i + 1; j < spheres.length; j++) {
          const s1 = spheres[i];
          const s2 = spheres[j];
          const dx = s2.x - s1.x;
          const dy = s2.y - s1.y;
          const dist = Math.hypot(dx, dy);
          const minSeparation = s1.radius + s2.radius + 10; // Buffer so numbers never touch or overlap

          if (dist < minSeparation && dist > 0.0001) {
            const overlap = (minSeparation - dist) * 0.5;
            const nx = dx / dist;
            const ny = dy / dist;

            // Push apart smoothly
            s1.x -= nx * overlap;
            s1.y -= ny * overlap;
            s2.x += nx * overlap;
            s2.y += ny * overlap;

            // Elastic velocity exchange (serene, slow bounce)
            const dvx = s1.vx - s2.vx;
            const dvy = s1.vy - s2.vy;
            const dot = dvx * nx + dvy * ny;
            if (dot > 0) {
              s1.vx -= dot * nx * 0.8;
              s1.vy -= dot * ny * 0.8;
              s2.vx += dot * nx * 0.8;
              s2.vy += dot * ny * 0.8;
            }
          }
        }
      }

      // 3. Draw all 20 spheres
      for (let i = 0; i < spheres.length; i++) {
        drawSphere(spheres[i], time);
      }

      // 4. Tractor Beam Lock-on (Unified electric cyan beam)
      let best = null;
      let minDist = Math.max(340, width * 0.35);
      for (const s of spheres) {
        const d = Math.hypot(cursor.x - s.x, cursor.y - s.y);
        if (d < minDist) {
          minDist = d;
          best = s;
        }
      }
      targetedSphere = best;
      if (targetedSphere) {
        drawTractorBeam(targetedSphere.x, targetedSphere.y, time);
      }

      updateAndDrawFX();
      drawCursor(time);
    }

    animationId = requestAnimationFrame(loop);
  }

  // ══════════════════════════════════════════════════════════════════════════
  // 10. PUBLIC CONTROLS & LIFECYCLE
  // ══════════════════════════════════════════════════════════════════════════
  function launch(divisorNum = 6) {
    if (!GAME_CONFIGS[divisorNum]) divisorNum = 6;
    currentDivisor = divisorNum;
    activeGame = divisorNum;

    score = 0;
    combo = 1;
    caughtMultiples = new Set();
    questFactor = 2; // Always starts at 2nd term
    questTarget = currentDivisor * 2;
    shields = 3;
    consecutiveCorrect = 0;
    gamePaused = false;
    gameCleared = false;
    mistakesMade = 0;
    totalCaptures = 0;
    stasisFactor = 1.0;
    lastMoveTimestamp = performance.now();

    supernovas = [];
    floatingTexts = [];
    shockwaves = [];
    chainHighlightSpheres.clear();

    const overlay = document.getElementById('quantumDivisorGameOverlay');
    if (!overlay) return;

    overlay.style.display = 'block';
    overlay.setAttribute('aria-hidden', 'false');
    document.body.classList.add('qg-game-active');

    canvas = document.getElementById('quantumDivisorCanvas');
    if (canvas) {
      ctx = canvas.getContext('2d');
      resizeCanvas();
    }

    cosmicDust = [];
    for (let d = 0; d < 80; d++) {
      cosmicDust.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: 0.8 + Math.random() * 1.6,
        speed: 0.15 + Math.random() * 0.3
      });
    }

    initAudio();
    initSpheres();
    updateHUD();
    syncVoiceButton();

    const revModal = document.getElementById('qGameReviveModal');
    if (revModal) revModal.style.display = 'none';
    const vicModal = document.getElementById('qDivisorVictoryModal');
    if (vicModal) vicModal.style.display = 'none';

    if (animationId) cancelAnimationFrame(animationId);
    animationId = requestAnimationFrame(loop);
  }

  function exit() {
    activeGame = null;
    gamePaused = true;
    if (animationId) cancelAnimationFrame(animationId);

    const overlay = document.getElementById('quantumDivisorGameOverlay');
    if (overlay) {
      overlay.style.display = 'none';
      overlay.setAttribute('aria-hidden', 'true');
    }
    document.body.classList.remove('qg-game-active');

    const revModal = document.getElementById('qGameReviveModal');
    if (revModal) revModal.style.display = 'none';
    const vicModal = document.getElementById('qDivisorVictoryModal');
    if (vicModal) vicModal.style.display = 'none';
  }

  function resizeCanvas() {
    if (!canvas) return;
    const oldW = width || window.innerWidth;
    const oldH = height || window.innerHeight;
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    // If window resized, smoothly redistribute roaming spheres to fill full width
    if (spheres && spheres.length > 0 && oldW > 0 && oldH > 0 && oldW !== width) {
      const scaleX = width / oldW;
      const scaleY = height / oldH;
      spheres.forEach(s => {
        s.x = Math.max(s.radius + 20, Math.min(width - s.radius - 20, s.x * scaleX));
        s.y = Math.max(65 + s.radius + 10, Math.min(height - s.radius - 20, s.y * scaleY));
      });
    }

    if (activeGame) {
      cosmicNebulae = [
        { x: width * 0.2, y: height * 0.35, r: Math.max(width, height) * 0.45, color: 'rgba(56, 189, 248, 0.06)' },
        { x: width * 0.78, y: height * 0.65, r: Math.max(width, height) * 0.5, color: 'rgba(168, 85, 247, 0.05)' },
        { x: width * 0.5, y: height * 0.85, r: Math.max(width, height) * 0.38, color: 'rgba(239, 68, 68, 0.04)' }
      ];
    }
  }

  function onMouseMove(e) {
    cursor.targetX = e.clientX;
    cursor.targetY = e.clientY;
    cursor.active = true;
    lastMoveTimestamp = performance.now();
  }

  function onTouchMove(e) {
    if (e.touches && e.touches[0]) {
      cursor.targetX = e.touches[0].clientX;
      cursor.targetY = e.touches[0].clientY;
      cursor.active = true;
      lastMoveTimestamp = performance.now();
    }
  }

  function onTouchStart(e) {
    initAudio();
    if (e.touches && e.touches[0]) {
      cursor.x = e.touches[0].clientX;
      cursor.y = e.touches[0].clientY;
      cursor.targetX = e.touches[0].clientX;
      cursor.targetY = e.touches[0].clientY;
      cursor.active = true;
      lastMoveTimestamp = performance.now();
      triggerRemoteAbsorption();
    }
  }

  function onCanvasClick(e) {
    initAudio();
    if (gameCleared || gamePaused) return;

    // Check if student clicked directly on any sphere
    if (canvas) {
      const rect = canvas.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const clickY = e.clientY - rect.top;

      let clickedSphere = null;
      for (let i = 0; i < spheres.length; i++) {
        const s = spheres[i];
        if (Math.hypot(clickX - s.x, clickY - s.y) <= s.radius * 1.35) {
          clickedSphere = s;
          break;
        }
      }

      if (clickedSphere) {
        // Direct click on number sphere!
        targetedSphere = clickedSphere;
        cursor.x = clickedSphere.x;
        cursor.y = clickedSphere.y;
        cursor.targetX = clickedSphere.x;
        cursor.targetY = clickedSphere.y;
        triggerRemoteAbsorption();
        return;
      }
    }

    // Default: tractor beam remote absorption on locked-on target
    triggerRemoteAbsorption();
  }

  function onKeyDown(e) {
    if (!activeGame) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      exit();
    } else if (e.key === 'm' || e.key === 'M') {
      e.stopPropagation();
      audioMuted = !audioMuted;
      updateAudioToggleBtn();
    } else if (e.key === 'f' || e.key === 'F') {
      e.stopPropagation();
      toggleGameFullscreen();
    } else if (e.key === ' ' || e.code === 'Space') {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      triggerRemoteAbsorption();
    } else if (e.key === 'v' || e.key === 'V') {
      e.stopPropagation();
      cycleWisdomVision();
    }
  }

  function cycleWisdomVision() {
    if (wisdomVisionMode === 'ALL') wisdomVisionMode = 'PARITY';
    else if (wisdomVisionMode === 'PARITY') wisdomVisionMode = 'DIGIT_SUM';
    else wisdomVisionMode = 'ALL';

    const btn = document.getElementById('qGameWisdomVisionBtn');
    if (btn) {
      if (wisdomVisionMode === 'ALL') btn.textContent = '👁️ ALL';
      else if (wisdomVisionMode === 'PARITY') btn.textContent = '👁️ PARITY';
      else btn.textContent = '👁️ DIGIT-SUM';
    }
    playTone(660, 0.15, 'sine', 0.12);
  }

  function toggleGameFullscreen() {
    const overlay = document.getElementById('quantumDivisorGameOverlay');
    if (!document.fullscreenElement) {
      if (overlay && overlay.requestFullscreen) overlay.requestFullscreen().catch(() => {});
      else if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(() => {});
    } else {
      if (document.exitFullscreen) document.exitFullscreen().catch(() => {});
    }
  }

  function updateAudioToggleBtn() {
    const btn = document.getElementById('qGameAudioToggleBtn');
    if (btn) btn.textContent = audioMuted ? '🔇' : '🔊';
  }

  // DOM Bindings Initialization
  function initDOMBindings() {
    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('keydown', onKeyDown, true);

    const canvasEl = document.getElementById('quantumDivisorCanvas');
    if (canvasEl) {
      canvasEl.addEventListener('mousemove', onMouseMove);
      canvasEl.addEventListener('touchmove', onTouchMove, { passive: true });
      canvasEl.addEventListener('touchstart', onTouchStart, { passive: true });
      canvasEl.addEventListener('click', onCanvasClick);
    }

    const closeBtn = document.getElementById('qGameCloseBtn');
    if (closeBtn) closeBtn.addEventListener('click', exit);

    const audioBtn = document.getElementById('qGameAudioToggleBtn');
    if (audioBtn) {
      audioBtn.addEventListener('click', () => {
        initAudio();
        audioMuted = !audioMuted;
        updateAudioToggleBtn();
      });
    }

    const fsBtn = document.getElementById('qGameFullscreenBtn');
    if (fsBtn) fsBtn.addEventListener('click', toggleGameFullscreen);

    const visionBtn = document.getElementById('qGameWisdomVisionBtn');
    if (visionBtn) visionBtn.addEventListener('click', cycleWisdomVision);

    const rebootBtn = document.getElementById('qReviveRebootBtn');
    if (rebootBtn) {
      rebootBtn.addEventListener('click', () => {
        launch(currentDivisor);
      });
    }

    const defeatExitBtn = document.getElementById('qReviveExitBtn');
    if (defeatExitBtn) defeatExitBtn.addEventListener('click', exit);

    const vicNextBtn = document.getElementById('qVictoryNextLevel') || document.getElementById('qVictoryNextBtn');
    if (vicNextBtn) {
      vicNextBtn.addEventListener('click', () => {
        const order = [6, 7, 8, 9, 12, 13];
        const nextIdx = (order.indexOf(currentDivisor) + 1) % order.length;
        launch(order[nextIdx]);
      });
    }

    const vicPlayAgainBtn = document.getElementById('qVictoryPlayAgain') || document.getElementById('qVictoryRetryBtn');
    if (vicPlayAgainBtn) {
      vicPlayAgainBtn.addEventListener('click', () => {
        launch(currentDivisor);
      });
    }

    const vicCloseBtn = document.getElementById('qVictoryCloseBtn');
    if (vicCloseBtn) vicCloseBtn.addEventListener('click', exit);

    const launcherBtns = document.querySelectorAll('[data-divisor-launch], .qgame-btn-launch, .qg-header-pill');
    launcherBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const raw = btn.getAttribute('data-divisor-launch') || btn.getAttribute('data-divisor');
        const divNum = parseInt(raw, 10) || 6;
        launch(divNum);
      });
    });

    const tabBtns = document.querySelectorAll('.qg-tab-btn');
    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const divNum = parseInt(btn.getAttribute('data-divisor'), 10) || 6;
        launch(divNum);
      });
    });

    const voiceBtn = document.getElementById('qGameVoiceToggleBtn');
    if (voiceBtn) {
      voiceBtn.addEventListener('click', () => {
        if (window.WhisperFlowPro && typeof window.WhisperFlowPro.toggle === 'function') {
          window.WhisperFlowPro.toggle();
          syncVoiceButton();
        }
      });
    }

    const simBtn = document.getElementById('btnSimulateVoice');
    const simInp = document.getElementById('qGameVoiceSimInput');
    if (simBtn && simInp) {
      const doSim = () => {
        const val = simInp.value.trim();
        if (val) {
          handleSpokenTerm(val);
        }
      };
      simBtn.addEventListener('click', doSim);
      simInp.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          e.stopPropagation();
          doSim();
        }
      });
    }

    const absorbBtn = document.getElementById('btnVoiceAbsorb');
    if (absorbBtn) {
      absorbBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const highlighted = spheres.find(s => s.auditoryHighlight > 0);
        if (highlighted) {
          targetedSphere = highlighted;
          cursor.x = highlighted.x;
          cursor.y = highlighted.y;
          triggerRemoteAbsorption();
        }
      });
    }

    document.addEventListener('click', (e) => {
      const target = e.target.closest('[data-divisor-launch], .qgame-btn-launch');
      if (target) {
        e.preventDefault();
        const divNum = parseInt(target.getAttribute('data-divisor-launch') || target.getAttribute('data-divisor'), 10) || 6;
        launch(divNum);
      }
    });
  }

  function syncVoiceButton() {
    const btn = document.getElementById('qGameVoiceToggleBtn');
    if (!btn) return;
    const isProActive = !!(window.WhisperFlowPro && window.WhisperFlowPro.state && window.WhisperFlowPro.state.isActive);
    if (isProActive) {
      btn.textContent = '🎙️ Voice: ON';
      btn.classList.add('active');
      btn.setAttribute('title', 'Auditory Voice Active: Speak the next term to highlight it!');
    } else {
      btn.textContent = '🎙️ Voice: OFF';
      btn.classList.remove('active');
      btn.setAttribute('title', 'Click to activate Auditory Speech Recognition');
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initDOMBindings);
  } else {
    initDOMBindings();
  }

  const publicAPI = {
    launch: launch,
    exit: exit,
    isActive: () => !!activeGame,
    processVoiceInput: handleSpokenTerm,
    highlightAuditorySphere: highlightAuditorySphere,
    syncVoiceButton: syncVoiceButton,
    getCurrentQuestTarget: () => questTarget,
    getCurrentFactor: () => questFactor,
    setDivisor: (n) => launch(n),
    getDivisors: () => Object.keys(GAME_CONFIGS).map(Number)
  };
  window.QuantumDivisorGame = publicAPI;
  window.QuantumDivisorArcade = publicAPI;

})();
