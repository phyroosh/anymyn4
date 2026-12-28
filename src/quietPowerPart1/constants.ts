import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 3540; // 59.00s @ 60 FPS (VO ends at 58.34s = f3500)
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

/**
 * 10-scene frame-locked timeline aligned directly to Whisper word timestamps
 * (videos/quiet-power-part-1/audio/voiceover_alignment.json).
 *
 * Luminance Pendulum (zero consecutive repeats):
 *   dark -> light -> dark -> accent -> light -> accent -> dark -> light -> accent -> dark
 */
export const SCENES: SceneMeta[] = [
  // S1 — HOOK: RUSH -> YES vs COUNT TO THREE (dark, crimson) | f0000 - f0358 (5.97s)
  {
    id: 1,
    slug: "hook_rush",
    startFrame: 0,
    durationFrames: 358,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 174, type: "punch_in", intensity: 0.65, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        {
          text: "rushed to",
          font: "authority",
          size: 64,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "say yes?",
          font: "prestige",
          size: 92,
          color: COLORS.darkText,
          sceneFrameOffset: 42,
          emphasisTier: "anchor",
          underlineColor: COLORS.darkCrimson,
          underlineFrameOffset: 90,
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 142,
        lines: {
          spans1: [
            {
              text: "count to",
              font: "human",
              size: 74,
              color: COLORS.darkSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
            {
              text: "THREE.",
              font: "monument",
              size: 132,
              color: COLORS.darkCrimson,
              tracking: "0.14em",
              sceneFrameOffset: 28,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 32,
                intensity: 0.9,
                direction: "down",
                impactColor: COLORS.darkCrimson,
                emitParticles: true,
              },
            },
          ],
          spans2: [
            {
              text: "watch their face.",
              font: "prestige",
              size: 74,
              color: COLORS.darkText,
              sceneFrameOffset: 112,
              emphasisTier: "anchor",
            },
          ],
        },
      },
    ],
  },

  // S2 — THREE EVERYDAY PRESSURES (light, sapphire) | f0358 - f0762 (6.73s)
  {
    id: 2,
    slug: "three_pressures",
    startFrame: 358,
    durationFrames: 404,
    luminance: "light",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "pan_lr",
    cameraImpulses: [
      { frameOffset: 310, type: "impact_jolt", intensity: 0.55, durationFrames: 12 },
    ],
    lines: {
      spans1: [
        {
          text: "surprise",
          font: "authority",
          size: 62,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "deadline.",
          font: "prestige",
          size: 94,
          color: SAPPHIRE,
          sceneFrameOffset: 74,
          emphasisTier: "anchor",
          underlineColor: SAPPHIRE,
          underlineFrameOffset: 92,
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 144,
        lines: {
          spans1: [
            {
              text: "huge",
              font: "human",
              size: 74,
              color: COLORS.lightSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
            {
              text: "favor.",
              font: "prestige",
              size: 98,
              color: SAPPHIRE,
              sceneFrameOffset: 54,
              emphasisTier: "anchor",
            },
          ],
        },
      },
      {
        startFrameOffset: 268,
        lines: {
          spans1: [
            {
              text: "on-the-spot",
              font: "authority",
              size: 60,
              color: COLORS.lightSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "GUILT.",
              font: "monument",
              size: 132,
              color: SAPPHIRE,
              tracking: "0.14em",
              sceneFrameOffset: 40,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 44,
                intensity: 0.85,
                direction: "down",
                impactColor: SAPPHIRE,
                emitParticles: true,
              },
            },
          ],
        },
      },
    ],
  },

  // S3 — RUSHING VS PAUSE: BABBLE & FOLD (dark, crimson) | f0762 - f1142 (6.33s)
  {
    id: 3,
    slug: "rush_vs_pause",
    startFrame: 762,
    durationFrames: 380,
    luminance: "dark",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 274, type: "shake", intensity: 0.45, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        {
          text: "rush to fill",
          font: "authority",
          size: 64,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "the silence.",
          font: "prestige",
          size: 92,
          color: COLORS.darkCrimson,
          sceneFrameOffset: 112,
          emphasisTier: "anchor",
          underlineColor: COLORS.darkCrimson,
          underlineFrameOffset: 132,
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 180,
        lines: {
          spans1: [
            {
              text: "babble",
              font: "human",
              size: 72,
              color: COLORS.darkSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
            {
              text: "excuses.",
              font: "prestige",
              size: 88,
              color: COLORS.darkText,
              sceneFrameOffset: 30,
              strikethroughColor: COLORS.darkCrimson,
              strikethroughFrameOffset: 48,
              emphasisTier: "anchor",
            },
          ],
          spans2: [
            {
              text: "FOLD.",
              font: "monument",
              size: 136,
              color: COLORS.darkCrimson,
              tracking: "0.14em",
              sceneFrameOffset: 88,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 94,
                intensity: 0.88,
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

  // S4 — RUSHING HANDS AWAY YOUR POWER (accent sapphire #1E4E79, gold) | f1142 - f1324 (3.03s)
  {
    id: 4,
    slug: "hands_away_power",
    startFrame: 1142,
    durationFrames: 182,
    luminance: "accent",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [
      { frameOffset: 136, type: "punch_in", intensity: 0.65, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        {
          text: "rushing hands away",
          font: "authority",
          size: 58,
          color: "#CBE1F4",
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "all your",
          font: "human",
          size: 72,
          color: "#FFFFFF",
          sceneFrameOffset: 98,
          emphasisTier: "ambient",
        },
        {
          text: "POWER.",
          font: "monument",
          size: 124,
          color: SAPPHIRE,
          tracking: "0.12em",
          highlightBoxColor: GOLD,
          highlightTextColor: SAPPHIRE,
          highlightFrameOffset: 134,
          sceneFrameOffset: 130,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 136,
            intensity: 0.88,
            direction: "center",
            impactColor: GOLD,
            emitParticles: true,
          },
        },
      ],
    },
  },

  // S5 — HEAVY BALL PRESSURE TRANSFER (light, sapphire) | f1324 - f1898 (9.57s)
  {
    id: 5,
    slug: "heavy_ball",
    startFrame: 1324,
    durationFrames: 574,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "pan_rl",
    cameraImpulses: [
      { frameOffset: 474, type: "punch_in", intensity: 0.62, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        {
          text: "pressure is a",
          font: "authority",
          size: 60,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "heavy ball.",
          font: "prestige",
          size: 100,
          color: SAPPHIRE,
          sceneFrameOffset: 94,
          underlineColor: SAPPHIRE,
          underlineFrameOffset: 112,
          emphasisTier: "anchor",
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 226,
        lines: {
          spans1: [
            {
              text: "talk fast:",
              font: "authority",
              size: 62,
              color: COLORS.lightSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "you catch it.",
              font: "prestige",
              size: 92,
              color: "#191919",
              sceneFrameOffset: 72,
              emphasisTier: "anchor",
            },
          ],
        },
      },
      {
        startFrameOffset: 344,
        lines: {
          spans1: [
            {
              text: "stay quiet 3 sec:",
              font: "human",
              size: 66,
              color: COLORS.lightSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "ROLLS BACK.",
              font: "monument",
              size: 116,
              color: SAPPHIRE,
              tracking: "0.10em",
              sceneFrameOffset: 126,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 130,
                intensity: 0.9,
                direction: "down",
                impactColor: SAPPHIRE,
                emitParticles: true,
              },
            },
          ],
        },
      },
    ],
  },

  // S6 — ANIMATED 3-2-1 COUNTDOWN (accent sapphire #1E4E79, gold) | f1898 - f2176 (4.63s)
  {
    id: 6,
    slug: "countdown_321",
    startFrame: 1898,
    durationFrames: 278,
    luminance: "accent",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 113, type: "impact_jolt", intensity: 0.55, durationFrames: 10 },
      { frameOffset: 149, type: "impact_jolt", intensity: 0.6, durationFrames: 10 },
      { frameOffset: 218, type: "punch_in", intensity: 0.7, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        {
          text: "count it",
          font: "human",
          size: 72,
          color: "#CBE1F4",
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "slowly.",
          font: "prestige",
          size: 96,
          color: GOLD,
          sceneFrameOffset: 54,
          emphasisTier: "anchor",
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 110,
        lines: {
          spans1: [
            {
              text: "ONE.",
              font: "monument",
              size: 108,
              color: "#FFFFFF",
              tracking: "0.10em",
              sceneFrameOffset: 2,
              emphasisTier: "anchor",
            },
            {
              text: "TWO.",
              font: "monument",
              size: 108,
              color: "#CBE1F4",
              tracking: "0.10em",
              sceneFrameOffset: 38,
              emphasisTier: "anchor",
            },
            {
              text: "THREE.",
              font: "monument",
              size: 116,
              color: GOLD,
              tracking: "0.10em",
              sceneFrameOffset: 106,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 110,
                intensity: 0.9,
                direction: "center",
                impactColor: GOLD,
                emitParticles: true,
              },
            },
          ],
        },
      },
    ],
  },

  // S7 — CALM POSTURE (dark, cyan) | f2176 - f2442 (4.43s)
  {
    id: 7,
    slug: "calm_posture",
    startFrame: 2176,
    durationFrames: 266,
    luminance: "dark",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "float_rise",
    lines: {
      spans1: [
        {
          text: "no sighing.",
          font: "authority",
          size: 64,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "no nervous grin.",
          font: "prestige",
          size: 80,
          color: COLORS.darkText,
          sceneFrameOffset: 80,
          strikethroughColor: COLORS.darkCyan,
          strikethroughFrameOffset: 110,
          emphasisTier: "anchor",
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 148,
        lines: {
          spans1: [
            {
              text: "just calm,",
              font: "human",
              size: 72,
              color: COLORS.darkSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "STEADY EYES.",
              font: "monument",
              size: 112,
              color: COLORS.darkCyan,
              tracking: "0.12em",
              sceneFrameOffset: 24,
              emphasisTier: "peak",
              kinetic: "stretch",
              kineticConfig: {
                triggerFrameOffset: 26,
                wordEndFrameOffset: 80,
                intensity: 0.72,
              },
            },
          ],
        },
      },
    ],
  },

  // S8 — WATCH WHAT SHIFTS (light, mint) | f2442 - f2856 (6.90s)
  {
    id: 8,
    slug: "watch_shift",
    startFrame: 2442,
    durationFrames: 414,
    luminance: "light",
    transitionOut: "z_tumble",
    transitionDuration: 12,
    cameraMotion: "pan_lr",
    lines: {
      spans1: [
        {
          text: "they scramble",
          font: "authority",
          size: 62,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "to fill the quiet.",
          font: "prestige",
          size: 84,
          color: "#191919",
          sceneFrameOffset: 128,
          emphasisTier: "anchor",
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 230,
        lines: {
          spans1: [
            {
              text: "soften voice.",
              font: "human",
              size: 74,
              color: COLORS.lightMint,
              sceneFrameOffset: 0,
              emphasisTier: "anchor",
            },
          ],
          spans2: [
            {
              text: "SHRINKS.",
              font: "monument",
              size: 132,
              color: COLORS.lightMint,
              tracking: "0.14em",
              sceneFrameOffset: 118,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 124,
                intensity: 0.85,
                direction: "down",
                impactColor: COLORS.lightMint,
                emitParticles: true,
              },
            },
          ],
        },
      },
    ],
  },

  // S9 — WORD-FOR-WORD SCRIPT CARD (accent sapphire #1E4E79, gold) | f2856 - f3150 (4.90s)
  {
    id: 9,
    slug: "script_card",
    startFrame: 2856,
    durationFrames: 294,
    luminance: "accent",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    lines: {
      spans1: [
        {
          text: "drop one",
          font: "human",
          size: 72,
          color: "#CBE1F4",
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "clean line.",
          font: "prestige",
          size: 94,
          color: GOLD,
          sceneFrameOffset: 68,
          underlineColor: GOLD,
          underlineFrameOffset: 88,
          emphasisTier: "anchor",
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 152,
        lines: {
          spans1: [
            {
              text: "SAVE",
              font: "monument",
              size: 104,
              color: SAPPHIRE,
              tracking: "0.14em",
              highlightBoxColor: GOLD,
              highlightTextColor: SAPPHIRE,
              highlightFrameOffset: 8,
              sceneFrameOffset: 4,
              emphasisTier: "peak",
            },
            {
              text: "this line.",
              font: "prestige",
              size: 86,
              color: "#FFFFFF",
              sceneFrameOffset: 24,
              emphasisTier: "anchor",
            },
          ],
        },
      },
    ],
  },

  // S10 — CLOSING SHIELD & COMPASS (dark, resolution cyan + warm glow) | f3150 - f3540 (6.50s)
  {
    id: 10,
    slug: "closing_shield",
    startFrame: 3150,
    durationFrames: 390,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 45,
    cameraMotion: "gentle_pullback",
    lines: {
      spans1: [
        {
          text: "never rush",
          font: "authority",
          size: 62,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "awkward silence.",
          font: "prestige",
          size: 88,
          color: COLORS.darkMonitorGlow,
          sceneFrameOffset: 86,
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
              text: "three calm seconds.",
              font: "human",
              size: 68,
              color: COLORS.darkSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "ONE LINE.",
              font: "monument",
              size: 132,
              color: COLORS.darkResolutionCyan,
              tracking: "0.14em",
              sceneFrameOffset: 138,
              emphasisTier: "peak",
              kinetic: "stretch",
              kineticConfig: {
                triggerFrameOffset: 142,
                wordEndFrameOffset: 196,
                intensity: 0.72,
              },
            },
          ],
        },
      },
    ],
  },
];
