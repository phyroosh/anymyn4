import { COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 3840; // Exact 64.00s @ 60 FPS
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

/**
 * Frame-locked 60 FPS scene table aligned directly to Whisper timestamps
 * (videos/learn-money-part-5/audio/voiceover_alignment.json).
 *
 * Luminance Pendulum (zero consecutive repeats):
 *   S1 dark -> S2 light -> S3 dark -> S4 accent -> S5 light
 *   -> S6 dark -> S7 light -> S8 accent -> S9 light -> S10 dark
 *
 * Total duration: 3840 frames = 64.00s (speech ends at 62.90s / f3774).
 */
export const SCENES: SceneMeta[] = [
  // SCENE 1 — HOOK (dark, crimson #D32F2F) | f0000 - f0392 (6.53s)
  {
    id: 1,
    slug: "hook_lemonade",
    startFrame: 0,
    durationFrames: 392,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 242, type: "punch_in", intensity: 0.65, durationFrames: 18 },
      { frameOffset: 344, type: "tilt_kick", intensity: 0.5, durationFrames: 14, direction: "right" },
    ],
    lines: {
      spans1: [
        {
          text: "sell",
          font: "authority",
          size: 70,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "$100",
          font: "prestige",
          size: 98,
          color: COLORS.darkText,
          sceneFrameOffset: 10,
          emphasisTier: "anchor",
          underlineColor: COLORS.darkCrimson,
          underlineFrameOffset: 38,
        },
      ],
      spans2: [
        {
          text: "of lemonade",
          font: "human",
          size: 72,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 62,
          emphasisTier: "ambient",
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 182,
        lines: {
          spans1: [
            {
              text: "go home with",
              font: "authority",
              size: 62,
              color: COLORS.darkSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "nothing.",
              font: "monument",
              size: 120,
              color: COLORS.darkCrimson,
              tracking: "0.1em",
              sceneFrameOffset: 52,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 58,
                intensity: 0.9,
                direction: "down",
                impactColor: COLORS.darkCrimson,
                emitParticles: true,
              },
            },
          ],
        },
      },
      {
        startFrameOffset: 286,
        lines: {
          spans1: [
            {
              text: "where did the",
              font: "authority",
              size: 60,
              color: COLORS.darkSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "money go?",
              font: "prestige",
              size: 104,
              color: COLORS.darkCrimson,
              sceneFrameOffset: 50,
              emphasisTier: "peak",
              kinetic: "hinge_3d",
              kineticConfig: {
                triggerFrameOffset: 56,
                intensity: 0.85,
                impactColor: COLORS.darkCrimson,
              },
            },
          ],
        },
      },
    ],
  },

  // SCENE 2 — GLASS JAR FILLS (light, mint #22A06B) | f0392 - f0862 (7.83s)
  {
    id: 2,
    slug: "jar_fills",
    startFrame: 392,
    durationFrames: 470,
    luminance: "light",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "float_rise",
    cameraImpulses: [
      { frameOffset: 412, type: "punch_in", intensity: 0.58, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        {
          text: "imagine a",
          font: "human",
          size: 68,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "glass jar",
          font: "prestige",
          size: 98,
          color: COLORS.lightText,
          sceneFrameOffset: 56,
          emphasisTier: "anchor",
          underlineColor: COLORS.lightMint,
          underlineFrameOffset: 76,
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 214,
        lines: {
          spans1: [
            {
              text: "ten crisp",
              font: "authority",
              size: 66,
              color: COLORS.lightSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "$10 bills",
              font: "monument",
              size: 118,
              color: COLORS.lightMint,
              tracking: "0.08em",
              sceneFrameOffset: 44,
              emphasisTier: "anchor",
              underlineColor: COLORS.lightMint,
              underlineFrameOffset: 68,
            },
          ],
        },
      },
      {
        startFrameOffset: 386,
        lines: {
          spans1: [
            {
              text: "feels",
              font: "human",
              size: 76,
              color: COLORS.lightSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
            {
              text: "rich?",
              font: "prestige",
              size: 112,
              color: COLORS.lightMint,
              sceneFrameOffset: 22,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 26,
                intensity: 0.78,
                direction: "up",
                impactColor: COLORS.lightMint,
              },
            },
          ],
        },
      },
    ],
  },

  // SCENE 3 — 5 COSTS DRAIN THE JAR (dark, crimson #D32F2F) | f0862 - f1576 (11.90s)
  {
    id: 3,
    slug: "costs_drain",
    startFrame: 862,
    durationFrames: 714,
    luminance: "dark",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "pan_lr",
    cameraImpulses: [
      { frameOffset: 175, type: "impact_jolt", intensity: 0.45, durationFrames: 10 },
      { frameOffset: 266, type: "impact_jolt", intensity: 0.45, durationFrames: 10 },
      { frameOffset: 396, type: "impact_jolt", intensity: 0.55, durationFrames: 12 },
      { frameOffset: 528, type: "impact_jolt", intensity: 0.55, durationFrames: 12 },
      { frameOffset: 634, type: "punch_in", intensity: 0.65, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        {
          text: "hold on.",
          font: "authority",
          size: 72,
          color: COLORS.darkText,
          sceneFrameOffset: 0,
          emphasisTier: "anchor",
        },
      ],
      spans2: [
        {
          text: "watch next.",
          font: "human",
          size: 76,
          color: COLORS.darkCrimson,
          sceneFrameOffset: 62,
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
              text: "lemons ·",
              font: "authority",
              size: 64,
              color: COLORS.darkText,
              sceneFrameOffset: 0,
              emphasisTier: "anchor",
            },
            {
              text: "sugar",
              font: "prestige",
              size: 78,
              color: COLORS.darkCrimson,
              sceneFrameOffset: 96,
              emphasisTier: "anchor",
            },
          ],
          spans2: [
            {
              text: "grab cash",
              font: "human",
              size: 74,
              color: COLORS.darkSecondary,
              sceneFrameOffset: 140,
              emphasisTier: "ambient",
            },
          ],
        },
      },
      {
        startFrameOffset: 344,
        lines: {
          spans1: [
            {
              text: "cups?",
              font: "prestige",
              size: 86,
              color: COLORS.darkText,
              sceneFrameOffset: 0,
              emphasisTier: "anchor",
              strikethroughColor: COLORS.darkCrimson,
              strikethroughFrameOffset: 32,
            },
            {
              text: "gone.",
              font: "monument",
              size: 98,
              color: COLORS.darkCrimson,
              tracking: "0.1em",
              sceneFrameOffset: 48,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 54,
                intensity: 0.85,
                direction: "down",
                impactColor: COLORS.darkCrimson,
                emitParticles: true,
              },
            },
          ],
        },
      },
      {
        startFrameOffset: 446,
        lines: {
          spans1: [
            {
              text: "sign & stand?",
              font: "authority",
              size: 62,
              color: COLORS.darkSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "PAID.",
              font: "monument",
              size: 108,
              color: COLORS.darkCrimson,
              tracking: "0.14em",
              sceneFrameOffset: 80,
              emphasisTier: "peak",
              kinetic: "type_strike",
              kineticConfig: {
                triggerFrameOffset: 84,
                intensity: 0.8,
                impactColor: COLORS.darkCrimson,
              },
            },
          ],
        },
      },
      {
        startFrameOffset: 572,
        lines: {
          spans1: [
            {
              text: "helper takes",
              font: "authority",
              size: 62,
              color: COLORS.darkSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "the biggest",
              font: "prestige",
              size: 88,
              color: COLORS.darkCrimson,
              sceneFrameOffset: 62,
              emphasisTier: "anchor",
            },
          ],
        },
      },
    ],
  },

  // SCENE 4 — $90 VANISHED (accent emerald #085B3A, #FFF0BD glow) | f1576 - f1882 (5.10s)
  {
    id: 4,
    slug: "ninety_vanished",
    startFrame: 1576,
    durationFrames: 306,
    luminance: "accent",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [
      { frameOffset: 222, type: "punch_in", intensity: 0.7, durationFrames: 20 },
    ],
    lines: {
      spans1: [
        {
          text: "9 bills",
          font: "prestige",
          size: 84,
          color: COLORS.accentSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "anchor",
        },
        {
          text: "fly out",
          font: "human",
          size: 76,
          color: COLORS.accentText,
          sceneFrameOffset: 78,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "$90",
          font: "monument",
          size: 132,
          color: "#085B3A",
          highlightBoxColor: COLORS.darkMonitorGlow,
          highlightTextColor: "#085B3A",
          highlightFrameOffset: 192,
          sceneFrameOffset: 184,
          emphasisTier: "peak",
          kinetic: "stretch",
          kineticConfig: {
            triggerFrameOffset: 196,
            wordEndFrameOffset: 248,
            intensity: 0.75,
          },
        },
      ],
    },
  },

  // SCENE 5 — ONE LONELY BILL LEFT (light, mint #22A06B) | f1882 - f2192 (5.17s)
  {
    id: 5,
    slug: "one_bill_left",
    startFrame: 1882,
    durationFrames: 310,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 274, type: "punch_in", intensity: 0.65, durationFrames: 18 },
    ],
    lines: {
      spans1: [
        {
          text: "only one",
          font: "authority",
          size: 64,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "lonely bill",
          font: "prestige",
          size: 88,
          color: COLORS.lightText,
          sceneFrameOffset: 136,
          emphasisTier: "anchor",
          underlineColor: COLORS.lightMint,
          underlineFrameOffset: 162,
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 236,
        lines: {
          spans1: [
            {
              text: "JUST",
              font: "monument",
              size: 72,
              color: COLORS.lightSecondary,
              tracking: "0.2em",
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "$10.",
              font: "monument",
              size: 152,
              color: COLORS.lightMint,
              tracking: "0.1em",
              sceneFrameOffset: 18,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 26,
                intensity: 0.85,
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

  // SCENE 6 — LABEL: REVENUE (dark, cyan #00E5FF) | f2192 - f2504 (5.20s)
  {
    id: 6,
    slug: "label_revenue",
    startFrame: 2192,
    durationFrames: 312,
    luminance: "dark",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "pan_rl",
    cameraImpulses: [
      { frameOffset: 274, type: "punch_in", intensity: 0.6, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        {
          text: "cash pouring",
          font: "authority",
          size: 64,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "right in",
          font: "human",
          size: 86,
          color: COLORS.darkCyan,
          sceneFrameOffset: 196,
          emphasisTier: "anchor",
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 244,
        lines: {
          spans1: [
            {
              text: "that's called",
              font: "human",
              size: 66,
              color: COLORS.darkSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "REVENUE.",
              font: "monument",
              size: 122,
              color: COLORS.darkCyan,
              tracking: "0.14em",
              sceneFrameOffset: 24,
              emphasisTier: "peak",
              kinetic: "hinge_3d",
              kineticConfig: {
                triggerFrameOffset: 30,
                intensity: 0.85,
                impactColor: COLORS.darkCyan,
              },
            },
          ],
        },
      },
    ],
  },

  // SCENE 7 — LABEL: EXPENSES (light, crimson #D32F2F) | f2504 - f2692 (3.13s)
  {
    id: 7,
    slug: "label_expenses",
    startFrame: 2504,
    durationFrames: 188,
    luminance: "light",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "pan_lr",
    cameraImpulses: [
      { frameOffset: 144, type: "impact_jolt", intensity: 0.65, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        {
          text: "cash flying out",
          font: "authority",
          size: 58,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "EXPENSES.",
          font: "monument",
          size: 112,
          color: COLORS.lightCrimson,
          tracking: "0.12em",
          sceneFrameOffset: 138,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 146,
            intensity: 0.85,
            direction: "down",
            impactColor: COLORS.lightCrimson,
            emitParticles: true,
          },
        },
      ],
    },
  },

  // SCENE 8 — LABEL: PROFIT (accent emerald #085B3A, #FFF0BD glow) | f2692 - f2892 (3.33s)
  {
    id: 8,
    slug: "label_profit",
    startFrame: 2692,
    durationFrames: 200,
    luminance: "accent",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 162, type: "punch_in", intensity: 0.72, durationFrames: 18 },
    ],
    lines: {
      spans1: [
        {
          text: "what you keep",
          font: "human",
          size: 68,
          color: COLORS.accentSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "PROFIT.",
          font: "monument",
          size: 128,
          color: "#085B3A",
          highlightBoxColor: COLORS.darkMonitorGlow,
          highlightTextColor: "#085B3A",
          highlightFrameOffset: 152,
          tracking: "0.14em",
          sceneFrameOffset: 146,
          emphasisTier: "peak",
          kinetic: "stretch",
          kineticConfig: {
            triggerFrameOffset: 162,
            wordEndFrameOffset: 188,
            intensity: 0.72,
          },
        },
      ],
    },
  },

  // SCENE 9 — GROCERY STORE MIRROR (light, mint #22A06B) | f2892 - f3338 (7.43s)
  {
    id: 9,
    slug: "grocery_mirror",
    startFrame: 2892,
    durationFrames: 446,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "float_rise",
    cameraImpulses: [
      { frameOffset: 412, type: "impact_jolt", intensity: 0.55, durationFrames: 12 },
    ],
    lines: {
      spans1: [
        {
          text: "grocery stores",
          font: "authority",
          size: 64,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "same game.",
          font: "prestige",
          size: 92,
          color: COLORS.lightMint,
          sceneFrameOffset: 138,
          emphasisTier: "anchor",
          underlineColor: COLORS.lightMint,
          underlineFrameOffset: 162,
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 204,
        lines: {
          spans1: [
            {
              text: "most rushes",
              font: "authority",
              size: 60,
              color: COLORS.lightSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "out the door.",
              font: "prestige",
              size: 86,
              color: COLORS.lightText,
              sceneFrameOffset: 158,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 186,
                intensity: 0.72,
                direction: "right",
                impactColor: COLORS.lightMint,
              },
            },
          ],
        },
      },
    ],
  },

  // SCENE 10 — RESOLUTION (dark, #38E1E5 + #FFF0BD) | f3338 - f3840 (8.37s)
  {
    id: 10,
    slug: "final_takeaway",
    startFrame: 3338,
    durationFrames: 502,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 45,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 360, type: "punch_in", intensity: 0.78, durationFrames: 26 },
    ],
    lines: {
      spans1: [
        {
          text: "don't get fooled",
          font: "authority",
          size: 62,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "by a full jar.",
          font: "prestige",
          size: 86,
          color: COLORS.darkText,
          sceneFrameOffset: 72,
          emphasisTier: "anchor",
          strikethroughColor: COLORS.darkCrimson,
          strikethroughFrameOffset: 112,
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 286,
        lines: {
          spans1: [
            {
              text: "WEALTH LIVES IN",
              font: "monument",
              size: 62,
              color: COLORS.darkMonitorGlow,
              tracking: "0.2em",
              sceneFrameOffset: 0,
              emphasisTier: "anchor",
            },
          ],
          spans2: [
            {
              text: "PROFIT.",
              font: "monument",
              size: 152,
              color: COLORS.darkResolutionCyan,
              tracking: "0.18em",
              sceneFrameOffset: 62,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 72,
                intensity: 0.92,
                direction: "center",
                impactColor: COLORS.darkResolutionCyan,
                emitParticles: true,
              },
            },
          ],
          spans3: [
            {
              text: "not revenue.",
              font: "human",
              size: 66,
              color: COLORS.darkSecondary,
              sceneFrameOffset: 122,
              emphasisTier: "ambient",
            },
          ],
        },
      },
    ],
  },
];
