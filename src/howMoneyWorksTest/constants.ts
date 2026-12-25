import { COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 1200; // Exact 20.00s @ 60 FPS
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

/**
 * Exact frame-locked scene table aligned to Whisper word timestamps + timeline_map.json.
 * Luminance Pendulum: dark -> light -> dark -> accent -> light -> dark (zero consecutive repeats).
 *
 * Audio placement map (source -> timeline):
 *  seg1: 0.00s -> +0.25s (f0015)  "A $20 bill is just paper."
 *  seg2: 1.85s -> +0.30s (f0129)  "You can't eat it, you can't build a house with it."
 *  seg3: 4.18s -> +0.47s (f0279)  "So why does everyone work for it?"
 *  seg4: 5.95s -> +0.90s (f0411)  "Because it's a promise."
 *  seg5: 7.75s -> +1.20s (f0537)  "You trade your time for green paper, and everyone agrees..."
 *  seg6: 13.60s -> +1.85s (f0927) "Money isn't the paper, it's trust."
 */
export const SCENES: SceneMeta[] = [
  // SCENE 1 — HOOK (dark, mint #22A06B) | f0000 - f0128 (2.13s)
  {
    id: 1,
    slug: "hook_bill",
    startFrame: 0,
    durationFrames: 128,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 92, type: "punch_in", intensity: 0.65, durationFrames: 18 },
    ],
    lines: {
      spans1: [
        {
          text: "a",
          font: "authority",
          size: 74,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "$20 bill",
          font: "prestige",
          size: 92,
          color: COLORS.darkMint,
          sceneFrameOffset: 16,
          emphasisTier: "anchor",
          underlineColor: COLORS.darkMint,
          underlineFrameOffset: 38,
        },
      ],
      spans2: [
        {
          text: "is just",
          font: "human",
          size: 76,
          color: COLORS.darkText,
          sceneFrameOffset: 58,
          emphasisTier: "ambient",
        },
        {
          text: "paper.",
          font: "authority",
          size: 96,
          color: COLORS.darkText,
          sceneFrameOffset: 88,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 94,
            intensity: 0.95,
            direction: "down",
            impactColor: COLORS.darkMint,
            emitParticles: true,
          },
        },
      ],
    },
  },

  // SCENE 2 — TENSION (light, crimson #D32F2F) | f0128 - f0274 (2.43s)
  {
    id: 2,
    slug: "cant_eat",
    startFrame: 128,
    durationFrames: 146,
    luminance: "light",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "pan_lr",
    cameraImpulses: [
      { frameOffset: 34, type: "impact_jolt", intensity: 0.5, durationFrames: 12 },
      { frameOffset: 96, type: "impact_jolt", intensity: 0.55, durationFrames: 12 },
    ],
    lines: {
      spans1: [
        {
          text: "you can't",
          font: "authority",
          size: 66,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "eat it.",
          font: "prestige",
          size: 90,
          color: COLORS.lightText,
          sceneFrameOffset: 24,
          emphasisTier: "peak",
          strikethroughColor: COLORS.lightCrimson,
          strikethroughFrameOffset: 38,
        },
      ],
      spans2: [
        {
          text: "can't build",
          font: "authority",
          size: 62,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 68,
          emphasisTier: "ambient",
        },
        {
          text: "a house.",
          font: "prestige",
          size: 86,
          color: COLORS.lightCrimson,
          sceneFrameOffset: 88,
          emphasisTier: "anchor",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 96,
            intensity: 0.75,
            direction: "down",
            impactColor: COLORS.lightCrimson,
            emitParticles: false,
          },
        },
      ],
    },
  },

  // SCENE 3 — QUESTION (dark, cyan #00E5FF) | f0274 - f0405 (2.18s)
  {
    id: 3,
    slug: "why_work",
    startFrame: 274,
    durationFrames: 131,
    luminance: "dark",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 26, type: "tilt_kick", intensity: 0.45, durationFrames: 14, direction: "right" },
    ],
    lines: {
      spans1: [
        {
          text: "so",
          font: "human",
          size: 80,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "why",
          font: "prestige",
          size: 108,
          color: COLORS.darkCyan,
          sceneFrameOffset: 18,
          emphasisTier: "peak",
          kinetic: "hinge_3d",
          kineticConfig: {
            triggerFrameOffset: 24,
            intensity: 0.9,
            impactColor: COLORS.darkCyan,
          },
        },
        {
          text: "work",
          font: "authority",
          size: 78,
          color: COLORS.darkText,
          sceneFrameOffset: 44,
          emphasisTier: "anchor",
        },
      ],
      spans2: [
        {
          text: "for paper?",
          font: "monument",
          size: 92,
          color: COLORS.darkText,
          tracking: "0.14em",
          sceneFrameOffset: 62,
          emphasisTier: "anchor",
          underlineColor: COLORS.darkCyan,
          underlineFrameOffset: 76,
        },
      ],
    },
  },

  // SCENE 4 — PIVOT / ANSWER (accent emerald #085B3A, warm glow #FFF0BD) | f0405 - f0532 (2.12s)
  {
    id: 4,
    slug: "its_promise",
    startFrame: 405,
    durationFrames: 127,
    luminance: "accent",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [
      { frameOffset: 64, type: "punch_in", intensity: 0.7, durationFrames: 20 },
    ],
    lines: {
      spans1: [
        {
          text: "because it's a",
          font: "human",
          size: 74,
          color: COLORS.accentSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "promise.",
          font: "prestige",
          size: 112,
          color: "#085B3A",
          highlightBoxColor: COLORS.darkMonitorGlow,
          highlightTextColor: "#085B3A",
          highlightFrameOffset: 60,
          sceneFrameOffset: 54,
          emphasisTier: "peak",
          kinetic: "stretch",
          kineticConfig: {
            triggerFrameOffset: 64,
            wordEndFrameOffset: 92,
            intensity: 0.75,
          },
        },
      ],
    },
  },

  // SCENE 5 — THE TRADE LOOP (light, mint #22A06B) | f0532 - f0915 (6.38s)
  {
    id: 5,
    slug: "trade_loop",
    startFrame: 532,
    durationFrames: 383,
    luminance: "light",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "float_rise",
    lines: {
      spans1: [
        {
          text: "trade your",
          font: "authority",
          size: 62,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "time",
          font: "prestige",
          size: 86,
          color: COLORS.lightText,
          sceneFrameOffset: 34,
          emphasisTier: "anchor",
          underlineColor: COLORS.lightMint,
          underlineFrameOffset: 48,
        },
      ],
      spans2: [
        {
          text: "for green paper",
          font: "human",
          size: 72,
          color: COLORS.lightMint,
          sceneFrameOffset: 76,
          emphasisTier: "anchor",
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 192,
        lines: {
          spans1: [
            {
              text: "trade it back for",
              font: "authority",
              size: 56,
              color: COLORS.lightSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "pizza",
              font: "prestige",
              size: 74,
              color: COLORS.lightText,
              sceneFrameOffset: 54,
              emphasisTier: "anchor",
              underlineColor: COLORS.lightMint,
              underlineFrameOffset: 64,
            },
            {
              text: "· shoes",
              font: "prestige",
              size: 74,
              color: COLORS.lightText,
              sceneFrameOffset: 94,
              emphasisTier: "anchor",
            },
          ],
          spans3: [
            {
              text: "and rent.",
              font: "human",
              size: 84,
              color: COLORS.lightMint,
              sceneFrameOffset: 118,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 124,
                intensity: 0.7,
                direction: "up",
                impactColor: COLORS.lightMint,
              },
            },
          ],
        },
      },
    ],
  },

  // SCENE 6 — RESOLUTION (dark, resolution cyan #38E1E5 + warm glow #FFF0BD) | f0915 - f1200 (4.75s)
  {
    id: 6,
    slug: "its_trust",
    startFrame: 915,
    durationFrames: 285,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 45,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 116, type: "punch_in", intensity: 0.72, durationFrames: 24 },
    ],
    lines: {
      spans1: [
        {
          text: "money isn't",
          font: "authority",
          size: 66,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "the paper.",
          font: "prestige",
          size: 94,
          color: COLORS.darkText,
          sceneFrameOffset: 30,
          strikethroughColor: COLORS.darkCrimson,
          strikethroughFrameOffset: 54,
          emphasisTier: "anchor",
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 96,
        lines: {
          spans1: [
            {
              text: "IT'S",
              font: "monument",
              size: 86,
              color: COLORS.darkMonitorGlow,
              tracking: "0.24em",
              sceneFrameOffset: 0,
              emphasisTier: "anchor",
            },
          ],
          spans2: [
            {
              text: "TRUST.",
              font: "monument",
              size: 158,
              color: COLORS.darkResolutionCyan,
              tracking: "0.18em",
              sceneFrameOffset: 16,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 22,
                intensity: 0.9,
                direction: "center",
                impactColor: COLORS.darkResolutionCyan,
                emitParticles: true,
              },
            },
          ],
        },
      },
    ],
  },
];
