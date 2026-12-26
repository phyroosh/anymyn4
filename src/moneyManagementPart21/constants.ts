import { COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 3600; // Exact 60.00s @ 60 FPS
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

/**
 * Exact frame-locked scene table aligned to real Whisper word timestamps
 * (`videos/money-management-part-21/audio/voiceover_alignment.json`, 170 words, 32 pauses).
 *
 * Luminance Pendulum (zero consecutive repeats):
 *   dark -> light -> dark -> accent -> light -> dark -> light -> accent -> dark -> light -> dark
 *
 * All transitions execute strictly inside Whisper breath pauses (>= 420ms).
 * Every scene starts with visible hero & visible first span at localFrame = 0 (Zero-Blank-Frame).
 */
export const SCENES: SceneMeta[] = [
  // SCENE 1 — HOOK (dark, crimson #D32F2F) | f0000 - f0360 (6.00s)
  {
    id: 1,
    slug: "hook_tap",
    startFrame: 0,
    durationFrames: 360,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 48, type: "impact_jolt", intensity: 0.55, durationFrames: 12 },
      { frameOffset: 235, type: "punch_in", intensity: 0.72, durationFrames: 20 },
    ],
    lines: {
      spans1: [
        {
          text: "one tiny",
          font: "authority",
          size: 68,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "tap",
          font: "prestige",
          size: 98,
          color: COLORS.darkCrimson,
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
      spans2: [
        {
          text: "buys shoes",
          font: "human",
          size: 80,
          color: COLORS.darkText,
          sceneFrameOffset: 62,
          emphasisTier: "anchor",
        },
        {
          text: "in a blink.",
          font: "authority",
          size: 68,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 105,
          emphasisTier: "ambient",
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 175,
        lines: {
          spans1: [
            {
              text: "and drains",
              font: "authority",
              size: 64,
              color: COLORS.darkSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "$26,000",
              font: "monument",
              size: 132,
              color: COLORS.darkCrimson,
              tracking: "0.06em",
              sceneFrameOffset: 56,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 60,
                intensity: 0.95,
                direction: "center",
                impactColor: COLORS.darkCrimson,
                emitParticles: true,
              },
            },
          ],
          spans3: [
            {
              text: "from your future.",
              font: "human",
              size: 74,
              color: COLORS.darkText,
              sceneFrameOffset: 118,
              emphasisTier: "anchor",
            },
          ],
        },
      },
    ],
  },

  // SCENE 2 — MAGIC CHECKOUT (light, crimson #D32F2F) | f0360 - f0738 (6.30s)
  {
    id: 2,
    slug: "magic_checkout",
    startFrame: 360,
    durationFrames: 378,
    luminance: "light",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "pan_lr",
    cameraImpulses: [
      { frameOffset: 242, type: "impact_jolt", intensity: 0.45, durationFrames: 10 },
      { frameOffset: 286, type: "impact_jolt", intensity: 0.48, durationFrames: 10 },
      { frameOffset: 332, type: "impact_jolt", intensity: 0.52, durationFrames: 12 },
    ],
    lines: {
      spans1: [
        {
          text: "here's",
          font: "human",
          size: 78,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "why.",
          font: "prestige",
          size: 98,
          color: COLORS.lightText,
          sceneFrameOffset: 44,
          emphasisTier: "anchor",
          underlineColor: COLORS.lightCrimson,
          underlineFrameOffset: 54,
        },
      ],
      spans2: [
        {
          text: "buying feels like",
          font: "authority",
          size: 58,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 124,
          emphasisTier: "ambient",
        },
        {
          text: "magic.",
          font: "prestige",
          size: 92,
          color: COLORS.lightCrimson,
          sceneFrameOffset: 178,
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
              text: "quick tap.",
              font: "authority",
              size: 72,
              color: COLORS.lightText,
              sceneFrameOffset: 0,
              emphasisTier: "anchor",
            },
          ],
          spans2: [
            {
              text: "no wallet.",
              font: "prestige",
              size: 82,
              color: COLORS.lightCrimson,
              sceneFrameOffset: 52,
              emphasisTier: "anchor",
              strikethroughColor: COLORS.lightCrimson,
              strikethroughFrameOffset: 68,
            },
          ],
          spans3: [
            {
              text: "no pause.",
              font: "monument",
              size: 96,
              color: COLORS.lightText,
              tracking: "0.14em",
              sceneFrameOffset: 98,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 106,
                intensity: 0.78,
                direction: "down",
                impactColor: COLORS.lightCrimson,
              },
            },
          ],
        },
      },
    ],
  },

  // SCENE 3 — BRAIN SPARK (dark, cyan #00E5FF) | f0738 - f0946 (3.47s)
  {
    id: 3,
    slug: "brain_spark",
    startFrame: 738,
    durationFrames: 208,
    luminance: "dark",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 68, type: "punch_in", intensity: 0.65, durationFrames: 16 },
      { frameOffset: 142, type: "shake", intensity: 0.45, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        {
          text: "a fast",
          font: "authority",
          size: 68,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "spark",
          font: "prestige",
          size: 106,
          color: COLORS.darkCyan,
          sceneFrameOffset: 62,
          emphasisTier: "peak",
          kinetic: "hinge_3d",
          kineticConfig: {
            triggerFrameOffset: 66,
            intensity: 0.9,
            impactColor: COLORS.darkCyan,
          },
        },
      ],
      spans2: [
        {
          text: "yells:",
          font: "human",
          size: 72,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 106,
          emphasisTier: "ambient",
        },
        {
          text: "GRAB IT!",
          font: "monument",
          size: 98,
          color: COLORS.darkText,
          tracking: "0.14em",
          sceneFrameOffset: 136,
          emphasisTier: "anchor",
          underlineColor: COLORS.darkCyan,
          underlineFrameOffset: 152,
        },
      ],
    },
  },

  // SCENE 4 — PORCH DELIVERY (accent emerald #085B3A, warm glow #FFF0BD) | f0946 - f1222 (4.60s)
  {
    id: 4,
    slug: "porch_delivery",
    startFrame: 946,
    durationFrames: 276,
    luminance: "accent",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "float_rise",
    cameraImpulses: [
      { frameOffset: 102, type: "impact_jolt", intensity: 0.5, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        {
          text: "so you",
          font: "human",
          size: 76,
          color: COLORS.accentSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "buy it.",
          font: "prestige",
          size: 94,
          color: COLORS.darkMonitorGlow,
          sceneFrameOffset: 50,
          emphasisTier: "anchor",
        },
      ],
      spans2: [
        {
          text: "open it.",
          font: "authority",
          size: 76,
          color: COLORS.accentText,
          sceneFrameOffset: 184,
          emphasisTier: "anchor",
        },
        {
          text: "smile.",
          font: "human",
          size: 96,
          color: "#085B3A",
          highlightBoxColor: COLORS.darkMonitorGlow,
          highlightTextColor: "#085B3A",
          highlightFrameOffset: 226,
          sceneFrameOffset: 220,
          emphasisTier: "peak",
          kinetic: "stretch",
          kineticConfig: {
            triggerFrameOffset: 228,
            wordEndFrameOffset: 256,
            intensity: 0.65,
          },
        },
      ],
    },
  },

  // SCENE 5 — TUESDAY CRASH (light, crimson #D32F2F) | f1222 - f1606 (6.40s)
  {
    id: 5,
    slug: "tuesday_crash",
    startFrame: 1222,
    durationFrames: 384,
    luminance: "light",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [
      { frameOffset: 44, type: "impact_jolt", intensity: 0.62, durationFrames: 14 },
      { frameOffset: 348, type: "punch_in", intensity: 0.6, durationFrames: 18 },
    ],
    lines: {
      spans1: [
        {
          text: "then",
          font: "authority",
          size: 64,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "Tuesday",
          font: "prestige",
          size: 96,
          color: COLORS.lightCrimson,
          sceneFrameOffset: 40,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 44,
            intensity: 0.85,
            direction: "down",
            impactColor: COLORS.lightCrimson,
          },
        },
      ],
      spans2: [
        {
          text: "you barely",
          font: "human",
          size: 74,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 112,
          emphasisTier: "ambient",
        },
        {
          text: "care.",
          font: "authority",
          size: 86,
          color: COLORS.lightText,
          sceneFrameOffset: 132,
          emphasisTier: "anchor",
          strikethroughColor: COLORS.lightCrimson,
          strikethroughFrameOffset: 162,
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 226,
        lines: {
          spans1: [
            {
              text: "not the shoes.",
              font: "authority",
              size: 68,
              color: COLORS.lightSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
              strikethroughColor: COLORS.lightCrimson,
              strikethroughFrameOffset: 48,
            },
          ],
          spans2: [
            {
              text: "you wanted the",
              font: "human",
              size: 72,
              color: COLORS.lightText,
              sceneFrameOffset: 78,
              emphasisTier: "ambient",
            },
          ],
          spans3: [
            {
              text: "spark.",
              font: "prestige",
              size: 114,
              color: COLORS.lightCrimson,
              sceneFrameOffset: 120,
              emphasisTier: "peak",
              underlineColor: COLORS.lightCrimson,
              underlineFrameOffset: 134,
            },
          ],
        },
      },
    ],
  },

  // SCENE 6 — DON'T FIGHT (dark, cyan #00E5FF) | f1606 - f1827 (3.68s)
  {
    id: 6,
    slug: "dont_fight",
    startFrame: 1606,
    durationFrames: 221,
    luminance: "dark",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "pan_rl",
    cameraImpulses: [
      { frameOffset: 170, type: "tilt_kick", intensity: 0.45, durationFrames: 14, direction: "right" },
    ],
    lines: {
      spans1: [
        {
          text: "don't fight it",
          font: "authority",
          size: 72,
          color: COLORS.darkText,
          sceneFrameOffset: 0,
          emphasisTier: "anchor",
        },
      ],
      spans2: [
        {
          text: "at full speed.",
          font: "human",
          size: 74,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 94,
          emphasisTier: "ambient",
        },
      ],
      spans3: [
        {
          text: "TRICK IT BACK.",
          font: "monument",
          size: 86,
          color: COLORS.darkCyan,
          tracking: "0.14em",
          sceneFrameOffset: 166,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 172,
            intensity: 0.8,
            direction: "left",
            impactColor: COLORS.darkCyan,
          },
        },
      ],
    },
  },

  // SCENE 7 — THE CARDBOARD WAITING BOX (light, mint #22A06B) | f1827 - f2300 (7.88s)
  {
    id: 7,
    slug: "cardboard_box",
    startFrame: 1827,
    durationFrames: 473,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 74, type: "impact_jolt", intensity: 0.52, durationFrames: 12 },
      { frameOffset: 405, type: "punch_in", intensity: 0.7, durationFrames: 18 },
    ],
    lines: {
      spans1: [
        {
          text: "use a",
          font: "human",
          size: 74,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "cardboard",
          font: "authority",
          size: 74,
          color: COLORS.lightText,
          sceneFrameOffset: 28,
          emphasisTier: "anchor",
        },
      ],
      spans2: [
        {
          text: "waiting box.",
          font: "prestige",
          size: 98,
          color: COLORS.lightMint,
          sceneFrameOffset: 52,
          emphasisTier: "peak",
          underlineColor: COLORS.lightMint,
          underlineFrameOffset: 72,
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 205,
        lines: {
          spans1: [
            {
              text: "drop it inside.",
              font: "authority",
              size: 70,
              color: COLORS.lightText,
              sceneFrameOffset: 0,
              emphasisTier: "anchor",
            },
          ],
          spans2: [
            {
              text: "don't pay yet.",
              font: "human",
              size: 78,
              color: COLORS.lightSecondary,
              sceneFrameOffset: 88,
              emphasisTier: "ambient",
            },
          ],
        },
      },
      {
        startFrameOffset: 356,
        lines: {
          spans1: [
            {
              text: "set the timer",
              font: "authority",
              size: 62,
              color: COLORS.lightSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "72 HOURS",
              font: "monument",
              size: 132,
              color: COLORS.lightMint,
              tracking: "0.10em",
              sceneFrameOffset: 44,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 48,
                intensity: 0.9,
                direction: "center",
                impactColor: COLORS.lightMint,
                emitParticles: true,
              },
            },
          ],
        },
      },
    ],
  },

  // SCENE 8 — TIMER HITS ZERO (accent emerald #085B3A, warm glow #FFF0BD) | f2300 - f2700 (6.67s)
  {
    id: 8,
    slug: "timer_zero",
    startFrame: 2300,
    durationFrames: 400,
    luminance: "accent",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [
      { frameOffset: 224, type: "punch_in", intensity: 0.58, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        {
          text: "clock runs out.",
          font: "authority",
          size: 68,
          color: COLORS.accentSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "peek inside.",
          font: "prestige",
          size: 98,
          color: COLORS.darkMonitorGlow,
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
              text: "shiny toys",
              font: "authority",
              size: 68,
              color: COLORS.accentSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
            {
              text: "shrink.",
              font: "prestige",
              size: 108,
              color: "#085B3A",
              highlightBoxColor: COLORS.darkMonitorGlow,
              highlightTextColor: "#085B3A",
              highlightFrameOffset: 56,
              sceneFrameOffset: 50,
              emphasisTier: "peak",
              kinetic: "stretch",
              kineticConfig: {
                triggerFrameOffset: 58,
                wordEndFrameOffset: 84,
                intensity: 0.65,
              },
            },
          ],
          spans2: [
            {
              text: "you walk away.",
              font: "human",
              size: 86,
              color: COLORS.accentText,
              sceneFrameOffset: 138,
              emphasisTier: "anchor",
            },
          ],
        },
      },
    ],
  },

  // SCENE 9 — PARK THE CASH (dark, mint #22A06B) | f2700 - f2946 (4.10s)
  {
    id: 9,
    slug: "park_cash",
    startFrame: 2700,
    durationFrames: 246,
    luminance: "dark",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "float_rise",
    cameraImpulses: [
      { frameOffset: 162, type: "punch_in", intensity: 0.64, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        {
          text: "park that cash",
          font: "authority",
          size: 70,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "$150 / mo",
          font: "monument",
          size: 126,
          color: COLORS.darkMint,
          tracking: "0.08em",
          sceneFrameOffset: 158,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 162,
            intensity: 0.85,
            direction: "down",
            impactColor: COLORS.darkMint,
            emitParticles: true,
          },
        },
      ],
      spans3: [
        {
          text: "saved instead.",
          font: "human",
          size: 74,
          color: COLORS.darkText,
          sceneFrameOffset: 100,
          emphasisTier: "anchor",
        },
      ],
    },
  },

  // SCENE 10 — 10-YEAR GROWTH TO $26K (light, mint #22A06B) | f2946 - f3266 (5.33s)
  {
    id: 10,
    slug: "growth_climb",
    startFrame: 2946,
    durationFrames: 320,
    luminance: "light",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 226, type: "punch_in", intensity: 0.78, durationFrames: 22 },
    ],
    lines: {
      spans1: [
        {
          text: "after",
          font: "human",
          size: 74,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "10 years",
          font: "prestige",
          size: 92,
          color: COLORS.lightText,
          sceneFrameOffset: 112,
          emphasisTier: "anchor",
          underlineColor: COLORS.lightMint,
          underlineFrameOffset: 132,
        },
      ],
      spans2: [
        {
          text: "~$26,000",
          font: "monument",
          size: 138,
          color: COLORS.lightMint,
          tracking: "0.06em",
          sceneFrameOffset: 222,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 228,
            intensity: 0.95,
            direction: "center",
            impactColor: COLORS.lightMint,
            emitParticles: true,
          },
        },
      ],
      spans3: [
        {
          text: "in your pocket.",
          font: "authority",
          size: 56,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 266,
          emphasisTier: "ambient",
        },
      ],
    },
  },

  // SCENE 11 — RESOLUTION (dark, resolution cyan #38E1E5 + warm glow #FFF0BD) | f3266 - f3600 (5.57s)
  {
    id: 11,
    slug: "resolution_rule",
    startFrame: 3266,
    durationFrames: 334,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 45,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 184, type: "punch_in", intensity: 0.72, durationFrames: 24 },
    ],
    lines: {
      spans1: [
        {
          text: "ONE BOX.",
          font: "monument",
          size: 76,
          color: COLORS.darkText,
          tracking: "0.14em",
          sceneFrameOffset: 0,
          emphasisTier: "anchor",
        },
        {
          text: "72 HRS.",
          font: "monument",
          size: 76,
          color: COLORS.darkMonitorGlow,
          tracking: "0.14em",
          sceneFrameOffset: 104,
          emphasisTier: "anchor",
        },
      ],
      spans2: [
        {
          text: "$26K",
          font: "monument",
          size: 158,
          color: COLORS.darkResolutionCyan,
          tracking: "0.12em",
          sceneFrameOffset: 182,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 188,
            intensity: 0.9,
            direction: "center",
            impactColor: COLORS.darkResolutionCyan,
            emitParticles: true,
          },
        },
      ],
      spans3: [
        {
          text: "stays yours.",
          font: "human",
          size: 84,
          color: COLORS.darkMonitorGlow,
          sceneFrameOffset: 232,
          emphasisTier: "anchor",
        },
      ],
    },
  },
];
