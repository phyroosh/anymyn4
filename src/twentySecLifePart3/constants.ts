import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 2130; // Exact 35.50s @ 60 FPS
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

export const LIFETHINGS_BRAND_THEME: BrandTheme = {
  accentBg: "#1E4E79",
  accentText: "#FFFFFF",
  accentSecondary: "#CFE2F3",
  accentVignette: "rgba(10, 29, 48, 0.50)",
};

/**
 * Frame-locked scene table for 20-Sec Life Part 3 (Door-in-the-Face Technique).
 * Aligned directly to Whisper word timestamps in videos/20-sec-life-part-3/audio/voiceover_alignment.json.
 * Luminance Pendulum: dark -> light -> accent (#1E4E79) -> light -> dark -> light -> dark
 * (zero consecutive repeats; every transition executes inside a Whisper breath pause [▮]).
 */
export const SCENES: SceneMeta[] = [
  // SCENE 1 — HOOK (dark, cyan #00E5FF) | f0000 - f0415 (6.92s)
  // Pause transition window: f0392 - f0438 (760ms)
  {
    id: 1,
    slug: "hook_huge",
    startFrame: 0,
    durationFrames: 415,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 182, type: "punch_in", intensity: 0.72, durationFrames: 20 },
    ],
    lines: {
      spans1: [
        {
          text: "want a small",
          font: "authority",
          size: 66,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "yes?",
          font: "prestige",
          size: 96,
          color: COLORS.darkCyan,
          sceneFrameOffset: 40,
          emphasisTier: "anchor",
          underlineColor: COLORS.darkCyan,
          underlineFrameOffset: 54,
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 132,
        lines: {
          spans1: [
            {
              text: "ask for something",
              font: "authority",
              size: 60,
              color: COLORS.darkSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "huge",
              font: "prestige",
              size: 120,
              color: COLORS.darkCyan,
              sceneFrameOffset: 48,
              emphasisTier: "peak",
              kinetic: "stretch",
              kineticConfig: {
                triggerFrameOffset: 50,
                wordEndFrameOffset: 92,
                intensity: 0.85,
              },
            },
            {
              text: "first.",
              font: "human",
              size: 82,
              color: COLORS.darkText,
              sceneFrameOffset: 88,
              emphasisTier: "anchor",
            },
          ],
        },
      },
      {
        startFrameOffset: 266,
        lines: {
          spans1: [
            {
              text: "watch them smile",
              font: "human",
              size: 74,
              color: COLORS.darkText,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "when they",
              font: "authority",
              size: 60,
              color: COLORS.darkSecondary,
              sceneFrameOffset: 72,
              emphasisTier: "ambient",
            },
            {
              text: "say no.",
              font: "prestige",
              size: 92,
              color: COLORS.darkCyan,
              sceneFrameOffset: 94,
              emphasisTier: "anchor",
              underlineColor: COLORS.darkCyan,
              underlineFrameOffset: 108,
            },
          ],
        },
      },
    ],
  },

  // SCENE 2 — GIANT ASK (light, crimson #D32F2F) | f0415 - f0800 (6.42s)
  // Pause transition window: f0779 - f0820 (680ms)
  {
    id: 2,
    slug: "giant_ask",
    startFrame: 415,
    durationFrames: 385,
    luminance: "light",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "pan_lr",
    cameraImpulses: [
      { frameOffset: 327, type: "impact_jolt", intensity: 0.72, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        {
          text: "2 hours",
          font: "prestige",
          size: 88,
          color: COLORS.lightText,
          sceneFrameOffset: 0,
          emphasisTier: "anchor",
        },
        {
          text: "every week",
          font: "human",
          size: 70,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 136,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "for",
          font: "authority",
          size: 62,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 184,
          emphasisTier: "ambient",
        },
        {
          text: "2 years.",
          font: "monument",
          size: 106,
          color: COLORS.lightCrimson,
          tracking: "0.08em",
          sceneFrameOffset: 196,
          emphasisTier: "anchor",
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 296,
        lines: {
          spans1: [
            {
              text: "easy",
              font: "human",
              size: 86,
              color: COLORS.lightSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
            {
              text: "NO.",
              font: "monument",
              size: 142,
              color: COLORS.lightCrimson,
              tracking: "0.14em",
              sceneFrameOffset: 28,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 31,
                intensity: 0.95,
                direction: "down",
                impactColor: COLORS.lightCrimson,
                emitParticles: true,
              },
            },
          ],
        },
      },
    ],
  },

  // SCENE 3 — SHRINK IT (accent sapphire #1E4E79, warm glow #FFF0BD) | f0800 - f1108 (5.13s)
  // Pause transition window: f1082 - f1133 (840ms)
  {
    id: 3,
    slug: "shrink_it",
    startFrame: 800,
    durationFrames: 308,
    luminance: "accent",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [
      { frameOffset: 268, type: "punch_in", intensity: 0.55, durationFrames: 18 },
    ],
    lines: {
      spans1: [
        {
          text: "step back &",
          font: "authority",
          size: 64,
          color: "#CFE2F3",
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "shrink it.",
          font: "prestige",
          size: 102,
          color: "#1E4E79",
          highlightBoxColor: COLORS.darkMonitorGlow,
          highlightTextColor: "#1E4E79",
          highlightFrameOffset: 92,
          sceneFrameOffset: 84,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 94,
            intensity: 0.72,
            direction: "down",
            impactColor: COLORS.darkMonitorGlow,
          },
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 148,
        lines: {
          spans1: [
            {
              text: "just one fun",
              font: "human",
              size: 74,
              color: "#CFE2F3",
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "2-hour",
              font: "prestige",
              size: 98,
              color: COLORS.darkMonitorGlow,
              sceneFrameOffset: 56,
              emphasisTier: "anchor",
            },
            {
              text: "zoo trip.",
              font: "authority",
              size: 86,
              color: "#FFFFFF",
              sceneFrameOffset: 88,
              emphasisTier: "anchor",
              underlineColor: COLORS.darkMonitorGlow,
              underlineFrameOffset: 118,
            },
          ],
        },
      },
    ],
  },

  // SCENE 4 — DIRECT ASK STAT (light, crimson #D32F2F) | f1108 - f1366 (4.30s)
  // Pause transition window: f1342 - f1390 (800ms)
  {
    id: 4,
    slug: "direct_stat",
    startFrame: 1108,
    durationFrames: 258,
    luminance: "light",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    lines: {
      spans1: [
        {
          text: "ask straight up:",
          font: "authority",
          size: 62,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "17%",
          font: "monument",
          size: 136,
          color: COLORS.lightCrimson,
          tracking: "0.06em",
          sceneFrameOffset: 110,
          emphasisTier: "peak",
          underlineColor: COLORS.lightCrimson,
          underlineFrameOffset: 132,
          kinetic: "hinge_3d",
          kineticConfig: {
            triggerFrameOffset: 114,
            intensity: 0.78,
            impactColor: COLORS.lightCrimson,
          },
        },
        {
          text: "say yes.",
          font: "human",
          size: 74,
          color: COLORS.lightText,
          sceneFrameOffset: 180,
          emphasisTier: "anchor",
        },
      ],
    },
  },

  // SCENE 5 — 3x JUMP PAYOFF (dark, resolution cyan #38E1E5) | f1366 - f1718 (5.87s)
  // Pause transition window: f1697 - f1739 (710ms)
  {
    id: 5,
    slug: "three_x_jump",
    startFrame: 1366,
    durationFrames: 352,
    luminance: "dark",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "float_rise",
    cameraImpulses: [
      { frameOffset: 134, type: "punch_in", intensity: 0.55, durationFrames: 16 },
      { frameOffset: 285, type: "punch_in", intensity: 0.85, durationFrames: 22 },
    ],
    lines: {
      spans1: [
        {
          text: "shrink a big ask:",
          font: "authority",
          size: 60,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "50%",
          font: "monument",
          size: 132,
          color: COLORS.darkResolutionCyan,
          tracking: "0.06em",
          sceneFrameOffset: 128,
          emphasisTier: "anchor",
          underlineColor: COLORS.darkResolutionCyan,
          underlineFrameOffset: 148,
        },
        {
          text: "say yes.",
          font: "human",
          size: 74,
          color: COLORS.darkText,
          sceneFrameOffset: 196,
          emphasisTier: "anchor",
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 256,
        lines: {
          spans1: [
            {
              text: "THAT'S",
              font: "authority",
              size: 62,
              color: COLORS.darkMonitorGlow,
              tracking: "0.14em",
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "3× MORE.",
              font: "monument",
              size: 144,
              color: COLORS.darkResolutionCyan,
              tracking: "0.10em",
              sceneFrameOffset: 22,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 29,
                intensity: 1.0,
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

  // SCENE 6 — MEET HALFWAY (light, sapphire #1E4E79) | f1718 - f1930 (3.53s)
  // Pause transition window: f1907 - f1952 (760ms)
  {
    id: 6,
    slug: "meet_halfway",
    startFrame: 1718,
    durationFrames: 212,
    luminance: "light",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "pan_rl",
    lines: {
      spans1: [
        {
          text: "you step back",
          font: "authority",
          size: 64,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "they meet",
          font: "human",
          size: 76,
          color: COLORS.lightText,
          sceneFrameOffset: 112,
          emphasisTier: "ambient",
        },
        {
          text: "halfway.",
          font: "prestige",
          size: 98,
          color: "#1E4E79",
          sceneFrameOffset: 158,
          emphasisTier: "peak",
          underlineColor: "#1E4E79",
          underlineFrameOffset: 172,
        },
      ],
    },
  },

  // SCENE 7 — HONEST CLOSE (dark, resolution cyan #38E1E5 + warm glow #FFF0BD) | f1930 - f2130 (3.33s)
  {
    id: 7,
    slug: "use_fairly",
    startFrame: 1930,
    durationFrames: 200,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 45,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 69, type: "punch_in", intensity: 0.45, durationFrames: 22 },
    ],
    lines: {
      spans1: [
        {
          text: "USE IT",
          font: "monument",
          size: 76,
          color: COLORS.darkMonitorGlow,
          tracking: "0.22em",
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "FAIRLY.",
          font: "monument",
          size: 146,
          color: COLORS.darkResolutionCyan,
          tracking: "0.14em",
          sceneFrameOffset: 58,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 69,
            intensity: 0.72,
            direction: "center",
            impactColor: COLORS.darkResolutionCyan,
            emitParticles: false,
          },
        },
      ],
      spans3: [
        {
          text: "never to trap.",
          font: "human",
          size: 72,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 118,
          emphasisTier: "ambient",
        },
      ],
    },
  },
];
