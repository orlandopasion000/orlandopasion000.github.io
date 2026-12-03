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

  // Auditory Voice Recognition Chime (Joyful sparkling major arpeggio: E5 -> B5 -> E6 -> G#6)
  function playAuditoryChime() {
    if (audioMuted || !audioCtx) return;
    try {
      const now = audioCtx.currentTime;
      const notes = [
        { freq: 659.25, time: 0.00, dur: 0.38, vol: 0.14, type: 'sine' },      // E5
        { freq: 987.77, time: 0.07, dur: 0.42, vol: 0.16, type: 'sine' },      // B5
        { freq: 1318.51, time: 0.14, dur: 0.52, vol: 0.18, type: 'triangle' },  // E6
        { freq: 1661.22, time: 0.20, dur: 0.35, vol: 0.09, type: 'sine' }      // G#6 sparkle
      ];

      notes.forEach(n => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = n.type;
        osc.frequency.setValueAtTime(n.freq, now + n.time);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.setValueAtTime(n.vol, now + n.time);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + n.time + n.dur);

        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + n.time);
        osc.stop(now + n.time + n.dur);
      });
    } catch (_) {}
  }

  // ══════════════════════════════════════════════════════════════════════════
  // 3B. DIVISOR TARGET PHONETICS & ACCENT NORMALIZATION (TERMS 2-10 FOR 6, 7, 8, 9, 12, 13)
  // ══════════════════════════════════════════════════════════════════════════
  // Pre-compiled fast-path phonetic dictionary covering all target multiples across
  // divisors 6, 7, 8, 9, 12, 13, including international ESL accent variations
  // (e.g. Asian, Filipino, Hispanic, European, ESL diction: dirty->thirty, porty->forty, pipty->fifty, twelf->twelve)
  const DIVISOR_TARGET_PHONETICS = {
    // Multiples of 6 (Terms 2-10: 12, 18, 24, 30, 36, 42, 48, 54, 60)
    12: {
      canonical: '12',
      patterns: [
        /\b(?:twelve|twelv|twelf|twelb|twell|twel|dose|labindalawa|labing dalawa)\b/i,
        /\b(?:6\s*(?:x|\*|times)\s*2|six\s*(?:times|multiplied\s*by)\s*two)\b/i
      ],
      label: '12 (TWELVE)'
    },
    18: {
      canonical: '18',
      patterns: [
        /\b(?:eighteen|eytin|aytin|eightin|eitin|disiotso|labing-walo|labing walo)\b/i,
        /\b(?:6\s*(?:x|\*|times)\s*3|six\s*(?:times|multiplied\s*by)\s*(?:three|tree))\b/i
      ],
      label: '18 (EIGHTEEN)'
    },
    24: {
      canonical: '24',
      patterns: [
        /\b(?:twenty[\s-]?four|twenty[\s-]?por|twenti[\s-]?four|twenti[\s-]?por|bente[\s-]?kwatro|dalawampu't[\s-]?apat)\b/i,
        /\b(?:6\s*(?:x|\*|times)\s*4|six\s*(?:times|multiplied\s*by)\s*(?:four|por))\b/i,
        /\b(?:8\s*(?:x|\*|times)\s*3|eight\s*(?:times|multiplied\s*by)\s*(?:three|tree))\b/i,
        /\b(?:12\s*(?:x|\*|times)\s*2|twelve\s*(?:times|multiplied\s*by)\s*two)\b/i
      ],
      label: '24 (TWENTY-FOUR)'
    },
    30: {
      canonical: '30',
      patterns: [
        /\b(?:thirty|dirty|tirty|terty|turty|dirti|trenta|tatlumpu)\b/i,
        /\b(?:6\s*(?:x|\*|times)\s*5|six\s*(?:times|multiplied\s*by)\s*(?:five|payb))\b/i
      ],
      label: '30 (THIRTY)'
    },
    36: {
      canonical: '36',
      patterns: [
        /\b(?:thirty[\s-]?six|dirty[\s-]?six|tirty[\s-]?six|terty[\s-]?six|trenta[\s-]?y[\s-]?sais|tatlumpu't[\s-]?anim)\b/i,
        /\b(?:6\s*(?:x|\*|times)\s*6|six\s*(?:times|multiplied\s*by)\s*six)\b/i,
        /\b(?:9\s*(?:x|\*|times)\s*4|nine\s*(?:times|multiplied\s*by)\s*(?:four|por))\b/i,
        /\b(?:12\s*(?:x|\*|times)\s*3|twelve\s*(?:times|multiplied\s*by)\s*(?:three|tree))\b/i
      ],
      label: '36 (THIRTY-SIX)'
    },
    42: {
      canonical: '42',
      patterns: [
        /\b(?:forty[\s-]?two|porty[\s-]?two|poti[\s-]?two|poti[\s-]?tu|kuwarenta[\s-]?y[\s-]?dos|apatnapu't[\s-]?dalawa)\b/i,
        /\b(?:6\s*(?:x|\*|times)\s*7|six\s*(?:times|multiplied\s*by)\s*(?:seven|seben))\b/i,
        /\b(?:7\s*(?:x|\*|times)\s*6|seven\s*(?:times|multiplied\s*by)\s*six)\b/i
      ],
      label: '42 (FORTY-TWO)'
    },
    48: {
      canonical: '48',
      patterns: [
        /\b(?:forty[\s-]?eight|porty[\s-]?eight|porty[\s-]?eyt|fourty[\s-]?eight|kuwarenta[\s-]?y[\s-]?otso|apatnapu't[\s-]?walo)\b/i,
        /\b(?:6\s*(?:x|\*|times)\s*8|six\s*(?:times|multiplied\s*by)\s*(?:eight|eyt))\b/i,
        /\b(?:8\s*(?:x|\*|times)\s*6|eight\s*(?:times|multiplied\s*by)\s*six)\b/i,
        /\b(?:12\s*(?:x|\*|times)\s*4|twelve\s*(?:times|multiplied\s*by)\s*(?:four|por))\b/i
      ],
      label: '48 (FORTY-EIGHT)'
    },
    54: {
      canonical: '54',
      patterns: [
        /\b(?:fifty[\s-]?four|pipty[\s-]?four|pipty[\s-]?por|fipti[\s-]?four|singkuwenta[\s-]?y[\s-]?kwatro|limampu't[\s-]?apat)\b/i,
        /\b(?:6\s*(?:x|\*|times)\s*9|six\s*(?:times|multiplied\s*by)\s*nine)\b/i,
        /\b(?:9\s*(?:x|\*|times)\s*6|nine\s*(?:times|multiplied\s*by)\s*six)\b/i
      ],
      label: '54 (FIFTY-FOUR)'
    },
    60: {
      canonical: '60',
      patterns: [
        /\b(?:sixty|siksti|sixti|sikste|sisenta|animnapu)\b/i,
        /\b(?:6\s*(?:x|\*|times)\s*10|six\s*(?:times|multiplied\s*by)\s*ten)\b/i,
        /\b(?:12\s*(?:x|\*|times)\s*5|twelve\s*(?:times|multiplied\s*by)\s*(?:five|payb))\b/i
      ],
      label: '60 (SIXTY)'
    },

    // Multiples of 7 (Terms 2-10: 14, 21, 28, 35, 42, 49, 56, 63, 70)
    14: {
      canonical: '14',
      patterns: [
        /\b(?:fourteen|porteen|fourtin|purtin|fortin|katorse|labing-apat|labing apat)\b/i,
        /\b(?:7\s*(?:x|\*|times)\s*2|seven\s*(?:times|multiplied\s*by)\s*two)\b/i
      ],
      label: '14 (FOURTEEN)'
    },
    21: {
      canonical: '21',
      patterns: [
        /\b(?:twenty[\s-]?one|twenti[\s-]?one|twenty[\s-]?wan|bente[\s-]?uno|dalawampu't[\s-]?isa)\b/i,
        /\b(?:7\s*(?:x|\*|times)\s*3|seven\s*(?:times|multiplied\s*by)\s*(?:three|tree))\b/i
      ],
      label: '21 (TWENTY-ONE)'
    },
    28: {
      canonical: '28',
      patterns: [
        /\b(?:twenty[\s-]?eight|twenty[\s-]?eyt|twenti[\s-]?eight|bente[\s-]?otso|dalawampu't[\s-]?walo)\b/i,
        /\b(?:7\s*(?:x|\*|times)\s*4|seven\s*(?:times|multiplied\s*by)\s*(?:four|por))\b/i
      ],
      label: '28 (TWENTY-EIGHT)'
    },
    35: {
      canonical: '35',
      patterns: [
        /\b(?:thirty[\s-]?five|dirty[\s-]?five|dirty[\s-]?payb|tirty[\s-]?five|trenta[\s-]?y[\s-]?singko|tatlumpu't[\s-]?lima)\b/i,
        /\b(?:7\s*(?:x|\*|times)\s*5|seven\s*(?:times|multiplied\s*by)\s*(?:five|payb))\b/i
      ],
      label: '35 (THIRTY-FIVE)'
    },
    49: {
      canonical: '49',
      patterns: [
        /\b(?:forty[\s-]?nine|porty[\s-]?nine|fourty[\s-]?nine|kuwarenta[\s-]?y[\s-]?nuwebe|apatnapu't[\s-]?siyam)\b/i,
        /\b(?:7\s*(?:x|\*|times)\s*7|seven\s*(?:times|multiplied\s*by)\s*(?:seven|seben))\b/i
      ],
      label: '49 (FORTY-NINE)'
    },
    56: {
      canonical: '56',
      patterns: [
        /\b(?:fifty[\s-]?six|pipty[\s-]?six|fipti[\s-]?six|singkuwenta[\s-]?y[\s-]?sais|limampu't[\s-]?anim)\b/i,
        /\b(?:7\s*(?:x|\*|times)\s*8|seven\s*(?:times|multiplied\s*by)\s*(?:eight|eyt))\b/i,
        /\b(?:8\s*(?:x|\*|times)\s*7|eight\s*(?:times|multiplied\s*by)\s*(?:seven|seben))\b/i
      ],
      label: '56 (FIFTY-SIX)'
    },
    63: {
      canonical: '63',
      patterns: [
        /\b(?:sixty[\s-]?three|sixty[\s-]?tree|siksti[\s-]?tri|sisenta[\s-]?y[\s-]?tres|animnapu't[\s-]?tatlo)\b/i,
        /\b(?:7\s*(?:x|\*|times)\s*9|seven\s*(?:times|multiplied\s*by)\s*nine)\b/i,
        /\b(?:9\s*(?:x|\*|times)\s*7|nine\s*(?:times|multiplied\s*by)\s*(?:seven|seben))\b/i
      ],
      label: '63 (SIXTY-THREE)'
    },
    70: {
      canonical: '70',
      patterns: [
        /\b(?:seventy|sebenti|seventi|sebenty|setenta|pitumpu)\b/i,
        /\b(?:7\s*(?:x|\*|times)\s*10|seven\s*(?:times|multiplied\s*by)\s*ten)\b/i
      ],
      label: '70 (SEVENTY)'
    },

    // Multiples of 8 (Terms 2-10: 16, 24, 32, 40, 48, 56, 64, 72, 80)
    16: {
      canonical: '16',
      patterns: [
        /\b(?:sixteen|sikstin|sixtin|disisais|labing-anim|labing anim)\b/i,
        /\b(?:8\s*(?:x|\*|times)\s*2|eight\s*(?:times|multiplied\s*by)\s*two)\b/i
      ],
      label: '16 (SIXTEEN)'
    },
    32: {
      canonical: '32',
      patterns: [
        /\b(?:thirty[\s-]?two|dirty[\s-]?two|dirty[\s-]?tu|tirty[\s-]?two|trenta[\s-]?y[\s-]?dos|tatlumpu't[\s-]?dalawa)\b/i,
        /\b(?:8\s*(?:x|\*|times)\s*4|eight\s*(?:times|multiplied\s*by)\s*(?:four|por))\b/i
      ],
      label: '32 (THIRTY-TWO)'
    },
    40: {
      canonical: '40',
      patterns: [
        /\b(?:forty|porty|fourty|poti|kuwarenta|apatnapu)\b/i,
        /\b(?:8\s*(?:x|\*|times)\s*5|eight\s*(?:times|multiplied\s*by)\s*(?:five|payb))\b/i
      ],
      label: '40 (FORTY)'
    },
    64: {
      canonical: '64',
      patterns: [
        /\b(?:sixty[\s-]?four|sixty[\s-]?por|siksti[\s-]?four|sisenta[\s-]?y[\s-]?kwatro|animnapu't[\s-]?apat)\b/i,
        /\b(?:8\s*(?:x|\*|times)\s*8|eight\s*(?:times|multiplied\s*by)\s*(?:eight|eyt))\b/i
      ],
      label: '64 (SIXTY-FOUR)'
    },
    72: {
      canonical: '72',
      patterns: [
        /\b(?:seventy[\s-]?two|sebenti[\s-]?two|sebenti[\s-]?tu|setenta[\s-]?y[\s-]?dos|pitumpu't[\s-]?dalawa)\b/i,
        /\b(?:8\s*(?:x|\*|times)\s*9|eight\s*(?:times|multiplied\s*by)\s*nine)\b/i,
        /\b(?:9\s*(?:x|\*|times)\s*8|nine\s*(?:times|multiplied\s*by)\s*(?:eight|eyt))\b/i,
        /\b(?:12\s*(?:x|\*|times)\s*6|twelve\s*(?:times|multiplied\s*by)\s*six)\b/i
      ],
      label: '72 (SEVENTY-TWO)'
    },
    80: {
      canonical: '80',
      patterns: [
        /\b(?:eighty|ayti|eyti|eiti|otsenta|walumpu)\b/i,
        /\b(?:8\s*(?:x|\*|times)\s*10|eight\s*(?:times|multiplied\s*by)\s*ten)\b/i
      ],
      label: '80 (EIGHTY)'
    },

    // Multiples of 9 (Terms 2-10: 18, 27, 36, 45, 54, 63, 72, 81, 90)
    27: {
      canonical: '27',
      patterns: [
        /\b(?:twenty[\s-]?seven|twenty[\s-]?seben|twenti[\s-]?seven|bente[\s-]?siyete|dalawampu't[\s-]?pito)\b/i,
        /\b(?:9\s*(?:x|\*|times)\s*3|nine\s*(?:times|multiplied\s*by)\s*(?:three|tree))\b/i
      ],
      label: '27 (TWENTY-SEVEN)'
    },
    45: {
      canonical: '45',
      patterns: [
        /\b(?:forty[\s-]?five|porty[\s-]?five|porty[\s-]?payb|kuwarenta[\s-]?y[\s-]?singko|apatnapu't[\s-]?lima)\b/i,
        /\b(?:9\s*(?:x|\*|times)\s*5|nine\s*(?:times|multiplied\s*by)\s*(?:five|payb))\b/i
      ],
      label: '45 (FORTY-FIVE)'
    },
    81: {
      canonical: '81',
      patterns: [
        /\b(?:eighty[\s-]?one|ayti[\s-]?one|ayti[\s-]?wan|eyti[\s-]?one|otsenta[\s-]?y[\s-]?uno|walumpu't[\s-]?isa)\b/i,
        /\b(?:9\s*(?:x|\*|times)\s*9|nine\s*(?:times|multiplied\s*by)\s*nine)\b/i
      ],
      label: '81 (EIGHTY-ONE)'
    },
    90: {
      canonical: '90',
      patterns: [
        /\b(?:ninety|nainti|nineti|naynti|nobenta|siyamnapu)\b/i,
        /\b(?:9\s*(?:x|\*|times)\s*10|nine\s*(?:times|multiplied\s*by)\s*ten)\b/i
      ],
      label: '90 (NINETY)'
    },

    // Multiples of 12 (Terms 2-10: 24, 36, 48, 60, 72, 84, 96, 108, 120)
    84: {
      canonical: '84',
      patterns: [
        /\b(?:eighty[\s-]?four|ayti[\s-]?four|ayti[\s-]?por|eyti[\s-]?four|otsenta[\s-]?y[\s-]?kwatro|walumpu't[\s-]?apat)\b/i,
        /\b(?:12\s*(?:x|\*|times)\s*7|twelve\s*(?:times|multiplied\s*by)\s*(?:seven|seben))\b/i
      ],
      label: '84 (EIGHTY-FOUR)'
    },
    96: {
      canonical: '96',
      patterns: [
        /\b(?:ninety[\s-]?six|nainti[\s-]?six|naynti[\s-]?six|nobenta[\s-]?y[\s-]?sais|siyamnapu't[\s-]?anim)\b/i,
        /\b(?:12\s*(?:x|\*|times)\s*8|twelve\s*(?:times|multiplied\s*by)\s*(?:eight|eyt))\b/i
      ],
      label: '96 (NINETY-SIX)'
    },
    108: {
      canonical: '108',
      patterns: [
        /\b(?:one[\s-]?hundred[\s-]?eight|hundred[\s-]?eight|one[\s-]?oh[\s-]?eight|one[\s-]?zero[\s-]?eight|wan[\s-]?handred[\s-]?eyt|isang[\s-]?daan[\s-]?at[\s-]?walo)\b/i,
        /\b(?:12\s*(?:x|\*|times)\s*9|twelve\s*(?:times|multiplied\s*by)\s*nine)\b/i
      ],
      label: '108 (ONE HUNDRED EIGHT)'
    },
    120: {
      canonical: '120',
      patterns: [
        /\b(?:one[\s-]?hundred[\s-]?twenty|hundred[\s-]?twenty|one[\s-]?twenty|wan[\s-]?twenty|isang[\s-]?daan[\s-]?dalawampu)\b/i,
        /\b(?:12\s*(?:x|\*|times)\s*10|twelve\s*(?:times|multiplied\s*by)\s*ten)\b/i
      ],
      label: '120 (ONE HUNDRED TWENTY)'
    },

    // Multiples of 13 (Terms 2-10: 26, 39, 52, 65, 78, 91, 104, 117, 130)
    26: {
      canonical: '26',
      patterns: [
        /\b(?:twenty[\s-]?six|twenti[\s-]?six|bente[\s-]?sais|dalawampu't[\s-]?anim)\b/i,
        /\b(?:13\s*(?:x|\*|times)\s*2|thirteen\s*(?:times|multiplied\s*by)\s*two|dirteen\s*times\s*two)\b/i
      ],
      label: '26 (TWENTY-SIX)'
    },
    39: {
      canonical: '39',
      patterns: [
        /\b(?:thirty[\s-]?nine|dirty[\s-]?nine|tirty[\s-]?nine|trenta[\s-]?y[\s-]?nuwebe|tatlumpu't[\s-]?siyam)\b/i,
        /\b(?:13\s*(?:x|\*|times)\s*3|thirteen\s*(?:times|multiplied\s*by)\s*(?:three|tree))\b/i
      ],
      label: '39 (THIRTY-NINE)'
    },
    52: {
      canonical: '52',
      patterns: [
        /\b(?:fifty[\s-]?two|pipty[\s-]?two|pipty[\s-]?tu|fipti[\s-]?two|singkuwenta[\s-]?y[\s-]?dos)\b/i,
        /\b(?:13\s*(?:x|\*|times)\s*4|thirteen\s*(?:times|multiplied\s*by)\s*(?:four|por))\b/i
      ],
      label: '52 (FIFTY-TWO)'
    },
    65: {
      canonical: '65',
      patterns: [
        /\b(?:sixty[\s-]?five|sixty[\s-]?payb|siksti[\s-]?five|sisenta[\s-]?y[\s-]?singko)\b/i,
        /\b(?:13\s*(?:x|\*|times)\s*5|thirteen\s*(?:times|multiplied\s*by)\s*(?:five|payb))\b/i
      ],
      label: '65 (SIXTY-FIVE)'
    },
    78: {
      canonical: '78',
      patterns: [
        /\b(?:seventy[\s-]?eight|sebenti[\s-]?eight|sebenti[\s-]?eyt|setenta[\s-]?y[\s-]?otso)\b/i,
        /\b(?:13\s*(?:x|\*|times)\s*6|thirteen\s*(?:times|multiplied\s*by)\s*six)\b/i
      ],
      label: '78 (SEVENTY-EIGHT)'
    },
    91: {
      canonical: '91',
      patterns: [
        /\b(?:ninety[\s-]?one|nainti[\s-]?one|naynti[\s-]?one|nobenta[\s-]?y[\s-]?uno|siyamnapu't[\s-]?isa)\b/i,
        /\b(?:13\s*(?:x|\*|times)\s*7|thirteen\s*(?:times|multiplied\s*by)\s*(?:seven|seben))\b/i
      ],
      label: '91 (NINETY-ONE)'
    },
    104: {
      canonical: '104',
      patterns: [
        /\b(?:one[\s-]?hundred[\s-]?four|hundred[\s-]?four|one[\s-]?oh[\s-]?four|one[\s-]?zero[\s-]?four|wan[\s-]?handred[\s-]?por|isang[\s-]?daan[\s-]?at[\s-]?apat)\b/i,
        /\b(?:13\s*(?:x|\*|times)\s*8|thirteen\s*(?:times|multiplied\s*by)\s*(?:eight|eyt))\b/i
      ],
      label: '104 (ONE HUNDRED FOUR)'
    },
    117: {
      canonical: '117',
      patterns: [
        /\b(?:one[\s-]?hundred[\s-]?seventeen|hundred[\s-]?seventeen|one[\s-]?seventeen|wan[\s-]?seventeen|wan[\s-]?sebentin)\b/i,
        /\b(?:13\s*(?:x|\*|times)\s*9|thirteen\s*(?:times|multiplied\s*by)\s*nine)\b/i
      ],
      label: '117 (ONE HUNDRED SEVENTEEN)'
    },
    130: {
      canonical: '130',
      patterns: [
        /\b(?:one[\s-]?hundred[\s-]?thirty|hundred[\s-]?thirty|one[\s-]?thirty|wan[\s-]?thirty|wan[\s-]?dirty)\b/i,
        /\b(?:13\s*(?:x|\*|times)\s*10|thirteen\s*(?:times|multiplied\s*by)\s*ten)\b/i
      ],
      label: '130 (ONE HUNDRED THIRTY)'
    }
  };

  // Normalizes accented speech, regional ESL pronunciations, Web Speech homophones & math prefixes
  function normalizeSpeechDiction(rawText) {
    if (!rawText) return '';
    let text = rawText.toLowerCase().trim();

    // 1. Strip common equation conversational filler prefixes
    text = text.replace(/\b(?:the\s+)?(?:answer|result|solution|value|sagot)\s+(?:is|equals|to|\:|\=)?\s*/gi, ' ');
    text = text.replace(/\b(?:next\s+term|next\s+number|next\s+one|next|sunod)\s+(?:is|equals|\:|\=)?\s*/gi, ' next ');
    text = text.replace(/\b(?:it\s+is|it\'s|its|equal\s+to|equals|is)\s+/gi, ' ');
    text = text.replace(/\b(?:find|locate|point\s+to|show\s+me)\s+/gi, ' ');
    text = text.replace(/\b(?:um+|uh+|ah+|hmm+)\b/gi, ' ');

    // 2. Web Speech API Multi-Word Homophones for ESL Accents (Critical for real microphones!)
    text = text.replace(/\b(?:a\s+team|a\s+teen|hey\s+team|eating|haitian|eight\s+team)\b/gi, 'eighteen');
    text = text.replace(/\b(?:for\s+teen|for\s+team|four\s+team|fortune|parting)\b/gi, 'fourteen');
    text = text.replace(/\b(?:six\s+team|six\s+tin|six\s+thing|sick\s+teen|sex\s+teen)\b/gi, 'sixteen');
    text = text.replace(/\b(?:four\s+tea|for\s+tea|for\s+the)\b/gi, 'forty');
    text = text.replace(/\b(?:pip\s+tea|fifth\s+tea)\b/gi, 'fifty');
    text = text.replace(/\b(?:six\s+tea|six\s+d|six\s+dee)\b/gi, 'sixty');
    text = text.replace(/\b(?:seven\s+tea|seben\s+tea)\b/gi, 'seventy');
    text = text.replace(/\b(?:eight\s+tea|a\s+tea|hey\s+tea)\b/gi, 'eighty');
    text = text.replace(/\b(?:nine\s+tea|night\s+tea)\b/gi, 'ninety');

    // Hundreds shorthand ("one oh eight" -> "one hundred eight", "a hundred and four" -> "one hundred four")
    text = text.replace(/\b(?:one|1|wan)\s+(?:oh|o|zero)\s+(four|por|4)\b/gi, 'one hundred four');
    text = text.replace(/\b(?:one|1|wan)\s+(?:oh|o|zero)\s+(eight|eyt|ate|8)\b/gi, 'one hundred eight');
    text = text.replace(/\b(?:a|one|wan)\s+(?:hundred|handred|hundrid)\s+(?:and\s+)?/gi, 'one hundred ');
    text = text.replace(/\b(?:hundred|handred)\s+and\s+/gi, 'one hundred ');
    text = text.replace(/\b1\s+(17|20|30)\b/g, '1$1');

    // 3. Normalize ESL & regional English accent phonetics
    text = text.replace(/\b(?:dirty|turdy|birdie|tirty|terty|turty|dirti|thirty)\b/gi, 'thirty');
    text = text.replace(/\b(?:porty|fourty|poti|potee|potty|party|fawty)\b/gi, 'forty');
    text = text.replace(/\b(?:pipty|piptee|fipti|fiptee)\b/gi, 'fifty');
    text = text.replace(/\b(?:siksti|sixti|sikste)\b/gi, 'sixty');
    text = text.replace(/\b(?:sebenti|seventi|sebenty|seventee)\b/gi, 'seventy');
    text = text.replace(/\b(?:ayti|eyti|eyty|ayty|eiti|eightee|ady)\b/gi, 'eighty');
    text = text.replace(/\b(?:nainti|nineti|naynti|nintee)\b/gi, 'ninety');

    // Teens & Units
    text = text.replace(/\b(?:twelv|twelf|twelb|twell|twel|telve|dwell|well)\b/gi, 'twelve');
    text = text.replace(/\b(?:dirteen|tirteen|tertin|durtin)\b/gi, 'thirteen');
    text = text.replace(/\b(?:porteen|fourtin|purtin|fortin)\b/gi, 'fourteen');
    text = text.replace(/\b(?:piptin|fiftin|pipteen)\b/gi, 'fifteen');
    text = text.replace(/\b(?:sikstin|sixtin)\b/gi, 'sixteen');
    text = text.replace(/\b(?:sebentin|seventin|sebenteen)\b/gi, 'seventeen');
    text = text.replace(/\b(?:eytin|aytin|eightin|eitin)\b/gi, 'eighteen');
    text = text.replace(/\b(?:naintin|ninetin|nayntin)\b/gi, 'nineteen');

    text = text.replace(/\b(?:wan)\b/gi, 'one');
    text = text.replace(/\b(?:tu)\b/gi, 'two');
    text = text.replace(/\b(?:tree|tri|trii)\b/gi, 'three');
    text = text.replace(/\b(?:por|pore|fur)\b/gi, 'four');
    text = text.replace(/\b(?:payb|pive|faiv)\b/gi, 'five');
    text = text.replace(/\b(?:siks|sicks|sex)\b/gi, 'six');
    text = text.replace(/\b(?:seben|sebin|sevn)\b/gi, 'seven');
    text = text.replace(/\b(?:eyt|ate|ayt)\b/gi, 'eight');
    text = text.replace(/\b(?:handred|hundrid)\b/gi, 'hundred');

    // Contextual unit homophones right after tens/hundred ("forty to" -> "forty two", "twenty for" -> "twenty four", "sixty free" -> "sixty three")
    text = text.replace(/\b(twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred)\s+(?:to|too)\b/gi, '$1 two');
    text = text.replace(/\b(twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred)\s+for\b/gi, '$1 four');
    text = text.replace(/\b(twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred)\s+free\b/gi, '$1 three');
    text = text.replace(/\b(twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred)\s+won\b/gi, '$1 one');
    text = text.replace(/\b(twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred)\s+ate\b/gi, '$1 eight');

    return text.replace(/\s{2,}/g, ' ').trim();
  }

  // Dynamic Compound English Number Parser (Handles any spoken 0-999 phrase cleanly!)
  const EN_UNITS = {
    zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9,
    ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16,
    seventeen: 17, eighteen: 18, nineteen: 19
  };
  const EN_TENS = {
    twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90
  };

  function parseSpokenEnglishNumber(normText) {
    if (!normText) return null;
    const tokens = normText.replace(/-/g, ' ').split(/\s+/).filter(Boolean);
    let current = 0;
    let foundAny = false;
    const foundNumbers = [];

    for (let i = 0; i < tokens.length; i++) {
      const tok = tokens[i];
      if (tok === 'and') continue;

      if (tok === 'hundred') {
        current = (foundAny && current > 0 ? current : 1) * 100;
        foundAny = true;
      } else if (EN_TENS[tok] !== undefined) {
        if (foundAny && current < 100 && current > 0) {
          // Handle "one twenty" -> 120 or "one thirty" -> 130
          if (current === 1) {
            current = 100 + EN_TENS[tok];
          } else {
            foundNumbers.push(current);
            current = EN_TENS[tok];
          }
        } else {
          current += EN_TENS[tok];
        }
        foundAny = true;
      } else if (EN_UNITS[tok] !== undefined) {
        const u = EN_UNITS[tok];
        if (foundAny && current === 1 && u >= 10) {
          // Handle "one seventeen" -> 117
          current = 100 + u;
        } else if (foundAny && (current % 10 === 0) && u < 10) {
          current += u;
        } else if (foundAny) {
          foundNumbers.push(current);
          current = u;
        } else {
          current = u;
        }
        foundAny = true;
      } else {
        if (foundAny) {
          foundNumbers.push(current);
          current = 0;
          foundAny = false;
        }
      }
    }
    if (foundAny) foundNumbers.push(current);
    return foundNumbers.length > 0 ? foundNumbers : null;
  }

  // Acoustic Phonetic Signature + Levenshtein Fuzzy Scorer for Extreme Accent Resilience
  const NUMBER_CANONICAL_WORDS = {
    12: 'twelve', 14: 'fourteen', 16: 'sixteen', 18: 'eighteen',
    21: 'twenty one', 24: 'twenty four', 26: 'twenty six', 27: 'twenty seven', 28: 'twenty eight',
    30: 'thirty', 32: 'thirty two', 35: 'thirty five', 36: 'thirty six', 39: 'thirty nine',
    40: 'forty', 42: 'forty two', 45: 'forty five', 48: 'forty eight', 49: 'forty nine',
    52: 'fifty two', 54: 'fifty four', 56: 'fifty six',
    60: 'sixty', 63: 'sixty three', 64: 'sixty four', 65: 'sixty five',
    70: 'seventy', 72: 'seventy two', 78: 'seventy eight',
    80: 'eighty', 81: 'eighty one', 84: 'eighty four',
    90: 'ninety', 91: 'ninety one', 96: 'ninety six',
    104: 'one hundred four', 108: 'one hundred eight', 117: 'one hundred seventeen',
    120: 'one hundred twenty', 130: 'one hundred thirty'
  };

  function phoneticCode(str) {
    return (str || '')
      .toLowerCase()
      .replace(/[^a-z]/g, '')
      .replace(/ph/g, 'f')
      .replace(/th/g, 't')
      .replace(/[vw]/g, 'f')
      .replace(/[bp]/g, 'p')
      .replace(/[dt]/g, 't')
      .replace(/[ckqg]/g, 'k')
      .replace(/[sz]/g, 's')
      .replace(/(.)\1+/g, '$1')
      .replace(/[aeiouy]/g, '');
  }

  function levenshteinDist(a, b) {
    if (a === b) return 0;
    if (!a.length) return b.length;
    if (!b.length) return a.length;
    const prev = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      let cur = [i];
      for (let j = 1; j <= b.length; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        cur[j] = Math.min(cur[j - 1] + 1, prev[j] + 1, prev[j - 1] + cost);
      }
      for (let j = 0; j <= b.length; j++) prev[j] = cur[j];
    }
    return prev[b.length];
  }

  function fuzzyMatchOnBoardSphere(normText) {
    if (!normText || normText.length < 2) return null;

    // Build sliding 1, 2, and 3-word windows (+ full phrase) so filler words never dilute phonetic scores
    const words = normText.replace(/[^a-z0-9\s-]/g, ' ').replace(/-/g, ' ').split(/\s+/).filter(Boolean);
    const windows = new Set([normText.trim()]);
    for (let i = 0; i < words.length; i++) {
      windows.add(words[i]);
      if (i + 1 < words.length) windows.add(`${words[i]} ${words[i + 1]}`);
      if (i + 2 < words.length) windows.add(`${words[i]} ${words[i + 1]} ${words[i + 2]}`);
    }

    // Focus strictly on multiples of 6, 7, 8, 9, 12, and 13 currently on the board (questTarget first!)
    const candidates = [];
    const qSphere = spheres.find(s => s.value === questTarget);
    if (qSphere) candidates.push(qSphere);
    spheres.forEach(s => {
      if (s.value !== questTarget && s.value % currentDivisor === 0 && NUMBER_CANONICAL_WORDS[s.value]) {
        candidates.push(s);
      }
    });

    let bestMatch = null;
    let bestScore = 0;

    for (const s of candidates) {
      const canonical = NUMBER_CANONICAL_WORDS[s.value];
      if (!canonical) continue;
      const targetRaw = canonical.replace(/[^a-z]/g, '');
      const targetCode = phoneticCode(canonical);
      if (!targetCode) continue;

      const isQuest = s.value === questTarget;
      const threshold = isQuest ? 0.62 : 0.72;
      const bonus = isQuest ? 0.10 : 0;

      for (const win of windows) {
        if (!win || win.length < 3) continue;
        const winRaw = win.replace(/[^a-z]/g, '');
        const winCode = phoneticCode(win);
        if (winRaw.length < 3 && winCode.length < 2) continue;

        let sim = 0;
        if (winCode.length >= 2) {
          const dCode = levenshteinDist(winCode, targetCode);
          sim = Math.max(sim, 1 - dCode / Math.max(winCode.length, targetCode.length));
        }
        if (winRaw.length >= 3) {
          const dRaw = levenshteinDist(winRaw, targetRaw);
          sim = Math.max(sim, 1 - dRaw / Math.max(winRaw.length, targetRaw.length));
        }
        // Clipped-prefix credit ONLY for genuine cutoffs (1-2 missing trailing letters, NEVER hijacking complete tens like "thirty" -> 30!)
        const isCompleteNumberWord = EN_TENS[win] !== undefined || EN_UNITS[win] !== undefined;
        if (!isCompleteNumberWord && winRaw.length >= 4 && winRaw.length >= targetRaw.length - 2 && targetRaw.startsWith(winRaw)) {
          sim = Math.max(sim, 0.90);
        }

        const score = sim + bonus;
        if (score >= threshold && score > bestScore) {
          bestScore = score;
          const spec = DIVISOR_TARGET_PHONETICS[s.value];
          bestMatch = {
            number: s.value,
            label: spec ? spec.label : `${s.value} (${canonical.toUpperCase()})`,
            isQuest
          };
        }
      }
    }

    return bestMatch;
  }

  // ══════════════════════════════════════════════════════════════════════════
  // 3C. GENERAL AUDITORY SPEECH NUMBER DICTIONARY (ENGLISH & FILIPINO)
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

  // ACTIVE-QUEST & 37-MULTIPLE ULTRA-SENSITIVE ASR CONFUSION MATRIX (Divisors 6, 7, 8, 9, 12, 13!)
  const ACTIVE_QUEST_CONFUSIONS = {
    12: /\b(?:twelve|twelfth|twelf|twelv|twelb|twell|twel|telve|tuwelb|twal|twalve|tell|towel|well|dwell|swell|valve|wealth|delve|quell|twirl|troll|toil|to\s+well|to\s+help|to\s+hell|help|shelf|self|elf|bell|fell|shell|spell|one\s+two|1\s+2|dose|doce)\b/i,
    14: /\b(?:fourteen|fourteenth|porteen|fourtin|purtin|fortin|for\s+teen|for\s+team|four\s+team|fortune|parting|folding|faulting|porting|one\s+four|1\s+4|katorse)\b/i,
    16: /\b(?:sixteen|sixteenth|sikstin|sixtin|six\s+team|six\s+tin|six\s+thing|sick\s+teen|sick\s+team|sex\s+teen|succeed|one\s+six|1\s+6|disisais)\b/i,
    18: /\b(?:eighteen|eighteenth|eytin|aytin|eightin|eitin|a\s+team|a\s+teen|hey\s+team|hey\s+teen|eating|heating|meeting|beating|seating|acting|aging|eaten|haitian|a\s+thing|8\s+teen|8\s+10|eight\s+team|eight\s+teen|eight\s+ten|one\s+eight|1\s+8|disiotso)\b/i,
    21: /\b(?:twenty[\s-]?one|twenty[\s-]?won|twenty[\s-]?wan|20[\s-]?won|twin\s+one|2\s+1|two\s+one)\b/i,
    24: /\b(?:twenty[\s-]?four|twenty[\s-]?for|twenty[\s-]?fore|20[\s-]?for|twin\s+four|twin\s+before|2\s+4|two\s+four)\b/i,
    26: /\b(?:twenty[\s-]?six|twenty[\s-]?sex|twenty[\s-]?sicks|20[\s-]?sex|twin\s+six|2\s+6|two\s+six)\b/i,
    27: /\b(?:twenty[\s-]?seven|twenty[\s-]?seben|twin\s+seven|2\s+7|two\s+seven)\b/i,
    28: /\b(?:twenty[\s-]?eight|twenty[\s-]?ate|twenty[\s-]?hate|20[\s-]?ate|twin\s+eight|2\s+8|two\s+eight)\b/i,
    30: /\b(?:thirty|dirty|turdy|birdie|tirty|terty|thursday|3\s+0|three\s+zero|three\s+oh)\b/i,
    32: /\b(?:thirty[\s-]?two|dirty[\s-]?two|thirty[\s-]?to|thirty[\s-]?too|dirty[\s-]?to|30[\s-]?to|3\s+2|three\s+two)\b/i,
    35: /\b(?:thirty[\s-]?five|dirty[\s-]?five|thirty[\s-]?pipe|3\s+5|three\s+five)\b/i,
    36: /\b(?:thirty[\s-]?six|dirty[\s-]?six|thirty[\s-]?sex|dirty[\s-]?sex|30[\s-]?sex|3\s+6|three\s+six)\b/i,
    39: /\b(?:thirty[\s-]?nine|dirty[\s-]?nine|tirty[\s-]?nine|3\s+9|three\s+nine)\b/i,
    40: /\b(?:forty|porty|potty|party|fawty|four\s+tea|for\s+tea|for\s+the|4\s+0|four\s+zero)\b/i,
    42: /\b(?:forty[\s-]?two|porty[\s-]?two|forty[\s-]?to|forty[\s-]?too|for\s+tea\s+to|for\s+the\s+two|40[\s-]?to|4\s+2|four\s+two)\b/i,
    45: /\b(?:forty[\s-]?five|porty[\s-]?five|for\s+the\s+five|forty[\s-]?pipe|4\s+5|four\s+five)\b/i,
    48: /\b(?:forty[\s-]?eight|porty[\s-]?eight|forty[\s-]?ate|for\s+the\s+eight|40[\s-]?ate|4\s+8|four\s+eight)\b/i,
    49: /\b(?:forty[\s-]?nine|porty[\s-]?nine|for\s+the\s+nine|4\s+9|four\s+nine)\b/i,
    52: /\b(?:fifty[\s-]?two|pipty[\s-]?two|fifty[\s-]?to|fifty[\s-]?too|fifth\s+two|50[\s-]?to|5\s+2|five\s+two)\b/i,
    54: /\b(?:fifty[\s-]?four|pipty[\s-]?four|fifty[\s-]?for|fifth\s+four|50[\s-]?for|5\s+4|five\s+four)\b/i,
    56: /\b(?:fifty[\s-]?six|pipty[\s-]?six|fifty[\s-]?sex|fifth\s+six|50[\s-]?sex|5\s+6|five\s+six)\b/i,
    60: /\b(?:sixty|siksti|six\s+tea|six\s+d|six\s+dee|6\s+0|six\s+zero)\b/i,
    63: /\b(?:sixty[\s-]?three|sixty[\s-]?tree|sixty[\s-]?free|60[\s-]?free|6\s+3|six\s+three)\b/i,
    64: /\b(?:sixty[\s-]?four|sixty[\s-]?for|60[\s-]?for|6\s+4|six\s+four)\b/i,
    65: /\b(?:sixty[\s-]?five|sixty[\s-]?pipe|6\s+5|six\s+five)\b/i,
    70: /\b(?:seventy|sebenti|seven\s+tea|seven\s+d|7\s+0|seven\s+zero)\b/i,
    72: /\b(?:seventy[\s-]?two|seventy[\s-]?to|seventy[\s-]?too|70[\s-]?to|7\s+2|seven\s+two)\b/i,
    78: /\b(?:seventy[\s-]?eight|seventy[\s-]?ate|70[\s-]?ate|7\s+8|seven\s+eight)\b/i,
    80: /\b(?:eighty|ayti|eyti|eight\s+tea|a\s+tea|ady|8\s+0|eight\s+zero)\b/i,
    81: /\b(?:eighty[\s-]?one|eighty[\s-]?won|80[\s-]?won|8\s+1|eight\s+one)\b/i,
    84: /\b(?:eighty[\s-]?four|eighty[\s-]?for|80[\s-]?for|8\s+4|eight\s+four)\b/i,
    90: /\b(?:ninety|nainti|nine\s+tea|nine\s+d|9\s+0|nine\s+zero)\b/i,
    91: /\b(?:ninety[\s-]?one|ninety[\s-]?won|90[\s-]?won|9\s+1|nine\s+one)\b/i,
    96: /\b(?:ninety[\s-]?six|ninety[\s-]?sex|90[\s-]?sex|9\s+6|nine\s+six)\b/i,
    104: /\b(?:1\s+0\s+4|10\s+4|one\s+zero\s+four|one\s+oh\s+four|one\s+o\s+four|hundred\s+for|10\s+four)\b/i,
    108: /\b(?:1\s+0\s+8|10\s+8|one\s+zero\s+eight|one\s+oh\s+eight|one\s+o\s+eight|hundred\s+ate|10\s+eight|10\s+ate)\b/i,
    117: /\b(?:1\s+1\s+7|11\s+7|one\s+one\s+seven|one\s+seven\s+teen|one\s+seventeen|1\s+17)\b/i,
    120: /\b(?:1\s+2\s+0|12\s+0|one\s+two\s+zero|one\s+twenty|1\s+20)\b/i,
    130: /\b(?:1\s+3\s+0|13\s+0|one\s+three\s+zero|one\s+thirty|one\s+dirty|1\s+30)\b/i
  };

  // Bidirectional Teen/Ty Acoustic Twin Map (covers all 6 pairs: 13↔30, 14↔40, 16↔60, 17↔70, 18↔80, 19↔90!)
  const TEEN_TY_TWINS = {
    13: 30, 30: 13,
    14: 40, 40: 14,
    16: 60, 60: 16,
    17: 70, 70: 17,
    18: 80, 80: 18,
    19: 90, 90: 19
  };

  const TWIN_NO_UNIT_AHEAD = '(?!\\s*[-]?(?:one|two|three|four|five|six|seven|eight|nine|won|to|too|for|fore|free|tree|ate|hate|seben|payb|por|pipe|sex|sicks|[1-9])\\b)';
  const TEEN_TY_TWIN_PATTERNS = {
    13: new RegExp(`\\b(?:thirteen|dirteen|tirteen|tertin|13)\\b${TWIN_NO_UNIT_AHEAD}`, 'i'),
    14: new RegExp(`\\b(?:fourteen|porteen|fourtin|fortin|14)\\b${TWIN_NO_UNIT_AHEAD}`, 'i'),
    16: new RegExp(`\\b(?:sixteen|sikstin|sixtin|16)\\b${TWIN_NO_UNIT_AHEAD}`, 'i'),
    17: new RegExp(`\\b(?:seventeen|sebentin|seventin|17)\\b${TWIN_NO_UNIT_AHEAD}`, 'i'),
    18: new RegExp(`\\b(?:eighteen|eytin|aytin|eightin|18)\\b${TWIN_NO_UNIT_AHEAD}`, 'i'),
    19: new RegExp(`\\b(?:nineteen|naintin|ninetin|19)\\b${TWIN_NO_UNIT_AHEAD}`, 'i'),
    30: new RegExp(`\\b(?:thirty|dirty|tirty|30)\\b${TWIN_NO_UNIT_AHEAD}`, 'i'),
    40: new RegExp(`\\b(?:forty|porty|fawty|40)\\b${TWIN_NO_UNIT_AHEAD}`, 'i'),
    60: new RegExp(`\\b(?:sixty|siksti|60)\\b${TWIN_NO_UNIT_AHEAD}`, 'i'),
    70: new RegExp(`\\b(?:seventy|sebenti|70)\\b${TWIN_NO_UNIT_AHEAD}`, 'i'),
    80: new RegExp(`\\b(?:eighty|ayti|eyti|80)\\b${TWIN_NO_UNIT_AHEAD}`, 'i'),
    90: new RegExp(`\\b(?:ninety|nainti|90)\\b${TWIN_NO_UNIT_AHEAD}`, 'i')
  };

  // 10x FASTER MULTI-TIER AUDITORY SPEECH PARSER (WITH ACTIVE-QUEST CONFUSION MATRIX & PHONETIC FUZZY AI)
  function parseNumberFromSpeech(transcript) {
    if (!transcript) return null;
    const raw = transcript.trim();
    const text = normalizeSpeechDiction(raw);

    // 0. Instant Active-Quest Priority Checks (ALWAYS beats non-quest distractor digits!)
    // 0A. Term Factor Reference ("term 7", "term ten", "second term") -> instant questTarget!
    if (questFactor) {
      const numWords = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
      const ordWords = ['', 'first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth'];
      const termRegex = new RegExp(`\\b(?:term\\s*${questFactor}|term\\s*${numWords[questFactor] || ''}|${ordWords[questFactor] || ''}\\s*term)\\b`, 'i');
      if (termRegex.test(text) || termRegex.test(raw)) {
        return { number: questTarget, label: `TERM ${questFactor} (${questTarget})`, isQuest: true };
      }
    }

    // 0B. Direct Digits Check for Active questTarget (including split digits "1 2" -> 12, "1 8" -> 18, "1 0 8" -> 108)
    const digitMatches = [];
    const digitRe = /(?:^|[^\d])(\d{1,3})(?:st|nd|rd|th)?(?=$|[^\d])/g;
    let dm;
    while ((dm = digitRe.exec(text)) !== null) {
      digitMatches.push(dm[1]);
    }
    if (digitMatches.length > 0) {
      const joinedNum = digitMatches.length >= 2 ? parseInt(digitMatches.join(''), 10) : NaN;
      if (joinedNum === questTarget) {
        const spec = DIVISOR_TARGET_PHONETICS[questTarget];
        return { number: questTarget, label: spec ? spec.label : String(questTarget), isQuest: true };
      }
      for (const m of digitMatches) {
        const num = parseInt(m, 10);
        if (num === questTarget) {
          const spec = DIVISOR_TARGET_PHONETICS[questTarget];
          return { number: questTarget, label: spec ? spec.label : String(questTarget), isQuest: true };
        }
      }
      // Teen/Ty Acoustic Twin Disambiguation (always triggers if twin isn't a valid multiple of currentDivisor!)
      const twin = TEEN_TY_TWINS[questTarget];
      if (twin && ((twin % currentDivisor !== 0) || !spheres.some(s => s.value === twin))) {
        for (const m of digitMatches) {
          if (parseInt(m, 10) === twin) {
            const spec = DIVISOR_TARGET_PHONETICS[questTarget];
            return { number: questTarget, label: spec ? spec.label : String(questTarget), isQuest: true };
          }
        }
      }
    }

    // 1. Instant Quest Target Phonetics + Active-Quest ASR Confusion Matrix + Clipped Quest Prefix (beats distractor digits!)
    if (questTarget && DIVISOR_TARGET_PHONETICS[questTarget]) {
      const qTargetSpec = DIVISOR_TARGET_PHONETICS[questTarget];
      for (const pat of qTargetSpec.patterns) {
        if (pat.test(text) || pat.test(raw)) {
          return { number: questTarget, label: qTargetSpec.label, isQuest: true };
        }
      }
      const confPat = ACTIVE_QUEST_CONFUSIONS[questTarget];
      if (confPat && (confPat.test(text) || confPat.test(raw))) {
        return { number: questTarget, label: qTargetSpec.label, isQuest: true };
      }
      // Check active-quest acoustic twin word (e.g. "thirteen" -> 30 on Divisor 6, "seventeen" -> 70 on Divisor 7)
      const twin = TEEN_TY_TWINS[questTarget];
      if (twin && ((twin % currentDivisor !== 0) || !spheres.some(s => s.value === twin))) {
        const twinPat = TEEN_TY_TWIN_PATTERNS[twin];
        if (twinPat && (twinPat.test(text) || twinPat.test(raw))) {
          return { number: questTarget, label: qTargetSpec.label, isQuest: true };
        }
      }
      // Check clipped active-quest prefix BEFORE standalone tens ("twenty fou" -> 24, "thirty si" -> 36, "forty eigh" -> 48!)
      const qCanon = NUMBER_CANONICAL_WORDS[questTarget];
      if (qCanon) {
        const qRaw = qCanon.replace(/[^a-z]/g, '');
        const cleanRaw = text.replace(/[^a-z]/g, '');
        const isExactTenOrUnit = EN_TENS[text] !== undefined || EN_UNITS[text] !== undefined;
        if (!isExactTenOrUnit && cleanRaw.length >= 4 && cleanRaw.length >= qRaw.length - 2 && qRaw.startsWith(cleanRaw)) {
          return { number: questTarget, label: qTargetSpec.label, isQuest: true };
        }
      }
    }

    // 2. Non-Quest Direct Digits on Board (e.g. student spoke another sphere number on screen)
    if (digitMatches.length > 0) {
      for (const m of digitMatches) {
        const num = parseInt(m, 10);
        if (!isNaN(num) && spheres.some(s => s.value === num)) {
          const spec = DIVISOR_TARGET_PHONETICS[num];
          return { number: num, label: spec ? spec.label : String(num), isQuest: num === questTarget };
        }
      }
    }

    // 3. Conversational / Semantic Direct Shortcuts
    if (/\b(?:next\s*term|next|sunod|sagot|answer|correct|target)\b/i.test(text)) {
      return { number: questTarget, label: `NEXT TERM (${questTarget})`, isQuest: true };
    }

    // 4. Divisor Target Multiples Fast-Path (Compound multiples checked BEFORE round tens so "dirty six" -> 36 beats 30!)
    const cfg = GAME_CONFIGS[currentDivisor];
    if (cfg && cfg.targetMultiples) {
      const orderedMultiples = [...cfg.targetMultiples].sort((a, b) => {
        const aRoundTen = (a >= 20 && a <= 90 && a % 10 === 0) ? 1 : 0;
        const bRoundTen = (b >= 20 && b <= 90 && b % 10 === 0) ? 1 : 0;
        if (aRoundTen !== bRoundTen) return aRoundTen - bRoundTen; // Non-round-tens (e.g. 36, 48, 108) first!
        return b - a;
      });
      for (const val of orderedMultiples) {
        if (val === questTarget) continue;
        const spec = DIVISOR_TARGET_PHONETICS[val];
        if (spec) {
          for (const pat of spec.patterns) {
            if (pat.test(text) || pat.test(raw)) {
              return { number: val, label: spec.label, isQuest: false };
            }
          }
        }
        // Also allow sibling compound multiples (>= 20) to match their confusion patterns when on board!
        if (val >= 20 && spheres.some(s => s.value === val)) {
          const sibConf = ACTIVE_QUEST_CONFUSIONS[val];
          if (sibConf && (sibConf.test(text) || sibConf.test(raw))) {
            return { number: val, label: spec ? spec.label : String(val), isQuest: false };
          }
        }
      }
    }

    // 5. Dynamic Compound English Number Parser (Handles any 0-999 spoken phrase!)
    const compoundNums = parseSpokenEnglishNumber(text);
    if (compoundNums) {
      if (compoundNums.includes(questTarget)) {
        const spec = DIVISOR_TARGET_PHONETICS[questTarget];
        return { number: questTarget, label: spec ? spec.label : String(questTarget), isQuest: true };
      }
      for (const n of compoundNums) {
        if (spheres.some(s => s.value === n)) {
          const spec = DIVISOR_TARGET_PHONETICS[n];
          return { number: n, label: spec ? spec.label : String(n), isQuest: n === questTarget };
        }
      }
    }

    // 6. Acoustic Phonetic Fuzzy Matcher (Prioritizes on-board multiples of 6, 7, 8, 9, 12, 13 BEFORE generic distractor words!)
    const fuzzy = fuzzyMatchOnBoardSphere(text);
    if (fuzzy) return fuzzy;

    // 7. Global Phonetic Target Multiples (Across all divisors)
    for (const valStr in DIVISOR_TARGET_PHONETICS) {
      const val = Number(valStr);
      if (val === questTarget) continue;
      const spec = DIVISOR_TARGET_PHONETICS[val];
      for (const pat of spec.patterns) {
        if (pat.test(text) || pat.test(raw)) {
          return { number: val, label: spec.label, isQuest: false };
        }
      }
    }

    // 8. Comprehensive Word-to-Number Fallback (Tagalog + English distractors)
    const sortedWords = Object.keys(WORD_TO_NUMBER).sort((a, b) => b.length - a.length);
    for (const w of sortedWords) {
      const escaped = w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/'/g, "['’]?");
      const re = new RegExp(`\\b${escaped}\\b`, 'i');
      if (re.test(text) || re.test(raw)) {
        const val = WORD_TO_NUMBER[w];
        return { number: val, label: w.toUpperCase(), isQuest: val === questTarget };
      }
    }

    return null;
  }

  let lastAuditoryVal = null;
  let lastAuditoryChimeAt = 0;

  function handleInGameVoiceCommand(spokenText) {
    const clean = (spokenText || '').trim().toLowerCase();
    // Hands-free Catch of currently highlighted sphere!
    if (/^(?:catch|catch it|absorb|absorb it|got it|yes|boom|grab|grab it)$/.test(clean)) {
      const highlighted = spheres.find(s => s.auditoryHighlight > 0);
      if (highlighted) {
        targetedSphere = highlighted;
        cursor.x = highlighted.x;
        cursor.y = highlighted.y;
        triggerRemoteAbsorption();
        return true;
      }
    }
    // Switch Divisor Level by Voice ("divisor 8", "switch to 12")
    const switchMatch = clean.match(/^(?:switch to|divisor|level|game)\s+(6|7|8|9|12|13)$/);
    if (switchMatch) {
      const d = parseInt(switchMatch[1], 10);
      if (GAME_CONFIGS[d] && d !== currentDivisor) {
        launch(d);
        return true;
      }
    }
    // Toggle Wisdom Vision
    if (/^(?:vision|wisdom vision|digit sum|parity)$/.test(clean)) {
      cycleWisdomVision();
      return true;
    }
    return false;
  }

  function handleSpokenTerm(spokenText) {
    if (!activeGame || gameCleared || gamePaused) return false;
    if (!spokenText || !spokenText.trim()) return false;

    // Check in-game hands-free commands first ("catch", "divisor 8", "vision")
    if (handleInGameVoiceCommand(spokenText)) return true;

    const parsed = parseNumberFromSpeech(spokenText);
    if (!parsed) return false;

    const targetVal = parsed.number;
    const matched = spheres.find(s => s.value === targetVal);
    if (matched) {
      highlightAuditorySphere(matched, parsed.label || String(targetVal), parsed.isQuest);
      return true;
    }

    if (targetVal === questTarget) {
      const qSphere = spheres.find(s => s.value === questTarget);
      if (qSphere) {
        highlightAuditorySphere(qSphere, parsed.label || String(questTarget), true);
        return true;
      }
    }

    return false;
  }

  // N-BEST MULTI-HYPOTHESIS PROCESSOR (Receives ALL 5 Web Speech API alternatives simultaneously!)
  function processVoiceCandidates(candidates) {
    if (!activeGame || gameCleared || gamePaused) return false;
    if (!Array.isArray(candidates) || candidates.length === 0) return false;

    // Pass 0: Check hands-free catch / switch command on top hypothesis
    if (handleInGameVoiceCommand(candidates[0].text)) return true;

    // Build expanded snippets (full phrase + trailing 2-3 words for zero-latency mid-sentence lock)
    const testStrings = [];
    for (const c of candidates) {
      if (!c || !c.text) continue;
      const t = c.text.trim();
      if (!t) continue;
      testStrings.push(t);
      const toks = t.split(/\s+/);
      if (toks.length >= 2) testStrings.push(toks.slice(-2).join(' '));
      if (toks.length >= 3) testStrings.push(toks.slice(-3).join(' '));
    }

    // Pass 1: Prioritize ANY hypothesis matching active questTarget!
    let bestNonQuest = null;
    for (const phrase of testStrings) {
      const parsed = parseNumberFromSpeech(phrase);
      if (!parsed) continue;
      if (parsed.number === questTarget) {
        const qSphere = spheres.find(s => s.value === questTarget);
        if (qSphere) {
          highlightAuditorySphere(qSphere, parsed.label || String(questTarget), true);
          return true;
        }
      } else if (!bestNonQuest) {
        const other = spheres.find(s => s.value === parsed.number);
        if (other) bestNonQuest = { sphere: other, parsed };
      }
    }

    // Pass 2: Highlight best non-quest sphere spoken
    if (bestNonQuest) {
      highlightAuditorySphere(
        bestNonQuest.sphere,
        bestNonQuest.parsed.label || String(bestNonQuest.parsed.number),
        false
      );
      return true;
    }

    return false;
  }

  function highlightAuditorySphere(targetSphere, spokenLabel = '', isQuestTarget = false) {
    if (!targetSphere) return;

    const now = performance.now();
    const isSameSphere = (lastAuditoryVal === targetSphere.value && targetSphere.auditoryHighlight > 0);

    // Reset previous auditory highlights on other spheres
    spheres.forEach(s => {
      if (s !== targetSphere) {
        s.auditoryHighlight = 0;
        s.auditoryHighlightUntil = 0;
      }
    });

    // Wall-clock 5 full seconds (consistent across 60Hz, 120Hz, and 144Hz screens!)
    targetSphere.auditoryHighlightUntil = now + 5000;
    targetSphere.auditoryHighlight = 300;
    targetSphere.auditoryLabel = spokenLabel || String(targetSphere.value);
    targetSphere.isAuditoryQuestTarget = isQuestTarget || (targetSphere.value === questTarget);

    // Anti-spam chime cooldown: always chime on new sphere, throttle repeats for same sphere
    if (!isSameSphere || (now - lastAuditoryChimeAt > 1400)) {
      playAuditoryChime();
      lastAuditoryChimeAt = now;
    }
    lastAuditoryVal = targetSphere.value;

    // Show floating zero-overflow feedback banner
    showVoiceFeedbackHUD(targetSphere.auditoryLabel, targetSphere.isAuditoryQuestTarget);
  }

  // ══════════════════════════════════════════════════════════════════════════
  // 3D. TRUE INSTANT STREAMING SPEECH (EDGE/CHROME <200ms) + FAST LOCAL MOONSHINE AI
  // ══════════════════════════════════════════════════════════════════════════
  let gameVoiceEnabled = false;
  // Default to TRUE INSTANT Streaming Speech on Edge/Chrome/Safari (<200ms mid-word highlight!),
  // with automatic instant failover to Sub-Second Local Moonshine-Tiny ONNX AI when offline/blocked!
  let gameVoiceEngineMode = (window.SpeechRecognition || window.webkitSpeechRecognition) ? 'cloud' : 'neural';
  let gameVoiceStatus = 'off'; // 'off' | 'starting' | 'loading' | 'live' | 'hearing' | 'decoding' | 'error'
  let gameVoiceError = '';
  let gameRecognition = null;
  let gameVoiceRestartTimer = null;
  let gameVoiceRestartCount = 0;
  let gameVoiceNetErrors = 0;
  let gameVoiceLastHeardAt = 0;
  let gameVoiceWaveId = null;
  let gameVoiceLevel = 0.16;
  let whisperWasListeningBeforeGameVoice = false;
  let gameVoiceSessionSeq = 0;
  let gameVoiceSwitchTimer = null;

  function logGameVoiceDiag(msg) {
    if (window.WhisperFlowPro && window.WhisperFlowPro.state && Array.isArray(window.WhisperFlowPro.state.diagLog)) {
      const ts = new Date().toTimeString().split(' ')[0];
      window.WhisperFlowPro.state.diagLog.unshift(`[${ts}] [GameVoice] ${msg}`);
      if (window.WhisperFlowPro.state.diagLog.length > 22) window.WhisperFlowPro.state.diagLog.pop();
    }
  }

  let cachedMicMeterFill = null;
  let cachedMiniWaveBars = null;
  let cachedVoiceToggleBtn = null;
  let lastMicMeterDrawAt = 0;

  function ensureVoiceMeterDomCache() {
    if (!cachedMicMeterFill || !cachedMicMeterFill.isConnected) {
      cachedMicMeterFill = document.getElementById('qGameMicMeterFill');
    }
    if (!cachedMiniWaveBars || cachedMiniWaveBars.length === 0) {
      cachedMiniWaveBars = Array.from(document.querySelectorAll('#qGameMiniWave i'));
    }
    if (!cachedVoiceToggleBtn || !cachedVoiceToggleBtn.isConnected) {
      cachedVoiceToggleBtn = document.getElementById('qGameVoiceToggleBtn');
    }
  }

  function updateRealMicMeter(rms, isSpeaking) {
    const now = performance.now();
    // Throttle meter DOM transform updates cleanly to ~30fps (zero layout reflow via GPU transform!)
    if (now - lastMicMeterDrawAt < 32) return;
    lastMicMeterDrawAt = now;

    ensureVoiceMeterDomCache();
    const vu = Math.sqrt(Math.max(0, rms));
    const ratio = Math.min(1, vu * 2.8);
    if (cachedMicMeterFill) {
      cachedMicMeterFill.style.transform = `scaleX(${ratio.toFixed(3)})`;
    }

    const level = Math.max(0.16, Math.min(1.0, vu * 2.9));
    for (let idx = 0; idx < cachedMiniWaveBars.length; idx++) {
      const weight = idx === 2 ? 1.0 : (idx === 1 || idx === 3 ? 0.78 : 0.55);
      const jitter = 0.8 + 0.4 * Math.sin(now * 0.014 + idx * 1.4);
      const scaleY = Math.max(0.22, Math.min(1.0, 0.22 + level * weight * jitter * 0.78));
      cachedMiniWaveBars[idx].style.transform = `scaleY(${scaleY.toFixed(3)})`;
    }

    if (cachedVoiceToggleBtn && gameVoiceEnabled) {
      cachedVoiceToggleBtn.classList.toggle('is-hearing', !!isSpeaking);
    }
  }

  function startGameMiniWave() {
    if (gameVoiceWaveId) cancelAnimationFrame(gameVoiceWaveId);
    let step = 0;
    let lastWaveTick = 0;
    ensureVoiceMeterDomCache();
    const tick = (now) => {
      if (!gameVoiceEnabled || gameVoiceEngineMode === 'neural') return;
      if (now - lastWaveTick >= 33) { // Smooth ~30fps GPU-transform animation with zero reflow!
        lastWaveTick = now;
        step += 0.34;
        gameVoiceLevel = Math.max(0.20, gameVoiceLevel * 0.88);
        for (let idx = 0; idx < cachedMiniWaveBars.length; idx++) {
          const w = 0.5 + 0.5 * Math.sin(step * 1.6 + idx * 0.85);
          const scaleY = Math.max(0.22, Math.min(1.0, 0.22 + gameVoiceLevel * (0.22 + w * 0.62)));
          cachedMiniWaveBars[idx].style.transform = `scaleY(${scaleY.toFixed(3)})`;
        }
        if (cachedMicMeterFill) {
          const ratio = Math.min(1, Math.max(0.14, gameVoiceLevel * 0.92 + 0.06 * Math.sin(step * 1.3)));
          cachedMicMeterFill.style.transform = `scaleX(${ratio.toFixed(3)})`;
        }
      }
      gameVoiceWaveId = requestAnimationFrame(tick);
    };
    gameVoiceWaveId = requestAnimationFrame(tick);
  }

  function stopGameMiniWave() {
    if (gameVoiceWaveId) cancelAnimationFrame(gameVoiceWaveId);
    gameVoiceWaveId = null;
    gameVoiceLevel = 0.16;
    ensureVoiceMeterDomCache();
    for (let i = 0; i < cachedMiniWaveBars.length; i++) {
      cachedMiniWaveBars[i].style.transform = 'scaleY(0.22)';
    }
    if (cachedMicMeterFill) cachedMicMeterFill.style.transform = 'scaleX(0)';
  }

  function syncEngineChipUI() {
    const chip = document.getElementById('btnGameVoiceEngine');
    if (!chip) return;
    if (gameVoiceEngineMode === 'neural') {
      chip.textContent = '🌙 Local AI';
      chip.classList.remove('is-cloud');
      chip.setAttribute('title', 'Sub-Second Local Moonshine AI (works offline & in any browser). Click to switch to Instant Streaming.');
    } else {
      chip.textContent = '⚡ Instant';
      chip.classList.add('is-cloud');
      chip.setAttribute('title', 'Edge/Chrome Instant Streaming Voice (<200ms). Click to switch to Offline Local AI.');
    }
  }

  // Fallback / Offline Engine: Sub-Second Local Moonshine-Tiny ONNX AI (Variable-length, ~300ms per number!)
  async function startNeuralGameVoice(statusOverride = '') {
    const neural = window.OrlandoNeuralWhisper;
    if (!neural) {
      gameVoiceEngineMode = 'cloud';
      startCloudGameVoice();
      return;
    }

    const seq = ++gameVoiceSessionSeq;
    gameVoiceEnabled = true;
    gameVoiceStatus = neural.modelReady ? 'starting' : 'loading';
    gameVoiceError = '';
    syncEngineChipUI();
    syncVoiceButton();
    updateVoiceStatus(
      neural.modelReady ? 'starting' : 'loading',
      statusOverride || (neural.modelReady ? '🎙️ Opening microphone...' : '🌙 Loading Fast Local AI (one-time cache)...')
    );

    // Sync live divisor & next multiple into Local AI's 37-multiple logit bias!
    neural.setDivisorContext(currentDivisor, questTarget);

    const started = await neural.start({
      mode: 'game',
      divisor: currentDivisor,
      questTarget: questTarget,
      whisperQuietMode: false, // Room-calibrated noise-proof VAD (never clogs on background fan/room noise!)
      callbacks: {
        onLog: (m) => logGameVoiceDiag(`[LocalAI] ${m}`),
        onProgress: (pct) => {
          if (seq !== gameVoiceSessionSeq || !gameVoiceEnabled || gameVoiceEngineMode !== 'neural') return;
          if (!neural.modelReady) {
            gameVoiceStatus = 'loading';
            updateVoiceStatus('loading', `🌙 Loading Fast Local AI ${pct}% (cached forever)...`);
          }
        },
        onStatus: (st, msg) => {
          if (seq !== gameVoiceSessionSeq || !gameVoiceEnabled || gameVoiceEngineMode !== 'neural') return;
          if (st === 'ready') {
            gameVoiceStatus = 'live';
            syncVoiceButton();
            updateVoiceStatus('live', '🟢 Local AI Live — Say the next multiple!');
          } else if (st === 'live') {
            gameVoiceStatus = 'live';
            syncVoiceButton();
            updateVoiceStatus('live', statusOverride || msg || '🟢 Local AI Live — Say the next multiple!');
          } else if (st === 'hearing') {
            gameVoiceStatus = 'hearing';
            updateVoiceStatus('hearing', '🗣️ Hearing your voice...');
          } else if (st === 'decoding') {
            gameVoiceStatus = 'decoding';
            updateVoiceStatus('hearing', '⚡ Local AI decoding...');
          } else if (st === 'loading') {
            gameVoiceStatus = 'loading';
            updateVoiceStatus('loading', msg || '🌙 Loading Fast Local AI...');
          }
        },
        onLevel: (rms, db, isSpeaking) => {
          if (seq !== gameVoiceSessionSeq || !gameVoiceEnabled || gameVoiceEngineMode !== 'neural') return;
          updateRealMicMeter(rms, isSpeaking);
        },
        onTranscript: (text, meta) => {
          if (seq !== gameVoiceSessionSeq || !gameVoiceEnabled || !activeGame || !text) return;
          gameVoiceLastHeardAt = Date.now();
          const msTag = meta && meta.latencyMs ? ` (${meta.latencyMs}ms)` : '';
          updateLiveSubtitle(`${text}${msTag}`);
          const matched = handleSpokenTerm(text);
          if (!matched) {
            processVoiceCandidates([{ text, confidence: 0.96, isFinal: true }]);
          }
          setTimeout(() => {
            if (seq === gameVoiceSessionSeq && gameVoiceEnabled && (Date.now() - gameVoiceLastHeardAt >= 2600)) {
              gameVoiceStatus = 'live';
              updateVoiceStatus('live', '🟢 Local AI Live — Say the next multiple!');
            }
          }, 2800);
        },
        onError: (stage, msg) => {
          if (seq !== gameVoiceSessionSeq || !gameVoiceEnabled || gameVoiceEngineMode !== 'neural') return;
          logGameVoiceDiag(`Neural error (${stage}): ${msg}`);
          if (stage === 'load' || stage === 'worker') {
            // Automatic fallback to Cloud Web Speech if neural model download is blocked
            const hasCloud = !!(window.SpeechRecognition || window.webkitSpeechRecognition);
            if (hasCloud) {
              logGameVoiceDiag('Neural load unavailable — auto-switching to Cloud Web Speech!');
              neural.stop();
              gameVoiceEngineMode = 'cloud';
              syncEngineChipUI();
              startCloudGameVoice();
              return;
            }
          }
          gameVoiceEnabled = false;
          gameVoiceStatus = 'error';
          gameVoiceError = msg || 'Microphone Error';
          stopGameMiniWave();
          syncVoiceButton();
        }
      }
    });

    if (seq !== gameVoiceSessionSeq || gameVoiceEngineMode !== 'neural') return;
    if (!started && gameVoiceEnabled) {
      gameVoiceEnabled = false;
      if (gameVoiceStatus !== 'error') {
        gameVoiceStatus = 'error';
        gameVoiceError = 'Could not open microphone — Allow mic permission';
      }
      syncVoiceButton();
    }
  }

  // Secondary Engine: Browser Cloud Web Speech API (Auto-falls back to Local Whisper AI on network error!)
  function startCloudGameVoice() {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      if (window.OrlandoNeuralWhisper) {
        gameVoiceEngineMode = 'neural';
        startNeuralGameVoice();
        return;
      }
      gameVoiceEnabled = false;
      gameVoiceStatus = 'error';
      gameVoiceError = 'Voice needs Google Chrome, Edge, or Safari';
      syncVoiceButton();
      return;
    }

    if (gameVoiceRestartTimer) {
      clearTimeout(gameVoiceRestartTimer);
      gameVoiceRestartTimer = null;
    }

    const seq = ++gameVoiceSessionSeq;
    gameVoiceEnabled = true;
    gameVoiceStatus = 'starting';
    gameVoiceError = '';
    gameVoiceRestartCount = 0;
    gameVoiceNetErrors = 0;
    syncEngineChipUI();
    syncVoiceButton();
    startGameMiniWave();

    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent || '');

    const launchRecognizer = () => {
      if (!gameVoiceEnabled || !activeGame || gameVoiceEngineMode !== 'cloud') return;

      if (gameRecognition) {
        try {
          gameRecognition.onend = null;
          gameRecognition.onerror = null;
          gameRecognition.abort();
        } catch (_) {}
        gameRecognition = null;
      }

      const rec = new SpeechRec();
      gameRecognition = rec;
      rec.lang = 'en-US';
      rec.interimResults = true;
      rec.maxAlternatives = 8;
      rec.continuous = !isMobile;

      logGameVoiceDiag(`INSTANT STREAM START lang=en-US continuous=${rec.continuous}`);

      rec.onstart = () => {
        if (seq !== gameVoiceSessionSeq) return;
        if (gameVoiceNetErrors === 0) {
          gameVoiceStatus = 'live';
          syncVoiceButton();
          updateVoiceStatus('live', '⚡ Instant Voice Live — Say the next multiple!');
        }
      };

      rec.onaudiostart = () => {
        if (seq !== gameVoiceSessionSeq) return;
        gameVoiceLevel = 0.42;
        if (gameVoiceNetErrors === 0) {
          gameVoiceStatus = 'live';
          syncVoiceButton();
          updateVoiceStatus('live', '⚡ Instant Voice Live — Speak now!');
        }
      };

      rec.onsoundstart = () => { gameVoiceLevel = 0.72; };

      rec.onspeechstart = () => {
        if (seq !== gameVoiceSessionSeq) return;
        gameVoiceLevel = 1.0;
        gameVoiceNetErrors = 0;
        gameVoiceStatus = 'hearing';
        syncVoiceButton();
        updateVoiceStatus('hearing', '🗣️ Hearing you...');
      };

      rec.onspeechend = () => {
        gameVoiceLevel = 0.28;
        if (seq === gameVoiceSessionSeq && gameVoiceEnabled && (Date.now() - gameVoiceLastHeardAt > 2800)) {
          gameVoiceStatus = 'live';
          syncVoiceButton();
          updateVoiceStatus('live', '⚡ Instant Voice Live — Say the next multiple!');
        }
      };

      rec.onresult = (event) => {
        if (seq !== gameVoiceSessionSeq || !gameVoiceEnabled || !activeGame) return;
        gameVoiceLevel = 1.0;
        gameVoiceRestartCount = 0;
        gameVoiceNetErrors = 0;

        const candidates = [];
        let combined = '';
        const startIdx = Math.max(0, event.resultIndex || 0);
        for (let i = startIdx; i < event.results.length; i++) {
          const res = event.results[i];
          for (let k = 0; k < res.length; k++) {
            const t = (res[k].transcript || '').trim();
            if (t) {
              candidates.push({
                text: t,
                confidence: res[k].confidence || (k === 0 ? 0.94 : 0.72),
                isFinal: res.isFinal
              });
              if (k === 0) combined += (combined ? ' ' : '') + t;
            }
          }
        }

        if (combined) {
          gameVoiceLastHeardAt = Date.now();
          candidates.unshift({ text: combined, confidence: 0.96, isFinal: false });
          logGameVoiceDiag(`INSTANT onresult: "${combined}" (${candidates.length} alts)`);
          updateLiveSubtitle(combined);
          processVoiceCandidates(candidates);
        }
      };

      rec.onerror = (e) => {
        if (seq !== gameVoiceSessionSeq) return;
        const err = (e && e.error) || 'unknown';
        logGameVoiceDiag(`INSTANT onerror: ${err}`);
        if (err === 'no-speech' || err === 'aborted') {
          // Normal pause in Edge/Chrome continuous recognition — keep live without error!
          return;
        }
        if (err === 'not-allowed') {
          gameVoiceEnabled = false;
          gameVoiceStatus = 'error';
          gameVoiceError = 'Mic Blocked — Allow mic in Edge/Chrome address bar, then turn Voice ON';
          stopGameMiniWave();
          syncVoiceButton();
        } else if (err === 'audio-capture') {
          gameVoiceEnabled = false;
          gameVoiceStatus = 'error';
          gameVoiceError = 'No Microphone Found — Tap 🔧 Mic Test';
          stopGameMiniWave();
          syncVoiceButton();
        } else if (err === 'network' || err === 'service-not-allowed') {
          // Edge/Windows Cloud Speech offline or disabled -> INSTANTLY auto-upgrade to Sub-Second Local Moonshine AI!
          if (window.OrlandoNeuralWhisper) {
            logGameVoiceDiag(`Cloud ${err} — auto-switching to Sub-Second Local Moonshine AI!`);
            try { rec.onend = null; rec.abort(); } catch (_) {}
            gameRecognition = null;
            stopGameMiniWave();
            gameVoiceEngineMode = 'neural';
            startNeuralGameVoice('⚡ Cloud offline — Auto-switched to 🌙 Fast Local AI!');
            return;
          }
          gameVoiceNetErrors++;
          if (gameVoiceNetErrors >= 2) {
            gameVoiceEnabled = false;
            gameVoiceStatus = 'error';
            gameVoiceError = 'Speech Service Offline/Blocked';
            stopGameMiniWave();
            syncVoiceButton();
          }
        }
      };

      rec.onend = () => {
        if (seq !== gameVoiceSessionSeq || !gameVoiceEnabled || !activeGame || gameVoiceEngineMode !== 'cloud') return;
        gameVoiceRestartCount++;
        // Snappy 60ms Edge/Chrome auto-restart so listening never stalls between turns!
        const delay = Math.min(350, 60 * gameVoiceRestartCount);
        gameVoiceRestartTimer = setTimeout(() => {
          if (seq === gameVoiceSessionSeq && gameVoiceEnabled && activeGame && gameVoiceEngineMode === 'cloud') launchRecognizer();
        }, delay);
      };

      try {
        rec.start();
      } catch (ex) {
        gameVoiceRestartTimer = setTimeout(() => {
          if (gameVoiceEnabled && activeGame && gameVoiceEngineMode === 'cloud') launchRecognizer();
        }, 300);
      }
    };

    launchRecognizer();
  }

  function startDedicatedGameVoice() {
    if (!window.isSecureContext && location.hostname !== 'localhost' && location.hostname !== '127.0.0.1') {
      gameVoiceEnabled = false;
      gameVoiceStatus = 'error';
      gameVoiceError = 'Voice needs HTTPS secure link';
      syncVoiceButton();
      return;
    }

    // Exclusively pause competing background Studio recognition so 100% of microphone goes to the game!
    if (window.WhisperFlowPro && window.WhisperFlowPro.state && window.WhisperFlowPro.state.isListening) {
      whisperWasListeningBeforeGameVoice = true;
      try { window.WhisperFlowPro.stop(); } catch (_) {}
    }

    if (gameVoiceEngineMode === 'neural' && window.OrlandoNeuralWhisper) {
      startNeuralGameVoice();
    } else {
      startCloudGameVoice();
    }
  }

  function stopDedicatedGameVoice(restoreStudio = false) {
    gameVoiceSessionSeq++;
    if (gameVoiceSwitchTimer) {
      clearTimeout(gameVoiceSwitchTimer);
      gameVoiceSwitchTimer = null;
    }
    gameVoiceEnabled = false;
    gameVoiceStatus = 'off';
    gameVoiceError = '';
    if (gameVoiceRestartTimer) {
      clearTimeout(gameVoiceRestartTimer);
      gameVoiceRestartTimer = null;
    }
    if (window.OrlandoNeuralWhisper) {
      try { window.OrlandoNeuralWhisper.stop(false); } catch (_) {}
    }
    if (gameRecognition) {
      try {
        gameRecognition.onend = null;
        gameRecognition.onerror = null;
        gameRecognition.stop();
      } catch (_) {}
      gameRecognition = null;
    }
    stopGameMiniWave();
    syncVoiceButton();

    if (restoreStudio && whisperWasListeningBeforeGameVoice) {
      whisperWasListeningBeforeGameVoice = false;
      if (window.WhisperFlowPro && window.WhisperFlowPro.state && window.WhisperFlowPro.state.isActive) {
        try { window.WhisperFlowPro.start(); } catch (_) {}
      }
    }
  }

  function toggleDedicatedGameVoice() {
    if (gameVoiceEnabled || gameVoiceStatus === 'error') {
      // ALWAYS turn cleanly OFF when currently ON or clearing an error
      stopDedicatedGameVoice(false);
    } else {
      startDedicatedGameVoice();
    }
  }

  function switchGameVoiceEngine() {
    const wasOn = gameVoiceEnabled;
    if (wasOn) stopDedicatedGameVoice(false);
    gameVoiceEngineMode = gameVoiceEngineMode === 'neural' ? 'cloud' : 'neural';
    syncEngineChipUI();
    if (wasOn) {
      // Brief 150ms grace so OS audio hardware releases cleanly between Web Audio & Cloud Speech
      gameVoiceSwitchTimer = setTimeout(() => {
        gameVoiceSwitchTimer = null;
        if (activeGame) startDedicatedGameVoice();
      }, 150);
    }
  }

  function positionVoiceDock() {
    const hud = document.getElementById('qGameTopHud');
    const dock = document.getElementById('qGameVoiceDock');
    if (hud && dock) {
      const h = hud.offsetHeight || 44;
      dock.style.top = `${h + 8}px`;
    }
  }

  function updateVoiceStatus(status, detailMsg = '') {
    const subWrap = document.getElementById('qGameVoiceLiveSub');
    const subText = document.getElementById('qGameVoiceLiveText');
    if (!subWrap || !subText) return;
    positionVoiceDock();
    syncEngineChipUI();

    subWrap.classList.remove('is-live', 'is-hearing', 'is-error', 'is-off');
    if (status === 'error') {
      subWrap.style.display = 'inline-flex';
      subWrap.classList.add('is-error');
      subText.textContent = `⚠️ ${detailMsg || 'Mic Error'} — Tap to retry`;
    } else if (status === 'hearing' || status === 'decoding') {
      subWrap.style.display = 'inline-flex';
      subWrap.classList.add('is-hearing');
      subText.textContent = detailMsg || '🗣️ Hearing your voice...';
    } else if (status === 'live') {
      subWrap.style.display = 'inline-flex';
      subWrap.classList.add('is-live');
      subText.textContent = detailMsg || '🟢 Whisper AI Live — Say the next term!';
    } else if (status === 'loading' || status === 'starting') {
      subWrap.style.display = 'inline-flex';
      subText.textContent = detailMsg || '🧠 Loading Whisper AI...';
    } else {
      subWrap.style.display = 'none';
    }
  }

  function updateLiveSubtitle(interimText) {
    const subWrap = document.getElementById('qGameVoiceLiveSub');
    const subText = document.getElementById('qGameVoiceLiveText');
    if (!subWrap || !subText) return;
    if (!gameVoiceEnabled) {
      updateVoiceStatus(gameVoiceStatus === 'error' ? 'error' : 'off', gameVoiceError);
      return;
    }
    subWrap.style.display = 'inline-flex';
    if (interimText && interimText.trim()) {
      subWrap.classList.remove('is-off', 'is-error');
      subWrap.classList.add('is-hearing');
      subText.textContent = `🗣️ Heard: "${interimText.trim().slice(-44)}"`;
    } else {
      updateVoiceStatus(gameVoiceStatus || 'live', gameVoiceError || '');
    }
  }

  let voiceFeedbackTimer = null;
  function showVoiceFeedbackHUD(label, isQuestTarget = false) {
    const fb = document.getElementById('qGameVoiceFeedback');
    const fbText = document.getElementById('qGameVoiceFeedbackText');
    if (fb && fbText) {
      if (isQuestTarget) {
        fbText.innerHTML = `Heard: "<strong>${escapeHtml(label)}</strong>" ➔ 🎯 QUEST TARGET LOCKED!`;
        fb.style.borderColor = '#fbbf24';
        fb.style.boxShadow = '0 0 20px rgba(251, 191, 36, 0.65)';
      } else {
        fbText.innerHTML = `Heard: "<strong>${escapeHtml(label)}</strong>" ➔ Highlighted!`;
        fb.style.borderColor = '#34d399';
        fb.style.boxShadow = '0 0 16px rgba(52, 211, 153, 0.5)';
      }
      fb.style.display = 'inline-flex';
      fb.classList.add('pulse');
      if (voiceFeedbackTimer) clearTimeout(voiceFeedbackTimer);
      voiceFeedbackTimer = setTimeout(() => {
        if (fb) {
          fb.style.display = 'none';
          fb.classList.remove('pulse');
        }
      }, 3600);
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
  // 5. ULTRA-SMOOTH PRE-BAKED HiDPI SPRITE GRAPHICS (60/120/144 FPS ZERO-LAG!)
  // ══════════════════════════════════════════════════════════════════════════
  const sphereSpriteCache = new Map();
  const cursorSpriteCache = new Map();
  const voiceGlowSpriteCache = new Map();

  function clearSpriteCaches() {
    sphereSpriteCache.clear();
    cursorSpriteCache.clear();
    voiceGlowSpriteCache.clear();
  }

  function createOffscreenCanvas(cssSize) {
    const dpr = Math.min((typeof window !== 'undefined' && window.devicePixelRatio) || 1, 2);
    const c = document.createElement('canvas');
    c.width = Math.ceil(cssSize * dpr);
    c.height = Math.ceil(cssSize * dpr);
    const octx = c.getContext('2d');
    if (!octx) return null;
    octx.scale(dpr, dpr);
    return { canvas: c, ctx: octx, size: cssSize, half: cssSize / 2 };
  }

  function getVoiceGlowSprite(r) {
    const key = Math.round(r);
    if (voiceGlowSpriteCache.has(key)) return voiceGlowSpriteCache.get(key);
    const maxR = r * 1.9;
    const sp = createOffscreenCanvas(Math.ceil(maxR * 2 + 4));
    if (!sp) return null;
    const o = sp.ctx;
    o.translate(sp.half, sp.half);
    const voiceGlow = o.createRadialGradient(0, 0, r * 0.7, 0, 0, r * 1.85);
    voiceGlow.addColorStop(0, 'rgba(52, 211, 153, 0.58)');
    voiceGlow.addColorStop(0.4, 'rgba(56, 189, 248, 0.36)');
    voiceGlow.addColorStop(0.75, 'rgba(251, 191, 36, 0.22)');
    voiceGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    o.fillStyle = voiceGlow;
    o.beginPath();
    o.arc(0, 0, r * 1.85, 0, Math.PI * 2);
    o.fill();
    voiceGlowSpriteCache.set(key, sp);
    return sp;
  }

  // Pre-bakes a sphere's entire 6-stop 3D volumetric gemstone body + gloss + backing disc + crisp number ONCE!
  function getSphereSprite(val, r) {
    const key = `${currentDivisor}_${val}_${Math.round(r)}`;
    if (sphereSpriteCache.has(key)) return sphereSpriteCache.get(key);
    const cfg = GAME_CONFIGS[currentDivisor];
    const cssSize = Math.ceil(r * 2.4 + 4);
    const sp = createOffscreenCanvas(cssSize);
    if (!sp) return null;
    const o = sp.ctx;
    o.translate(sp.half, sp.half);

    // 1. Tight Specular Rim Glow
    const auraGrad = o.createRadialGradient(0, 0, r * 0.85, 0, 0, r * 1.15);
    auraGrad.addColorStop(0, 'rgba(56, 189, 248, 0.08)');
    auraGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    o.fillStyle = auraGrad;
    o.beginPath();
    o.arc(0, 0, r * 1.15, 0, Math.PI * 2);
    o.fill();

    // 2. 6-Stop Radiant Gemstone Volumetric 3D Gradient
    const sphereGrad = o.createRadialGradient(-r * 0.38, -r * 0.4, r * 0.05, 0, 0, r);
    sphereGrad.addColorStop(0, '#ffffff');
    sphereGrad.addColorStop(0.18, cfg.palette.highlightTint);
    sphereGrad.addColorStop(0.42, cfg.palette.primary);
    sphereGrad.addColorStop(0.72, cfg.palette.coreGradStart);
    sphereGrad.addColorStop(0.9, cfg.palette.coreGradEnd);
    sphereGrad.addColorStop(1, '#020617');
    o.fillStyle = sphereGrad;
    o.beginPath();
    o.arc(0, 0, r, 0, Math.PI * 2);
    o.fill();

    // 3. Subsurface Caustic Crescent Light Arc
    o.beginPath();
    o.arc(0, r * 0.15, r * 0.85, 0.22 * Math.PI, 0.78 * Math.PI);
    o.strokeStyle = cfg.palette.primary;
    o.lineWidth = 2.8;
    o.stroke();

    // 4. Primary Specular Gloss Glare & Diamond Micro-Flare
    o.beginPath();
    o.ellipse(-r * 0.32, -r * 0.36, r * 0.44, r * 0.22, -Math.PI / 4, 0, Math.PI * 2);
    o.fillStyle = 'rgba(255, 255, 255, 0.65)';
    o.fill();

    o.beginPath();
    o.arc(-r * 0.52, -r * 0.52, 2.2, 0, Math.PI * 2);
    o.fillStyle = '#ffffff';
    o.fill();

    // 5. Outer Metallic Edge Rim
    o.strokeStyle = 'rgba(255, 255, 255, 0.42)';
    o.lineWidth = 1.8;
    o.beginPath();
    o.arc(0, 0, r, 0, Math.PI * 2);
    o.stroke();

    // 6. High-Contrast Dark Backing Disc
    o.fillStyle = 'rgba(3, 7, 18, 0.72)';
    o.beginPath();
    o.arc(0, 0, r * 0.72, 0, Math.PI * 2);
    o.fill();

    // 7. Razor-Sharp Pre-Baked Typography (shadowBlur paid ONCE offscreen, ZERO cost per frame!)
    const strVal = String(val);
    const fontSize = strVal.length >= 3 ? Math.round(r * 0.78) : Math.round(r * 0.98);
    o.fillStyle = '#ffffff';
    o.font = `900 ${fontSize}px 'Space Grotesk', system-ui, -apple-system, sans-serif`;
    o.textAlign = 'center';
    o.textBaseline = 'middle';
    o.shadowColor = 'rgba(0, 0, 0, 0.98)';
    o.shadowBlur = 2;
    o.shadowOffsetY = 1.5;
    o.fillText(strVal, 0, 1.5);

    sphereSpriteCache.set(key, sp);
    return sp;
  }

  // Pre-bakes the Grand Player Divisor Cursor ONCE per divisor!
  function getCursorSprite(r) {
    const key = `${currentDivisor}_${Math.round(r)}`;
    if (cursorSpriteCache.has(key)) return cursorSpriteCache.get(key);
    const cfg = GAME_CONFIGS[currentDivisor];
    const cssSize = Math.ceil(r * 2.3 + 4);
    const sp = createOffscreenCanvas(cssSize);
    if (!sp) return null;
    const o = sp.ctx;
    o.translate(sp.half, sp.half);

    const coreGrad = o.createRadialGradient(-r * 0.35, -r * 0.35, r * 0.05, 0, 0, r);
    coreGrad.addColorStop(0, cfg.palette.highlightTint);
    coreGrad.addColorStop(0.3, cfg.palette.primary);
    coreGrad.addColorStop(0.7, cfg.palette.coreGradStart);
    coreGrad.addColorStop(0.9, cfg.palette.coreGradEnd);
    coreGrad.addColorStop(1, '#020617');
    o.fillStyle = coreGrad;
    o.beginPath();
    o.arc(0, 0, r, 0, Math.PI * 2);
    o.fill();

    // Peripheral Specular Edge Rim (strictly on upper rim, NEVER overlaps the number!)
    o.beginPath();
    o.ellipse(-r * 0.54, -r * 0.54, r * 0.26, r * 0.10, -Math.PI / 4, 0, Math.PI * 2);
    o.fillStyle = 'rgba(255, 255, 255, 0.45)';
    o.fill();

    // Metallic Outer Edge Rim
    o.strokeStyle = 'rgba(255, 255, 255, 0.75)';
    o.lineWidth = 1.6;
    o.beginPath();
    o.arc(0, 0, r, 0, Math.PI * 2);
    o.stroke();

    // High-Contrast Dark Backing Disc
    o.fillStyle = 'rgba(2, 6, 23, 0.82)';
    o.beginPath();
    o.arc(0, 0, r * 0.72, 0, Math.PI * 2);
    o.fill();

    // Core Divisor Number Glyph
    o.fillStyle = '#ffffff';
    o.font = `900 ${Math.round(r * 1.05)}px 'Space Grotesk', system-ui, -apple-system, sans-serif`;
    o.textAlign = 'center';
    o.textBaseline = 'middle';
    o.shadowColor = 'rgba(0, 0, 0, 0.95)';
    o.shadowBlur = 4;
    o.shadowOffsetY = 1.5;
    o.fillText(currentDivisor, 0, 1.5);

    cursorSpriteCache.set(key, sp);
    return sp;
  }

  function drawSphere(s, time) {
    const isAuditoryHighlight = s.auditoryHighlight && s.auditoryHighlight > 0;
    const r = s.radius;
    const dimmed = (wisdomVisionMode === 'PARITY' && currentDivisor % 2 === 0 && s.value % 2 !== 0);
    const sp = getSphereSprite(s.value, r);

    // --- AUDITORY VOICE RECOGNITION HIGHLIGHT BEACON (Zero shadowBlur, GPU fast!) ---
    if (isAuditoryHighlight) {
      const wavePhase = (time * 0.0032) % 1;
      const wavePhase2 = (wavePhase + 0.33) % 1;
      const wavePhase3 = (wavePhase + 0.66) % 1;

      const glowSp = getVoiceGlowSprite(r);
      if (glowSp) {
        ctx.drawImage(glowSp.canvas, s.x - glowSp.half, s.y - glowSp.half, glowSp.size, glowSp.size);
      }

      ctx.lineWidth = 3.0;
      ctx.strokeStyle = `rgba(52, 211, 153, ${(1 - wavePhase) * 0.88})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, r * (1.18 + wavePhase * 1.05), 0, Math.PI * 2);
      ctx.stroke();

      ctx.lineWidth = 2.4;
      ctx.strokeStyle = `rgba(56, 189, 248, ${(1 - wavePhase2) * 0.82})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, r * (1.18 + wavePhase2 * 1.05), 0, Math.PI * 2);
      ctx.stroke();

      ctx.lineWidth = 1.8;
      ctx.strokeStyle = `rgba(251, 191, 36, ${(1 - wavePhase3) * 0.82})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, r * (1.18 + wavePhase3 * 1.05), 0, Math.PI * 2);
      ctx.stroke();

      // 6 Orbiting acoustic beacon satellites (crisp double-circle glow, ZERO shadowBlur!)
      const orbitAng = time * 0.0028;
      const satColors = ['#34d399', '#38bdf8', '#fbbf24'];
      const dist = r * 1.42;
      ctx.lineWidth = 1.2;
      for (let i = 0; i < 6; i++) {
        const a = orbitAng + (i * Math.PI / 3);
        const bx = s.x + Math.cos(a) * dist;
        const by = s.y + Math.sin(a) * dist;
        const col = satColors[i % 3];

        ctx.fillStyle = col;
        ctx.globalAlpha = 0.28;
        ctx.beginPath();
        ctx.arc(bx, by, 7.2, 0, Math.PI * 2);
        ctx.fill();

        ctx.globalAlpha = 1;
        ctx.beginPath();
        ctx.arc(bx, by, 3.6, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = col;
        ctx.beginPath();
        ctx.moveTo(bx - 5, by);
        ctx.lineTo(bx + 5, by);
        ctx.moveTo(bx, by - 5);
        ctx.lineTo(bx, by + 5);
        ctx.stroke();
      }
    }

    // Fast-path GPU sprite blit for the sphere body + number (1 drawImage call!)
    if (sp) {
      let effectiveScale = s.scale;
      if (isAuditoryHighlight) {
        effectiveScale *= (1 + 0.14 * Math.abs(Math.sin(time * 0.015)));
      }
      if (dimmed) ctx.globalAlpha = 0.22;
      if (effectiveScale === 1) {
        ctx.drawImage(sp.canvas, s.x - sp.half, s.y - sp.half, sp.size, sp.size);
      } else {
        const drawSize = sp.size * effectiveScale;
        const half = drawSize * 0.5;
        ctx.drawImage(sp.canvas, s.x - half, s.y - half, drawSize, drawSize);
      }
      if (dimmed) ctx.globalAlpha = 1;
    }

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
      ctx.roundRect(s.x - badgeW / 2, s.y - r - 18, badgeW, badgeH, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isSpecialSum ? '#030712' : '#f8fafc';
      ctx.font = '800 10px monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`Σ=${digitSum}`, s.x, s.y - r - 10);
    }

    // Wisdom Vision: Parity Tag
    if (dimmed) {
      ctx.fillStyle = 'rgba(244, 63, 94, 0.9)';
      ctx.font = '800 10px monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('ODD ✗', s.x, s.y - r - 10);
    }

    // Floating Auditory Speech Pill above highlighted sphere (ZERO shadowBlur!)
    if (isAuditoryHighlight) {
      const isQuestTarget = s.isAuditoryQuestTarget || (s.value === questTarget);
      const badgeText = `🎙️ "${s.auditoryLabel}"`;
      ctx.font = "900 11px 'Space Grotesk', system-ui, sans-serif";
      const tw = ctx.measureText(badgeText).width;
      const eqWidth = 20;
      const bw = tw + eqWidth + 24;
      const bh = 24;
      const bx0 = s.x - bw / 2;
      const by = s.y - r - 30;

      const borderColor = isQuestTarget ? '#fbbf24' : '#34d399';
      const glowColor = isQuestTarget ? 'rgba(251, 191, 36, 0.28)' : 'rgba(52, 211, 153, 0.28)';
      const textColor = isQuestTarget ? '#fde047' : '#6ee7b7';

      // Soft outer glow stroke (zero shadowBlur!)
      ctx.strokeStyle = glowColor;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.roundRect(bx0, by, bw, bh, 12);
      ctx.stroke();

      ctx.fillStyle = 'rgba(6, 12, 24, 0.95)';
      ctx.strokeStyle = borderColor;
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.roundRect(bx0, by, bw, bh, 12);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = textColor;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      const textX = bx0 + 10;
      ctx.fillText(badgeText, textX, by + bh / 2 + 0.5);

      const eqStartX = textX + tw + 8;
      const eqBarW = 2.2;
      const eqGap = 2;
      for (let bar = 0; bar < 4; bar++) {
        const barH = 4 + Math.abs(Math.sin(time * 0.015 + bar * 1.3)) * 8 + 2;
        const bx = eqStartX + bar * (eqBarW + eqGap);
        const barY = by + bh / 2 - barH / 2;
        ctx.fillStyle = bar % 2 === 0 ? borderColor : '#38bdf8';
        ctx.fillRect(bx, barY, eqBarW, barH);
      }
    }
  }

  // Draw Grand Player Divisor Cursor (Frame-rate-independent silky smoothing + 1 GPU sprite blit!)
  function drawCursor(time, dt = 1 / 60) {
    if (!cursor.active && cursor.x === 0 && cursor.y === 0) {
      cursor.x = width / 2;
      cursor.y = height / 2;
      cursor.targetX = width / 2;
      cursor.targetY = height / 2;
    }

    // Silky frame-rate-independent exponential smoothing (identical buttery feel at 60Hz, 120Hz, 144Hz!)
    const follow = 1 - Math.pow(0.00018, dt);
    cursor.x += (cursor.targetX - cursor.x) * follow;
    cursor.y += (cursor.targetY - cursor.y) * follow;

    const cSprite = getCursorSprite(cursor.radius);
    if (cSprite) {
      ctx.drawImage(cSprite.canvas, cursor.x - cSprite.half, cursor.y - cSprite.half, cSprite.size, cSprite.size);
    }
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

  // Draw Pure OLED Cosmos with Single-Pass Batched Starfield (1 GPU draw call instead of 80!)
  function drawBackground(step = 1) {
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = 'rgba(255, 255, 255, 0.36)';
    ctx.beginPath();
    const dy = stasisFactor * step;
    for (let i = 0; i < cosmicDust.length; i++) {
      const d = cosmicDust[i];
      d.y += d.speed * dy;
      if (d.y > height) d.y = 0;
      const sz = d.size * 1.35;
      ctx.rect(d.x, d.y, sz, sz);
    }
    ctx.fill();
  }

  // ══════════════════════════════════════════════════════════════════════════
  // 6. PARTICLE PHYSICS & SHOCKWAVES (Zero shadowBlur, delta-time smooth!)
  // ══════════════════════════════════════════════════════════════════════════
  function spawnSupernova(x, y, count = 28) {
    const cfg = GAME_CONFIGS[currentDivisor];
    // Cap active supernova particles so rapid-fire catches stay locked at 60/120 FPS
    if (supernovas.length > 90) supernovas.splice(0, supernovas.length - 60);
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2 + Math.random() * 8;
      supernovas.push({
        x: x,
        y: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: 2 + Math.random() * 3.5,
        alpha: 1,
        decay: 0.018 + Math.random() * 0.02,
        color: Math.random() < 0.6 ? cfg.palette.primary : cfg.palette.secondary
      });
    }
    shockwaves.push({ x: x, y: y, radius: 10, maxRadius: 130, alpha: 0.9 });
  }

  function spawnFloatingText() {}

  function updateAndDrawFX(step = 1) {
    const moveStep = stasisFactor * step;
    const decayStep = Math.max(0.2, stasisFactor) * step;

    for (let i = supernovas.length - 1; i >= 0; i--) {
      const p = supernovas[i];
      p.x += p.vx * moveStep;
      p.y += p.vy * moveStep;
      p.alpha -= p.decay * decayStep;

      if (p.alpha <= 0) {
        supernovas.splice(i, 1);
        continue;
      }
      // Crisp double-circle luminous spark (50x faster than shadowBlur!)
      ctx.fillStyle = p.color;
      ctx.globalAlpha = p.alpha * 0.28;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * 1.9, 0, Math.PI * 2);
      ctx.fill();

      ctx.globalAlpha = p.alpha;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    }

    if (shockwaves.length > 0) {
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2.5;
      for (let i = shockwaves.length - 1; i >= 0; i--) {
        const w = shockwaves[i];
        w.radius += 4 * moveStep;
        w.alpha -= 0.025 * decayStep;

        if (w.alpha <= 0 || w.radius >= w.maxRadius) {
          shockwaves.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = w.alpha;
        ctx.beginPath();
        ctx.arc(w.x, w.y, w.radius, 0, Math.PI * 2);
        ctx.stroke();
      }
    }

    ctx.globalAlpha = 1;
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
    if (window.OrlandoNeuralWhisper) {
      window.OrlandoNeuralWhisper.setDivisorContext(currentDivisor, questTarget);
    }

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

    if (levelTitle) {
      levelTitle.textContent = window.innerWidth >= 1380
        ? `DIVISOR ${currentDivisor} · ${cfg.name.toUpperCase()}`
        : `DIVISOR ${currentDivisor}`;
      levelTitle.setAttribute('title', `DIVISOR ${currentDivisor} · ${cfg.name}`);
    }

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
  // 9. DELTA-TIME 60/120/144 FPS ANIMATION LOOP (ZERO DOM THRASH & ZERO SHADOWBLUR!)
  // ══════════════════════════════════════════════════════════════════════════
  let lastFrameTime = 0;
  let cachedStasisBadge = null;
  let cachedStasisText = null;
  let lastStasisIsFluid = null;
  let perfFrameCount = 0;
  let perfFpsSampleStart = 0;
  let perfCurrentFps = 60;
  let perfAvgDrawMs = 0;

  function loop(time) {
    if (!activeGame) return;

    const now = typeof time === 'number' ? time : performance.now();
    const dt = lastFrameTime ? Math.min(0.05, Math.max(0.001, (now - lastFrameTime) / 1000)) : (1 / 60);
    lastFrameTime = now;
    const step = dt * 60;
    const drawStart = performance.now();

    if (!gamePaused) {
      // Superhot Stasis (frame-rate-independent smoothing!)
      const timeSinceMove = now - lastMoveTimestamp;
      const targetStasis = timeSinceMove > 160 ? 0.02 : 1.0;
      const stasisLerp = 1 - Math.pow(0.0008, dt);
      stasisFactor += (targetStasis - stasisFactor) * stasisLerp;

      // Update Stasis HUD ONLY when state actually flips (ZERO per-frame DOM thrash!)
      const isFluidNow = stasisFactor >= 0.25;
      if (isFluidNow !== lastStasisIsFluid) {
        lastStasisIsFluid = isFluidNow;
        if (!cachedStasisBadge || !cachedStasisBadge.isConnected) {
          cachedStasisBadge = document.getElementById('qGameStasisBadge');
          cachedStasisText = document.getElementById('qStasisStateText');
        }
        if (cachedStasisBadge && cachedStasisText) {
          if (!isFluidNow) {
            cachedStasisBadge.classList.remove('qg-stasis-active');
            cachedStasisText.textContent = '❄️ FROZEN';
            cachedStasisText.style.color = '#4ade80';
          } else {
            cachedStasisBadge.classList.add('qg-stasis-active');
            cachedStasisText.textContent = '⚡ FLUID';
            cachedStasisText.style.color = '#38bdf8';
          }
        }
      }

      if (chainHighlightSpheres.size > 0) {
        for (const [s, frames] of chainHighlightSpheres.entries()) {
          if (frames <= 1) chainHighlightSpheres.delete(s);
          else chainHighlightSpheres.set(s, frames - 1);
        }
      }

      drawBackground(step);

      const topMargin = 58;
      const padB = 25;
      const padSide = 25;
      const moveStep = stasisFactor * step;

      // 1. Advance slow roaming positions (delta-time normalized!)
      for (let i = 0; i < spheres.length; i++) {
        const s = spheres[i];
        s.x += s.vx * moveStep;
        s.y += s.vy * moveStep;
        s.rotation += s.rotSpeed * moveStep;

        if (s.auditoryHighlightUntil && s.auditoryHighlightUntil > 0) {
          const remMs = s.auditoryHighlightUntil - now;
          if (remMs <= 0) {
            s.auditoryHighlight = 0;
            s.auditoryHighlightUntil = 0;
          } else {
            s.auditoryHighlight = Math.ceil(remMs / 16.67);
          }
        } else if (s.auditoryHighlight && s.auditoryHighlight > 0) {
          s.auditoryHighlight--;
        }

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

      // 2. Pairwise Non-Overlapping Collision Separation (Squared-distance early-out skips Math.sqrt 98% of pairs!)
      for (let i = 0; i < spheres.length; i++) {
        const s1 = spheres[i];
        for (let j = i + 1; j < spheres.length; j++) {
          const s2 = spheres[j];
          const dx = s2.x - s1.x;
          const dy = s2.y - s1.y;
          const minSeparation = s1.radius + s2.radius + 10;
          const distSq = dx * dx + dy * dy;

          if (distSq < minSeparation * minSeparation && distSq > 0.000001) {
            const dist = Math.sqrt(distSq);
            const overlap = (minSeparation - dist) * 0.5;
            const nx = dx / dist;
            const ny = dy / dist;

            s1.x -= nx * overlap;
            s1.y -= ny * overlap;
            s2.x += nx * overlap;
            s2.y += ny * overlap;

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

      // 3. Draw all 20 spheres (20 ultra-fast pre-baked GPU sprite blits!)
      for (let i = 0; i < spheres.length; i++) {
        drawSphere(spheres[i], now);
      }

      // 4. Tractor Beam Lock-on (Squared-distance scan, zero Math.hypot!)
      let best = null;
      const maxRange = Math.max(340, width * 0.35);
      let minDistSq = maxRange * maxRange;
      for (let i = 0; i < spheres.length; i++) {
        const s = spheres[i];
        const dx = cursor.x - s.x;
        const dy = cursor.y - s.y;
        const dSq = dx * dx + dy * dy;
        if (dSq < minDistSq) {
          minDistSq = dSq;
          best = s;
        }
      }
      targetedSphere = best;
      if (targetedSphere) {
        drawTractorBeam(targetedSphere.x, targetedSphere.y, now);
      }

      updateAndDrawFX(step);
      drawCursor(now, dt);
    }

    // Track rolling FPS & JS canvas draw cost for live verification
    const drawElapsed = performance.now() - drawStart;
    perfAvgDrawMs = perfAvgDrawMs ? (perfAvgDrawMs * 0.9 + drawElapsed * 0.1) : drawElapsed;
    perfFrameCount++;
    if (!perfFpsSampleStart) perfFpsSampleStart = now;
    if (now - perfFpsSampleStart >= 500) {
      perfCurrentFps = Math.round((perfFrameCount * 1000) / (now - perfFpsSampleStart));
      perfFrameCount = 0;
      perfFpsSampleStart = now;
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
    if (window.OrlandoNeuralWhisper) {
      window.OrlandoNeuralWhisper.setDivisorContext(currentDivisor, questTarget);
    }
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
    // Pause background Antigravity particle loop immediately so 100% of GPU goes to the game!
    if (typeof window.checkParticleAnimationState === 'function') {
      window.checkParticleAnimationState();
    }

    clearSpriteCaches();
    lastFrameTime = 0;
    lastStasisIsFluid = null;
    perfFrameCount = 0;
    perfFpsSampleStart = 0;

    canvas = document.getElementById('quantumDivisorCanvas');
    if (canvas) {
      ctx = canvas.getContext('2d', { alpha: false, desynchronized: true }) || canvas.getContext('2d');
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
    // Respect user's explicit ON/OFF Voice Focus switch (starts cleanly OFF; stays ON if already turned ON while switching divisors)
    if (window.WhisperFlowPro && typeof window.WhisperFlowPro.syncPanels === 'function') {
      window.WhisperFlowPro.syncPanels();
    }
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

    // Cleanly release dedicated game voice microphone & restore Studio if it was running before
    stopDedicatedGameVoice(true);

    const overlay = document.getElementById('quantumDivisorGameOverlay');
    if (overlay) {
      overlay.style.display = 'none';
      overlay.setAttribute('aria-hidden', 'true');
    }
    document.body.classList.remove('qg-game-active');
    clearSpriteCaches();
    // Smoothly resume background timer particles when returning to timer
    if (typeof window.checkParticleAnimationState === 'function') {
      window.checkParticleAnimationState();
    }

    const revModal = document.getElementById('qGameReviveModal');
    if (revModal) revModal.style.display = 'none';
    const vicModal = document.getElementById('qDivisorVictoryModal');
    if (vicModal) vicModal.style.display = 'none';
    if (window.WhisperFlowPro && typeof window.WhisperFlowPro.syncPanels === 'function') {
      window.WhisperFlowPro.syncPanels();
    }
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
      voiceBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleDedicatedGameVoice();
      });
    }

    // Make the floating live status pill clickable to retry microphone on error!
    const liveSubPill = document.getElementById('qGameVoiceLiveSub');
    if (liveSubPill) {
      liveSubPill.addEventListener('click', () => {
        if (!gameVoiceEnabled || gameVoiceStatus === 'error') {
          startDedicatedGameVoice();
        }
      });
    }

    const engineChipBtn = document.getElementById('btnGameVoiceEngine');
    if (engineChipBtn) {
      engineChipBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        switchGameVoiceEngine();
      });
    }

    const micTestBtn = document.getElementById('btnGameMicTest');
    if (micTestBtn) {
      micTestBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const wasOn = gameVoiceEnabled;
        if (wasOn) stopDedicatedGameVoice(false);
        if (window.WhisperFlowPro && typeof window.WhisperFlowPro.openMicTest === 'function') {
          window.WhisperFlowPro.openMicTest(() => {
            if (wasOn && activeGame) startDedicatedGameVoice();
          });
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

    // Single delegated click listener for all Divisor launch buttons (eliminates duplicate double-launch!)
    document.addEventListener('click', (e) => {
      const target = e.target.closest('[data-divisor-launch], .qgame-btn-launch, .qg-header-pill');
      if (target) {
        e.preventDefault();
        const divNum = parseInt(target.getAttribute('data-divisor-launch') || target.getAttribute('data-divisor'), 10) || 6;
        launch(divNum);
      }
    });
  }

  function syncVoiceButton() {
    const btn = document.getElementById('qGameVoiceToggleBtn');
    const stateLabel = document.getElementById('qGameVoiceSwitchState');
    if (!btn) return;

    btn.classList.remove('is-on', 'is-hearing', 'is-error');
    if (gameVoiceStatus === 'error') {
      btn.classList.add('is-error');
      btn.setAttribute('aria-checked', 'false');
      if (stateLabel) stateLabel.textContent = 'ERR';
      btn.setAttribute('title', gameVoiceError || 'Microphone error — Click to retry');
      updateVoiceStatus('error', gameVoiceError);
    } else if (gameVoiceEnabled) {
      btn.classList.add('is-on');
      if (gameVoiceStatus === 'hearing') btn.classList.add('is-hearing');
      btn.setAttribute('aria-checked', 'true');
      if (stateLabel) stateLabel.textContent = 'ON';
      btn.setAttribute('title', 'Voice Focus ON — Listening exclusively to your voice. Click to turn OFF.');
      if (gameVoiceStatus === 'starting') updateVoiceStatus('starting', '🎙️ Starting microphone...');
      else if (gameVoiceStatus === 'live') updateVoiceStatus('live', gameVoiceEngineMode === 'neural' ? '🟢 Local AI Live — Say the next multiple!' : '⚡ Instant Voice Live — Say the next multiple!');
    } else {
      btn.setAttribute('aria-checked', 'false');
      if (stateLabel) stateLabel.textContent = 'OFF';
      btn.setAttribute('title', 'Turn Voice Focus ON to speak the next term — focuses exclusively on your microphone voice');
      updateVoiceStatus('off', '');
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
    isVoiceFocusOn: () => gameVoiceEnabled,
    getVoiceEngineMode: () => gameVoiceEngineMode,
    toggleVoiceFocus: toggleDedicatedGameVoice,
    switchVoiceEngine: switchGameVoiceEngine,
    processVoiceInput: handleSpokenTerm,
    processVoiceCandidates: processVoiceCandidates,
    parseNumberFromSpeech: parseNumberFromSpeech,
    testWithPcmAudio: async (pcm16k) => {
      if (!window.OrlandoNeuralWhisper) return { error: 'Neural engine missing' };
      const res = await window.OrlandoNeuralWhisper.transcribePcm(pcm16k, 'game', 0.35, {
        divisor: currentDivisor,
        questTarget: questTarget
      });
      if (res && res.text) {
        updateLiveSubtitle(`${res.text} (${res.latencyMs}ms)`);
        handleSpokenTerm(res.text);
      }
      return res;
    },
    updateLiveSubtitle: updateLiveSubtitle,
    updateVoiceStatus: updateVoiceStatus,
    highlightAuditorySphere: highlightAuditorySphere,
    syncVoiceButton: syncVoiceButton,
    getCurrentQuestTarget: () => questTarget,
    getCurrentFactor: () => questFactor,
    getPerfStats: () => ({ fps: perfCurrentFps, avgDrawMs: Number(perfAvgDrawMs.toFixed(2)), cachedSprites: sphereSpriteCache.size }),
    setDivisor: (n) => launch(n),
    getDivisors: () => Object.keys(GAME_CONFIGS).map(Number)
  };
  window.QuantumDivisorGame = publicAPI;
  window.QuantumDivisorArcade = publicAPI;

})();
