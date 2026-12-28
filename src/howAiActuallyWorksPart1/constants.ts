import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 3540; // Exact 59.00s @ 60 FPS
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

export const TECHTHINGS_COLORS = {
  indigo: "#3730A3",
  indigoGlow: "#818CF8",
  indigoSoft: "#C7D2FE",
  indigoDeep: "#1E1B4B",
  mint: "#22A06B",
  crimson: "#D32F2F",
  warm: "#FFF0BD",
} as const;

export const TECHTHINGS_THEME: BrandTheme = {
  accentBg: TECHTHINGS_COLORS.indigo,
  accentText: "#FFFFFF",
  accentSecondary: TECHTHINGS_COLORS.indigoSoft,
  accentVignette:
    "radial-gradient(ellipse at 50% 42%, rgba(129, 140, 248, 0.24) 0%, rgba(55, 48, 163, 0.0) 58%, rgba(15, 12, 48, 0.44) 100%)",
};

/**
 * Exact frame-locked 10-scene table aligned to real Whisper word timestamps & breath pauses.
 * Luminance Pendulum:
 *   dark -> light -> dark -> accent -> light -> dark -> accent -> light -> dark -> accent
 * (ZERO consecutive repeats.)
 *
 * Audio speech ends at 57.72s (f3463); master runs 59.00s (f3540) for a clean resolving fade.
 */
export const SCENES: SceneMeta[] = [
  // SCENE 1 — HOOK (dark, indigo glow #818CF8) | f0000 - f0332 (5.53s)
  {
    id: 1,
    slug: "typing_hook",
    startFrame: 0,
    durationFrames: 332,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 242, type: "punch_in", intensity: 0.55, durationFrames: 18 },
    ],
    lines: {
      spans1: [
        {
          text: "AI writes",
          font: "authority",
          size: 76,
          color: COLORS.darkText,
          sceneFrameOffset: 0,
          emphasisTier: "anchor",
        },
      ],
      spans2: [
        {
          text: "essays · jokes ·",
          font: "human",
          size: 64,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 35,
          emphasisTier: "ambient",
        },
        {
          text: "code.",
          font: "prestige",
          size: 88,
          color: TECHTHINGS_COLORS.indigoGlow,
          sceneFrameOffset: 116,
          emphasisTier: "anchor",
          underlineColor: TECHTHINGS_COLORS.indigoGlow,
          underlineFrameOffset: 132,
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 215,
        lines: {
          spans1: [
            {
              text: "so it",
              font: "human",
              size: 74,
              color: COLORS.darkSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
            {
              text: "thinks",
              font: "prestige",
              size: 102,
              color: TECHTHINGS_COLORS.indigoGlow,
              sceneFrameOffset: 24,
              emphasisTier: "peak",
              kinetic: "hinge_3d",
              kineticConfig: {
                triggerFrameOffset: 28,
                intensity: 0.85,
                impactColor: TECHTHINGS_COLORS.indigoGlow,
              },
            },
          ],
          spans2: [
            {
              text: "just like us?",
              font: "authority",
              size: 76,
              color: COLORS.darkText,
              sceneFrameOffset: 44,
              emphasisTier: "anchor",
            },
          ],
        },
      },
    ],
  },

  // SCENE 2 — NOPE / GUESSING GAME (light, indigo #3730A3 + crimson #D32F2F) | f0332 - f0502 (2.83s)
  {
    id: 2,
    slug: "guessing_game",
    startFrame: 332,
    durationFrames: 170,
    luminance: "light",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "pan_lr",
    cameraImpulses: [
      { frameOffset: 16, type: "impact_jolt", intensity: 0.65, durationFrames: 14 },
      { frameOffset: 112, type: "punch_in", intensity: 0.5, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        {
          text: "nope.",
          font: "monument",
          size: 112,
          color: COLORS.lightCrimson,
          tracking: "0.14em",
          sceneFrameOffset: 0,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 16,
            intensity: 0.9,
            direction: "down",
            impactColor: COLORS.lightCrimson,
            emitParticles: true,
          },
        },
      ],
      spans2: [
        {
          text: "one giant",
          font: "human",
          size: 68,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 62,
          emphasisTier: "ambient",
        },
        {
          text: "guessing game.",
          font: "prestige",
          size: 80,
          color: TECHTHINGS_COLORS.indigo,
          sceneFrameOffset: 108,
          emphasisTier: "anchor",
          underlineColor: TECHTHINGS_COLORS.indigo,
          underlineFrameOffset: 124,
        },
      ],
    },
  },

  // SCENE 3 — PHONE AUTOCOMPLETE (dark, periwinkle #818CF8) | f0502 - f0972 (7.83s)
  {
    id: 3,
    slug: "phone_autocomplete",
    startFrame: 502,
    durationFrames: 470,
    luminance: "dark",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 397, type: "punch_in", intensity: 0.6, durationFrames: 20 },
    ],
    lines: {
      spans1: [
        {
          text: "tiny version on",
          font: "authority",
          size: 64,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "your phone.",
          font: "prestige",
          size: 98,
          color: TECHTHINGS_COLORS.indigoGlow,
          sceneFrameOffset: 76,
          emphasisTier: "anchor",
          underlineColor: TECHTHINGS_COLORS.indigoGlow,
          underlineFrameOffset: 94,
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 156,
        lines: {
          spans1: [
            {
              text: "that little bar",
              font: "human",
              size: 70,
              color: COLORS.darkSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "guessing words.",
              font: "authority",
              size: 78,
              color: COLORS.darkText,
              sceneFrameOffset: 38,
              emphasisTier: "anchor",
            },
          ],
        },
      },
      {
        startFrameOffset: 289,
        lines: {
          spans1: [
            {
              text: "modern AI is",
              font: "authority",
              size: 62,
              color: COLORS.darkSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "SUPERCHARGED.",
              font: "monument",
              size: 94,
              color: TECHTHINGS_COLORS.warm,
              tracking: "0.08em",
              sceneFrameOffset: 100,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 108,
                intensity: 0.9,
                direction: "center",
                impactColor: TECHTHINGS_COLORS.warm,
                emitParticles: true,
              },
            },
          ],
        },
      },
    ],
  },

  // SCENE 4 — TOKEN SPLITTER (accent Indigo #3730A3) | f0972 - f1363 (6.52s)
  {
    id: 4,
    slug: "token_splitter",
    startFrame: 972,
    durationFrames: 391,
    luminance: "accent",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "gentle_pullback",
    lines: {
      spans1: [
        {
          text: "chops text into",
          font: "authority",
          size: 62,
          color: TECHTHINGS_COLORS.indigoSoft,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "puzzle pieces.",
          font: "prestige",
          size: 96,
          color: "#FFFFFF",
          sceneFrameOffset: 108,
          emphasisTier: "anchor",
          underlineColor: TECHTHINGS_COLORS.warm,
          underlineFrameOffset: 124,
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 202,
        lines: {
          spans1: [
            {
              text: "not ideas.",
              font: "human",
              size: 74,
              color: TECHTHINGS_COLORS.indigoSoft,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
              strikethroughColor: "#FF6B6B",
              strikethroughFrameOffset: 18,
            },
          ],
          spans2: [
            {
              text: "not feelings.",
              font: "human",
              size: 74,
              color: TECHTHINGS_COLORS.indigoSoft,
              sceneFrameOffset: 56,
              emphasisTier: "ambient",
              strikethroughColor: "#FF6B6B",
              strikethroughFrameOffset: 74,
            },
          ],
        },
      },
      {
        startFrameOffset: 311,
        lines: {
          spans1: [
            {
              text: "just tiny",
              font: "authority",
              size: 64,
              color: TECHTHINGS_COLORS.indigoSoft,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "word chunks.",
              font: "prestige",
              size: 98,
              color: TECHTHINGS_COLORS.indigoDeep,
              highlightBoxColor: TECHTHINGS_COLORS.warm,
              highlightTextColor: TECHTHINGS_COLORS.indigoDeep,
              highlightFrameOffset: 32,
              sceneFrameOffset: 24,
              emphasisTier: "peak",
            },
          ],
        },
      },
    ],
  },

  // SCENE 5 — THE CAT PROMPT (light, indigo #3730A3) | f1363 - f1754 (6.52s)
  {
    id: 5,
    slug: "cat_prompt",
    startFrame: 1363,
    durationFrames: 391,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "float_rise",
    lines: {
      spans1: [
        {
          text: "the cat sat",
          font: "authority",
          size: 72,
          color: COLORS.lightText,
          sceneFrameOffset: 0,
          emphasisTier: "anchor",
        },
      ],
      spans2: [
        {
          text: "on the ___",
          font: "prestige",
          size: 94,
          color: TECHTHINGS_COLORS.indigo,
          sceneFrameOffset: 88,
          emphasisTier: "anchor",
          underlineColor: TECHTHINGS_COLORS.indigo,
          underlineFrameOffset: 108,
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 163,
        lines: {
          spans1: [
            {
              text: "no picture.",
              font: "human",
              size: 72,
              color: COLORS.lightSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
              strikethroughColor: COLORS.lightCrimson,
              strikethroughFrameOffset: 22,
            },
          ],
          spans2: [
            {
              text: "only scores.",
              font: "prestige",
              size: 96,
              color: TECHTHINGS_COLORS.indigo,
              sceneFrameOffset: 112,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 120,
                intensity: 0.72,
                direction: "up",
                impactColor: TECHTHINGS_COLORS.indigo,
              },
            },
          ],
        },
      },
    ],
  },

  // SCENE 6 — PROBABILITY BARS (dark, mint #22A06B + indigo #818CF8 + warm #FFF0BD) | f1754 - f2099 (5.75s)
  {
    id: 6,
    slug: "probability_bars",
    startFrame: 1754,
    durationFrames: 345,
    luminance: "dark",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 64, type: "punch_in", intensity: 0.55, durationFrames: 16 },
      { frameOffset: 178, type: "impact_jolt", intensity: 0.4, durationFrames: 12 },
    ],
    lines: {
      spans1: [
        {
          text: "mat?",
          font: "human",
          size: 72,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "62%.",
          font: "monument",
          size: 98,
          color: TECHTHINGS_COLORS.mint,
          tracking: "0.06em",
          sceneFrameOffset: 60,
          emphasisTier: "peak",
        },
      ],
      spans2: [
        {
          text: "couch?",
          font: "human",
          size: 70,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 118,
          emphasisTier: "ambient",
        },
        {
          text: "21%.",
          font: "monument",
          size: 86,
          color: TECHTHINGS_COLORS.indigoGlow,
          tracking: "0.06em",
          sceneFrameOffset: 174,
          emphasisTier: "anchor",
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 234,
        lines: {
          spans1: [
            {
              text: "moon?",
              font: "human",
              size: 72,
              color: COLORS.darkSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
            {
              text: "just 1%.",
              font: "monument",
              size: 92,
              color: TECHTHINGS_COLORS.warm,
              tracking: "0.06em",
              sceneFrameOffset: 48,
              emphasisTier: "anchor",
            },
          ],
          spans2: [
            {
              text: "best guess wins.",
              font: "prestige",
              size: 76,
              color: COLORS.darkText,
              sceneFrameOffset: 66,
              emphasisTier: "anchor",
            },
          ],
        },
      },
    ],
  },

  // SCENE 7 — THE GLUE LOOP (accent Indigo #3730A3) | f2099 - f2582 (8.05s)
  {
    id: 7,
    slug: "glue_loop",
    startFrame: 2099,
    durationFrames: 483,
    luminance: "accent",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "gentle_pullback",
    lines: {
      spans1: [
        {
          text: "picks a winner.",
          font: "authority",
          size: 64,
          color: TECHTHINGS_COLORS.indigoSoft,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "glues it on.",
          font: "prestige",
          size: 96,
          color: TECHTHINGS_COLORS.warm,
          sceneFrameOffset: 92,
          emphasisTier: "anchor",
          underlineColor: TECHTHINGS_COLORS.warm,
          underlineFrameOffset: 108,
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 279,
        lines: {
          spans1: [
            {
              text: "one piece",
              font: "prestige",
              size: 86,
              color: "#FFFFFF",
              sceneFrameOffset: 0,
              emphasisTier: "anchor",
            },
          ],
          spans2: [
            {
              text: "at a time.",
              font: "human",
              size: 76,
              color: TECHTHINGS_COLORS.indigoSoft,
              sceneFrameOffset: 48,
              emphasisTier: "ambient",
            },
          ],
        },
      },
      {
        startFrameOffset: 391,
        lines: {
          spans1: [
            {
              text: "that's why it",
              font: "authority",
              size: 62,
              color: TECHTHINGS_COLORS.indigoSoft,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "sounds smooth.",
              font: "prestige",
              size: 92,
              color: TECHTHINGS_COLORS.warm,
              sceneFrameOffset: 34,
              emphasisTier: "peak",
            },
          ],
        },
      },
    ],
  },

  // SCENE 8 — THE TRAP (light, crimson #D32F2F) | f2582 - f2902 (5.33s)
  {
    id: 8,
    slug: "the_trap",
    startFrame: 2582,
    durationFrames: 320,
    luminance: "light",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "pan_rl",
    cameraImpulses: [
      { frameOffset: 84, type: "impact_jolt", intensity: 0.6, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        {
          text: "and that's",
          font: "human",
          size: 72,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "the trap.",
          font: "monument",
          size: 112,
          color: COLORS.lightCrimson,
          tracking: "0.1em",
          sceneFrameOffset: 80,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 86,
            intensity: 0.9,
            direction: "down",
            impactColor: COLORS.lightCrimson,
          },
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 134,
        lines: {
          spans1: [
            {
              text: "never checks",
              font: "authority",
              size: 66,
              color: COLORS.lightSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
            {
              text: "real.",
              font: "prestige",
              size: 92,
              color: COLORS.lightText,
              sceneFrameOffset: 62,
              emphasisTier: "anchor",
              strikethroughColor: COLORS.lightCrimson,
              strikethroughFrameOffset: 76,
            },
          ],
          spans2: [
            {
              text: "only sounds right.",
              font: "prestige",
              size: 74,
              color: TECHTHINGS_COLORS.indigo,
              sceneFrameOffset: 112,
              emphasisTier: "anchor",
            },
          ],
        },
      },
    ],
  },

  // SCENE 9 — FAKE CONFIDENCE (dark, crimson #D32F2F + indigo glow #818CF8) | f2902 - f3128 (3.77s)
  {
    id: 9,
    slug: "fake_confidence",
    startFrame: 2902,
    durationFrames: 226,
    luminance: "dark",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 178, type: "shake", intensity: 0.5, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        {
          text: "fake fact.",
          font: "monument",
          size: 102,
          color: COLORS.darkCrimson,
          tracking: "0.08em",
          sceneFrameOffset: 0,
          emphasisTier: "peak",
        },
      ],
      spans2: [
        {
          text: "total",
          font: "human",
          size: 76,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 152,
          emphasisTier: "ambient",
        },
        {
          text: "confidence.",
          font: "prestige",
          size: 90,
          color: COLORS.darkText,
          sceneFrameOffset: 176,
          emphasisTier: "anchor",
          underlineColor: COLORS.darkCrimson,
          underlineFrameOffset: 192,
        },
      ],
    },
  },

  // SCENE 10 — TAKEAWAY (accent Indigo #3730A3) | f3128 - f3540 (6.87s)
  {
    id: 10,
    slug: "double_check_takeaway",
    startFrame: 3128,
    durationFrames: 412,
    luminance: "accent",
    transitionOut: "resolving_fade",
    transitionDuration: 45,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 268, type: "punch_in", intensity: 0.65, durationFrames: 22 },
    ],
    lines: {
      spans1: [
        {
          text: "doesn't know",
          font: "authority",
          size: 64,
          color: TECHTHINGS_COLORS.indigoSoft,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "truth.",
          font: "prestige",
          size: 106,
          color: "#FFFFFF",
          sceneFrameOffset: 60,
          emphasisTier: "anchor",
          strikethroughColor: "#FF6B6B",
          strikethroughFrameOffset: 76,
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 106,
        lines: {
          spans1: [
            {
              text: "predicts the",
              font: "authority",
              size: 64,
              color: TECHTHINGS_COLORS.indigoSoft,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "next word.",
              font: "prestige",
              size: 98,
              color: TECHTHINGS_COLORS.warm,
              sceneFrameOffset: 42,
              emphasisTier: "anchor",
            },
          ],
        },
      },
      {
        startFrameOffset: 220,
        lines: {
          spans1: [
            {
              text: "ALWAYS",
              font: "monument",
              size: 74,
              color: TECHTHINGS_COLORS.warm,
              tracking: "0.22em",
              sceneFrameOffset: 0,
              emphasisTier: "anchor",
            },
          ],
          spans2: [
            {
              text: "DOUBLE-CHECK.",
              font: "monument",
              size: 96,
              color: "#FFFFFF",
              tracking: "0.08em",
              sceneFrameOffset: 46,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 52,
                intensity: 0.85,
                direction: "center",
                impactColor: TECHTHINGS_COLORS.warm,
                emitParticles: true,
              },
            },
          ],
        },
      },
    ],
  },
];
