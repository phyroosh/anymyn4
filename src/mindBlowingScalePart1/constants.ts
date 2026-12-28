import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 3240; // 54.00s @ 60 FPS (VO ends at 53.46s)
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

export const SPACETHINGS_THEME: BrandTheme = {
  accentBg: "#5B21B6",
  accentText: "#FFFFFF",
  accentSecondary: "#DDD6FE",
  accentVignette: "rgba(28, 10, 62, 0.56)",
};

export const VIOLET = "#5B21B6";
export const VIOLET_SOFT = "#A78BFA";
export const VIOLET_PALE = "#DDD6FE";
export const VIOLET_DEEP = "#4C1D95";

/**
 * 11-scene frame-locked timeline aligned directly to Whisper word timestamps
 * (videos/mind-blowing-scale-part-1/audio/voiceover_alignment.json).
 *
 * Luminance Pendulum (zero consecutive repeats):
 *   dark -> light -> dark -> accent -> light -> dark -> accent -> light -> dark -> accent -> dark
 */
export const SCENES: SceneMeta[] = [
  // S1 — HOOK: FOLD PAPER TO THE MOON? (dark) | f0000 - f0296 (4.93s)
  {
    id: 1,
    slug: "hook_moon",
    startFrame: 0,
    durationFrames: 296,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 262, type: "punch_in", intensity: 0.6, durationFrames: 18 },
    ],
    lines: {
      spans1: [
        {
          text: "fold",
          font: "authority",
          size: 64,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "one sheet",
          font: "prestige",
          size: 92,
          color: COLORS.darkText,
          sceneFrameOffset: 132,
          emphasisTier: "anchor",
          underlineColor: VIOLET_SOFT,
          underlineFrameOffset: 158,
        },
      ],
      spans2: [
        {
          text: "to touch the",
          font: "human",
          size: 72,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 224,
          emphasisTier: "ambient",
        },
      ],
      spans3: [
        {
          text: "MOON?",
          font: "monument",
          size: 118,
          color: VIOLET_SOFT,
          tracking: "0.10em",
          sceneFrameOffset: 256,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 262,
            intensity: 0.9,
            direction: "down",
            impactColor: VIOLET_SOFT,
            emitParticles: true,
          },
        },
      ],
    },
  },

  // S2 — REVEAL #1: NOPE, JUST 42 (light) | f0296 - f0570 (4.57s)
  {
    id: 2,
    slug: "just_42",
    startFrame: 296,
    durationFrames: 274,
    luminance: "light",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "pan_lr",
    cameraImpulses: [
      { frameOffset: 220, type: "impact_jolt", intensity: 0.85, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        {
          text: "a giant pile?",
          font: "authority",
          size: 62,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
          strikethroughColor: VIOLET,
          strikethroughFrameOffset: 185,
        },
      ],
      spans2: [
        {
          text: "nope.",
          font: "human",
          size: 78,
          color: COLORS.lightText,
          sceneFrameOffset: 188,
          emphasisTier: "anchor",
        },
      ],
      spans3: [
        {
          text: "JUST 42.",
          font: "monument",
          size: 122,
          color: VIOLET,
          tracking: "0.08em",
          sceneFrameOffset: 214,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 220,
            intensity: 1.0,
            direction: "down",
            impactColor: VIOLET,
            emitParticles: true,
          },
        },
      ],
    },
  },

  // S3 — DOUBLING STACK: 1 -> 2 -> 4 -> 8 (dark) | f0570 - f0972 (6.70s)
  {
    id: 3,
    slug: "double_stack",
    startFrame: 570,
    durationFrames: 402,
    luminance: "dark",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 256, type: "punch_in", intensity: 0.45, durationFrames: 12 },
      { frameOffset: 360, type: "punch_in", intensity: 0.5, durationFrames: 12 },
    ],
    lines: {
      spans1: [
        {
          text: "each fold",
          font: "authority",
          size: 62,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "doubles",
          font: "prestige",
          size: 94,
          color: COLORS.darkText,
          sceneFrameOffset: 122,
          emphasisTier: "anchor",
          underlineColor: VIOLET_SOFT,
          underlineFrameOffset: 145,
        },
      ],
      spans2: [
        {
          text: "1 → 2 → 4 → 8",
          font: "monument",
          size: 96,
          color: VIOLET_SOFT,
          tracking: "0.06em",
          sceneFrameOffset: 196,
          emphasisTier: "peak",
          kinetic: "type_strike",
          kineticConfig: {
            triggerFrameOffset: 204,
            intensity: 0.75,
          },
        },
      ],
    },
  },

  // S4 — ALMOST BORING (accent #5B21B6) | f0972 - f1136 (2.73s)
  {
    id: 4,
    slug: "tiny_boring",
    startFrame: 972,
    durationFrames: 164,
    luminance: "accent",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "gentle_pullback",
    lines: {
      spans1: [
        {
          text: "looks",
          font: "authority",
          size: 64,
          color: VIOLET_PALE,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "tiny.",
          font: "prestige",
          size: 96,
          color: "#FFFFFF",
          sceneFrameOffset: 62,
          emphasisTier: "anchor",
        },
      ],
      spans2: [
        {
          text: "almost",
          font: "human",
          size: 74,
          color: VIOLET_PALE,
          sceneFrameOffset: 98,
          emphasisTier: "ambient",
        },
        {
          text: "boring.",
          font: "prestige",
          size: 94,
          color: "#FFFFFF",
          sceneFrameOffset: 112,
          emphasisTier: "peak",
          kinetic: "stretch",
          kineticConfig: {
            triggerFrameOffset: 118,
            wordEndFrameOffset: 142,
            intensity: 0.65,
          },
        },
      ],
    },
  },

  // S5 — HONEST LIMIT: ~7 FOLDS / PURE MATH (light) | f1136 - f1498 (6.03s)
  {
    id: 5,
    slug: "real_limit",
    startFrame: 1136,
    durationFrames: 362,
    luminance: "light",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "pan_rl",
    cameraImpulses: [
      { frameOffset: 176, type: "shake", intensity: 0.4, durationFrames: 12 },
    ],
    lines: {
      spans1: [
        {
          text: "real paper stops at",
          font: "authority",
          size: 56,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "~7 folds.",
          font: "monument",
          size: 106,
          color: COLORS.lightText,
          tracking: "0.06em",
          sceneFrameOffset: 168,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 176,
            intensity: 0.85,
            direction: "down",
            impactColor: VIOLET,
            emitParticles: false,
          },
        },
      ],
      spans3: [
        {
          text: "this is pure math.",
          font: "human",
          size: 70,
          color: VIOLET,
          sceneFrameOffset: 274,
          emphasisTier: "anchor",
        },
      ],
    },
  },

  // S6 — 10 FOLDS: COFFEE MUG (dark) | f1498 - f1802 (5.07s)
  {
    id: 6,
    slug: "fold_10_mug",
    startFrame: 1498,
    durationFrames: 304,
    luminance: "dark",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 80, type: "punch_in", intensity: 0.55, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        {
          text: "10 FOLDS",
          font: "monument",
          size: 106,
          color: VIOLET_SOFT,
          tracking: "0.08em",
          sceneFrameOffset: 0,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 80,
            intensity: 0.85,
            direction: "down",
            impactColor: VIOLET_SOFT,
            emitParticles: true,
          },
        },
      ],
      spans2: [
        {
          text: "a coffee",
          font: "authority",
          size: 64,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 230,
          emphasisTier: "ambient",
        },
        {
          text: "mug.",
          font: "prestige",
          size: 96,
          color: COLORS.darkText,
          sceneFrameOffset: 254,
          emphasisTier: "anchor",
          underlineColor: VIOLET_SOFT,
          underlineFrameOffset: 266,
        },
      ],
    },
  },

  // S7 — 20 FOLDS: SKYSCRAPER (accent #5B21B6) | f1802 - f2020 (3.63s)
  {
    id: 7,
    slug: "fold_20_tower",
    startFrame: 1802,
    durationFrames: 218,
    luminance: "accent",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "float_rise",
    cameraImpulses: [
      { frameOffset: 156, type: "impact_jolt", intensity: 0.7, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        {
          text: "20 FOLDS",
          font: "monument",
          size: 108,
          color: "#FFFFFF",
          tracking: "0.08em",
          sceneFrameOffset: 0,
          emphasisTier: "anchor",
        },
      ],
      spans2: [
        {
          text: "344 ft",
          font: "prestige",
          size: 86,
          color: VIOLET_PALE,
          sceneFrameOffset: 108,
          emphasisTier: "anchor",
        },
        {
          text: "tower.",
          font: "human",
          size: 82,
          color: "#FFFFFF",
          sceneFrameOffset: 150,
          emphasisTier: "peak",
          kinetic: "hinge_3d",
          kineticConfig: {
            triggerFrameOffset: 156,
            intensity: 0.85,
          },
        },
      ],
    },
  },

  // S8 — 30 FOLDS: EDGE OF SPACE (light) | f2020 - f2265 (4.08s)
  {
    id: 8,
    slug: "fold_30_space",
    startFrame: 2020,
    durationFrames: 245,
    luminance: "light",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 204, type: "punch_in", intensity: 0.7, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        {
          text: "30 FOLDS",
          font: "monument",
          size: 108,
          color: VIOLET,
          tracking: "0.08em",
          sceneFrameOffset: 0,
          emphasisTier: "anchor",
        },
      ],
      spans2: [
        {
          text: "past the edge of",
          font: "authority",
          size: 56,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 140,
          emphasisTier: "ambient",
        },
      ],
      spans3: [
        {
          text: "SPACE.",
          font: "monument",
          size: 118,
          color: VIOLET,
          tracking: "0.12em",
          sceneFrameOffset: 198,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 204,
            intensity: 0.95,
            direction: "up",
            impactColor: VIOLET,
            emitParticles: true,
          },
        },
      ],
    },
  },

  // S9 — 41 FOLDS: HALFWAY TO MOON (dark) | f2265 - f2584 (5.32s)
  {
    id: 9,
    slug: "fold_41_half",
    startFrame: 2265,
    durationFrames: 319,
    luminance: "dark",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "pan_lr",
    cameraImpulses: [
      { frameOffset: 106, type: "impact_jolt", intensity: 0.75, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        {
          text: "41 FOLDS",
          font: "monument",
          size: 108,
          color: VIOLET_SOFT,
          tracking: "0.08em",
          sceneFrameOffset: 0,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 106,
            intensity: 0.9,
            direction: "down",
            impactColor: VIOLET_SOFT,
            emitParticles: true,
          },
        },
      ],
      spans2: [
        {
          text: "already past",
          font: "authority",
          size: 58,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 215,
          emphasisTier: "ambient",
        },
      ],
      spans3: [
        {
          text: "halfway.",
          font: "prestige",
          size: 102,
          color: COLORS.darkText,
          sceneFrameOffset: 238,
          emphasisTier: "anchor",
          underlineColor: VIOLET_SOFT,
          underlineFrameOffset: 256,
        },
      ],
    },
  },

  // S10 — 42 FOLDS: PAST THE MOON! (accent #5B21B6) | f2584 - f2884 (5.00s)
  {
    id: 10,
    slug: "fold_42_blast",
    startFrame: 2584,
    durationFrames: 300,
    luminance: "accent",
    transitionOut: "z_tumble",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 108, type: "impact_jolt", intensity: 1.0, durationFrames: 18 },
      { frameOffset: 183, type: "shake", intensity: 0.55, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        {
          text: "NUMBER",
          font: "authority",
          size: 58,
          color: VIOLET_PALE,
          tracking: "0.14em",
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "42",
          font: "monument",
          size: 126,
          color: "#FFFFFF",
          tracking: "0.06em",
          sceneFrameOffset: 102,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 108,
            intensity: 1.1,
            direction: "down",
            impactColor: "#FFFFFF",
            emitParticles: true,
          },
        },
      ],
      spans2: [
        {
          text: "273K MI",
          font: "monument",
          size: 92,
          color: VIOLET_PALE,
          tracking: "0.08em",
          sceneFrameOffset: 175,
          emphasisTier: "anchor",
          underlineColor: "#FFFFFF",
          underlineFrameOffset: 196,
        },
      ],
      spans3: [
        {
          text: "past the moon.",
          font: "human",
          size: 74,
          color: "#FFFFFF",
          sceneFrameOffset: 225,
          emphasisTier: "anchor",
        },
      ],
    },
  },

  // S11 — RESOLUTION: 42 STEPS (dark) | f2884 - f3240 (5.93s)
  {
    id: 11,
    slug: "outro_scale",
    startFrame: 2884,
    durationFrames: 356,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 45,
    cameraMotion: "gentle_pullback",
    lines: {
      spans1: [
        {
          text: "tiny at first.",
          font: "authority",
          size: 62,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "then it rockets in",
          font: "human",
          size: 68,
          color: "#FFFFFF",
          sceneFrameOffset: 138,
          emphasisTier: "anchor",
        },
      ],
      spans3: [
        {
          text: "42 STEPS.",
          font: "monument",
          size: 118,
          color: VIOLET_SOFT,
          tracking: "0.12em",
          sceneFrameOffset: 266,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 274,
            intensity: 0.9,
            direction: "down",
            impactColor: VIOLET_SOFT,
            emitParticles: true,
          },
        },
      ],
    },
  },
];
