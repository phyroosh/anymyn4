import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 1656; // 27.60s @ 60 FPS (VO = 27.30s + 0.30s tail)
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

/** Business Things (businessthingsxd) — Burgundy Accent System */
export const BUSINESS_BRAND_THEME: BrandTheme = {
  accentBg: "#881337",
  accentText: "#FFFFFF",
  accentSecondary: "#FECDD3",
  accentVignette: "rgba(136, 19, 55, 0.38)",
};

export const BIZ_COLORS = {
  burgundy: "#881337",
  rose: "#FB7185",
  blush: "#FECDD3",
  goldSoft: "#FDE68A",
} as const;

/**
 * Exact Whisper-locked scene table for 20-Sec Business Part 1:
 * "Why Printers Are Cheap and Ink Costs Gold"
 *
 * Luminance Pendulum: dark -> light -> dark -> accent -> light -> dark -> accent
 * Zero consecutive repeats. Zero blank frames at localFrame = 0.
 * All transitions sit inside measured Whisper breath pauses [▮].
 */
export const SCENES: SceneMeta[] = [
  // SCENE 1 — HOOK (dark, rose #FB7185) | f0000 - f0258 (4.30s)
  // "A brand-new printer costs fifty bucks, yet refilling the ink costs sixty."
  {
    id: 1,
    slug: "price_shock",
    startFrame: 0,
    durationFrames: 258,
    luminance: "dark",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 73, type: "punch_in", intensity: 0.45, durationFrames: 14 },
      { frameOffset: 220, type: "impact_jolt", intensity: 0.72, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        {
          text: "$50",
          font: "monument",
          size: 118,
          color: COLORS.darkText,
          tracking: "0.06em",
          sceneFrameOffset: 0,
          emphasisTier: "anchor",
        },
        {
          text: "printer.",
          font: "authority",
          size: 76,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 16,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "ink",
          font: "human",
          size: 86,
          color: BIZ_COLORS.blush,
          sceneFrameOffset: 170,
          emphasisTier: "ambient",
        },
        {
          text: "costs",
          font: "authority",
          size: 68,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 194,
          emphasisTier: "ambient",
        },
        {
          text: "$60.",
          font: "monument",
          size: 128,
          color: BIZ_COLORS.rose,
          tracking: "0.06em",
          sceneFrameOffset: 214,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 220,
            intensity: 0.95,
            direction: "down",
            impactColor: BIZ_COLORS.rose,
            emitParticles: true,
          },
        },
      ],
    },
  },

  // SCENE 2 — CURIOSITY SPIKE (light, burgundy #881337) | f0258 - f0372 (1.90s)
  // "Wait, how does that math even work?"
  {
    id: 2,
    slug: "how_math",
    startFrame: 258,
    durationFrames: 114,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [
      { frameOffset: 74, type: "punch_in", intensity: 0.58, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        {
          text: "how does",
          font: "human",
          size: 82,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "that math",
          font: "authority",
          size: 82,
          color: COLORS.lightText,
          sceneFrameOffset: 42,
          emphasisTier: "anchor",
        },
      ],
      spans3: [
        {
          text: "work?",
          font: "prestige",
          size: 116,
          color: "#FFFFFF",
          highlightBoxColor: BIZ_COLORS.burgundy,
          highlightTextColor: "#FFFFFF",
          highlightFrameOffset: 68,
          sceneFrameOffset: 66,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 74,
            intensity: 0.85,
            direction: "center",
            impactColor: BIZ_COLORS.burgundy,
          },
        },
      ],
    },
  },

  // SCENE 3 — METAPHOR (dark, rose #FB7185) | f0372 - f0670 (4.97s)
  // "Think of the printer like a cheap ticket booth. Companies barely make a dime on that box."
  {
    id: 3,
    slug: "ticket_booth",
    startFrame: 372,
    durationFrames: 298,
    luminance: "dark",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "pan_lr",
    cameraImpulses: [
      { frameOffset: 226, type: "impact_jolt", intensity: 0.55, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        {
          text: "cheap",
          font: "authority",
          size: 76,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "ticket",
          font: "prestige",
          size: 108,
          color: BIZ_COLORS.blush,
          sceneFrameOffset: 98,
          emphasisTier: "anchor",
        },
        {
          text: "booth.",
          font: "monument",
          size: 112,
          color: COLORS.darkText,
          tracking: "0.06em",
          sceneFrameOffset: 114,
          emphasisTier: "anchor",
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 150,
        lines: {
          spans1: [
            {
              text: "barely a",
              font: "human",
              size: 86,
              color: COLORS.darkSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "dime",
              font: "monument",
              size: 132,
              color: BIZ_COLORS.rose,
              tracking: "0.08em",
              sceneFrameOffset: 72,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 78,
                intensity: 0.88,
                direction: "down",
                impactColor: BIZ_COLORS.rose,
                emitParticles: true,
              },
            },
            {
              text: "profit.",
              font: "authority",
              size: 72,
              color: COLORS.darkText,
              sceneFrameOffset: 94,
              emphasisTier: "ambient",
            },
          ],
        },
      },
    ],
  },

  // SCENE 4 — TENSION (accent Burgundy #881337) | f0670 - f0886 (3.60s)
  // "The real prize is the tiny ink tank locked inside."
  {
    id: 4,
    slug: "locked_tank",
    startFrame: 670,
    durationFrames: 216,
    luminance: "accent",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 150, type: "punch_in", intensity: 0.65, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        {
          text: "the real",
          font: "human",
          size: 82,
          color: BIZ_COLORS.blush,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "prize",
          font: "prestige",
          size: 108,
          color: "#FFFFFF",
          sceneFrameOffset: 44,
          emphasisTier: "anchor",
        },
      ],
      spans2: [
        {
          text: "LOCKED",
          font: "monument",
          size: 122,
          color: "#FFFFFF",
          tracking: "0.1em",
          underlineColor: BIZ_COLORS.blush,
          underlineFrameOffset: 154,
          sceneFrameOffset: 146,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 150,
            intensity: 0.9,
            direction: "down",
            impactColor: BIZ_COLORS.blush,
          },
        },
        {
          text: "inside.",
          font: "authority",
          size: 74,
          color: BIZ_COLORS.blush,
          sceneFrameOffset: 168,
          emphasisTier: "ambient",
        },
      ],
    },
  },

  // SCENE 5 — REVELATION (light, burgundy #881337) | f0886 - f1170 (4.73s)
  // "One small refill costs thirty bucks—over nine thousand bucks a gallon."
  {
    id: 5,
    slug: "gallon_shock",
    startFrame: 886,
    durationFrames: 284,
    luminance: "light",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "float_rise",
    cameraImpulses: [
      { frameOffset: 196, type: "shake", intensity: 0.65, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        {
          text: "12 mL",
          font: "authority",
          size: 78,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "anchor",
        },
        {
          text: "=",
          font: "authority",
          size: 78,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 50,
          emphasisTier: "ambient",
        },
        {
          text: "$30",
          font: "monument",
          size: 112,
          color: COLORS.lightText,
          tracking: "0.06em",
          sceneFrameOffset: 94,
          emphasisTier: "anchor",
        },
      ],
      spans2: [
        {
          text: "tiny refill.",
          font: "human",
          size: 78,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 108,
          emphasisTier: "ambient",
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 158,
        lines: {
          spans1: [
            {
              text: "$9,463",
              font: "monument",
              size: 132,
              color: BIZ_COLORS.burgundy,
              tracking: "0.05em",
              sceneFrameOffset: 0,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 38,
                intensity: 1.0,
                direction: "center",
                impactColor: BIZ_COLORS.burgundy,
                emitParticles: true,
              },
            },
          ],
          spans2: [
            {
              text: "a gallon.",
              font: "prestige",
              size: 104,
              color: COLORS.lightText,
              sceneFrameOffset: 54,
              emphasisTier: "anchor",
            },
          ],
        },
      },
    ],
  },

  // SCENE 6 — NAME THE MODEL (dark, rose #FB7185) | f1170 - f1446 (4.60s)
  // "It's the razor-and-blade trick. Sell the handle cheap, charge big for every refill."
  {
    id: 6,
    slug: "razor_blade",
    startFrame: 1170,
    durationFrames: 276,
    luminance: "dark",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "pan_rl",
    cameraImpulses: [
      { frameOffset: 192, type: "punch_in", intensity: 0.6, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        {
          text: "razor",
          font: "prestige",
          size: 108,
          color: COLORS.darkText,
          sceneFrameOffset: 0,
          emphasisTier: "anchor",
        },
        {
          text: "& blade",
          font: "human",
          size: 86,
          color: BIZ_COLORS.rose,
          sceneFrameOffset: 54,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "trick.",
          font: "monument",
          size: 110,
          color: BIZ_COLORS.blush,
          tracking: "0.08em",
          sceneFrameOffset: 76,
          emphasisTier: "anchor",
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 120,
        lines: {
          spans1: [
            {
              text: "cheap box.",
              font: "authority",
              size: 74,
              color: COLORS.darkSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "BIG REFILLS.",
              font: "monument",
              size: 112,
              color: BIZ_COLORS.rose,
              tracking: "0.06em",
              sceneFrameOffset: 68,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 73,
                intensity: 0.92,
                direction: "up",
                impactColor: BIZ_COLORS.rose,
                emitParticles: true,
              },
            },
          ],
        },
      },
    ],
  },

  // SCENE 7 — RESOLUTION (accent Burgundy #881337) | f1446 - f1656 (3.50s)
  // "So always price the ink before you buy the box."
  {
    id: 7,
    slug: "price_refill_seal",
    startFrame: 1446,
    durationFrames: 210,
    luminance: "accent",
    transitionOut: "resolving_fade",
    transitionDuration: 36,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [
      { frameOffset: 56, type: "punch_in", intensity: 0.55, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        {
          text: "always",
          font: "human",
          size: 84,
          color: BIZ_COLORS.blush,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "price the ink",
          font: "prestige",
          size: 92,
          color: "#FFFFFF",
          sceneFrameOffset: 52,
          emphasisTier: "anchor",
        },
      ],
      spans2: [
        {
          text: "FIRST.",
          font: "monument",
          size: 128,
          color: "#FFFFFF",
          tracking: "0.14em",
          underlineColor: BIZ_COLORS.blush,
          underlineFrameOffset: 112,
          sceneFrameOffset: 108,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 112,
            intensity: 0.85,
            direction: "center",
            impactColor: BIZ_COLORS.blush,
          },
        },
      ],
    },
  },
];
