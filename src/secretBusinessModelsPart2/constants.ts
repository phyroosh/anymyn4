import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 2988; // 49.80s @ 60 FPS (VO = 49.47s + 0.33s tail)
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
  burgundyDeep: "#4C0519",
  rose: "#FB7185",
  blush: "#FECDD3",
  goldSoft: "#FDE68A",
  goldRich: "#F59E0B",
  ink: "#0F172A",
  muted: "#64748B",
} as const;

/**
 * Exact Whisper-locked scene table for Secret Business Models — Part 2:
 * "McDonald's Isn't a Burger Shop—It's a Landlord"
 *
 * Luminance Pendulum: dark -> light -> dark -> accent -> light -> dark -> light -> accent
 * Zero consecutive repeats. Zero blank frames at localFrame = 0.
 * All transitions sit dead-center inside measured Whisper breath pauses [▮▮ / ▮▮▮].
 */
export const SCENES: SceneMeta[] = [
  // SCENE 1 — HOOK (dark, rose #FB7185) | f0000 - f0294 (4.90s)
  // "McDonald's sells a ton of burgers—yet burgers aren't even the smartest way it makes money."
  {
    id: 1,
    slug: "burger_hook",
    startFrame: 0,
    durationFrames: 294,
    luminance: "dark",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 130, type: "punch_in", intensity: 0.45, durationFrames: 14 },
      { frameOffset: 200, type: "impact_jolt", intensity: 0.72, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        {
          text: "billions of",
          font: "human",
          size: 82,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "burgers.",
          font: "authority",
          size: 84,
          color: COLORS.darkText,
          sceneFrameOffset: 22,
          emphasisTier: "anchor",
        },
      ],
      spans2: [
        {
          text: "not the",
          font: "authority",
          size: 66,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 130,
          emphasisTier: "ambient",
        },
        {
          text: "SMARTEST",
          font: "monument",
          size: 112,
          color: BIZ_COLORS.rose,
          tracking: "0.06em",
          sceneFrameOffset: 194,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 200,
            intensity: 0.92,
            direction: "down",
            impactColor: BIZ_COLORS.rose,
            emitParticles: true,
          },
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 218,
        lines: {
          spans1: [
            {
              text: "way it makes",
              font: "human",
              size: 80,
              color: BIZ_COLORS.blush,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "money.",
              font: "prestige",
              size: 118,
              color: "#FFFFFF",
              underlineColor: BIZ_COLORS.rose,
              underlineFrameOffset: 26,
              sceneFrameOffset: 18,
              emphasisTier: "anchor",
            },
          ],
        },
      },
    ],
  },

  // SCENE 2 — SCALE SPLIT (light, burgundy #881337) | f0294 - f0981 (11.45s)
  // "Look at the golden arches. There are over 43,000 stores on Earth.
  //  Yet almost all of them aren't run by McDonald's. Local store bosses flip the meat, pay the staff, and buy the fries."
  {
    id: 2,
    slug: "stores_split",
    startFrame: 294,
    durationFrames: 687,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [
      { frameOffset: 134, type: "punch_in", intensity: 0.55, durationFrames: 14 },
      { frameOffset: 332, type: "impact_jolt", intensity: 0.65, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        {
          text: "over",
          font: "human",
          size: 76,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "43,000",
          font: "monument",
          size: 126,
          color: BIZ_COLORS.burgundy,
          tracking: "0.05em",
          sceneFrameOffset: 128,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 134,
            intensity: 0.9,
            direction: "down",
            impactColor: BIZ_COLORS.burgundy,
            emitParticles: true,
          },
        },
      ],
      spans2: [
        {
          text: "stores",
          font: "authority",
          size: 78,
          color: COLORS.lightText,
          sceneFrameOffset: 196,
          emphasisTier: "anchor",
        },
        {
          text: "on Earth.",
          font: "prestige",
          size: 92,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 224,
          emphasisTier: "ambient",
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 288,
        lines: {
          spans1: [
            {
              text: "almost all",
              font: "prestige",
              size: 98,
              color: COLORS.lightText,
              sceneFrameOffset: 0,
              emphasisTier: "anchor",
            },
          ],
          spans2: [
            {
              text: "~95%",
              font: "monument",
              size: 130,
              color: "#FFFFFF",
              highlightBoxColor: BIZ_COLORS.burgundy,
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 38,
              sceneFrameOffset: 32,
              emphasisTier: "peak",
              kinetic: "stretch",
              kineticConfig: {
                triggerFrameOffset: 44,
                intensity: 0.85,
                direction: "center",
                impactColor: BIZ_COLORS.burgundy,
              },
            },
            {
              text: "franchised.",
              font: "authority",
              size: 64,
              color: COLORS.lightSecondary,
              sceneFrameOffset: 76,
              emphasisTier: "ambient",
            },
          ],
        },
      },
      {
        startFrameOffset: 470,
        lines: {
          spans1: [
            {
              text: "local bosses",
              font: "human",
              size: 82,
              color: BIZ_COLORS.burgundy,
              sceneFrameOffset: 0,
              emphasisTier: "anchor",
            },
          ],
          spans2: [
            {
              text: "run the grills.",
              font: "authority",
              size: 76,
              color: COLORS.lightText,
              sceneFrameOffset: 52,
              emphasisTier: "anchor",
            },
          ],
        },
      },
    ],
  },

  // SCENE 3 — CURIOSITY SPIKE (dark, rose #FB7185) | f0981 - f1255 (4.57s)
  // "So how does the big boss pull in nearly $26 billion bucks a year?"
  {
    id: 3,
    slug: "how_26b",
    startFrame: 981,
    durationFrames: 274,
    luminance: "dark",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "pan_lr",
    cameraImpulses: [
      { frameOffset: 146, type: "punch_in", intensity: 0.68, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        {
          text: "how does it",
          font: "human",
          size: 80,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "pull in",
          font: "authority",
          size: 72,
          color: COLORS.darkText,
          sceneFrameOffset: 72,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "$26B",
          font: "monument",
          size: 140,
          color: BIZ_COLORS.rose,
          tracking: "0.06em",
          sceneFrameOffset: 140,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 146,
            intensity: 0.96,
            direction: "down",
            impactColor: BIZ_COLORS.rose,
            emitParticles: true,
          },
        },
        {
          text: "a year?",
          font: "prestige",
          size: 94,
          color: "#FFFFFF",
          sceneFrameOffset: 196,
          emphasisTier: "anchor",
        },
      ],
    },
  },

  // SCENE 4 — REVEAL (accent Burgundy #881337) | f1255 - f1406 (2.52s)
  // "It acts like a giant landlord."
  {
    id: 4,
    slug: "landlord_stamp",
    startFrame: 1255,
    durationFrames: 151,
    luminance: "accent",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 95, type: "impact_jolt", intensity: 0.85, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        {
          text: "it acts like a",
          font: "human",
          size: 82,
          color: BIZ_COLORS.blush,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "LANDLORD.",
          font: "monument",
          size: 118,
          color: "#FFFFFF",
          tracking: "0.08em",
          underlineColor: BIZ_COLORS.goldSoft,
          underlineFrameOffset: 100,
          sceneFrameOffset: 88,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 95,
            intensity: 1.0,
            direction: "center",
            impactColor: BIZ_COLORS.goldSoft,
            emitParticles: true,
          },
        },
      ],
    },
  },

  // SCENE 5 — MECHANISM (light, burgundy #881337) | f1406 - f1776 (6.17s)
  // "First, it buys or rents the best street corner. Then it rents that spot back to the store boss every month."
  {
    id: 5,
    slug: "corner_lease",
    startFrame: 1406,
    durationFrames: 370,
    luminance: "light",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "float_rise",
    cameraImpulses: [
      { frameOffset: 154, type: "punch_in", intensity: 0.5, durationFrames: 14 },
      { frameOffset: 320, type: "impact_jolt", intensity: 0.62, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        {
          text: "own the best",
          font: "human",
          size: 82,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "CORNER.",
          font: "monument",
          size: 122,
          color: BIZ_COLORS.burgundy,
          tracking: "0.08em",
          sceneFrameOffset: 140,
          emphasisTier: "peak",
          kinetic: "type_strike",
          kineticConfig: {
            triggerFrameOffset: 154,
            intensity: 0.85,
            direction: "left",
            impactColor: BIZ_COLORS.burgundy,
          },
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 172,
        lines: {
          spans1: [
            {
              text: "rent it back",
              font: "prestige",
              size: 98,
              color: COLORS.lightText,
              sceneFrameOffset: 0,
              emphasisTier: "anchor",
            },
          ],
          spans2: [
            {
              text: "EVERY",
              font: "authority",
              size: 76,
              color: COLORS.lightSecondary,
              sceneFrameOffset: 112,
              emphasisTier: "ambient",
            },
            {
              text: "MONTH.",
              font: "monument",
              size: 118,
              color: "#FFFFFF",
              highlightBoxColor: BIZ_COLORS.burgundy,
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 144,
              sceneFrameOffset: 138,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 148,
                intensity: 0.9,
                direction: "up",
                impactColor: BIZ_COLORS.burgundy,
                emitParticles: true,
              },
            },
          ],
        },
      },
    ],
  },

  // SCENE 6 — PROOF SHOCK (dark, rose #FB7185) | f1776 - f2164 (6.47s)
  // "Last year, rent brought in $10 billion bucks. That's more than all its own burger sales put together."
  {
    id: 6,
    slug: "rent_vs_burgers",
    startFrame: 1776,
    durationFrames: 388,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "pan_rl",
    cameraImpulses: [
      { frameOffset: 106, type: "punch_in", intensity: 0.72, durationFrames: 16 },
      { frameOffset: 232, type: "shake", intensity: 0.58, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        {
          text: "rent alone",
          font: "human",
          size: 82,
          color: BIZ_COLORS.blush,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "$10B",
          font: "monument",
          size: 142,
          color: BIZ_COLORS.rose,
          tracking: "0.06em",
          sceneFrameOffset: 100,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 106,
            intensity: 0.98,
            direction: "down",
            impactColor: BIZ_COLORS.rose,
            emitParticles: true,
          },
        },
        {
          text: "a year.",
          font: "authority",
          size: 74,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 144,
          emphasisTier: "ambient",
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 210,
        lines: {
          spans1: [
            {
              text: "MORE",
              font: "monument",
              size: 124,
              color: "#FFFFFF",
              tracking: "0.08em",
              underlineColor: BIZ_COLORS.rose,
              underlineFrameOffset: 28,
              sceneFrameOffset: 18,
              emphasisTier: "peak",
              kinetic: "collide",
              kineticConfig: {
                triggerFrameOffset: 22,
                intensity: 0.92,
                direction: "center",
                impactColor: BIZ_COLORS.rose,
                emitParticles: true,
              },
            },
            {
              text: "than",
              font: "human",
              size: 78,
              color: COLORS.darkSecondary,
              sceneFrameOffset: 38,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "burger sales.",
              font: "prestige",
              size: 98,
              color: BIZ_COLORS.blush,
              sceneFrameOffset: 84,
              emphasisTier: "anchor",
            },
          ],
        },
      },
    ],
  },

  // SCENE 7 — MARGIN GAP (light, burgundy #881337) | f2164 - f2510 (5.77s)
  // "Selling fries keeps 15 cents on a dollar. Charging rent keeps 84 cents."
  {
    id: 7,
    slug: "margin_gap",
    startFrame: 2164,
    durationFrames: 346,
    luminance: "light",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 91, type: "punch_in", intensity: 0.5, durationFrames: 12 },
      { frameOffset: 258, type: "impact_jolt", intensity: 0.85, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        {
          text: "fries keep",
          font: "human",
          size: 80,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "15¢",
          font: "monument",
          size: 136,
          color: COLORS.lightText,
          tracking: "0.05em",
          sceneFrameOffset: 84,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 91,
            intensity: 0.82,
            direction: "down",
            impactColor: COLORS.lightText,
          },
        },
        {
          text: "per $1.",
          font: "authority",
          size: 72,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 118,
          emphasisTier: "ambient",
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 198,
        lines: {
          spans1: [
            {
              text: "rent keeps",
              font: "prestige",
              size: 98,
              color: COLORS.lightText,
              sceneFrameOffset: 0,
              emphasisTier: "anchor",
            },
          ],
          spans2: [
            {
              text: "84¢",
              font: "monument",
              size: 146,
              color: BIZ_COLORS.burgundy,
              tracking: "0.05em",
              sceneFrameOffset: 54,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 60,
                intensity: 1.0,
                direction: "center",
                impactColor: BIZ_COLORS.burgundy,
                emitParticles: true,
              },
            },
            {
              text: "per $1!",
              font: "authority",
              size: 72,
              color: COLORS.lightSecondary,
              sceneFrameOffset: 92,
              emphasisTier: "ambient",
            },
          ],
        },
      },
    ],
  },

  // SCENE 8 — CLOSING SEAL (accent Burgundy #881337) | f2510 - f2988 (7.97s)
  // "Next time you pass those bright arches, look down at the ground.
  //  You aren't just seeing a burger shop. You're seeing a landlord on every corner."
  {
    id: 8,
    slug: "empire_seal",
    startFrame: 2510,
    durationFrames: 478,
    luminance: "accent",
    transitionOut: "resolving_fade",
    transitionDuration: 30,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [
      { frameOffset: 363, type: "punch_in", intensity: 0.65, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        {
          text: "look down",
          font: "prestige",
          size: 102,
          color: "#FFFFFF",
          sceneFrameOffset: 0,
          emphasisTier: "anchor",
        },
      ],
      spans2: [
        {
          text: "at the ground.",
          font: "human",
          size: 80,
          color: BIZ_COLORS.blush,
          sceneFrameOffset: 112,
          emphasisTier: "ambient",
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 214,
        lines: {
          spans1: [
            {
              text: "not just a",
              font: "human",
              size: 80,
              color: BIZ_COLORS.blush,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "burger shop.",
              font: "authority",
              size: 86,
              color: "#FFFFFF",
              sceneFrameOffset: 54,
              emphasisTier: "anchor",
            },
          ],
        },
      },
      {
        startFrameOffset: 327,
        lines: {
          spans1: [
            {
              text: "a",
              font: "human",
              size: 76,
              color: BIZ_COLORS.blush,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
            {
              text: "LANDLORD",
              font: "monument",
              size: 116,
              color: "#FFFFFF",
              tracking: "0.08em",
              underlineColor: BIZ_COLORS.goldSoft,
              underlineFrameOffset: 42,
              sceneFrameOffset: 32,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 36,
                intensity: 0.94,
                direction: "center",
                impactColor: BIZ_COLORS.goldSoft,
                emitParticles: true,
              },
            },
          ],
          spans2: [
            {
              text: "on every corner.",
              font: "prestige",
              size: 88,
              color: BIZ_COLORS.goldSoft,
              sceneFrameOffset: 68,
              emphasisTier: "anchor",
            },
          ],
        },
      },
    ],
  },
];
