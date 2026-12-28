import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 3300; // 55.00s @ 60 FPS (VO ends at 54.02s = f3241)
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
 * (videos/quiet-power-part-2/audio/voiceover_alignment.json).
 *
 * Luminance Pendulum (zero consecutive repeats):
 *   dark -> light -> accent -> dark -> light -> accent -> dark -> light -> accent -> dark
 */
export const SCENES: SceneMeta[] = [
  // S1 — HOOK: "SORRY TO BOTHER YOU" (dark, crimson) | f0000 - f0292 (4.87s)
  {
    id: 1,
    slug: "hook_sorry",
    startFrame: 0,
    durationFrames: 292,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 46, type: "punch_in", intensity: 0.65, durationFrames: 14 },
      { frameOffset: 233, type: "impact_jolt", intensity: 0.55, durationFrames: 12 },
    ],
    lines: {
      spans1: [
        {
          text: "stop saying",
          font: "authority",
          size: 62,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "SORRY.",
          font: "monument",
          size: 132,
          color: COLORS.darkCrimson,
          tracking: "0.14em",
          sceneFrameOffset: 44,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 46,
            intensity: 0.9,
            direction: "down",
            impactColor: COLORS.darkCrimson,
            emitParticles: true,
          },
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 126,
        lines: {
          spans1: [
            {
              text: "it tells the room",
              font: "authority",
              size: 58,
              color: COLORS.darkSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "you shouldn't",
              font: "prestige",
              size: 92,
              color: COLORS.darkCrimson,
              sceneFrameOffset: 105,
              emphasisTier: "anchor",
              underlineColor: COLORS.darkCrimson,
              underlineFrameOffset: 118,
            },
            {
              text: "be there.",
              font: "human",
              size: 72,
              color: COLORS.darkText,
              sceneFrameOffset: 124,
              emphasisTier: "ambient",
            },
          ],
        },
      },
    ],
  },

  // S2 — TINY REFLEX: QUESTION, EMAIL, BUMP (light, sapphire) | f0292 - f0726 (7.23s)
  {
    id: 2,
    slug: "tiny_reflex",
    startFrame: 292,
    durationFrames: 434,
    luminance: "light",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "pan_lr",
    cameraImpulses: [
      { frameOffset: 349, type: "impact_jolt", intensity: 0.58, durationFrames: 12 },
    ],
    lines: {
      spans1: [
        {
          text: "it's a tiny",
          font: "authority",
          size: 62,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "reflex.",
          font: "prestige",
          size: 98,
          color: SAPPHIRE,
          sceneFrameOffset: 60,
          emphasisTier: "anchor",
          underlineColor: SAPPHIRE,
          underlineFrameOffset: 76,
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 128,
        lines: {
          spans1: [
            {
              text: "before a",
              font: "human",
              size: 70,
              color: COLORS.lightSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
            {
              text: "question.",
              font: "prestige",
              size: 92,
              color: SAPPHIRE,
              sceneFrameOffset: 56,
              emphasisTier: "anchor",
            },
          ],
        },
      },
      {
        startFrameOffset: 229,
        lines: {
          spans1: [
            {
              text: "before an",
              font: "authority",
              size: 60,
              color: COLORS.lightSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
            {
              text: "EMAIL.",
              font: "monument",
              size: 112,
              color: SAPPHIRE,
              tracking: "0.10em",
              sceneFrameOffset: 22,
              emphasisTier: "anchor",
            },
          ],
        },
      },
      {
        startFrameOffset: 304,
        lines: {
          spans1: [
            {
              text: "even when someone",
              font: "authority",
              size: 54,
              color: COLORS.lightSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "BUMPS YOU.",
              font: "monument",
              size: 112,
              color: SAPPHIRE,
              tracking: "0.10em",
              sceneFrameOffset: 42,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 45,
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

  // S3 — THE CATCH: WARM & POLITE (accent sapphire #1E4E79, gold) | f0726 - f1096 (6.17s)
  {
    id: 3,
    slug: "the_catch",
    startFrame: 726,
    durationFrames: 370,
    luminance: "accent",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [
      { frameOffset: 194, type: "punch_in", intensity: 0.52, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        {
          text: "here's the",
          font: "human",
          size: 72,
          color: "#CBE1F4",
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "catch.",
          font: "prestige",
          size: 102,
          color: GOLD,
          sceneFrameOffset: 46,
          emphasisTier: "anchor",
          underlineColor: GOLD,
          underlineFrameOffset: 62,
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 100,
        lines: {
          spans1: [
            {
              text: "you want to stay",
              font: "authority",
              size: 56,
              color: "#CBE1F4",
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "warm & polite.",
              font: "prestige",
              size: 88,
              color: "#FFFFFF",
              sceneFrameOffset: 90,
              emphasisTier: "anchor",
            },
          ],
        },
      },
      {
        startFrameOffset: 282,
        lines: {
          spans1: [
            {
              text: "nobody wants",
              font: "authority",
              size: 58,
              color: "#CBE1F4",
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "RUDE.",
              font: "monument",
              size: 122,
              color: SAPPHIRE,
              tracking: "0.14em",
              highlightBoxColor: GOLD,
              highlightTextColor: SAPPHIRE,
              highlightFrameOffset: 50,
              sceneFrameOffset: 48,
              emphasisTier: "peak",
            },
          ],
        },
      },
    ],
  },

  // S4 — FLAW SPOTLIGHT (dark, crimson) | f1096 - f1414 (5.30s)
  {
    id: 4,
    slug: "flaw_spotlight",
    startFrame: 1096,
    durationFrames: 318,
    luminance: "dark",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 208, type: "shake", intensity: 0.45, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        {
          text: "extra apologies",
          font: "authority",
          size: 58,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "quietly spotlight",
          font: "prestige",
          size: 82,
          color: COLORS.darkText,
          sceneFrameOffset: 112,
          emphasisTier: "anchor",
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 190,
        lines: {
          spans1: [
            {
              text: "a tiny",
              font: "human",
              size: 68,
              color: COLORS.darkSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
            {
              text: "FLAW.",
              font: "monument",
              size: 132,
              color: COLORS.darkCrimson,
              tracking: "0.14em",
              sceneFrameOffset: 16,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 18,
                intensity: 0.9,
                direction: "down",
                impactColor: COLORS.darkCrimson,
                emitParticles: true,
              },
            },
          ],
          spans2: [
            {
              text: "that isn't there.",
              font: "prestige",
              size: 72,
              color: COLORS.darkText,
              sceneFrameOffset: 62,
              emphasisTier: "anchor",
              strikethroughColor: COLORS.darkCrimson,
              strikethroughFrameOffset: 84,
            },
          ],
        },
      },
    ],
  },

  // S5 — THE TWO-WORD SWAP (light, sapphire) | f1414 - f1706 (4.87s)
  {
    id: 5,
    slug: "two_word_swap",
    startFrame: 1414,
    durationFrames: 292,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "pan_rl",
    cameraImpulses: [
      { frameOffset: 103, type: "punch_in", intensity: 0.65, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        {
          text: "try the",
          font: "human",
          size: 70,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "TWO-WORD SWAP.",
          font: "monument",
          size: 86,
          color: SAPPHIRE,
          tracking: "0.08em",
          sceneFrameOffset: 66,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 100,
            intensity: 0.85,
            direction: "center",
            impactColor: SAPPHIRE,
            emitParticles: true,
          },
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 164,
        lines: {
          spans1: [
            {
              text: "keep warmth.",
              font: "prestige",
              size: 86,
              color: SAPPHIRE,
              sceneFrameOffset: 4,
              emphasisTier: "anchor",
              underlineColor: SAPPHIRE,
              underlineFrameOffset: 24,
            },
          ],
          spans2: [
            {
              text: "drop guilt.",
              font: "human",
              size: 76,
              color: COLORS.lightSecondary,
              sceneFrameOffset: 84,
              emphasisTier: "ambient",
              strikethroughColor: COLORS.darkCrimson,
              strikethroughFrameOffset: 102,
            },
          ],
        },
      },
    ],
  },

  // S6 — SWAP 1: LATE -> WAITING (accent sapphire #1E4E79, gold) | f1706 - f1932 (3.77s)
  {
    id: 6,
    slug: "swap_late",
    startFrame: 1706,
    durationFrames: 226,
    luminance: "accent",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 153, type: "punch_in", intensity: 0.62, durationFrames: 12 },
    ],
    lines: {
      spans1: [
        {
          text: "not: sorry I'm late",
          font: "authority",
          size: 50,
          color: "#CBE1F4",
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
          strikethroughColor: "#FF8A8A",
          strikethroughFrameOffset: 106,
        },
      ],
      spans2: [
        {
          text: "THANKS FOR",
          font: "authority",
          size: 56,
          color: "#FFFFFF",
          sceneFrameOffset: 146,
          emphasisTier: "ambient",
        },
        {
          text: "WAITING.",
          font: "monument",
          size: 108,
          color: GOLD,
          tracking: "0.10em",
          sceneFrameOffset: 184,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 188,
            intensity: 0.85,
            direction: "down",
            impactColor: GOLD,
            emitParticles: true,
          },
        },
      ],
    },
  },

  // S7 — SWAP 2: BOTHER -> YOUR TIME (dark, cyan) | f1932 - f2138 (3.43s)
  {
    id: 7,
    slug: "swap_bother",
    startFrame: 1932,
    durationFrames: 206,
    luminance: "dark",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "pan_lr",
    cameraImpulses: [
      { frameOffset: 128, type: "punch_in", intensity: 0.58, durationFrames: 12 },
    ],
    lines: {
      spans1: [
        {
          text: "not: sorry to bother",
          font: "authority",
          size: 48,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
          strikethroughColor: COLORS.darkCrimson,
          strikethroughFrameOffset: 76,
        },
      ],
      spans2: [
        {
          text: "thanks for",
          font: "human",
          size: 62,
          color: COLORS.darkText,
          sceneFrameOffset: 122,
          emphasisTier: "ambient",
        },
        {
          text: "YOUR TIME.",
          font: "monument",
          size: 90,
          color: COLORS.darkCyan,
          tracking: "0.08em",
          sceneFrameOffset: 158,
          emphasisTier: "peak",
          kinetic: "stretch",
          kineticConfig: {
            triggerFrameOffset: 162,
            wordEndFrameOffset: 194,
            intensity: 0.55,
          },
        },
      ],
    },
  },

  // S8 — SWAP 3: SLOW REPLY -> PATIENCE (light, mint/sapphire) | f2138 - f2412 (4.57s)
  {
    id: 8,
    slug: "swap_patience",
    startFrame: 2138,
    durationFrames: 274,
    luminance: "light",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 220, type: "punch_in", intensity: 0.65, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        {
          text: "not: sorry slow reply",
          font: "authority",
          size: 48,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
          strikethroughColor: COLORS.darkCrimson,
          strikethroughFrameOffset: 112,
        },
      ],
      spans2: [
        {
          text: "thanks for your",
          font: "human",
          size: 62,
          color: "#191919",
          sceneFrameOffset: 170,
          emphasisTier: "ambient",
        },
        {
          text: "PATIENCE.",
          font: "monument",
          size: 104,
          color: COLORS.lightMint,
          tracking: "0.10em",
          sceneFrameOffset: 216,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 220,
            intensity: 0.88,
            direction: "down",
            impactColor: COLORS.lightMint,
            emitParticles: true,
          },
        },
      ],
    },
  },

  // S9 — TRIAL VS PEDESTAL (accent sapphire #1E4E79, gold) | f2412 - f2900 (8.13s)
  {
    id: 9,
    slug: "trial_vs_pedestal",
    startFrame: 2412,
    durationFrames: 488,
    luminance: "accent",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "pan_rl",
    cameraImpulses: [
      { frameOffset: 170, type: "impact_jolt", intensity: 0.6, durationFrames: 12 },
      { frameOffset: 304, type: "punch_in", intensity: 0.68, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        {
          text: "hear the",
          font: "human",
          size: 72,
          color: "#CBE1F4",
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "difference?",
          font: "prestige",
          size: 98,
          color: GOLD,
          sceneFrameOffset: 48,
          emphasisTier: "anchor",
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 98,
        lines: {
          spans1: [
            {
              text: "sorry puts you",
              font: "authority",
              size: 58,
              color: "#CBE1F4",
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "ON TRIAL.",
              font: "monument",
              size: 118,
              color: "#FF8A8A",
              tracking: "0.12em",
              sceneFrameOffset: 66,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 70,
                intensity: 0.85,
                direction: "down",
                impactColor: "#FF8A8A",
                emitParticles: true,
              },
            },
          ],
        },
      },
      {
        startFrameOffset: 222,
        lines: {
          spans1: [
            {
              text: "thank you lifts",
              font: "human",
              size: 66,
              color: "#FFFFFF",
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "PEDESTAL.",
              font: "monument",
              size: 114,
              color: GOLD,
              tracking: "0.10em",
              sceneFrameOffset: 78,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 82,
                intensity: 0.9,
                direction: "center",
                impactColor: GOLD,
                emitParticles: true,
              },
            },
          ],
        },
      },
      {
        startFrameOffset: 356,
        lines: {
          spans1: [
            {
              text: "they feel",
              font: "authority",
              size: 58,
              color: "#CBE1F4",
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "RESPECTED.",
              font: "monument",
              size: 112,
              color: SAPPHIRE,
              tracking: "0.10em",
              highlightBoxColor: GOLD,
              highlightTextColor: SAPPHIRE,
              highlightFrameOffset: 22,
              sceneFrameOffset: 20,
              emphasisTier: "peak",
            },
          ],
        },
      },
    ],
  },

  // S10 — CLOSING LOOP SEAL (dark, resolution cyan + warm gold) | f2900 - f3300 (6.67s)
  {
    id: 10,
    slug: "loop_seal",
    startFrame: 2900,
    durationFrames: 400,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 40,
    cameraMotion: "gentle_pullback",
    lines: {
      spans1: [
        {
          text: "save sorry for",
          font: "authority",
          size: 60,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "real mistakes.",
          font: "prestige",
          size: 92,
          color: COLORS.darkMonitorGlow,
          sceneFrameOffset: 130,
          emphasisTier: "anchor",
          underlineColor: COLORS.darkMonitorGlow,
          underlineFrameOffset: 148,
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 200,
        lines: {
          spans1: [
            {
              text: "trade guilt for",
              font: "human",
              size: 68,
              color: COLORS.darkSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "GRATITUDE.",
              font: "monument",
              size: 116,
              color: COLORS.darkResolutionCyan,
              tracking: "0.12em",
              sceneFrameOffset: 116,
              emphasisTier: "peak",
              kinetic: "stretch",
              kineticConfig: {
                triggerFrameOffset: 120,
                wordEndFrameOffset: 162,
                intensity: 0.72,
              },
            },
          ],
        },
      },
    ],
  },
];
