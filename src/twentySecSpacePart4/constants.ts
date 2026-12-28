import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 2292; // 38.20s @ 60 FPS (VO = 37.72s + 0.48s tail)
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
    slug: "teaspoon_hook",
    startFrame: 0,
    durationFrames: 446,
    luminance: "dark",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 319, type: "impact_jolt", intensity: 0.62, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "one tiny teaspoon of", font: "human", size: 74, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "NEUTRON STAR", font: "monument", size: 102, color: SPACE_ACCENT.warmGold, tracking: "0.05em", sceneFrameOffset: 170, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 229,
        lines: {
          spans1: [{ text: "weighs roughly", font: "prestige", size: 78, color: COLORS.darkText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "1 BILLION TONS.", font: "monument", size: 102, color: SPACE_ACCENT.warmGold, tracking: "0.04em", sceneFrameOffset: 90, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 92, intensity: 0.92, direction: "down", impactColor: SPACE_ACCENT.warmGold, emitParticles: true } }],
        },
      },
    ],
  },
  {
    id: 2,
    slug: "small_spoon_why",
    startFrame: 446,
    durationFrames: 224,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [{ frameOffset: 137, type: "punch_in", intensity: 0.5, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "one spoon that small", font: "human", size: 74, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "SO HEAVY?", font: "monument", size: 118, color: SPACE_ACCENT.deepViolet, tracking: "0.05em", sceneFrameOffset: 137, emphasisTier: "peak", underlineColor: SPACE_ACCENT.deepViolet, underlineFrameOffset: 146 }],
    },
  },
  {
    id: 3,
    slug: "atom_empty_room",
    startFrame: 670,
    durationFrames: 273,
    luminance: "dark",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 80, type: "punch_in", intensity: 0.52, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "think of an atom as an", font: "authority", size: 68, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "EMPTY ROOM.", font: "monument", size: 112, color: SPACE_ACCENT.softViolet, tracking: "0.05em", sceneFrameOffset: 80, emphasisTier: "peak" }],
    },
  },
  {
    id: 4,
    slug: "star_collapse",
    startFrame: 943,
    durationFrames: 259,
    luminance: "accent",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "static",
    cameraImpulses: [{ frameOffset: 136, type: "impact_jolt", intensity: 0.65, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "when a giant star dies", font: "human", size: 74, color: SPACE_ACCENT.paleLavender, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "SLAMS DOWN", font: "monument", size: 112, color: SPACE_ACCENT.deepViolet, highlightBoxColor: SPACE_ACCENT.warmGold, highlightTextColor: SPACE_ACCENT.deepViolet, highlightFrameOffset: 138, sceneFrameOffset: 136, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 138, intensity: 0.92, direction: "center", impactColor: SPACE_ACCENT.warmGold } }],
    },
  },
  {
    id: 5,
    slug: "empty_space_gone",
    startFrame: 1202,
    durationFrames: 184,
    luminance: "light",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "float_rise",
    cameraImpulses: [{ frameOffset: 66, type: "punch_in", intensity: 0.56, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "it crushes all that", font: "human", size: 76, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "SPACE OUT.", font: "monument", size: 116, color: SPACE_ACCENT.deepViolet, tracking: "0.05em", sceneFrameOffset: 66, emphasisTier: "peak" }],
    },
  },
  {
    id: 6,
    slug: "sun_mass_ball",
    startFrame: 1386,
    durationFrames: 270,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "pan_lr",
    cameraImpulses: [{ frameOffset: 154, type: "impact_jolt", intensity: 0.58, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "more mass than our", font: "prestige", size: 78, color: COLORS.darkText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
      spans2: [{ text: "WHOLE SUN.", font: "monument", size: 116, color: SPACE_ACCENT.warmGold, tracking: "0.05em", sceneFrameOffset: 94, emphasisTier: "peak" }],
    },
  },
  {
    id: 7,
    slug: "twelve_miles_city",
    startFrame: 1656,
    durationFrames: 253,
    luminance: "light",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "pan_rl",
    cameraImpulses: [{ frameOffset: 50, type: "punch_in", intensity: 0.54, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "size of one city", font: "human", size: 76, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "12 MILES WIDE.", font: "monument", size: 108, color: SPACE_ACCENT.deepViolet, tracking: "0.05em", sceneFrameOffset: 50, emphasisTier: "peak" }],
    },
  },
  {
    id: 8,
    slug: "million_cars_seal",
    startFrame: 1909,
    durationFrames: 383,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 36,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 173, type: "impact_jolt", intensity: 0.65, durationFrames: 18 }],
    lines: {
      spans1: [{ text: "one tiny scoop weighs", font: "human", size: 74, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "500M CARS.", font: "monument", size: 118, color: SPACE_ACCENT.softViolet, tracking: "0.05em", sceneFrameOffset: 173, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 175, intensity: 0.92, direction: "center", impactColor: SPACE_ACCENT.softViolet, emitParticles: true } }],
    },
  },
];
