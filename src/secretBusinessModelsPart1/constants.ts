import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 3858; // 64.30s @ 60 FPS (VO ends at 63.42s)
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

export const BUSINESSTHINGS_THEME: BrandTheme = {
  accentBg: "#881337",
  accentText: "#FFFFFF",
  accentSecondary: "#FECDD3",
  accentVignette: "rgba(56, 7, 22, 0.48)",
};

const ROSE = "#FB7185";
const ROSE_LIGHT = "#FECDD3";
const BURGUNDY = "#881337";
const GOLD = "#F59E0B";

/**
 * 11-scene frame-locked timeline aligned directly to Whisper word timestamps
 * (videos/secret-business-models-part-1/audio/voiceover_alignment.json).
 *
 * Luminance Pendulum (zero consecutive repeats):
 *   dark -> light -> dark -> accent -> light -> dark -> accent -> light -> dark -> light -> dark
 */
export const SCENES: SceneMeta[] = [
  // S1 — HOOK: AIRLINES FLYING PLANES? (dark, rose/burgundy) | f0000 - f0190
  {
    id: 1,
    slug: "plane_to_vault",
    startFrame: 0,
    durationFrames: 190,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 126, type: "impact_jolt", intensity: 0.6, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        {
          text: "airlines make",
          font: "authority",
          size: 62,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "real money",
          font: "prestige",
          size: 86,
          color: COLORS.darkText,
          sceneFrameOffset: 34,
          emphasisTier: "anchor",
          underlineColor: ROSE,
          underlineFrameOffset: 50,
        },
      ],
      spans2: [
        {
          text: "flying",
          font: "human",
          size: 76,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 98,
          emphasisTier: "ambient",
        },
        {
          text: "PLANES?",
          font: "monument",
          size: 112,
          color: ROSE,
          tracking: "0.08em",
          sceneFrameOffset: 126,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 132,
            intensity: 0.85,
            direction: "down",
            impactColor: ROSE,
            emitParticles: true,
          },
        },
      ],
    },
  },

  // S2 — HOOK PAYOFF: POINTS BANKS WITH WINGS (light, burgundy) | f0190 - f0410
  {
    id: 2,
    slug: "points_bank_wings",
    startFrame: 190,
    durationFrames: 220,
    luminance: "light",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "pan_lr",
    cameraImpulses: [
      { frameOffset: 62, type: "punch_in", intensity: 0.55, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        {
          text: "nope—",
          font: "prestige",
          size: 82,
          color: BURGUNDY,
          sceneFrameOffset: 0,
          emphasisTier: "anchor",
        },
        {
          text: "points banks",
          font: "authority",
          size: 76,
          color: COLORS.lightText,
          sceneFrameOffset: 54,
          emphasisTier: "anchor",
          highlightBoxColor: BURGUNDY,
          highlightTextColor: "#FFFFFF",
          highlightFrameOffset: 64,
        },
      ],
      spans2: [
        {
          text: "with",
          font: "human",
          size: 72,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 118,
          emphasisTier: "ambient",
        },
        {
          text: "WINGS.",
          font: "monument",
          size: 114,
          color: BURGUNDY,
          tracking: "0.08em",
          sceneFrameOffset: 140,
          emphasisTier: "peak",
          kinetic: "hinge_3d",
          kineticConfig: {
            triggerFrameOffset: 146,
            intensity: 0.8,
          },
        },
      ],
    },
  },

  // S3 — THIN TICKET: FUEL & CREW EAT IT (dark, crimson/rose) | f0410 - f0815
  {
    id: 3,
    slug: "thin_ticket_drain",
    startFrame: 410,
    durationFrames: 405,
    luminance: "dark",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 244, type: "impact_jolt", intensity: 0.55, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        {
          text: "flying is",
          font: "authority",
          size: 62,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "expensive.",
          font: "prestige",
          size: 88,
          color: COLORS.darkText,
          sceneFrameOffset: 98,
          emphasisTier: "anchor",
          underlineColor: ROSE,
          underlineFrameOffset: 112,
        },
      ],
      spans2: [
        {
          text: "fuel & crew",
          font: "human",
          size: 74,
          color: ROSE_LIGHT,
          sceneFrameOffset: 162,
          emphasisTier: "ambient",
        },
        {
          text: "EAT IT ALL.",
          font: "monument",
          size: 102,
          color: ROSE,
          tracking: "0.06em",
          sceneFrameOffset: 244,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 250,
            intensity: 0.8,
            direction: "down",
            impactColor: COLORS.darkCrimson,
            emitParticles: true,
          },
        },
      ],
    },
  },

  // S4 — $100 FLIGHT -> ~$6 PROFIT (accent burgundy, gold) | f0815 - f1090
  {
    id: 4,
    slug: "six_buck_margin",
    startFrame: 815,
    durationFrames: 275,
    luminance: "accent",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [
      { frameOffset: 158, type: "punch_in", intensity: 0.65, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        {
          text: "on a",
          font: "authority",
          size: 60,
          color: ROSE_LIGHT,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "$100 ticket",
          font: "prestige",
          size: 88,
          color: "#FFFFFF",
          sceneFrameOffset: 28,
          emphasisTier: "anchor",
        },
      ],
      spans2: [
        {
          text: "keeps just",
          font: "human",
          size: 72,
          color: ROSE_LIGHT,
          sceneFrameOffset: 112,
          emphasisTier: "ambient",
        },
        {
          text: "~$6.",
          font: "monument",
          size: 128,
          color: GOLD,
          tracking: "0.06em",
          sceneFrameOffset: 158,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 164,
            intensity: 0.9,
            direction: "down",
            impactColor: GOLD,
            emitParticles: true,
          },
        },
      ],
    },
  },

  // S5 — SELL PRETEND POINTS TO BANKS (light, burgundy) | f1090 - f1396
  {
    id: 5,
    slug: "sell_pretend_points",
    startFrame: 1090,
    durationFrames: 306,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "pan_rl",
    cameraImpulses: [
      { frameOffset: 168, type: "tilt_kick", intensity: 0.45, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        {
          text: "they sell",
          font: "authority",
          size: 62,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "points",
          font: "prestige",
          size: 92,
          color: BURGUNDY,
          sceneFrameOffset: 152,
          emphasisTier: "anchor",
          underlineColor: BURGUNDY,
          underlineFrameOffset: 166,
        },
      ],
      spans2: [
        {
          text: "to",
          font: "human",
          size: 72,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 204,
          emphasisTier: "ambient",
        },
        {
          text: "CARD BANKS.",
          font: "monument",
          size: 104,
          color: COLORS.lightText,
          tracking: "0.06em",
          sceneFrameOffset: 222,
          emphasisTier: "peak",
          kinetic: "type_strike",
          kineticConfig: {
            triggerFrameOffset: 228,
            intensity: 0.75,
          },
        },
      ],
    },
  },

  // S6 — SWIPE -> REAL CASH UP FRONT (dark, gold/rose) | f1396 - f1756
  {
    id: 6,
    slug: "swipe_cash_upfront",
    startFrame: 1396,
    durationFrames: 360,
    luminance: "dark",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 202, type: "punch_in", intensity: 0.65, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        {
          text: "you swipe,",
          font: "authority",
          size: 66,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "banks pay",
          font: "prestige",
          size: 86,
          color: COLORS.darkText,
          sceneFrameOffset: 128,
          emphasisTier: "anchor",
        },
      ],
      spans2: [
        {
          text: "real",
          font: "human",
          size: 76,
          color: ROSE_LIGHT,
          sceneFrameOffset: 184,
          emphasisTier: "ambient",
        },
        {
          text: "CASH FIRST.",
          font: "monument",
          size: 108,
          color: GOLD,
          tracking: "0.07em",
          sceneFrameOffset: 202,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 208,
            intensity: 0.85,
            direction: "down",
            impactColor: GOLD,
            emitParticles: true,
          },
        },
      ],
    },
  },

  // S7 — AMEX PAID DELTA $7.4B (accent burgundy, gold) | f1756 - f2088
  {
    id: 7,
    slug: "amex_seven_billion",
    startFrame: 1756,
    durationFrames: 332,
    luminance: "accent",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 164, type: "impact_jolt", intensity: 0.8, durationFrames: 18 },
    ],
    lines: {
      spans1: [
        {
          text: "Amex paid",
          font: "authority",
          size: 64,
          color: ROSE_LIGHT,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "Delta",
          font: "prestige",
          size: 92,
          color: "#FFFFFF",
          sceneFrameOffset: 106,
          emphasisTier: "anchor",
        },
      ],
      spans2: [
        {
          text: "over",
          font: "human",
          size: 76,
          color: ROSE_LIGHT,
          sceneFrameOffset: 142,
          emphasisTier: "ambient",
        },
        {
          text: "$7.4 BILLION.",
          font: "monument",
          size: 108,
          color: GOLD,
          tracking: "0.06em",
          sceneFrameOffset: 164,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 170,
            intensity: 0.95,
            direction: "down",
            impactColor: GOLD,
            emitParticles: true,
          },
        },
      ],
    },
  },

  // S8 — $7.4B POINTS > $3.5B TOTAL PROFIT (light, burgundy) | f2088 - f2550
  {
    id: 8,
    slug: "profit_bar_compare",
    startFrame: 2088,
    durationFrames: 462,
    luminance: "light",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "float_rise",
    cameraImpulses: [
      { frameOffset: 248, type: "punch_in", intensity: 0.65, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        {
          text: "total profit?",
          font: "authority",
          size: 64,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "under $4B.",
          font: "prestige",
          size: 90,
          color: COLORS.lightText,
          sceneFrameOffset: 138,
          emphasisTier: "anchor",
          underlineColor: BURGUNDY,
          underlineFrameOffset: 156,
        },
      ],
      spans2: [
        {
          text: "points check",
          font: "human",
          size: 72,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 224,
          emphasisTier: "ambient",
        },
        {
          text: "2.1× BIGGER.",
          font: "monument",
          size: 104,
          color: BURGUNDY,
          tracking: "0.06em",
          sceneFrameOffset: 248,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 254,
            intensity: 0.85,
            direction: "down",
            impactColor: BURGUNDY,
            emitParticles: true,
          },
        },
      ],
    },
  },

  // S9 — 2020 GROUNDED PRICE TAG (dark, rose) | f2550 - f2936
  {
    id: 9,
    slug: "grounded_2020_tag",
    startFrame: 2550,
    durationFrames: 386,
    luminance: "dark",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 240, type: "impact_jolt", intensity: 0.55, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        {
          text: "in 2020,",
          font: "prestige",
          size: 86,
          color: ROSE,
          sceneFrameOffset: 0,
          emphasisTier: "anchor",
        },
        {
          text: "planes stopped.",
          font: "authority",
          size: 68,
          color: COLORS.darkText,
          sceneFrameOffset: 112,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "banks priced the",
          font: "human",
          size: 68,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 210,
          emphasisTier: "ambient",
        },
        {
          text: "POINTS CLUB.",
          font: "monument",
          size: 104,
          color: COLORS.darkText,
          tracking: "0.07em",
          sceneFrameOffset: 240,
          emphasisTier: "peak",
          kinetic: "hinge_3d",
          kineticConfig: {
            triggerFrameOffset: 246,
            intensity: 0.78,
          },
        },
      ],
    },
  },

  // S10 — $26B > ENTIRE AIRLINE (light, burgundy) | f2936 - f3260
  {
    id: 10,
    slug: "scale_twenty_six_b",
    startFrame: 2936,
    durationFrames: 324,
    luminance: "light",
    transitionOut: "z_tumble",
    transitionDuration: 12,
    cameraMotion: "pan_lr",
    cameraImpulses: [
      { frameOffset: 74, type: "punch_in", intensity: 0.75, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        {
          text: "worth",
          font: "human",
          size: 74,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "$26 BILLION.",
          font: "monument",
          size: 112,
          color: BURGUNDY,
          tracking: "0.06em",
          sceneFrameOffset: 74,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 80,
            intensity: 0.92,
            direction: "down",
            impactColor: BURGUNDY,
            emitParticles: true,
          },
        },
      ],
      spans2: [
        {
          text: "more than the",
          font: "authority",
          size: 62,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 170,
          emphasisTier: "ambient",
        },
        {
          text: "entire airline.",
          font: "prestige",
          size: 86,
          color: COLORS.lightText,
          sceneFrameOffset: 210,
          emphasisTier: "anchor",
          underlineColor: BURGUNDY,
          underlineFrameOffset: 226,
        },
      ],
    },
  },

  // S11 — CLOSING TAKEAWAY: POINTS ENGINE SEAL (dark, rose/gold) | f3260 - f3858
  {
    id: 11,
    slug: "points_engine_seal",
    startFrame: 3260,
    durationFrames: 598,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 45,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [
      { frameOffset: 416, type: "punch_in", intensity: 0.5, durationFrames: 18 },
    ],
    lines: {
      spans1: [
        {
          text: "look past the",
          font: "authority",
          size: 62,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "front door.",
          font: "prestige",
          size: 88,
          color: COLORS.darkText,
          sceneFrameOffset: 182,
          emphasisTier: "anchor",
          underlineColor: ROSE,
          underlineFrameOffset: 198,
        },
      ],
      spans2: [
        {
          text: "profits hide in the",
          font: "human",
          size: 66,
          color: ROSE_LIGHT,
          sceneFrameOffset: 344,
          emphasisTier: "ambient",
        },
        {
          text: "POINTS ENGINE.",
          font: "monument",
          size: 102,
          color: GOLD,
          tracking: "0.08em",
          sceneFrameOffset: 416,
          emphasisTier: "peak",
          kinetic: "hinge_3d",
          kineticConfig: {
            triggerFrameOffset: 422,
            intensity: 0.8,
          },
        },
      ],
    },
  },
];
