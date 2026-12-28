import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 1740; // 29.00s @ 60 FPS (VO = 28.27s + 0.73s resolve tail)
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

export const TECH_INDIGO = "#3730A3";
export const TECH_INDIGO_LIGHT = "#818CF8";
export const TECH_INDIGO_SOFT = "#C7D2FE";

export const BRAND_THEME: BrandTheme = {
  accentBg: TECH_INDIGO,
  accentText: "#FFFFFF",
  accentSecondary: TECH_INDIGO_SOFT,
  accentVignette:
    "radial-gradient(ellipse at center, rgba(129, 140, 248, 0.28) 0%, rgba(19, 16, 61, 0.68) 100%)",
};

/**
 * Exact Whisper-locked scene table for 20-Sec Tech Part 2:
 * "Why Phone Battery Sticks at 100% So Long"
 *
 * Luminance Pendulum:
 * dark -> light -> dark -> accent (#3730A3) -> light -> dark -> light -> dark
 * Zero consecutive repeats. Every transition inside a detected breath pause (>=440ms).
 * Zero blank frames at localFrame = 0.
 */
export const SCENES: SceneMeta[] = [
  // SCENE 1 — HOOK (dark, crimson #D32F2F) | f0000 - f0306 (5.10s)
  // "Why does your phone stick at 100% forever, then drop to 90 in five minutes?"
  {
    id: 1,
    slug: "battery_stuck_100",
    startFrame: 0,
    durationFrames: 306,
    luminance: "dark",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 74, type: "punch_in", intensity: 0.55, durationFrames: 16 },
      { frameOffset: 184, type: "impact_jolt", intensity: 0.58, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        {
          text: "stuck at",
          font: "authority",
          size: 72,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "100%",
          font: "monument",
          size: 132,
          color: COLORS.darkText,
          tracking: "0.06em",
          sceneFrameOffset: 68,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 74,
            intensity: 0.85,
            direction: "down",
            impactColor: TECH_INDIGO_LIGHT,
            emitParticles: true,
          },
        },
      ],
      spans2: [
        {
          text: "forever?",
          font: "prestige",
          size: 94,
          color: TECH_INDIGO_LIGHT,
          sceneFrameOffset: 120,
          emphasisTier: "anchor",
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 166,
        lines: {
          spans1: [
            {
              text: "then drops to",
              font: "authority",
              size: 70,
              color: COLORS.darkSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "90%",
              font: "monument",
              size: 134,
              color: COLORS.darkCrimson,
              tracking: "0.07em",
              sceneFrameOffset: 36,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 42,
                intensity: 0.92,
                direction: "down",
                impactColor: COLORS.darkCrimson,
                emitParticles: true,
              },
            },
            {
              text: "fast.",
              font: "human",
              size: 96,
              color: COLORS.darkText,
              sceneFrameOffset: 88,
              emphasisTier: "anchor",
            },
          ],
        },
      },
    ],
  },

  // SCENE 2 — MYTH BUST (light, indigo #3730A3) | f0306 - f0566 (4.33s)
  // "That number isn't a real tank. It's a smart, smooth guess."
  {
    id: 2,
    slug: "not_a_real_tank",
    startFrame: 306,
    durationFrames: 260,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "float_rise",
    cameraImpulses: [
      { frameOffset: 84, type: "impact_jolt", intensity: 0.52, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        {
          text: "not a real",
          font: "authority",
          size: 72,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "tank.",
          font: "monument",
          size: 128,
          color: COLORS.lightText,
          tracking: "0.08em",
          sceneFrameOffset: 78,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 84,
            intensity: 0.85,
            direction: "down",
            impactColor: TECH_INDIGO,
            emitParticles: true,
          },
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 124,
        lines: {
          spans1: [
            {
              text: "a smart, smooth",
              font: "human",
              size: 86,
              color: COLORS.lightSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "guess.",
              font: "monument",
              size: 132,
              color: TECH_INDIGO,
              tracking: "0.08em",
              sceneFrameOffset: 66,
              emphasisTier: "peak",
              kinetic: "stretch",
              kineticConfig: {
                triggerFrameOffset: 73,
                wordEndFrameOffset: 102,
                intensity: 0.82,
                impactColor: TECH_INDIGO,
              },
            },
          ],
        },
      },
    ],
  },

  // SCENE 3 — BUMPY VOLTS (dark, cyan #00E5FF) | f0566 - f0760 (3.23s)
  // "Your phone reads bumpy volts inside the cell."
  {
    id: 3,
    slug: "bumpy_volts_curve",
    startFrame: 566,
    durationFrames: 194,
    luminance: "dark",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "pan_lr",
    cameraImpulses: [
      { frameOffset: 92, type: "shake", intensity: 0.55, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        {
          text: "bumpy",
          font: "prestige",
          size: 92,
          color: COLORS.darkText,
          sceneFrameOffset: 0,
          emphasisTier: "anchor",
        },
        {
          text: "VOLTS",
          font: "monument",
          size: 126,
          color: COLORS.darkCyan,
          tracking: "0.08em",
          sceneFrameOffset: 84,
          emphasisTier: "peak",
          kinetic: "stretch",
          kineticConfig: {
            triggerFrameOffset: 92,
            wordEndFrameOffset: 118,
            intensity: 0.85,
            impactColor: COLORS.darkCyan,
          },
        },
      ],
      spans2: [
        {
          text: "inside the",
          font: "human",
          size: 80,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 114,
          emphasisTier: "ambient",
        },
        {
          text: "cell.",
          font: "authority",
          size: 86,
          color: COLORS.darkText,
          sceneFrameOffset: 148,
          emphasisTier: "anchor",
        },
      ],
    },
  },

  // SCENE 4 — PIVOT: SOFT TOP CUSHION (accent Indigo #3730A3) | f0760 - f0924 (2.73s)
  // "So imagine a soft cushion at the top."
  {
    id: 4,
    slug: "soft_top_cushion",
    startFrame: 760,
    durationFrames: 164,
    luminance: "accent",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 94, type: "punch_in", intensity: 0.65, durationFrames: 18 },
    ],
    lines: {
      spans1: [
        {
          text: "soft",
          font: "human",
          size: 88,
          color: TECH_INDIGO_SOFT,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "CUSHION",
          font: "monument",
          size: 128,
          color: "#FFFFFF",
          tracking: "0.09em",
          sceneFrameOffset: 86,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 94,
            intensity: 0.9,
            direction: "center",
            impactColor: "#FFFFFF",
            emitParticles: true,
          },
        },
      ],
      spans2: [
        {
          text: "at the top.",
          font: "prestige",
          size: 92,
          color: TECH_INDIGO_SOFT,
          sceneFrameOffset: 124,
          emphasisTier: "anchor",
        },
      ],
    },
  },

  // SCENE 5 — GUARD LITHIUM CELL (light, mint #22A06B) | f0924 - f1214 (4.83s)
  // "That guards your lithium cell from too much charge, and it makes you feel full longer."
  {
    id: 5,
    slug: "guard_lithium_cell",
    startFrame: 924,
    durationFrames: 290,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "float_rise",
    cameraImpulses: [
      { frameOffset: 23, type: "punch_in", intensity: 0.5, durationFrames: 14 },
      { frameOffset: 228, type: "impact_jolt", intensity: 0.5, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        {
          text: "guards your",
          font: "authority",
          size: 72,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "LITHIUM",
          font: "monument",
          size: 118,
          color: COLORS.lightMint,
          tracking: "0.08em",
          sceneFrameOffset: 50,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 55,
            intensity: 0.85,
            direction: "down",
            impactColor: COLORS.lightMint,
            emitParticles: true,
          },
        },
        {
          text: "cell.",
          font: "prestige",
          size: 92,
          color: COLORS.lightText,
          sceneFrameOffset: 68,
          emphasisTier: "anchor",
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 182,
        lines: {
          spans1: [
            {
              text: "feel full",
              font: "human",
              size: 88,
              color: COLORS.lightSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "LONGER.",
              font: "monument",
              size: 132,
              color: COLORS.lightMint,
              tracking: "0.08em",
              sceneFrameOffset: 54,
              emphasisTier: "peak",
              kinetic: "stretch",
              kineticConfig: {
                triggerFrameOffset: 64,
                wordEndFrameOffset: 88,
                intensity: 0.82,
                impactColor: COLORS.lightMint,
              },
            },
          ],
        },
      },
    ],
  },

  // SCENE 6 — BOTTOM SAFETY FLOOR (dark, indigo light #818CF8) | f1214 - f1408 (3.23s)
  // "It hides a small floor near 1% too."
  {
    id: 6,
    slug: "bottom_safety_floor",
    startFrame: 1214,
    durationFrames: 194,
    luminance: "dark",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [
      { frameOffset: 68, type: "impact_jolt", intensity: 0.55, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        {
          text: "small",
          font: "human",
          size: 86,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "FLOOR",
          font: "monument",
          size: 130,
          color: TECH_INDIGO_LIGHT,
          tracking: "0.08em",
          sceneFrameOffset: 62,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 68,
            intensity: 0.88,
            direction: "down",
            impactColor: TECH_INDIGO_LIGHT,
            emitParticles: true,
          },
        },
      ],
      spans2: [
        {
          text: "near",
          font: "authority",
          size: 74,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 90,
          emphasisTier: "ambient",
        },
        {
          text: "1% too.",
          font: "prestige",
          size: 94,
          color: COLORS.darkText,
          sceneFrameOffset: 104,
          emphasisTier: "anchor",
        },
      ],
    },
  },

  // SCENE 7 — RELAX AT 100% (light, indigo #3730A3) | f1408 - f1569 (2.68s)
  // "Next time it hangs at 100, relax."
  {
    id: 7,
    slug: "hangs_at_100_relax",
    startFrame: 1408,
    durationFrames: 161,
    luminance: "light",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 122, type: "punch_in", intensity: 0.5, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        {
          text: "hangs at 100?",
          font: "authority",
          size: 74,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "anchor",
        },
      ],
      spans2: [
        {
          text: "relax.",
          font: "prestige",
          size: 118,
          color: TECH_INDIGO,
          sceneFrameOffset: 116,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 122,
            intensity: 0.8,
            direction: "up",
            impactColor: TECH_INDIGO,
            emitParticles: true,
          },
        },
      ],
    },
  },

  // SCENE 8 — LOOP PAYOFF (dark, mint #22A06B) | f1569 - f1740 (2.85s)
  // "That cushion keeps your battery healthy."
  {
    id: 8,
    slug: "healthy_shield_loop",
    startFrame: 1569,
    durationFrames: 171,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 36,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 95, type: "punch_in", intensity: 0.55, durationFrames: 18 },
    ],
    lines: {
      spans1: [
        {
          text: "CUSHION KEEPS IT",
          font: "monument",
          size: 86,
          color: COLORS.darkSecondary,
          tracking: "0.14em",
          sceneFrameOffset: 0,
          emphasisTier: "anchor",
        },
      ],
      spans2: [
        {
          text: "healthy.",
          font: "prestige",
          size: 122,
          color: COLORS.darkMint,
          sceneFrameOffset: 88,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 95,
            intensity: 0.85,
            direction: "up",
            impactColor: COLORS.darkMint,
            emitParticles: true,
          },
        },
      ],
    },
  },
];
