import { COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 1725; // 28.75s @ 60 FPS (VO 28.40s + 0.35s tail)
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

/**
 * Exact Whisper-locked scene table for 20-Sec Money Part 3:
 * "Why a Stock Split Won't Make You Richer"
 * Luminance Pendulum: dark -> light -> accent -> light -> dark -> light -> dark
 * Zero consecutive repeats. Zero blank frames at localFrame = 0.
 * Brand Theme: anymyn-finance / Green Matter (Emerald #085B3A).
 */
export const SCENES: SceneMeta[] = [
  // SCENE 1 — HOOK (dark) | f0000 - f0336 (5.60s)
  // "You wake up with 10 times more shares in a famous company. Did you just get 10 times richer overnight?"
  {
    id: 1,
    slug: "ten_times_hook",
    startFrame: 0,
    durationFrames: 336,
    luminance: "dark",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 41, type: "punch_in", intensity: 0.52, durationFrames: 16 },
      { frameOffset: 287, type: "impact_jolt", intensity: 0.62, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        {
          text: "10×",
          font: "monument",
          size: 132,
          color: COLORS.darkMint,
          tracking: "0.06em",
          sceneFrameOffset: 0,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 41,
            intensity: 0.9,
            direction: "down",
            impactColor: COLORS.darkMint,
            emitParticles: true,
          },
        },
        {
          text: "more shares",
          font: "authority",
          size: 76,
          color: COLORS.darkText,
          sceneFrameOffset: 16,
          emphasisTier: "anchor",
        },
      ],
      spans2: [
        {
          text: "overnight.",
          font: "prestige",
          size: 86,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 88,
          emphasisTier: "ambient",
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 184,
        lines: {
          spans1: [
            {
              text: "did you get",
              font: "authority",
              size: 68,
              color: COLORS.darkSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "10×",
              font: "monument",
              size: 122,
              color: COLORS.darkMonitorGlow,
              tracking: "0.06em",
              sceneFrameOffset: 49,
              emphasisTier: "anchor",
            },
            {
              text: "richer?",
              font: "prestige",
              size: 108,
              color: COLORS.darkCrimson,
              sceneFrameOffset: 92,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 103,
                intensity: 0.88,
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

  // SCENE 2 — REVERSAL + SETUP (light) | f0336 - f0594 (4.30s)
  // "Nope, picture one giant $100 pizza, that's one share."
  {
    id: 2,
    slug: "nope_pizza",
    startFrame: 336,
    durationFrames: 258,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [
      { frameOffset: 20, type: "punch_in", intensity: 0.65, durationFrames: 16 },
      { frameOffset: 124, type: "tilt_kick", intensity: 0.35, durationFrames: 14, direction: "right" },
    ],
    lines: {
      spans1: [
        {
          text: "nope.",
          font: "prestige",
          size: 132,
          color: COLORS.lightMint,
          sceneFrameOffset: 0,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 20,
            intensity: 0.9,
            direction: "down",
            impactColor: COLORS.lightMint,
            emitParticles: true,
          },
        },
      ],
      spans2: [
        {
          text: "one $100 pizza",
          font: "authority",
          size: 76,
          color: COLORS.lightText,
          sceneFrameOffset: 59,
          emphasisTier: "anchor",
          underlineColor: COLORS.lightMint,
          underlineFrameOffset: 124,
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 199,
        lines: {
          spans1: [
            {
              text: "that's",
              font: "human",
              size: 76,
              color: COLORS.lightSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "1 SHARE.",
              font: "monument",
              size: 124,
              color: COLORS.lightText,
              tracking: "0.12em",
              sceneFrameOffset: 16,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 28,
                intensity: 0.8,
                direction: "up",
                impactColor: COLORS.lightMint,
              },
            },
          ],
        },
      },
    ],
  },

  // SCENE 3 — THE CUT (accent emerald #085B3A) | f0594 - f0853 (4.32s)
  // "Now, slice it into 10 equal pieces. Each slice costs $10."
  {
    id: 3,
    slug: "slice_ten",
    startFrame: 594,
    durationFrames: 259,
    luminance: "accent",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "pan_lr",
    cameraImpulses: [
      { frameOffset: 68, type: "punch_in", intensity: 0.62, durationFrames: 18 },
      { frameOffset: 214, type: "impact_jolt", intensity: 0.5, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        {
          text: "slice into",
          font: "human",
          size: 76,
          color: COLORS.accentSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "10",
          font: "monument",
          size: 128,
          color: "#085B3A",
          highlightBoxColor: COLORS.darkMonitorGlow,
          highlightTextColor: "#085B3A",
          highlightFrameOffset: 68,
          sceneFrameOffset: 66,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 68,
            intensity: 0.86,
            direction: "center",
            impactColor: COLORS.darkMonitorGlow,
          },
        },
        {
          text: "equal slices.",
          font: "prestige",
          size: 86,
          color: COLORS.accentText,
          sceneFrameOffset: 90,
          emphasisTier: "anchor",
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 164,
        lines: {
          spans1: [
            {
              text: "each slice",
              font: "authority",
              size: 72,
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
              sceneFrameOffset: 24,
              emphasisTier: "ambient",
            },
            {
              text: "$10.",
              font: "monument",
              size: 132,
              color: COLORS.darkMonitorGlow,
              tracking: "0.08em",
              sceneFrameOffset: 48,
              emphasisTier: "peak",
              kinetic: "stretch",
              kineticConfig: {
                triggerFrameOffset: 50,
                wordEndFrameOffset: 74,
                intensity: 0.72,
              },
            },
          ],
        },
      },
    ],
  },

  // SCENE 4 — PROOF (light) | f0853 - f1134 (4.68s)
  // "You got more pieces, never more cheese. Same box, same value."
  {
    id: 4,
    slug: "same_cheese",
    startFrame: 853,
    durationFrames: 281,
    luminance: "light",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "float_rise",
    cameraImpulses: [
      { frameOffset: 132, type: "impact_jolt", intensity: 0.45, durationFrames: 12 },
      { frameOffset: 191, type: "punch_in", intensity: 0.56, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        {
          text: "more pieces",
          font: "authority",
          size: 78,
          color: COLORS.lightText,
          sceneFrameOffset: 0,
          emphasisTier: "anchor",
        },
      ],
      spans2: [
        {
          text: "never more",
          font: "human",
          size: 76,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 104,
          emphasisTier: "ambient",
        },
        {
          text: "cheese.",
          font: "prestige",
          size: 98,
          color: COLORS.lightMint,
          sceneFrameOffset: 128,
          emphasisTier: "peak",
          underlineColor: COLORS.lightMint,
          underlineFrameOffset: 134,
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 176,
        lines: {
          spans1: [
            {
              text: "same box",
              font: "prestige",
              size: 86,
              color: COLORS.lightText,
              sceneFrameOffset: 0,
              emphasisTier: "anchor",
            },
          ],
          spans2: [
            {
              text: "same",
              font: "human",
              size: 82,
              color: COLORS.lightSecondary,
              sceneFrameOffset: 50,
              emphasisTier: "ambient",
            },
            {
              text: "VALUE.",
              font: "monument",
              size: 124,
              color: COLORS.lightMint,
              tracking: "0.14em",
              sceneFrameOffset: 62,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 66,
                intensity: 0.85,
                direction: "up",
                impactColor: COLORS.lightMint,
                emitParticles: true,
              },
            },
          ],
        },
      },
    ],
  },

  // SCENE 5 — WHY COMPANIES DO IT (dark) | f1134 - f1417 (4.72s)
  // "Companies like Apple and Nvidia still do it, so everyday buyers can afford a single slice."
  {
    id: 5,
    slug: "everyday_buyers",
    startFrame: 1134,
    durationFrames: 283,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 53, type: "tilt_kick", intensity: 0.38, durationFrames: 14, direction: "left" },
      { frameOffset: 239, type: "punch_in", intensity: 0.55, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        {
          text: "Apple",
          font: "prestige",
          size: 102,
          color: COLORS.darkText,
          sceneFrameOffset: 0,
          emphasisTier: "anchor",
        },
        {
          text: "& Nvidia",
          font: "prestige",
          size: 102,
          color: COLORS.darkMint,
          sceneFrameOffset: 80,
          emphasisTier: "peak",
          kinetic: "hinge_3d",
          kineticConfig: {
            triggerFrameOffset: 85,
            intensity: 0.82,
            impactColor: COLORS.darkMint,
          },
        },
      ],
      spans2: [
        {
          text: "still split",
          font: "authority",
          size: 74,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 104,
          emphasisTier: "ambient",
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 150,
        lines: {
          spans1: [
            {
              text: "everyday buyers",
              font: "authority",
              size: 66,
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
              sceneFrameOffset: 56,
              emphasisTier: "ambient",
            },
            {
              text: "1 slice.",
              font: "monument",
              size: 112,
              color: COLORS.darkCyan,
              tracking: "0.10em",
              sceneFrameOffset: 84,
              emphasisTier: "peak",
              underlineColor: COLORS.darkCyan,
              underlineFrameOffset: 92,
            },
          ],
        },
      },
    ],
  },

  // SCENE 6 — LABEL-LAST REVEAL (light) | f1417 - f1509 (1.53s)
  // "That's a stock split."
  {
    id: 6,
    slug: "stock_split_reveal",
    startFrame: 1417,
    durationFrames: 92,
    luminance: "light",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "pan_rl",
    cameraImpulses: [
      { frameOffset: 54, type: "punch_in", intensity: 0.65, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        {
          text: "that's a",
          font: "human",
          size: 76,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "STOCK SPLIT.",
          font: "monument",
          size: 106,
          color: COLORS.lightMint,
          tracking: "0.10em",
          sceneFrameOffset: 42,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 56,
            intensity: 0.9,
            direction: "down",
            impactColor: COLORS.lightMint,
            emitParticles: true,
          },
        },
      ],
    },
  },

  // SCENE 7 — RESOLUTION / LOOP SEAL (dark) | f1509 - f1725 (3.60s)
  // "10 times the shares, one tenth the price, exact same pie."
  {
    id: 7,
    slug: "same_pie_seal",
    startFrame: 1509,
    durationFrames: 216,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 30,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 175, type: "punch_in", intensity: 0.62, durationFrames: 20 },
    ],
    lines: {
      spans1: [
        {
          text: "10× shares · 1/10 price",
          font: "authority",
          size: 62,
          color: COLORS.darkMonitorGlow,
          sceneFrameOffset: 0,
          emphasisTier: "anchor",
        },
      ],
      spans2: [
        {
          text: "exact same",
          font: "human",
          size: 78,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 145,
          emphasisTier: "ambient",
        },
      ],
      spans3: [
        {
          text: "10 × $10 = $100",
          font: "monument",
          size: 98,
          color: COLORS.darkResolutionCyan,
          tracking: "0.06em",
          sceneFrameOffset: 162,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 176,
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
