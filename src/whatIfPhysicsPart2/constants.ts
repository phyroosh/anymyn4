import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 3300; // 55.00s @ 60 FPS (VO = 54.70s + 0.30s tail)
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
  earthBlue: "#38BDF8",
  coreOrange: "#F97316",
} as const;

export const SCENES: SceneMeta[] = [
  {
    id: 1,
    slug: "tunnel_hook",
    startFrame: 0,
    durationFrames: 514,
    luminance: "dark",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 54, type: "punch_in", intensity: 0.55, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "dig through", font: "human", size: 78, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "EARTH.", font: "monument", size: 132, color: SPACE_ACCENT.earthBlue, tracking: "0.08em", sceneFrameOffset: 54, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 56, intensity: 0.9, direction: "down", impactColor: SPACE_ACCENT.earthBlue, emitParticles: true } }],
    },
    subBeats: [
      {
        startFrameOffset: 260,
        lines: {
          spans1: [{ text: "fall forever", font: "prestige", size: 86, color: COLORS.darkText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "OR POP OUT?", font: "monument", size: 108, color: SPACE_ACCENT.softViolet, tracking: "0.06em", sceneFrameOffset: 90, emphasisTier: "peak" }],
        },
      },
    ],
  },
  {
    id: 2,
    slug: "gravity_swing",
    startFrame: 514,
    durationFrames: 386,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [{ frameOffset: 92, type: "punch_in", intensity: 0.48, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "a giant", font: "human", size: 78, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "GRAVITY SWING", font: "monument", size: 96, color: SPACE_ACCENT.deepViolet, tracking: "0.06em", sceneFrameOffset: 62, emphasisTier: "peak", underlineColor: SPACE_ACCENT.deepViolet, underlineFrameOffset: 70 }],
    },
  },
  {
    id: 3,
    slug: "faster_fall",
    startFrame: 900,
    durationFrames: 412,
    luminance: "dark",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 320, type: "impact_jolt", intensity: 0.62, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "falling", font: "human", size: 78, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "FASTER.", font: "monument", size: 132, color: SPACE_ACCENT.warmGold, tracking: "0.08em", sceneFrameOffset: 120, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 122, intensity: 0.9, direction: "down", impactColor: SPACE_ACCENT.warmGold, emitParticles: true } }],
    },
    subBeats: [
      {
        startFrameOffset: 240,
        lines: {
          spans1: [{ text: "like the wildest", font: "authority", size: 68, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
          spans2: [{ text: "COASTER.", font: "monument", size: 118, color: SPACE_ACCENT.softViolet, sceneFrameOffset: 70, emphasisTier: "peak" }],
        },
      },
    ],
  },
  {
    id: 4,
    slug: "center_flip",
    startFrame: 1312,
    durationFrames: 348,
    luminance: "accent",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "pan_lr",
    cameraImpulses: [{ frameOffset: 87, type: "impact_jolt", intensity: 0.65, durationFrames: 18 }],
    lines: {
      spans1: [{ text: "past the center", font: "human", size: 74, color: SPACE_ACCENT.paleLavender, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "GRAVITY FLIPS", font: "monument", size: 104, color: SPACE_ACCENT.warmGold, tracking: "0.06em", sceneFrameOffset: 87, emphasisTier: "peak" }],
    },
  },
  {
    id: 5,
    slug: "zero_g",
    startFrame: 1660,
    durationFrames: 208,
    luminance: "light",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "float_rise",
    cameraImpulses: [{ frameOffset: 32, type: "punch_in", intensity: 0.55, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "at peak speed", font: "authority", size: 70, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "ZERO G.", font: "monument", size: 132, color: SPACE_ACCENT.deepViolet, tracking: "0.08em", sceneFrameOffset: 32, emphasisTier: "peak" }],
    },
  },
  {
    id: 6,
    slug: "coast_up",
    startFrame: 1868,
    durationFrames: 426,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 232, type: "punch_in", intensity: 0.45, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "shoot up the", font: "human", size: 76, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "FAR SIDE.", font: "monument", size: 120, color: SPACE_ACCENT.softViolet, tracking: "0.07em", sceneFrameOffset: 50, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 220,
        lines: {
          spans1: [{ text: "climbing higher", font: "prestige", size: 84, color: COLORS.darkText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "UNTIL PAUSE.", font: "monument", size: 102, color: SPACE_ACCENT.warmGold, sceneFrameOffset: 70, emphasisTier: "peak" }],
        },
      },
    ],
  },
  {
    id: 7,
    slug: "forty_min",
    startFrame: 2294,
    durationFrames: 462,
    luminance: "accent",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "static",
    cameraImpulses: [{ frameOffset: 16, type: "impact_jolt", intensity: 0.65, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "about", font: "human", size: 76, color: SPACE_ACCENT.paleLavender, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "42 MIN", font: "monument", size: 138, color: SPACE_ACCENT.deepViolet, highlightBoxColor: SPACE_ACCENT.warmGold, highlightTextColor: SPACE_ACCENT.deepViolet, highlightFrameOffset: 18, sceneFrameOffset: 16, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 20, intensity: 0.92, direction: "center", impactColor: SPACE_ACCENT.warmGold } }],
      spans3: [{ text: "then fall back!", font: "prestige", size: 86, color: "#FFFFFF", sceneFrameOffset: 221, emphasisTier: "anchor" }],
    },
  },
  {
    id: 8,
    slug: "dense_core",
    startFrame: 2756,
    durationFrames: 286,
    luminance: "light",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "pan_rl",
    cameraImpulses: [{ frameOffset: 171, type: "punch_in", intensity: 0.56, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "heavy core pulls", font: "prestige", size: 82, color: COLORS.lightText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
      spans2: [{ text: "38.2 MIN", font: "monument", size: 126, color: SPACE_ACCENT.deepViolet, tracking: "0.06em", sceneFrameOffset: 120, emphasisTier: "peak" }],
    },
  },
  {
    id: 9,
    slug: "loop_seal",
    startFrame: 3042,
    durationFrames: 258,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 36,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 128, type: "punch_in", intensity: 0.55, durationFrames: 18 }],
    lines: {
      spans1: [{ text: "one giant", font: "human", size: 78, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "GRAVITY SWING.", font: "monument", size: 96, color: SPACE_ACCENT.softViolet, tracking: "0.06em", sceneFrameOffset: 60, emphasisTier: "peak" }],
      spans3: [{ text: "no rocket needed.", font: "authority", size: 68, color: SPACE_ACCENT.warmGold, sceneFrameOffset: 140, emphasisTier: "anchor" }],
    },
  },
];
