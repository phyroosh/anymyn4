import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 2880; // 48.00s @ 60 FPS (VO = 47.50s + 0.50s tail)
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
    slug: "sun_wide_hook",
    startFrame: 0,
    durationFrames: 362,
    luminance: "dark",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 218, type: "punch_in", intensity: 0.56, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "the Sun is about", font: "human", size: 78, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "109 EARTHS WIDE", font: "monument", size: 100, color: SPACE_ACCENT.warmGold, tracking: "0.05em", sceneFrameOffset: 58, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 173,
        lines: {
          spans1: [{ text: "yet inside it fit", font: "prestige", size: 80, color: COLORS.darkText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "1,000,000+ EARTHS.", font: "monument", size: 96, color: SPACE_ACCENT.warmGold, tracking: "0.04em", sceneFrameOffset: 45, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 47, intensity: 0.9, direction: "down", impactColor: SPACE_ACCENT.warmGold, emitParticles: true } }],
        },
      },
    ],
  },
  {
    id: 2,
    slug: "sounds_broken",
    startFrame: 362,
    durationFrames: 334,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [{ frameOffset: 237, type: "punch_in", intensity: 0.5, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "109 into a million?", font: "human", size: 78, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "SOUNDS BROKEN.", font: "monument", size: 104, color: SPACE_ACCENT.deepViolet, tracking: "0.05em", sceneFrameOffset: 237, emphasisTier: "peak", underlineColor: SPACE_ACCENT.deepViolet, underlineFrameOffset: 246 }],
    },
  },
  {
    id: 3,
    slug: "marble_line",
    startFrame: 696,
    durationFrames: 410,
    luminance: "dark",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 172, type: "impact_jolt", intensity: 0.56, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "picture a toy box", font: "human", size: 78, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "OF MARBLES.", font: "monument", size: 112, color: SPACE_ACCENT.softViolet, tracking: "0.05em", sceneFrameOffset: 88, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 152,
        lines: {
          spans1: [{ text: "line up on the edge", font: "authority", size: 68, color: COLORS.darkText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "10 MARBLES.", font: "monument", size: 118, color: SPACE_ACCENT.softViolet, tracking: "0.05em", sceneFrameOffset: 20, emphasisTier: "peak" }],
        },
      },
    ],
  },
  {
    id: 4,
    slug: "flat_floor_100",
    startFrame: 1106,
    durationFrames: 380,
    luminance: "accent",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "static",
    cameraImpulses: [{ frameOffset: 308, type: "impact_jolt", intensity: 0.65, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "ten wide × ten deep", font: "human", size: 76, color: SPACE_ACCENT.paleLavender, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "100 MARBLES", font: "monument", size: 112, color: SPACE_ACCENT.deepViolet, highlightBoxColor: SPACE_ACCENT.warmGold, highlightTextColor: SPACE_ACCENT.deepViolet, highlightFrameOffset: 310, sceneFrameOffset: 308, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 310, intensity: 0.9, direction: "center", impactColor: SPACE_ACCENT.warmGold } }],
      spans3: [{ text: "one flat floor.", font: "prestige", size: 74, color: "#FFFFFF", sceneFrameOffset: 84, emphasisTier: "anchor" }],
    },
  },
  {
    id: 5,
    slug: "stack_box_1000",
    startFrame: 1486,
    durationFrames: 374,
    luminance: "light",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "float_rise",
    cameraImpulses: [{ frameOffset: 272, type: "impact_jolt", intensity: 0.6, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "stack 10 tall layers", font: "human", size: 76, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "1,000 MARBLES.", font: "monument", size: 106, color: SPACE_ACCENT.deepViolet, tracking: "0.05em", sceneFrameOffset: 272, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 274, intensity: 0.88, direction: "center", impactColor: SPACE_ACCENT.deepViolet } }],
    },
  },
  {
    id: 6,
    slug: "sun_sneaky_game",
    startFrame: 1860,
    durationFrames: 258,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "pan_lr",
    cameraImpulses: [{ frameOffset: 181, type: "punch_in", intensity: 0.56, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "same sneaky game", font: "prestige", size: 80, color: COLORS.darkText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
      spans2: [{ text: "WAY BIGGER.", font: "monument", size: 114, color: SPACE_ACCENT.warmGold, tracking: "0.06em", sceneFrameOffset: 181, emphasisTier: "peak" }],
    },
  },
  {
    id: 7,
    slug: "three_directions",
    startFrame: 2118,
    durationFrames: 206,
    luminance: "light",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "pan_rl",
    cameraImpulses: [{ frameOffset: 138, type: "punch_in", intensity: 0.52, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "wide · deep · tall", font: "authority", size: 70, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "ALL AT ONCE.", font: "monument", size: 110, color: SPACE_ACCENT.deepViolet, tracking: "0.05em", sceneFrameOffset: 138, emphasisTier: "peak" }],
    },
  },
  {
    id: 8,
    slug: "million_earths_pour",
    startFrame: 2324,
    durationFrames: 250,
    luminance: "dark",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 122, type: "impact_jolt", intensity: 0.65, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "pour right inside", font: "human", size: 78, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "1.3M EARTHS", font: "monument", size: 118, color: SPACE_ACCENT.warmGold, tracking: "0.05em", sceneFrameOffset: 122, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 124, intensity: 0.92, direction: "center", impactColor: SPACE_ACCENT.warmGold, emitParticles: true } }],
    },
  },
  {
    id: 9,
    slug: "explode_3d_seal",
    startFrame: 2574,
    durationFrames: 306,
    luminance: "light",
    transitionOut: "resolving_fade",
    transitionDuration: 36,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 212, type: "punch_in", intensity: 0.56, durationFrames: 18 }],
    lines: {
      spans1: [{ text: "not a flat line", font: "human", size: 78, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "ALL 3 WAYS.", font: "monument", size: 112, color: SPACE_ACCENT.deepViolet, tracking: "0.06em", sceneFrameOffset: 212, emphasisTier: "peak" }],
    },
  },
];
