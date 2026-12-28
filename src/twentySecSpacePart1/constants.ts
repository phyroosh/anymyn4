import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 1854; // 30.90s @ 60 FPS (VO = 30.56s + 0.34s tail)
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

/** Space Things ("spacethingsxd") brand palette — Deep Violet #5B21B6 */
export const SPACE_BRAND_THEME: BrandTheme = {
  accentBg: "#5B21B6",
  accentText: "#FFFFFF",
  accentSecondary: "#DDD6FE",
  accentVignette: "#2E1065",
};

export const SPACE_ACCENT = {
  deepViolet: "#5B21B6",
  softViolet: "#A78BFA",
  paleLavender: "#DDD6FE",
  warmGold: "#FDE68A",
  venusAmber: "#F59E0B",
  venusCream: "#FEF3C7",
} as const;

/**
 * Exact Whisper-locked scene table for 20-Sec Space Part 1:
 * "1 Day on Venus Is Longer Than Its Whole Year"
 * Luminance Pendulum: dark -> light -> dark -> accent (#5B21B6) -> light -> dark -> light -> dark
 * Zero consecutive repeats. Zero blank frames at localFrame = 0.
 */
export const SCENES: SceneMeta[] = [
  // SCENE 1 — HOOK (dark, #A78BFA) | f0000 - f0268 (4.47s)
  // "On Venus, your birthday comes around before a single spin even finishes."
  {
    id: 1,
    slug: "venus_hook",
    startFrame: 0,
    durationFrames: 268,
    luminance: "dark",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 74, type: "punch_in", intensity: 0.56, durationFrames: 16 },
      { frameOffset: 179, type: "impact_jolt", intensity: 0.5, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        {
          text: "on",
          font: "human",
          size: 76,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "Venus,",
          font: "prestige",
          size: 112,
          color: COLORS.darkText,
          sceneFrameOffset: 18,
          emphasisTier: "anchor",
          underlineColor: SPACE_ACCENT.softViolet,
          underlineFrameOffset: 24,
        },
      ],
      spans2: [
        {
          text: "birthday",
          font: "monument",
          size: 114,
          color: SPACE_ACCENT.softViolet,
          tracking: "0.08em",
          sceneFrameOffset: 72,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 74,
            intensity: 0.9,
            direction: "down",
            impactColor: SPACE_ACCENT.softViolet,
            emitParticles: true,
          },
        },
        {
          text: "first.",
          font: "authority",
          size: 86,
          color: COLORS.darkText,
          sceneFrameOffset: 94,
          emphasisTier: "anchor",
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 136,
        lines: {
          spans1: [
            {
              text: "before one",
              font: "authority",
              size: 68,
              color: COLORS.darkSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "SPIN",
              font: "monument",
              size: 130,
              color: SPACE_ACCENT.softViolet,
              tracking: "0.10em",
              sceneFrameOffset: 42,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 44,
                intensity: 0.85,
                direction: "center",
                impactColor: SPACE_ACCENT.softViolet,
                emitParticles: true,
              },
            },
            {
              text: "finishes.",
              font: "human",
              size: 84,
              color: COLORS.darkText,
              sceneFrameOffset: 88,
              emphasisTier: "anchor",
            },
          ],
        },
      },
    ],
  },

  // SCENE 2 — REVERSAL (light, #5B21B6) | f0268 - f0378 (1.83s)
  // "Sounds weird, right?"
  {
    id: 2,
    slug: "sounds_weird",
    startFrame: 268,
    durationFrames: 110,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [
      { frameOffset: 50, type: "punch_in", intensity: 0.62, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        {
          text: "sounds",
          font: "human",
          size: 78,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "WEIRD,",
          font: "monument",
          size: 126,
          color: SPACE_ACCENT.deepViolet,
          tracking: "0.09em",
          sceneFrameOffset: 46,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 50,
            intensity: 0.9,
            direction: "down",
            impactColor: SPACE_ACCENT.deepViolet,
            emitParticles: true,
          },
        },
        {
          text: "right?",
          font: "prestige",
          size: 92,
          color: COLORS.lightText,
          sceneFrameOffset: 68,
          emphasisTier: "anchor",
        },
      ],
    },
  },

  // SCENE 3 — SETUP (dark, #A78BFA) | f0378 - f0522 (2.40s)
  // "Picture two clocks on one planet."
  {
    id: 3,
    slug: "two_clocks",
    startFrame: 378,
    durationFrames: 144,
    luminance: "dark",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 36, type: "tilt_kick", intensity: 0.35, durationFrames: 12, direction: "right" },
    ],
    lines: {
      spans1: [
        {
          text: "TWO",
          font: "monument",
          size: 122,
          color: SPACE_ACCENT.softViolet,
          tracking: "0.10em",
          sceneFrameOffset: 0,
          emphasisTier: "peak",
        },
        {
          text: "clocks",
          font: "prestige",
          size: 98,
          color: COLORS.darkText,
          sceneFrameOffset: 48,
          emphasisTier: "anchor",
        },
      ],
      spans2: [
        {
          text: "one planet.",
          font: "human",
          size: 86,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 92,
          emphasisTier: "ambient",
        },
      ],
    },
  },

  // SCENE 4 — CLOCK 1: ORBIT (accent #5B21B6, gold #FDE68A) | f0522 - f0808 (4.77s)
  // "Clock one tracks a trip around the Sun. That's one year. 225 Earth days."
  {
    id: 4,
    slug: "orbit_clock",
    startFrame: 522,
    durationFrames: 286,
    luminance: "accent",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "pan_lr",
    cameraImpulses: [
      { frameOffset: 205, type: "punch_in", intensity: 0.62, durationFrames: 18 },
    ],
    lines: {
      spans1: [
        {
          text: "CLOCK 1",
          font: "monument",
          size: 96,
          color: SPACE_ACCENT.warmGold,
          tracking: "0.14em",
          sceneFrameOffset: 0,
          emphasisTier: "anchor",
        },
      ],
      spans2: [
        {
          text: "around the",
          font: "human",
          size: 76,
          color: SPACE_ACCENT.paleLavender,
          sceneFrameOffset: 72,
          emphasisTier: "ambient",
        },
        {
          text: "Sun.",
          font: "prestige",
          size: 102,
          color: "#FFFFFF",
          sceneFrameOffset: 98,
          emphasisTier: "anchor",
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 142,
        lines: {
          spans1: [
            {
              text: "one year =",
              font: "authority",
              size: 68,
              color: SPACE_ACCENT.paleLavender,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "225",
              font: "monument",
              size: 132,
              color: SPACE_ACCENT.deepViolet,
              highlightBoxColor: SPACE_ACCENT.warmGold,
              highlightTextColor: SPACE_ACCENT.deepViolet,
              highlightFrameOffset: 60,
              sceneFrameOffset: 58,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 63,
                intensity: 0.88,
                direction: "center",
                impactColor: SPACE_ACCENT.warmGold,
              },
            },
            {
              text: "days.",
              font: "prestige",
              size: 90,
              color: "#FFFFFF",
              sceneFrameOffset: 106,
              emphasisTier: "anchor",
            },
          ],
        },
      },
    ],
  },

  // SCENE 5 — CLOCK 2: SPIN (light, #5B21B6) | f0808 - f0992 (3.07s)
  // "Clock two tracks one full spin."
  {
    id: 5,
    slug: "spin_clock",
    startFrame: 808,
    durationFrames: 184,
    luminance: "light",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "float_rise",
    cameraImpulses: [
      { frameOffset: 40, type: "punch_in", intensity: 0.5, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        {
          text: "CLOCK 2",
          font: "monument",
          size: 98,
          color: SPACE_ACCENT.deepViolet,
          tracking: "0.14em",
          sceneFrameOffset: 0,
          emphasisTier: "anchor",
        },
      ],
      spans2: [
        {
          text: "one full",
          font: "human",
          size: 80,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 94,
          emphasisTier: "ambient",
        },
        {
          text: "spin.",
          font: "prestige",
          size: 108,
          color: COLORS.lightText,
          sceneFrameOffset: 128,
          emphasisTier: "peak",
          underlineColor: SPACE_ACCENT.deepViolet,
          underlineFrameOffset: 136,
        },
      ],
    },
  },

  // SCENE 6 — BACKWARDS & SLOW (dark, #A78BFA) | f0992 - f1324 (5.53s)
  // "Venus spins backwards and it's super slow. 243 Earth days."
  {
    id: 6,
    slug: "backwards_slow",
    startFrame: 992,
    durationFrames: 332,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 70, type: "tilt_kick", intensity: 0.44, durationFrames: 16, direction: "left" },
      { frameOffset: 242, type: "impact_jolt", intensity: 0.65, durationFrames: 18 },
    ],
    lines: {
      spans1: [
        {
          text: "spins",
          font: "human",
          size: 80,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "BACKWARDS",
          font: "monument",
          size: 104,
          color: SPACE_ACCENT.softViolet,
          tracking: "0.08em",
          sceneFrameOffset: 66,
          emphasisTier: "peak",
          kinetic: "hinge_3d",
          kineticConfig: {
            triggerFrameOffset: 70,
            intensity: 0.85,
            impactColor: SPACE_ACCENT.softViolet,
          },
        },
      ],
      spans2: [
        {
          text: "super",
          font: "authority",
          size: 74,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 146,
          emphasisTier: "ambient",
        },
        {
          text: "slow.",
          font: "prestige",
          size: 98,
          color: COLORS.darkText,
          sceneFrameOffset: 168,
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
              text: "one full spin =",
              font: "authority",
              size: 62,
              color: COLORS.darkSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "243",
              font: "monument",
              size: 134,
              color: SPACE_ACCENT.softViolet,
              tracking: "0.06em",
              sceneFrameOffset: 4,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 8,
                intensity: 0.92,
                direction: "down",
                impactColor: SPACE_ACCENT.softViolet,
                emitParticles: true,
              },
            },
            {
              text: "days.",
              font: "prestige",
              size: 88,
              color: COLORS.darkText,
              sceneFrameOffset: 48,
              emphasisTier: "anchor",
            },
          ],
        },
      },
    ],
  },

  // SCENE 7 — BIRTHDAY EARLY (light, #5B21B6) | f1324 - f1542 (3.63s)
  // "So the birthday cake shows up 18 Earth days early."
  {
    id: 7,
    slug: "birthday_early",
    startFrame: 1324,
    durationFrames: 218,
    luminance: "light",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "pan_rl",
    cameraImpulses: [
      { frameOffset: 64, type: "punch_in", intensity: 0.56, durationFrames: 16 },
      { frameOffset: 115, type: "impact_jolt", intensity: 0.55, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        {
          text: "cake arrives",
          font: "prestige",
          size: 88,
          color: COLORS.lightText,
          sceneFrameOffset: 0,
          emphasisTier: "anchor",
        },
      ],
      spans2: [
        {
          text: "+18 DAYS",
          font: "monument",
          size: 122,
          color: SPACE_ACCENT.deepViolet,
          tracking: "0.08em",
          sceneFrameOffset: 112,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 115,
            intensity: 0.9,
            direction: "up",
            impactColor: SPACE_ACCENT.deepViolet,
            emitParticles: true,
          },
        },
        {
          text: "early.",
          font: "human",
          size: 82,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 180,
          emphasisTier: "ambient",
        },
      ],
    },
  },

  // SCENE 8 — LOOP SEAL (dark, #A78BFA + #FDE68A) | f1542 - f1854 (5.20s)
  // "That means one spin on Venus lasts longer than its whole year."
  {
    id: 8,
    slug: "loop_seal",
    startFrame: 1542,
    durationFrames: 312,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 36,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 180, type: "punch_in", intensity: 0.6, durationFrames: 22 },
    ],
    lines: {
      spans1: [
        {
          text: "1 SPIN",
          font: "monument",
          size: 112,
          color: SPACE_ACCENT.warmGold,
          tracking: "0.10em",
          sceneFrameOffset: 0,
          emphasisTier: "anchor",
        },
      ],
      spans2: [
        {
          text: "longer than",
          font: "human",
          size: 76,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 154,
          emphasisTier: "ambient",
        },
      ],
      spans3: [
        {
          text: "ITS YEAR.",
          font: "monument",
          size: 120,
          color: SPACE_ACCENT.softViolet,
          tracking: "0.10em",
          sceneFrameOffset: 240,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 246,
            intensity: 0.85,
            direction: "center",
            impactColor: SPACE_ACCENT.softViolet,
            emitParticles: true,
          },
        },
      ],
    },
  },
];
