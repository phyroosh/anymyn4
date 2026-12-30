import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 2358; // 39.30s @ 60 FPS (VO = 38.82s + 0.48s tail)
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

export const TECH_BRAND_THEME: BrandTheme = {
  accentBg: "#3730A3",
  accentText: "#FFFFFF",
  accentSecondary: "#E0E7FF",
  accentVignette: "#1E1B4B",
};

export const TECH_ACCENT = {
  indigo: "#3730A3",
  softIndigo: "#818CF8",
  cyan: "#22D3EE",
  amber: "#FDE68A",
  coral: "#F87171",
  paleIndigo: "#E0E7FF",
} as const;

export const SCENES: SceneMeta[] = [
  {
    id: 1,
    slug: "cant_read_hook",
    startFrame: 0,
    durationFrames: 346,
    luminance: "dark",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 287, type: "impact_jolt", intensity: 0.62, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "AI can't read words", font: "human", size: 74, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "LIKE YOU DO.", font: "monument", size: 112, color: TECH_ACCENT.softIndigo, tracking: "0.04em", sceneFrameOffset: 100, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 154,
        lines: {
          spans1: [{ text: "it turns every word into", font: "prestige", size: 72, color: COLORS.darkText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "A MAP SPOT.", font: "monument", size: 114, color: TECH_ACCENT.softIndigo, tracking: "0.04em", sceneFrameOffset: 91, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 133, intensity: 0.9, direction: "down", impactColor: TECH_ACCENT.softIndigo, emitParticles: true } }],
        },
      },
    ],
  },
  {
    id: 2,
    slug: "huge_word_town",
    startFrame: 346,
    durationFrames: 162,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [{ frameOffset: 66, type: "punch_in", intensity: 0.5, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "picture a huge town", font: "human", size: 74, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "MADE OF WORDS.", font: "monument", size: 106, color: TECH_ACCENT.indigo, tracking: "0.04em", sceneFrameOffset: 66, emphasisTier: "peak", underlineColor: TECH_ACCENT.indigo, underlineFrameOffset: 76 }],
    },
  },
  {
    id: 3,
    slug: "cat_dog_neighbors",
    startFrame: 508,
    durationFrames: 198,
    luminance: "dark",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 115, type: "punch_in", intensity: 0.54, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "cat and dog live on the", font: "authority", size: 70, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "PET BLOCK.", font: "monument", size: 116, color: TECH_ACCENT.cyan, tracking: "0.05em", sceneFrameOffset: 115, emphasisTier: "peak" }],
    },
  },
  {
    id: 4,
    slug: "pizza_vs_rocket",
    startFrame: 706,
    durationFrames: 350,
    luminance: "accent",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "static",
    cameraImpulses: [{ frameOffset: 290, type: "impact_jolt", intensity: 0.62, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "pizza sits by cheese in", font: "human", size: 70, color: TECH_ACCENT.paleIndigo, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "FOOD ZONE.", font: "monument", size: 116, color: TECH_ACCENT.amber, tracking: "0.04em", sceneFrameOffset: 118, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 171,
        lines: {
          spans1: [{ text: "and rocket lives", font: "human", size: 72, color: TECH_ACCENT.paleIndigo, sceneFrameOffset: 0, emphasisTier: "ambient" }],
          spans2: [{ text: "FAR FROM BOTH.", font: "monument", size: 104, color: TECH_ACCENT.indigo, highlightBoxColor: TECH_ACCENT.amber, highlightTextColor: TECH_ACCENT.indigo, highlightFrameOffset: 119, sceneFrameOffset: 109, emphasisTier: "peak" }],
        },
      },
    ],
  },
  {
    id: 5,
    slug: "number_pins",
    startFrame: 1056,
    durationFrames: 285,
    luminance: "light",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "float_rise",
    cameraImpulses: [{ frameOffset: 188, type: "punch_in", intensity: 0.54, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "long lists of numbers", font: "human", size: 72, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "PIN EACH WORD.", font: "monument", size: 106, color: TECH_ACCENT.indigo, tracking: "0.04em", sceneFrameOffset: 188, emphasisTier: "peak" }],
    },
  },
  {
    id: 6,
    slug: "close_spots",
    startFrame: 1341,
    durationFrames: 204,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "pan_lr",
    cameraImpulses: [{ frameOffset: 142, type: "punch_in", intensity: 0.52, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "words that feel alike sit", font: "human", size: 70, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "CLOSE TOGETHER.", font: "monument", size: 100, color: TECH_ACCENT.cyan, tracking: "0.03em", sceneFrameOffset: 103, emphasisTier: "peak" }],
    },
  },
  {
    id: 7,
    slug: "checks_distance",
    startFrame: 1545,
    durationFrames: 242,
    luminance: "light",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "pan_rl",
    cameraImpulses: [{ frameOffset: 148, type: "punch_in", intensity: 0.54, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "AI checks the gap", font: "human", size: 74, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "BETWEEN SPOTS.", font: "monument", size: 102, color: TECH_ACCENT.indigo, tracking: "0.04em", sceneFrameOffset: 148, emphasisTier: "peak" }],
    },
  },
  {
    id: 8,
    slug: "fast_math_seal",
    startFrame: 1787,
    durationFrames: 571,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 36,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 477, type: "impact_jolt", intensity: 0.65, durationFrames: 18 }],
    lines: {
      spans1: [{ text: "it never smells hot pizza", font: "human", size: 70, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "OR SEES A CAT.", font: "monument", size: 108, color: TECH_ACCENT.amber, tracking: "0.04em", sceneFrameOffset: 78, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 201,
        lines: {
          spans1: [{ text: "just fast math on", font: "prestige", size: 76, color: COLORS.darkText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "WHERE WORDS PARK.", font: "monument", size: 96, color: TECH_ACCENT.amber, tracking: "0.03em", sceneFrameOffset: 51, emphasisTier: "peak" }],
        },
      },
      {
        startFrameOffset: 383,
        lines: {
          spans1: [{ text: "that map trick guesses", font: "human", size: 72, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
          spans2: [{ text: "WHAT YOU MEAN.", font: "monument", size: 104, color: TECH_ACCENT.amber, tracking: "0.04em", sceneFrameOffset: 94, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 96, intensity: 0.92, direction: "center", impactColor: TECH_ACCENT.amber, emitParticles: true } }],
        },
      },
    ],
  },
];
