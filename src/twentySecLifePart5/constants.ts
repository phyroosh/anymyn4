import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 1812; // 30.20s @ 60 FPS (VO = 29.65s + 0.55s tail)
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

export const LIFETHINGS_BRAND_THEME: BrandTheme = {
  accentBg: "#1E4E79",
  accentText: "#FFFFFF",
  accentSecondary: "#BAE6FD",
  accentVignette: "#0E263D",
};

export const LIFE_ACCENT = {
  sapphire: "#1E4E79",
  sky: "#38BDF8",
  paleSky: "#BAE6FD",
  deepNavy: "#0E263D",
} as const;

/**
 * 7-scene Whisper-locked timeline for 20-Sec Life Part 5:
 * "Why First Numbers Secretly Control Deals"
 * Luminance Pendulum (zero consecutive repeats):
 *   dark -> light -> accent -> dark -> light -> accent -> dark
 */
export const SCENES: SceneMeta[] = [
  {
    id: 1,
    slug: "hook_magnet",
    startFrame: 0,
    durationFrames: 253,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 53, type: "punch_in", intensity: 0.55, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "the very first", font: "human", size: 74, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [
        {
          text: "NUMBER.",
          font: "monument",
          size: 126,
          color: LIFE_ACCENT.sky,
          tracking: "0.08em",
          sceneFrameOffset: 53,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: { triggerFrameOffset: 55, intensity: 0.9, direction: "down", impactColor: LIFE_ACCENT.sky, emitParticles: true },
        },
      ],
      spans3: [{ text: "rewrites what feels fair.", font: "prestige", size: 68, color: COLORS.darkText, sceneFrameOffset: 134, emphasisTier: "anchor" }],
    },
  },
  {
    id: 2,
    slug: "wheel_low",
    startFrame: 253,
    durationFrames: 171,
    luminance: "light",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [{ frameOffset: 64, type: "impact_jolt", intensity: 0.48, durationFrames: 12 }],
    lines: {
      spans1: [{ text: "spin wheel to", font: "authority", size: 64, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "10", font: "monument", size: 152, color: LIFE_ACCENT.sapphire, tracking: "0.06em", sceneFrameOffset: 64, emphasisTier: "peak", underlineColor: LIFE_ACCENT.sapphire, underlineFrameOffset: 74 }],
      spans3: [{ text: "people guess low.", font: "human", size: 74, color: COLORS.lightText, sceneFrameOffset: 112, emphasisTier: "anchor" }],
    },
  },
  {
    id: 3,
    slug: "wheel_high",
    startFrame: 424,
    durationFrames: 299,
    luminance: "accent",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 122, type: "punch_in", intensity: 0.6, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "spin way higher?", font: "human", size: 74, color: LIFE_ACCENT.paleSky, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [
        {
          text: "DOUBLE.",
          font: "monument",
          size: 134,
          color: LIFE_ACCENT.deepNavy,
          highlightBoxColor: "#FFFFFF",
          highlightTextColor: LIFE_ACCENT.sapphire,
          highlightFrameOffset: 122,
          sceneFrameOffset: 120,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: { triggerFrameOffset: 124, intensity: 0.9, direction: "center", impactColor: "#FFFFFF" },
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 168,
        lines: {
          spans1: [{ text: "wild jump from a", font: "authority", size: 62, color: LIFE_ACCENT.paleSky, sceneFrameOffset: 0, emphasisTier: "ambient" }],
          spans2: [{ text: "random spin.", font: "prestige", size: 96, color: "#FFFFFF", sceneFrameOffset: 44, emphasisTier: "anchor", underlineColor: "#FFFFFF", underlineFrameOffset: 62 }],
        },
      },
    ],
  },
  {
    id: 4,
    slug: "anchor_drop",
    startFrame: 723,
    durationFrames: 244,
    luminance: "dark",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "static",
    cameraImpulses: [{ frameOffset: 58, type: "impact_jolt", intensity: 0.68, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "that's an", font: "human", size: 76, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [
        {
          text: "ANCHOR.",
          font: "monument",
          size: 130,
          color: LIFE_ACCENT.sky,
          tracking: "0.08em",
          sceneFrameOffset: 56,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: { triggerFrameOffset: 58, intensity: 0.95, direction: "down", impactColor: LIFE_ACCENT.sky, emitParticles: true },
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 117,
        lines: {
          spans1: [{ text: "stores drop one on", font: "authority", size: 62, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
          spans2: [{ text: "your wallet.", font: "prestige", size: 96, color: LIFE_ACCENT.sky, sceneFrameOffset: 48, emphasisTier: "anchor" }],
        },
      },
    ],
  },
  {
    id: 5,
    slug: "jacket_tag",
    startFrame: 967,
    durationFrames: 254,
    luminance: "light",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "pan_lr",
    cameraImpulses: [{ frameOffset: 208, type: "punch_in", intensity: 0.55, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "picture a", font: "human", size: 72, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "$200", font: "monument", size: 138, color: LIFE_ACCENT.sapphire, tracking: "0.05em", sceneFrameOffset: 40, emphasisTier: "peak" }],
      spans3: [{ text: "jacket.", font: "prestige", size: 84, color: COLORS.lightText, sceneFrameOffset: 70, emphasisTier: "anchor" }],
    },
    subBeats: [
      {
        startFrameOffset: 133,
        lines: {
          spans1: [{ text: "marked down to", font: "authority", size: 64, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
          spans2: [{ text: "$100.", font: "monument", size: 144, color: LIFE_ACCENT.sapphire, tracking: "0.06em", sceneFrameOffset: 58, emphasisTier: "peak", underlineColor: LIFE_ACCENT.sapphire, underlineFrameOffset: 72 }],
        },
      },
    ],
  },
  {
    id: 6,
    slug: "worth_eighty",
    startFrame: 1221,
    durationFrames: 203,
    luminance: "accent",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [{ frameOffset: 163, type: "impact_jolt", intensity: 0.58, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "feels like a", font: "human", size: 74, color: LIFE_ACCENT.paleSky, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "STEAL.", font: "monument", size: 128, color: "#FFFFFF", tracking: "0.08em", sceneFrameOffset: 42, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 112,
        lines: {
          spans1: [{ text: "really worth", font: "prestige", size: 76, color: LIFE_ACCENT.paleSky, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "$80.", font: "monument", size: 148, color: "#FFFFFF", tracking: "0.06em", sceneFrameOffset: 46, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 50, intensity: 0.88, direction: "center", impactColor: "#FFFFFF" } }],
        },
      },
    ],
  },
  {
    id: 7,
    slug: "toss_anchor",
    startFrame: 1424,
    durationFrames: 388,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 36,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 226, type: "punch_in", intensity: 0.56, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "spot that anchor.", font: "authority", size: 68, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "TOSS IT OUT.", font: "monument", size: 108, color: LIFE_ACCENT.sky, tracking: "0.07em", sceneFrameOffset: 114, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 189,
        lines: {
          spans1: [{ text: "pick your", font: "human", size: 74, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
          spans2: [
            {
              text: "REAL PRICE.",
              font: "monument",
              size: 110,
              color: LIFE_ACCENT.sky,
              tracking: "0.06em",
              sceneFrameOffset: 30,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: { triggerFrameOffset: 38, intensity: 0.85, direction: "center", impactColor: LIFE_ACCENT.sky, emitParticles: true },
            },
          ],
          spans3: [{ text: "first.", font: "prestige", size: 76, color: COLORS.darkText, sceneFrameOffset: 96, emphasisTier: "anchor" }],
        },
      },
    ],
  },
];
