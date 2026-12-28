import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 2130; // 35.50s @ 60 FPS (VO = 35.09s + 0.41s tail)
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
    slug: "zero_g_myth",
    startFrame: 0,
    durationFrames: 320,
    luminance: "dark",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 146, type: "punch_in", intensity: 0.56, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "not floating in", font: "human", size: 78, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "ZERO GRAVITY.", font: "monument", size: 106, color: SPACE_ACCENT.warmGold, tracking: "0.05em", sceneFrameOffset: 65, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 146,
        lines: {
          spans1: [{ text: "falling nonstop &", font: "prestige", size: 80, color: COLORS.darkText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "MISSING EARTH.", font: "monument", size: 104, color: SPACE_ACCENT.warmGold, tracking: "0.05em", sceneFrameOffset: 100, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 102, intensity: 0.9, direction: "down", impactColor: SPACE_ACCENT.warmGold, emitParticles: true } }],
        },
      },
    ],
  },
  {
    id: 2,
    slug: "ball_throw",
    startFrame: 320,
    durationFrames: 256,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [{ frameOffset: 88, type: "punch_in", intensity: 0.48, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "picture throwing", font: "human", size: 78, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "A BALL HARD.", font: "monument", size: 108, color: SPACE_ACCENT.deepViolet, tracking: "0.05em", sceneFrameOffset: 88, emphasisTier: "peak", underlineColor: SPACE_ACCENT.deepViolet, underlineFrameOffset: 98 }],
    },
  },
  {
    id: 3,
    slug: "throw_harder",
    startFrame: 576,
    durationFrames: 250,
    luminance: "dark",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 120, type: "impact_jolt", intensity: 0.58, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "throw way harder", font: "authority", size: 72, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "WAY FARTHER.", font: "monument", size: 112, color: SPACE_ACCENT.softViolet, tracking: "0.06em", sceneFrameOffset: 120, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 122, intensity: 0.88, direction: "center", impactColor: SPACE_ACCENT.softViolet, emitParticles: true } }],
    },
  },
  {
    id: 4,
    slug: "iss_altitude",
    startFrame: 826,
    durationFrames: 188,
    luminance: "accent",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "static",
    cameraImpulses: [{ frameOffset: 84, type: "impact_jolt", intensity: 0.65, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "the space station sits", font: "human", size: 74, color: SPACE_ACCENT.paleLavender, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "250 MILES", font: "monument", size: 124, color: SPACE_ACCENT.deepViolet, highlightBoxColor: SPACE_ACCENT.warmGold, highlightTextColor: SPACE_ACCENT.deepViolet, highlightFrameOffset: 86, sceneFrameOffset: 84, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 86, intensity: 0.92, direction: "center", impactColor: SPACE_ACCENT.warmGold } }],
      spans3: [{ text: "above Earth.", font: "prestige", size: 74, color: "#FFFFFF", sceneFrameOffset: 126, emphasisTier: "anchor" }],
    },
  },
  {
    id: 5,
    slug: "ninety_pct_pull",
    startFrame: 1014,
    durationFrames: 284,
    luminance: "light",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "float_rise",
    cameraImpulses: [{ frameOffset: 154, type: "punch_in", intensity: 0.56, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "Earth still pulls", font: "human", size: 78, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "ALMOST 90%.", font: "monument", size: 112, color: SPACE_ACCENT.deepViolet, tracking: "0.06em", sceneFrameOffset: 154, emphasisTier: "peak" }],
      spans3: [{ text: "of full surface gravity.", font: "prestige", size: 72, color: COLORS.lightText, sceneFrameOffset: 204, emphasisTier: "anchor" }],
    },
  },
  {
    id: 6,
    slug: "seventeen_k_mph",
    startFrame: 1298,
    durationFrames: 350,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "pan_lr",
    cameraImpulses: [{ frameOffset: 221, type: "impact_jolt", intensity: 0.62, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "why don't they", font: "human", size: 78, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "CRASH DOWN?", font: "monument", size: 110, color: SPACE_ACCENT.warmGold, tracking: "0.05em", sceneFrameOffset: 71, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 117,
        lines: {
          spans1: [{ text: "zooming sideways at", font: "authority", size: 68, color: COLORS.darkText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "17,000 MPH", font: "monument", size: 116, color: SPACE_ACCENT.warmGold, tracking: "0.05em", sceneFrameOffset: 104, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 106, intensity: 0.92, direction: "center", impactColor: SPACE_ACCENT.warmGold, emitParticles: true } }],
        },
      },
    ],
  },
  {
    id: 7,
    slug: "earth_curves",
    startFrame: 1648,
    durationFrames: 230,
    luminance: "light",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "pan_rl",
    cameraImpulses: [{ frameOffset: 117, type: "impact_jolt", intensity: 0.6, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "every time they drop", font: "human", size: 76, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "EARTH CURVES.", font: "monument", size: 108, color: SPACE_ACCENT.deepViolet, tracking: "0.05em", sceneFrameOffset: 117, emphasisTier: "peak" }],
    },
  },
  {
    id: 8,
    slug: "orbit_seal",
    startFrame: 1878,
    durationFrames: 252,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 36,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 162, type: "punch_in", intensity: 0.58, durationFrames: 18 }],
    lines: {
      spans1: [{ text: "orbit is falling fast", font: "human", size: 76, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "KEEP MISSING.", font: "monument", size: 106, color: SPACE_ACCENT.softViolet, tracking: "0.06em", sceneFrameOffset: 162, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 164, intensity: 0.88, direction: "center", impactColor: SPACE_ACCENT.softViolet, emitParticles: true } }],
    },
  },
];
