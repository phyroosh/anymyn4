import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 2970; // 49.50s @ 60 FPS (VO ends at 48.14s)
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

export const BUSINESS_THINGS_THEME: BrandTheme = {
  accentBg: "#881337",
  accentText: "#FFFFFF",
  accentSecondary: "#FECDD3",
  accentVignette: "rgba(55, 8, 22, 0.52)",
};

export const BURGUNDY = "#881337";
export const ROSE_HIGHLIGHT = "#FB7185";
export const ROSE_SOFT = "#FECDD3";

/**
 * 10-scene frame-locked timeline aligned directly to real Whisper word timestamps
 * (videos/brand-pricing-tricks-part-1/audio/voiceover_alignment.json).
 *
 * Luminance Pendulum (zero consecutive repeats):
 *   dark -> light -> accent -> light -> dark -> light -> accent -> dark -> light -> dark
 */
export const SCENES: SceneMeta[] = [
  // S1 — HOOK: RISING PRICES (dark) | f0000 - f0198 (3.30s)
  {
    id: 1,
    slug: "rising_prices",
    startFrame: 0,
    durationFrames: 198,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 155, type: "impact_jolt", intensity: 0.65, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        {
          text: "prices",
          font: "authority",
          size: 72,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "crept up",
          font: "prestige",
          size: 90,
          color: COLORS.darkText,
          sceneFrameOffset: 38,
          emphasisTier: "anchor",
          underlineColor: ROSE_HIGHLIGHT,
          underlineFrameOffset: 52,
        },
      ],
      spans2: [
        {
          text: "for",
          font: "human",
          size: 76,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 138,
          emphasisTier: "ambient",
        },
        {
          text: "40 YEARS.",
          font: "monument",
          size: 118,
          color: ROSE_HIGHLIGHT,
          tracking: "0.08em",
          sceneFrameOffset: 154,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 158,
            intensity: 0.9,
            direction: "down",
            impactColor: ROSE_HIGHLIGHT,
            emitParticles: true,
          },
        },
      ],
    },
  },

  // S2 — HOOK PAYOFF: STILL $1.50 (light) | f0198 - f0465 (4.45s)
  {
    id: 2,
    slug: "still_buck_fifty",
    startFrame: 198,
    durationFrames: 267,
    luminance: "light",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "pan_lr",
    cameraImpulses: [
      { frameOffset: 162, type: "punch_in", intensity: 0.65, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        {
          text: "hot dog + soda",
          font: "authority",
          size: 62,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "still",
          font: "human",
          size: 78,
          color: COLORS.lightText,
          sceneFrameOffset: 118,
          emphasisTier: "ambient",
        },
        {
          text: "$1.50.",
          font: "monument",
          size: 132,
          color: BURGUNDY,
          tracking: "0.04em",
          sceneFrameOffset: 160,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 165,
            intensity: 0.95,
            direction: "down",
            impactColor: BURGUNDY,
            emitParticles: true,
          },
        },
      ],
      spans3: [
        {
          text: "how?",
          font: "prestige",
          size: 86,
          color: COLORS.lightText,
          sceneFrameOffset: 230,
          emphasisTier: "anchor",
          underlineColor: BURGUNDY,
          underlineFrameOffset: 238,
        },
      ],
    },
  },

  // S3 — INFLATION THERMOMETER (accent #881337) | f0465 - f0832 (6.12s)
  {
    id: 3,
    slug: "inflation_thermometer",
    startFrame: 465,
    durationFrames: 367,
    luminance: "accent",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "float_rise",
    cameraImpulses: [
      { frameOffset: 324, type: "impact_jolt", intensity: 0.72, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        {
          text: "1985 price:",
          font: "authority",
          size: 62,
          color: ROSE_SOFT,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "totally normal.",
          font: "prestige",
          size: 84,
          color: "#FFFFFF",
          sceneFrameOffset: 102,
          emphasisTier: "anchor",
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 174,
        lines: {
          spans1: [
            {
              text: "today it should cost",
              font: "authority",
              size: 56,
              color: ROSE_SOFT,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "~$4.50",
              font: "monument",
              size: 138,
              color: "#FFFFFF",
              tracking: "0.05em",
              sceneFrameOffset: 146,
              emphasisTier: "peak",
              kinetic: "stretch",
              kineticConfig: {
                triggerFrameOffset: 150,
                wordEndFrameOffset: 176,
                intensity: 0.85,
                impactColor: ROSE_SOFT,
              },
            },
          ],
        },
      },
    ],
  },

  // S4 — FROZEN TAG (light) | f0832 - f1032 (3.33s)
  {
    id: 4,
    slug: "frozen_tag",
    startFrame: 832,
    durationFrames: 200,
    luminance: "light",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 98, type: "shake", intensity: 0.6, durationFrames: 12 },
    ],
    lines: {
      spans1: [
        {
          text: "tag stays",
          font: "authority",
          size: 68,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "FROZEN",
          font: "monument",
          size: 126,
          color: BURGUNDY,
          tracking: "0.09em",
          sceneFrameOffset: 94,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 98,
            intensity: 0.9,
            direction: "down",
            impactColor: BURGUNDY,
            emitParticles: true,
          },
        },
      ],
      spans3: [
        {
          text: "at $1.50",
          font: "human",
          size: 80,
          color: COLORS.lightText,
          sceneFrameOffset: 148,
          emphasisTier: "anchor",
        },
      ],
    },
  },

  // S5 — DOOR MAGNET (dark) | f1032 - f1320 (4.80s)
  {
    id: 5,
    slug: "door_magnet",
    startFrame: 1032,
    durationFrames: 288,
    luminance: "dark",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [
      { frameOffset: 226, type: "punch_in", intensity: 0.72, durationFrames: 18 },
    ],
    lines: {
      spans1: [
        {
          text: "not really",
          font: "authority",
          size: 64,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "lunch.",
          font: "prestige",
          size: 98,
          color: COLORS.darkText,
          sceneFrameOffset: 104,
          emphasisTier: "anchor",
          strikethroughColor: ROSE_HIGHLIGHT,
          strikethroughFrameOffset: 132,
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 188,
        lines: {
          spans1: [
            {
              text: "it's a giant",
              font: "human",
              size: 74,
              color: ROSE_SOFT,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "DOOR",
              font: "monument",
              size: 112,
              color: COLORS.darkText,
              tracking: "0.08em",
              sceneFrameOffset: 36,
              emphasisTier: "peak",
              kinetic: "collide",
              kineticConfig: {
                triggerFrameOffset: 46,
                direction: "left",
                intensity: 0.85,
                impactColor: ROSE_HIGHLIGHT,
              },
            },
            {
              text: "MAGNET.",
              font: "monument",
              size: 112,
              color: ROSE_HIGHLIGHT,
              tracking: "0.08em",
              sceneFrameOffset: 44,
              emphasisTier: "peak",
              kinetic: "collide",
              kineticConfig: {
                triggerFrameOffset: 46,
                direction: "right",
                intensity: 0.85,
                impactColor: ROSE_HIGHLIGHT,
                emitParticles: true,
              },
            },
          ],
        },
      },
    ],
  },

  // S6 — TRUST & $65 CARD (light) | f1320 - f1660 (5.67s)
  {
    id: 6,
    slug: "trust_card",
    startFrame: 1320,
    durationFrames: 340,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "pan_rl",
    cameraImpulses: [
      { frameOffset: 230, type: "punch_in", intensity: 0.65, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        {
          text: "store feels",
          font: "authority",
          size: 62,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "on your side.",
          font: "prestige",
          size: 92,
          color: BURGUNDY,
          sceneFrameOffset: 100,
          emphasisTier: "anchor",
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 170,
        lines: {
          spans1: [
            {
              text: "gladly pay",
              font: "human",
              size: 74,
              color: COLORS.lightSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "$65",
              font: "monument",
              size: 136,
              color: BURGUNDY,
              tracking: "0.04em",
              sceneFrameOffset: 56,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 60,
                intensity: 0.9,
                direction: "down",
                impactColor: BURGUNDY,
                emitParticles: true,
              },
            },
            {
              text: "CARD",
              font: "monument",
              size: 98,
              color: COLORS.lightText,
              tracking: "0.08em",
              sceneFrameOffset: 120,
              emphasisTier: "anchor",
            },
          ],
        },
      },
    ],
  },

  // S7 — PROFIT SPLIT (accent #881337) | f1660 - f1986 (5.43s)
  {
    id: 7,
    slug: "profit_split",
    startFrame: 1660,
    durationFrames: 326,
    luminance: "accent",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 112, type: "impact_jolt", intensity: 0.8, durationFrames: 18 },
    ],
    lines: {
      spans1: [
        {
          text: "the wild part:",
          font: "authority",
          size: 62,
          color: ROSE_SOFT,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "OVER HALF",
          font: "monument",
          size: 126,
          color: "#FFFFFF",
          tracking: "0.07em",
          sceneFrameOffset: 82,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 112,
            intensity: 0.95,
            direction: "down",
            impactColor: ROSE_SOFT,
            emitParticles: true,
          },
        },
      ],
      spans3: [
        {
          text: "comes from cards.",
          font: "prestige",
          size: 74,
          color: ROSE_SOFT,
          sceneFrameOffset: 218,
          emphasisTier: "anchor",
        },
      ],
    },
  },

  // S8 — FULL CART (dark) | f1986 - f2276 (4.83s)
  {
    id: 8,
    slug: "full_cart",
    startFrame: 1986,
    durationFrames: 290,
    luminance: "dark",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "pan_lr",
    cameraImpulses: [
      { frameOffset: 110, type: "punch_in", intensity: 0.6, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        {
          text: "then you leave with",
          font: "authority",
          size: 58,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "A GIANT",
          font: "human",
          size: 78,
          color: ROSE_SOFT,
          sceneFrameOffset: 90,
          emphasisTier: "ambient",
        },
        {
          text: "CART",
          font: "monument",
          size: 128,
          color: ROSE_HIGHLIGHT,
          tracking: "0.08em",
          sceneFrameOffset: 106,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 110,
            intensity: 0.9,
            direction: "down",
            impactColor: ROSE_HIGHLIGHT,
            emitParticles: true,
          },
        },
      ],
      spans3: [
        {
          text: "of unplanned bulk.",
          font: "prestige",
          size: 68,
          color: COLORS.darkText,
          sceneFrameOffset: 175,
          emphasisTier: "anchor",
        },
      ],
    },
  },

  // S9 — SPOTTER BADGE (light) | f2276 - f2552 (4.60s)
  {
    id: 9,
    slug: "spotter_badge",
    startFrame: 2276,
    durationFrames: 276,
    luminance: "light",
    transitionOut: "z_tumble",
    transitionDuration: 12,
    cameraMotion: "float_rise",
    cameraImpulses: [
      { frameOffset: 204, type: "tilt_kick", intensity: 0.55, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        {
          text: "cheap door deal?",
          font: "authority",
          size: 64,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "smile &",
          font: "human",
          size: 84,
          color: COLORS.lightText,
          sceneFrameOffset: 196,
          emphasisTier: "ambient",
        },
        {
          text: "LOOK UP.",
          font: "monument",
          size: 116,
          color: BURGUNDY,
          tracking: "0.08em",
          sceneFrameOffset: 234,
          emphasisTier: "peak",
          kinetic: "hinge_3d",
          kineticConfig: {
            triggerFrameOffset: 238,
            intensity: 0.85,
            impactColor: BURGUNDY,
          },
        },
      ],
    },
  },

  // S10 — TAKEAWAY RESOLUTION (dark) | f2552 - f2970 (6.97s)
  {
    id: 10,
    slug: "takeaway_resolution",
    startFrame: 2552,
    durationFrames: 418,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 45,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [
      { frameOffset: 214, type: "punch_in", intensity: 0.55, durationFrames: 20 },
    ],
    lines: {
      spans1: [
        {
          text: "hero items build",
          font: "authority",
          size: 60,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "instant trust.",
          font: "prestige",
          size: 96,
          color: "#FFFFFF",
          sceneFrameOffset: 74,
          emphasisTier: "anchor",
          underlineColor: ROSE_HIGHLIGHT,
          underlineFrameOffset: 98,
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 194,
        lines: {
          spans1: [
            {
              text: "real profit waits in",
              font: "authority",
              size: 54,
              color: COLORS.darkSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "CARDS & CARTS.",
              font: "monument",
              size: 102,
              color: ROSE_HIGHLIGHT,
              tracking: "0.08em",
              sceneFrameOffset: 54,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 62,
                intensity: 0.85,
                direction: "down",
                impactColor: ROSE_HIGHLIGHT,
              },
            },
          ],
        },
      },
    ],
  },
];
