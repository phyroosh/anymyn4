import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 3030; // 50.50s @ 60 FPS (VO = 49.93s + 0.57s tail)
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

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
} as const;

export const SCENES: SceneMeta[] = [
  {
    id: 1,
    slug: "empty_space_hook",
    startFrame: 0,
    durationFrames: 556,
    luminance: "dark",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 274, type: "punch_in", intensity: 0.58, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "everything you touch is", font: "human", size: 74, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "EMPTY SPACE.", font: "monument", size: 108, color: SPACE_ACCENT.warmGold, tracking: "0.05em", sceneFrameOffset: 143, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 257,
        lines: {
          spans1: [{ text: "over", font: "prestige", size: 78, color: COLORS.darkText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "99.9999999%", font: "monument", size: 96, color: SPACE_ACCENT.warmGold, tracking: "0.03em", sceneFrameOffset: 17, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 19, intensity: 0.9, direction: "down", impactColor: SPACE_ACCENT.warmGold, emitParticles: true } }],
          spans3: [{ text: "pure nothing.", font: "human", size: 74, color: COLORS.darkSecondary, sceneFrameOffset: 171, emphasisTier: "ambient" }],
        },
      },
    ],
  },
  {
    id: 2,
    slug: "hand_desk_question",
    startFrame: 556,
    durationFrames: 300,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [{ frameOffset: 141, type: "punch_in", intensity: 0.52, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "why doesn't your hand", font: "human", size: 76, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "FALL THROUGH?", font: "monument", size: 104, color: SPACE_ACCENT.deepViolet, tracking: "0.05em", sceneFrameOffset: 141, emphasisTier: "peak", underlineColor: SPACE_ACCENT.deepViolet, underlineFrameOffset: 150 }],
    },
  },
  {
    id: 3,
    slug: "stadium_marble",
    startFrame: 856,
    durationFrames: 457,
    luminance: "dark",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 332, type: "impact_jolt", intensity: 0.58, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "picture a giant", font: "human", size: 78, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "STADIUM.", font: "monument", size: 118, color: SPACE_ACCENT.softViolet, tracking: "0.06em", sceneFrameOffset: 244, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 302,
        lines: {
          spans1: [{ text: "drop a tiny marble", font: "authority", size: 68, color: COLORS.darkText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "50-YARD LINE.", font: "monument", size: 106, color: SPACE_ACCENT.warmGold, tracking: "0.05em", sceneFrameOffset: 86, emphasisTier: "peak" }],
        },
      },
    ],
  },
  {
    id: 4,
    slug: "nucleus_core",
    startFrame: 1313,
    durationFrames: 183,
    luminance: "accent",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "static",
    cameraImpulses: [{ frameOffset: 111, type: "impact_jolt", intensity: 0.65, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "that center marble is", font: "human", size: 74, color: SPACE_ACCENT.paleLavender, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "THE NUCLEUS", font: "monument", size: 108, color: SPACE_ACCENT.deepViolet, highlightBoxColor: SPACE_ACCENT.warmGold, highlightTextColor: SPACE_ACCENT.deepViolet, highlightFrameOffset: 113, sceneFrameOffset: 111, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 113, intensity: 0.9, direction: "center", impactColor: SPACE_ACCENT.warmGold } }],
    },
  },
  {
    id: 5,
    slug: "bleachers_electrons",
    startFrame: 1496,
    durationFrames: 340,
    luminance: "light",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "float_rise",
    cameraImpulses: [{ frameOffset: 230, type: "punch_in", intensity: 0.54, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "electrons buzz around", font: "human", size: 74, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "OUTER BLEACHERS.", font: "monument", size: 96, color: SPACE_ACCENT.deepViolet, tracking: "0.04em", sceneFrameOffset: 230, emphasisTier: "peak" }],
    },
  },
  {
    id: 6,
    slug: "empty_void_gap",
    startFrame: 1836,
    durationFrames: 304,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "pan_lr",
    cameraImpulses: [{ frameOffset: 170, type: "impact_jolt", intensity: 0.6, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "everything in between?", font: "prestige", size: 78, color: COLORS.darkText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
      spans2: [{ text: "EMPTY SPACE.", font: "monument", size: 112, color: SPACE_ACCENT.warmGold, tracking: "0.05em", sceneFrameOffset: 170, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 172, intensity: 0.88, direction: "center", impactColor: SPACE_ACCENT.warmGold, emitParticles: true } }],
    },
  },
  {
    id: 7,
    slug: "electric_bumpers",
    startFrame: 2140,
    durationFrames: 555,
    luminance: "light",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "pan_rl",
    cameraImpulses: [{ frameOffset: 471, type: "punch_in", intensity: 0.56, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "why does it feel", font: "human", size: 76, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "ROCK SOLID?", font: "monument", size: 112, color: SPACE_ACCENT.deepViolet, tracking: "0.05em", sceneFrameOffset: 102, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 195,
        lines: {
          spans1: [{ text: "electric fields act like", font: "authority", size: 68, color: COLORS.lightText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "BUMPERS.", font: "monument", size: 120, color: SPACE_ACCENT.deepViolet, tracking: "0.05em", sceneFrameOffset: 276, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 278, intensity: 0.9, direction: "center", impactColor: SPACE_ACCENT.deepViolet } }],
        },
      },
    ],
  },
  {
    id: 8,
    slug: "never_touch_seal",
    startFrame: 2695,
    durationFrames: 165,
    luminance: "dark",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 83, type: "punch_in", intensity: 0.54, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "you never really touch", font: "human", size: 72, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "SOLID STUFF.", font: "monument", size: 108, color: SPACE_ACCENT.warmGold, tracking: "0.05em", sceneFrameOffset: 83, emphasisTier: "peak" }],
    },
  },
  {
    id: 9,
    slug: "force_field_close",
    startFrame: 2860,
    durationFrames: 170,
    luminance: "light",
    transitionOut: "resolving_fade",
    transitionDuration: 30,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 42, type: "punch_in", intensity: 0.56, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "just electric", font: "prestige", size: 78, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "FORCE FIELDS.", font: "monument", size: 108, color: SPACE_ACCENT.deepViolet, tracking: "0.05em", sceneFrameOffset: 42, emphasisTier: "peak" }],
    },
  },
];
