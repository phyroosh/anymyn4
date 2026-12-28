import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 3324; // 55.40s @ 60 FPS (VO ends at 54.87s = f3292)
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

export const LIFETHINGS_THEME: BrandTheme = {
  accentBg: "#1E4E79",
  accentText: "#FFFFFF",
  accentSecondary: "#CBE1F4",
  accentVignette: "rgba(10, 30, 50, 0.48)",
};

const GOLD = "#F4C44E";
const SAPPHIRE = "#1E4E79";
const SAPPHIRE_LIGHT = "#8EC5F0";
const WARM_GLOW = "#FFF0BD";
const MINT = "#22A06B";

/**
 * 10-scene frame-locked timeline aligned directly to Whisper word timestamps
 * (videos/lifethings-part-13/audio/voiceover_alignment.json).
 *
 * Luminance Pendulum (zero consecutive repeats):
 *   dark -> light -> dark -> accent -> dark -> light -> accent -> dark -> light -> dark
 */
export const SCENES: SceneMeta[] = [
  // S1 — HOOK: BRONZE SMILES WIDER THAN SILVER (dark) | f0000 - f0320 (5.33s)
  {
    id: 1,
    slug: "hook_smiles",
    startFrame: 0,
    durationFrames: 320,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 178, type: "punch_in", intensity: 0.6, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        {
          text: "bronze",
          font: "authority",
          size: 74,
          color: "#E09A5C",
          sceneFrameOffset: 0,
          emphasisTier: "anchor",
        },
        {
          text: "smiles",
          font: "prestige",
          size: 86,
          color: COLORS.darkText,
          sceneFrameOffset: 30,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "wider than",
          font: "human",
          size: 76,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 128,
          emphasisTier: "ambient",
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 176,
        lines: {
          spans1: [
            {
              text: "SILVER.",
              font: "monument",
              size: 132,
              color: "#E2E8F0",
              tracking: "0.14em",
              sceneFrameOffset: 0,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 4,
                intensity: 0.85,
                direction: "down",
                impactColor: "#CBD5E1",
                emitParticles: true,
              },
            },
          ],
          spans2: [
            {
              text: "who beat them.",
              font: "prestige",
              size: 66,
              color: COLORS.darkSecondary,
              sceneFrameOffset: 76,
              emphasisTier: "anchor",
            },
          ],
        },
      },
    ],
  },

  // S2 — PODIUM PARADOX: #2 RAN FASTER (light, sapphire) | f0320 - f0652 (5.53s)
  {
    id: 2,
    slug: "podium_paradox",
    startFrame: 320,
    durationFrames: 332,
    luminance: "light",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "pan_lr",
    cameraImpulses: [
      { frameOffset: 204, type: "impact_jolt", intensity: 0.5, durationFrames: 12 },
    ],
    lines: {
      spans1: [
        {
          text: "a tiny",
          font: "human",
          size: 74,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "podium.",
          font: "prestige",
          size: 88,
          color: COLORS.lightText,
          sceneFrameOffset: 50,
          emphasisTier: "anchor",
          underlineColor: SAPPHIRE,
          underlineFrameOffset: 65,
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 155,
        lines: {
          spans1: [
            {
              text: "2nd place",
              font: "authority",
              size: 68,
              color: SAPPHIRE,
              sceneFrameOffset: 0,
              emphasisTier: "anchor",
            },
          ],
          spans2: [
            {
              text: "FASTER.",
              font: "monument",
              size: 124,
              color: COLORS.lightText,
              tracking: "0.14em",
              sceneFrameOffset: 48,
              emphasisTier: "peak",
              kinetic: "type_strike",
              kineticConfig: {
                triggerFrameOffset: 50,
                intensity: 0.7,
                impactColor: SAPPHIRE,
              },
            },
          ],
        },
      },
    ],
  },

  // S3 — HEAVY VS PURE JOY (dark) | f0652 - f0923 (4.52s)
  {
    id: 3,
    slug: "heavy_vs_joy",
    startFrame: 652,
    durationFrames: 271,
    luminance: "dark",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [
      { frameOffset: 94, type: "shake", intensity: 0.45, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        {
          text: "silver feels",
          font: "authority",
          size: 62,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "HEAVY.",
          font: "monument",
          size: 126,
          color: COLORS.darkCrimson,
          tracking: "0.14em",
          sceneFrameOffset: 88,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 94,
            intensity: 0.85,
            direction: "down",
            impactColor: COLORS.darkCrimson,
            emitParticles: true,
          },
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 144,
        lines: {
          spans1: [
            {
              text: "bronze feels",
              font: "human",
              size: 72,
              color: COLORS.darkSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "pure joy.",
              font: "prestige",
              size: 96,
              color: MINT,
              sceneFrameOffset: 56,
              emphasisTier: "anchor",
            },
          ],
        },
      },
    ],
  },

  // S4 — SNEAKY BRAIN TRICK (accent, sapphire) | f0923 - f1056 (2.22s)
  {
    id: 4,
    slug: "sneaky_trick",
    startFrame: 923,
    durationFrames: 133,
    luminance: "accent",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 92, type: "punch_in", intensity: 0.65, durationFrames: 12 },
    ],
    lines: {
      spans1: [
        {
          text: "a sneaky",
          font: "human",
          size: 78,
          color: "#CBE1F4",
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "BRAIN",
          font: "authority",
          size: 92,
          color: "#FFFFFF",
          sceneFrameOffset: 68,
          emphasisTier: "anchor",
        },
        {
          text: "TRICK.",
          font: "monument",
          size: 112,
          color: GOLD,
          tracking: "0.14em",
          sceneFrameOffset: 86,
          emphasisTier: "peak",
          kinetic: "collide",
          kineticConfig: {
            triggerFrameOffset: 92,
            intensity: 0.8,
            impactColor: GOLD,
            emitParticles: true,
          },
        },
      ],
    },
  },

  // S5 — SILVER LOOKS UP AT GOLD (dark, crimson) | f1056 - f1516 (7.67s)
  {
    id: 5,
    slug: "silver_up",
    startFrame: 1056,
    durationFrames: 460,
    luminance: "dark",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "float_rise",
    cameraImpulses: [
      { frameOffset: 66, type: "impact_jolt", intensity: 0.55, durationFrames: 12 },
      { frameOffset: 404, type: "shake", intensity: 0.5, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        {
          text: "silver looks",
          font: "authority",
          size: 66,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "UP.",
          font: "monument",
          size: 128,
          color: COLORS.darkCrimson,
          tracking: "0.14em",
          sceneFrameOffset: 64,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 66,
            intensity: 0.85,
            direction: "up",
            impactColor: COLORS.darkCrimson,
            emitParticles: true,
          },
        },
      ],
      spans2: [
        {
          text: "right at gold.",
          font: "prestige",
          size: 68,
          color: GOLD,
          sceneFrameOffset: 102,
          emphasisTier: "anchor",
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 318,
        lines: {
          spans1: [
            {
              text: "“I almost",
              font: "human",
              size: 82,
              color: COLORS.darkSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "LOST.”",
              font: "monument",
              size: 132,
              color: COLORS.darkCrimson,
              tracking: "0.14em",
              sceneFrameOffset: 80,
              emphasisTier: "peak",
              kinetic: "tremble",
              kineticConfig: {
                triggerFrameOffset: 84,
                intensity: 0.65,
                impactColor: COLORS.darkCrimson,
              },
            },
          ],
        },
      },
    ],
  },

  // S6 — BRONZE LOOKS DOWN AT 4TH (light, sapphire) | f1516 - f2046 (8.83s)
  {
    id: 6,
    slug: "bronze_down",
    startFrame: 1516,
    durationFrames: 530,
    luminance: "light",
    transitionOut: "z_tumble",
    transitionDuration: 12,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [
      { frameOffset: 78, type: "impact_jolt", intensity: 0.5, durationFrames: 12 },
    ],
    lines: {
      spans1: [
        {
          text: "bronze looks",
          font: "authority",
          size: 66,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "DOWN.",
          font: "monument",
          size: 126,
          color: SAPPHIRE,
          tracking: "0.14em",
          sceneFrameOffset: 76,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 78,
            intensity: 0.8,
            direction: "down",
            impactColor: SAPPHIRE,
            emitParticles: true,
          },
        },
      ],
      spans2: [
        {
          text: "at 4th place.",
          font: "prestige",
          size: 68,
          color: COLORS.lightText,
          sceneFrameOffset: 118,
          emphasisTier: "anchor",
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 312,
        lines: {
          spans1: [
            {
              text: "“I almost",
              font: "human",
              size: 80,
              color: COLORS.lightSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "MISSED IT.”",
              font: "monument",
              size: 112,
              color: MINT,
              tracking: "0.12em",
              sceneFrameOffset: 122,
              emphasisTier: "peak",
              kinetic: "stretch",
              kineticConfig: {
                triggerFrameOffset: 126,
                wordEndFrameOffset: 158,
                intensity: 0.7,
                impactColor: MINT,
              },
            },
          ],
        },
      },
    ],
  },

  // S7 — SAME PODIUM, DIFFERENT STORY (accent, sapphire) | f2046 - f2187 (2.35s)
  {
    id: 7,
    slug: "same_podium",
    startFrame: 2046,
    durationFrames: 141,
    luminance: "accent",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    lines: {
      spans1: [
        {
          text: "same",
          font: "human",
          size: 80,
          color: "#CBE1F4",
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "PODIUM.",
          font: "monument",
          size: 108,
          color: "#FFFFFF",
          tracking: "0.14em",
          sceneFrameOffset: 36,
          emphasisTier: "anchor",
        },
      ],
      spans2: [
        {
          text: "different story.",
          font: "prestige",
          size: 80,
          color: GOLD,
          sceneFrameOffset: 92,
          emphasisTier: "anchor",
        },
      ],
    },
  },

  // S8 — EVERYDAY STINGS (dark, crimson) | f2187 - f2601 (6.90s)
  {
    id: 8,
    slug: "everyday_stings",
    startFrame: 2187,
    durationFrames: 414,
    luminance: "dark",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "pan_rl",
    cameraImpulses: [
      { frameOffset: 210, type: "shake", intensity: 0.45, durationFrames: 12 },
      { frameOffset: 364, type: "impact_jolt", intensity: 0.6, durationFrames: 12 },
    ],
    lines: {
      spans1: [
        {
          text: "1 point shy",
          font: "authority",
          size: 70,
          color: COLORS.darkText,
          sceneFrameOffset: 0,
          emphasisTier: "anchor",
        },
      ],
      spans2: [
        {
          text: "of an A.",
          font: "prestige",
          size: 84,
          color: COLORS.darkCrimson,
          sceneFrameOffset: 158,
          emphasisTier: "anchor",
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 268,
        lines: {
          spans1: [
            {
              text: "missed by a",
              font: "human",
              size: 74,
              color: COLORS.darkSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "SECOND.",
              font: "monument",
              size: 126,
              color: COLORS.darkCrimson,
              tracking: "0.14em",
              sceneFrameOffset: 46,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 50,
                intensity: 0.8,
                direction: "down",
                impactColor: COLORS.darkCrimson,
                emitParticles: true,
              },
            },
          ],
        },
      },
    ],
  },

  // S9 — BRAIN CAMERA RULE (light, sapphire) | f2601 - f2898 (4.95s)
  {
    id: 9,
    slug: "brain_camera",
    startFrame: 2601,
    durationFrames: 297,
    luminance: "light",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 250, type: "punch_in", intensity: 0.55, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        {
          text: "not what",
          font: "authority",
          size: 68,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "you won.",
          font: "prestige",
          size: 82,
          color: COLORS.lightText,
          sceneFrameOffset: 102,
          emphasisTier: "anchor",
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 162,
        lines: {
          spans1: [
            {
              text: "where you point",
              font: "human",
              size: 72,
              color: COLORS.lightSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "THE CAMERA.",
              font: "monument",
              size: 106,
              color: SAPPHIRE,
              tracking: "0.14em",
              sceneFrameOffset: 84,
              emphasisTier: "peak",
              kinetic: "stretch",
              kineticConfig: {
                triggerFrameOffset: 88,
                wordEndFrameOffset: 116,
                intensity: 0.6,
                impactColor: SAPPHIRE_LIGHT,
              },
            },
          ],
        },
      },
    ],
  },

  // S10 — FLIP & SILVER SHINES (dark, resolving fade) | f2898 - f3324 (7.10s)
  {
    id: 10,
    slug: "flip_and_shine",
    startFrame: 2898,
    durationFrames: 426,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 36,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [
      { frameOffset: 166, type: "punch_in", intensity: 0.5, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        {
          text: "flip the",
          font: "human",
          size: 82,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "VIEW.",
          font: "monument",
          size: 124,
          color: SAPPHIRE_LIGHT,
          tracking: "0.15em",
          sceneFrameOffset: 40,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 42,
            intensity: 0.75,
            direction: "down",
            impactColor: SAPPHIRE_LIGHT,
            emitParticles: true,
          },
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 290,
        lines: {
          spans1: [
            {
              text: "watch that silver",
              font: "prestige",
              size: 68,
              color: "#E2E8F0",
              sceneFrameOffset: 0,
              emphasisTier: "anchor",
            },
          ],
          spans2: [
            {
              text: "SHINE.",
              font: "monument",
              size: 138,
              color: WARM_GLOW,
              tracking: "0.18em",
              sceneFrameOffset: 56,
              emphasisTier: "peak",
              kinetic: "stretch",
              kineticConfig: {
                triggerFrameOffset: 60,
                wordEndFrameOffset: 96,
                intensity: 0.65,
                impactColor: GOLD,
              },
            },
          ],
        },
      },
    ],
  },
];
