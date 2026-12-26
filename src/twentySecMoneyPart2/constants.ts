import { COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 1968; // 32.80s @ 60 FPS (VO = 32.47s + 0.33s tail)
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

/**
 * Exact Whisper-locked scene table for 20-Sec Money Part 2: Stock Splits (10-for-1).
 * Luminance Pendulum: dark -> light -> dark -> accent -> light -> dark -> light -> dark
 * Zero consecutive repeats. Zero blank frames at localFrame = 0.
 */
export const SCENES: SceneMeta[] = [
  // SCENE 1 — HOOK (dark, crimson #D32F2F) | f0000 - f0318 (5.30s)
  // "Wake up tomorrow and your $1,000 stock says $100. Did you just lose 90%?"
  {
    id: 1,
    slug: "ticker_drop",
    startFrame: 0,
    durationFrames: 318,
    luminance: "dark",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 134, type: "impact_jolt", intensity: 0.65, durationFrames: 16 },
      { frameOffset: 257, type: "punch_in", intensity: 0.58, durationFrames: 18 },
    ],
    lines: {
      spans1: [
        {
          text: "$1,000",
          font: "monument",
          size: 112,
          color: COLORS.darkText,
          tracking: "0.06em",
          sceneFrameOffset: 0,
          emphasisTier: "anchor",
          strikethroughColor: COLORS.darkCrimson,
          strikethroughFrameOffset: 120,
        },
        {
          text: "stock",
          font: "authority",
          size: 72,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 18,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "drops to",
          font: "human",
          size: 78,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 104,
          emphasisTier: "ambient",
        },
        {
          text: "$100.",
          font: "monument",
          size: 124,
          color: COLORS.darkCrimson,
          tracking: "0.06em",
          sceneFrameOffset: 128,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 134,
            intensity: 0.95,
            direction: "down",
            impactColor: COLORS.darkCrimson,
            emitParticles: true,
          },
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 176,
        lines: {
          spans1: [
            {
              text: "did you just",
              font: "authority",
              size: 66,
              color: COLORS.darkSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "lose",
              font: "prestige",
              size: 96,
              color: COLORS.darkText,
              sceneFrameOffset: 54,
              emphasisTier: "anchor",
            },
            {
              text: "90%?",
              font: "monument",
              size: 128,
              color: COLORS.darkCrimson,
              tracking: "0.08em",
              sceneFrameOffset: 76,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 81,
                intensity: 0.9,
                direction: "center",
                impactColor: COLORS.darkCrimson,
                emitParticles: true,
              },
            },
          ],
        },
      },
    ],
  },

  // SCENE 2 — REVERSAL (light, mint #22A06B) | f0318 - f0434 (1.93s)
  // "Nope! Not a single penny."
  {
    id: 2,
    slug: "nope_stamp",
    startFrame: 318,
    durationFrames: 116,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [
      { frameOffset: 23, type: "punch_in", intensity: 0.68, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        {
          text: "nope.",
          font: "prestige",
          size: 130,
          color: COLORS.lightMint,
          sceneFrameOffset: 0,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 23,
            intensity: 0.9,
            direction: "down",
            impactColor: COLORS.lightMint,
            emitParticles: true,
          },
        },
      ],
      spans2: [
        {
          text: "not a single",
          font: "human",
          size: 74,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 48,
          emphasisTier: "ambient",
        },
        {
          text: "penny.",
          font: "authority",
          size: 86,
          color: COLORS.lightText,
          sceneFrameOffset: 76,
          emphasisTier: "anchor",
          underlineColor: COLORS.lightMint,
          underlineFrameOffset: 84,
        },
      ],
    },
  },

  // SCENE 3 — TOY SETUP (dark, mint #22A06B) | f0434 - f0706 (4.53s)
  // "Picture one giant pizza worth $1,000. That's one share."
  {
    id: 3,
    slug: "whole_pizza",
    startFrame: 434,
    durationFrames: 272,
    luminance: "dark",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 100, type: "tilt_kick", intensity: 0.4, durationFrames: 14, direction: "right" },
    ],
    lines: {
      spans1: [
        {
          text: "one giant",
          font: "human",
          size: 76,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "pizza",
          font: "prestige",
          size: 106,
          color: COLORS.darkMonitorGlow,
          sceneFrameOffset: 60,
          emphasisTier: "peak",
          kinetic: "hinge_3d",
          kineticConfig: {
            triggerFrameOffset: 64,
            intensity: 0.85,
            impactColor: COLORS.darkMonitorGlow,
          },
        },
      ],
      spans2: [
        {
          text: "worth",
          font: "authority",
          size: 68,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 122,
          emphasisTier: "ambient",
        },
        {
          text: "$1,000.",
          font: "monument",
          size: 112,
          color: COLORS.darkMint,
          tracking: "0.08em",
          sceneFrameOffset: 140,
          emphasisTier: "anchor",
          underlineColor: COLORS.darkMint,
          underlineFrameOffset: 156,
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 204,
        lines: {
          spans1: [
            {
              text: "that's",
              font: "human",
              size: 78,
              color: COLORS.darkSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "1 SHARE.",
              font: "monument",
              size: 124,
              color: COLORS.darkText,
              tracking: "0.14em",
              sceneFrameOffset: 18,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 24,
                intensity: 0.8,
                direction: "up",
                impactColor: COLORS.darkMint,
              },
            },
          ],
        },
      },
    ],
  },

  // SCENE 4 — THE CUT (accent emerald #085B3A, warm glow #FFF0BD) | f0706 - f1006 (5.00s)
  // "Overnight, the shop slices it into 10 equal pieces. Now each slice costs $100."
  {
    id: 4,
    slug: "pizza_slice",
    startFrame: 706,
    durationFrames: 300,
    luminance: "accent",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "pan_lr",
    cameraImpulses: [
      { frameOffset: 64, type: "impact_jolt", intensity: 0.55, durationFrames: 14 },
      { frameOffset: 115, type: "punch_in", intensity: 0.6, durationFrames: 18 },
    ],
    lines: {
      spans1: [
        {
          text: "slice it into",
          font: "human",
          size: 74,
          color: COLORS.accentSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "10",
          font: "monument",
          size: 126,
          color: "#085B3A",
          highlightBoxColor: COLORS.darkMonitorGlow,
          highlightTextColor: "#085B3A",
          highlightFrameOffset: 110,
          sceneFrameOffset: 106,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 115,
            intensity: 0.85,
            direction: "center",
            impactColor: COLORS.darkMonitorGlow,
          },
        },
        {
          text: "equal slices.",
          font: "prestige",
          size: 86,
          color: COLORS.accentText,
          sceneFrameOffset: 132,
          emphasisTier: "anchor",
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 206,
        lines: {
          spans1: [
            {
              text: "each slice",
              font: "authority",
              size: 70,
              color: COLORS.accentSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "costs",
              font: "human",
              size: 80,
              color: COLORS.accentText,
              sceneFrameOffset: 36,
              emphasisTier: "ambient",
            },
            {
              text: "$100.",
              font: "monument",
              size: 128,
              color: COLORS.darkMonitorGlow,
              tracking: "0.08em",
              sceneFrameOffset: 52,
              emphasisTier: "peak",
              kinetic: "stretch",
              kineticConfig: {
                triggerFrameOffset: 56,
                wordEndFrameOffset: 80,
                intensity: 0.72,
              },
            },
          ],
        },
      },
    ],
  },

  // SCENE 5 — PROOF (light, mint #22A06B) | f1006 - f1206 (3.33s)
  // "Same cheese. Same box. Same total."
  {
    id: 5,
    slug: "same_total",
    startFrame: 1006,
    durationFrames: 200,
    luminance: "light",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "float_rise",
    cameraImpulses: [
      { frameOffset: 160, type: "punch_in", intensity: 0.58, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        {
          text: "same cheese",
          font: "prestige",
          size: 78,
          color: COLORS.lightText,
          sceneFrameOffset: 0,
          emphasisTier: "anchor",
        },
        {
          text: "· box",
          font: "prestige",
          size: 78,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 98,
          emphasisTier: "anchor",
        },
      ],
      spans2: [
        {
          text: "same",
          font: "human",
          size: 82,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 142,
          emphasisTier: "ambient",
        },
        {
          text: "TOTAL.",
          font: "monument",
          size: 120,
          color: COLORS.lightMint,
          tracking: "0.14em",
          sceneFrameOffset: 156,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 160,
            intensity: 0.85,
            direction: "up",
            impactColor: COLORS.lightMint,
            emitParticles: true,
          },
        },
      ],
    },
  },

  // SCENE 6 — WHY COMPANIES DO IT (dark, cyan #00E5FF) | f1206 - f1480 (4.57s)
  // "Why do it? Because way more people can afford one slice than the whole pie."
  {
    id: 6,
    slug: "more_buyers",
    startFrame: 1206,
    durationFrames: 274,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 50, type: "tilt_kick", intensity: 0.42, durationFrames: 14, direction: "left" },
    ],
    lines: {
      spans1: [
        {
          text: "why",
          font: "prestige",
          size: 112,
          color: COLORS.darkCyan,
          sceneFrameOffset: 0,
          emphasisTier: "peak",
          kinetic: "hinge_3d",
          kineticConfig: {
            triggerFrameOffset: 20,
            intensity: 0.85,
            impactColor: COLORS.darkCyan,
          },
        },
        {
          text: "do it?",
          font: "authority",
          size: 84,
          color: COLORS.darkText,
          sceneFrameOffset: 36,
          emphasisTier: "anchor",
        },
      ],
      spans2: [
        {
          text: "more buyers",
          font: "monument",
          size: 86,
          color: COLORS.darkSecondary,
          tracking: "0.12em",
          sceneFrameOffset: 84,
          emphasisTier: "ambient",
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 100,
        lines: {
          spans1: [
            {
              text: "way more people",
              font: "authority",
              size: 64,
              color: COLORS.darkSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "afford",
              font: "human",
              size: 78,
              color: COLORS.darkText,
              sceneFrameOffset: 50,
              emphasisTier: "ambient",
            },
            {
              text: "1 slice.",
              font: "monument",
              size: 108,
              color: COLORS.darkCyan,
              tracking: "0.10em",
              sceneFrameOffset: 72,
              emphasisTier: "peak",
              underlineColor: COLORS.darkCyan,
              underlineFrameOffset: 86,
            },
          ],
        },
      },
    ],
  },

  // SCENE 7 — LABEL-LAST REVEAL (light, mint #22A06B) | f1480 - f1722 (4.03s)
  // "That's a stock split. It changes the slice size, never the pizza."
  {
    id: 7,
    slug: "stock_split_reveal",
    startFrame: 1480,
    durationFrames: 242,
    luminance: "light",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "pan_rl",
    cameraImpulses: [
      { frameOffset: 55, type: "punch_in", intensity: 0.65, durationFrames: 18 },
    ],
    lines: {
      spans1: [
        {
          text: "that's a",
          font: "human",
          size: 74,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "STOCK SPLIT.",
          font: "monument",
          size: 108,
          color: COLORS.lightMint,
          tracking: "0.10em",
          sceneFrameOffset: 48,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 55,
            intensity: 0.9,
            direction: "down",
            impactColor: COLORS.lightMint,
            emitParticles: true,
          },
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 108,
        lines: {
          spans1: [
            {
              text: "slice size changes",
              font: "authority",
              size: 62,
              color: COLORS.lightSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "never the",
              font: "human",
              size: 78,
              color: COLORS.lightText,
              sceneFrameOffset: 84,
              emphasisTier: "anchor",
            },
            {
              text: "pizza.",
              font: "prestige",
              size: 98,
              color: COLORS.lightMint,
              sceneFrameOffset: 112,
              emphasisTier: "peak",
              underlineColor: COLORS.lightMint,
              underlineFrameOffset: 120,
            },
          ],
        },
      },
    ],
  },

  // SCENE 8 — RESOLUTION SEAL (dark, resolution cyan #38E1E5 + warm glow #FFF0BD) | f1722 - f1968 (4.10s)
  // "10 shares at $100 still equal 1 at $1,000."
  {
    id: 8,
    slug: "same_pizza_seal",
    startFrame: 1722,
    durationFrames: 246,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 40,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 84, type: "punch_in", intensity: 0.65, durationFrames: 22 },
    ],
    lines: {
      spans1: [
        {
          text: "10 × $100",
          font: "monument",
          size: 104,
          color: COLORS.darkMonitorGlow,
          tracking: "0.08em",
          sceneFrameOffset: 0,
          emphasisTier: "anchor",
        },
      ],
      spans2: [
        {
          text: "still equals",
          font: "human",
          size: 74,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 110,
          emphasisTier: "ambient",
        },
      ],
      spans3: [
        {
          text: "1 × $1,000.",
          font: "monument",
          size: 116,
          color: COLORS.darkResolutionCyan,
          tracking: "0.08em",
          sceneFrameOffset: 150,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 156,
            intensity: 0.85,
            direction: "center",
            impactColor: COLORS.darkResolutionCyan,
            emitParticles: true,
          },
        },
      ],
    },
  },
];
