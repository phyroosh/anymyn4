import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 2556; // 42.60s @ 60 FPS (VO = 42.08s + 0.52s tail)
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
    slug: "birthday_hook",
    startFrame: 0,
    durationFrames: 300,
    luminance: "dark",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 166, type: "punch_in", intensity: 0.54, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "imagine one birthday", font: "human", size: 74, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "LONGER THAN LIFE.", font: "monument", size: 96, color: SPACE_ACCENT.warmGold, tracking: "0.04em", sceneFrameOffset: 166, emphasisTier: "peak" }],
    },
  },
  {
    id: 2,
    slug: "found_1846_2011",
    startFrame: 300,
    durationFrames: 424,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [{ frameOffset: 359, type: "impact_jolt", intensity: 0.62, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "neptune was found in", font: "human", size: 74, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "1846.", font: "monument", size: 138, color: SPACE_ACCENT.deepViolet, tracking: "0.05em", sceneFrameOffset: 97, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 184,
        lines: {
          spans1: [{ text: "finished its first lap", font: "prestige", size: 72, color: COLORS.lightText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "IN 2011.", font: "monument", size: 128, color: SPACE_ACCENT.deepViolet, tracking: "0.05em", sceneFrameOffset: 175, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 177, intensity: 0.92, direction: "down", impactColor: SPACE_ACCENT.deepViolet, emitParticles: true } }],
        },
      },
    ],
  },
  {
    id: 3,
    slug: "year_165",
    startFrame: 724,
    durationFrames: 330,
    luminance: "dark",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 159, type: "impact_jolt", intensity: 0.65, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "one single neptune year", font: "authority", size: 68, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "165 YEARS.", font: "monument", size: 122, color: SPACE_ACCENT.warmGold, tracking: "0.05em", sceneFrameOffset: 159, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 161, intensity: 0.92, direction: "center", impactColor: SPACE_ACCENT.warmGold, emitParticles: true } }],
    },
  },
  {
    id: 4,
    slug: "why_so_slow",
    startFrame: 1054,
    durationFrames: 122,
    luminance: "accent",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "static",
    cameraImpulses: [{ frameOffset: 42, type: "punch_in", intensity: 0.56, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "wait—", font: "prestige", size: 78, color: SPACE_ACCENT.paleLavender, sceneFrameOffset: 0, emphasisTier: "anchor" }],
      spans2: [{ text: "WHY SO SLOW?", font: "monument", size: 112, color: SPACE_ACCENT.deepViolet, highlightBoxColor: SPACE_ACCENT.warmGold, highlightTextColor: SPACE_ACCENT.deepViolet, highlightFrameOffset: 46, sceneFrameOffset: 42, emphasisTier: "peak" }],
    },
  },
  {
    id: 5,
    slug: "huge_racetrack",
    startFrame: 1176,
    durationFrames: 432,
    luminance: "light",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "float_rise",
    cameraImpulses: [{ frameOffset: 246, type: "punch_in", intensity: 0.5, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "30× farther from the sun", font: "human", size: 68, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "HUGE TRACK.", font: "monument", size: 114, color: SPACE_ACCENT.deepViolet, tracking: "0.04em", sceneFrameOffset: 212, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 288,
        lines: {
          spans1: [{ text: "and it moves", font: "human", size: 76, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
          spans2: [{ text: "WAY SLOWER.", font: "monument", size: 112, color: SPACE_ACCENT.deepViolet, tracking: "0.04em", sceneFrameOffset: 50, emphasisTier: "peak", underlineColor: SPACE_ACCENT.deepViolet, underlineFrameOffset: 60 }],
        },
      },
    ],
  },
  {
    id: 6,
    slug: "earth_vs_neptune",
    startFrame: 1608,
    durationFrames: 450,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "pan_lr",
    cameraImpulses: [{ frameOffset: 274, type: "impact_jolt", intensity: 0.58, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "earth zooms faster", font: "human", size: 72, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "66,600 MPH.", font: "monument", size: 108, color: SPACE_ACCENT.warmGold, tracking: "0.04em", sceneFrameOffset: 41, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 166,
        lines: {
          spans1: [{ text: "neptune crawls at", font: "prestige", size: 74, color: COLORS.darkText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "12,150 MPH.", font: "monument", size: 110, color: SPACE_ACCENT.softViolet, tracking: "0.04em", sceneFrameOffset: 108, emphasisTier: "peak" }],
        },
      },
    ],
  },
  {
    id: 7,
    slug: "half_human_life",
    startFrame: 2058,
    durationFrames: 234,
    luminance: "light",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "pan_rl",
    cameraImpulses: [{ frameOffset: 143, type: "punch_in", intensity: 0.54, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "one whole human life?", font: "human", size: 72, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "UNDER HALF.", font: "monument", size: 112, color: SPACE_ACCENT.deepViolet, tracking: "0.05em", sceneFrameOffset: 143, emphasisTier: "peak" }],
    },
  },
  {
    id: 8,
    slug: "next_birthday_seal",
    startFrame: 2292,
    durationFrames: 264,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 32,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 136, type: "impact_jolt", intensity: 0.62, durationFrames: 18 }],
    lines: {
      spans1: [{ text: "next birthday isn't till", font: "human", size: 72, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "YEAR 2175.", font: "monument", size: 116, color: SPACE_ACCENT.softViolet, tracking: "0.05em", sceneFrameOffset: 136, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 138, intensity: 0.9, direction: "center", impactColor: SPACE_ACCENT.softViolet, emitParticles: true } }],
    },
  },
];
