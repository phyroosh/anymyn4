import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 1566; // 26.10s @ 60 FPS (VO = 25.50s + 0.60s tail)
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

export const TECH_BRAND_THEME: BrandTheme = {
  accentBg: "#102A6B",
  accentText: "#FFFFFF",
  accentSecondary: "#BAE6FD",
  accentVignette: "#071436",
};

export const TECH_ACCENT = {
  navy: "#102A6B",
  deepNavy: "#071436",
  cyan: "#00E5FF",
  ice: "#BAE6FD",
  crimson: "#D32F2F",
} as const;

export const SCENES: SceneMeta[] = [
  {
    id: 1,
    slug: "swipe_hook",
    startFrame: 0,
    durationFrames: 254,
    luminance: "dark",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 158, type: "impact_jolt", intensity: 0.62, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "swiping apps closed", font: "human", size: 76, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "DRAINS BATTERY.", font: "monument", size: 98, color: TECH_ACCENT.crimson, tracking: "0.05em", sceneFrameOffset: 152, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 158, intensity: 0.9, direction: "down", impactColor: TECH_ACCENT.crimson, emitParticles: true } }],
    },
  },
  {
    id: 2,
    slug: "not_running",
    startFrame: 254,
    durationFrames: 156,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [{ frameOffset: 88, type: "punch_in", intensity: 0.52, durationFrames: 12 }],
    lines: {
      spans1: [{ text: "background apps", font: "human", size: 76, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "AREN'T RUNNING.", font: "monument", size: 98, color: TECH_ACCENT.navy, tracking: "0.05em", sceneFrameOffset: 82, emphasisTier: "peak", underlineColor: TECH_ACCENT.navy, underlineFrameOffset: 92 }],
    },
  },
  {
    id: 3,
    slug: "paused_movie",
    startFrame: 410,
    durationFrames: 245,
    luminance: "dark",
    transitionOut: "floor_dive",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 86, type: "punch_in", intensity: 0.54, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "frozen like a", font: "prestige", size: 78, color: COLORS.darkText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
      spans2: [{ text: "PAUSED MOVIE.", font: "monument", size: 104, color: TECH_ACCENT.cyan, tracking: "0.05em", sceneFrameOffset: 80, emphasisTier: "peak" }],
      spans3: [{ text: "almost zero power.", font: "human", size: 70, color: COLORS.darkSecondary, sceneFrameOffset: 158, emphasisTier: "ambient" }],
    },
  },
  {
    id: 4,
    slug: "dump_memory",
    startFrame: 655,
    durationFrames: 178,
    luminance: "accent",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "static",
    cameraImpulses: [{ frameOffset: 85, type: "impact_jolt", intensity: 0.6, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "swipe away = dump", font: "human", size: 74, color: TECH_ACCENT.ice, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "OUT OF RAM", font: "monument", size: 112, color: TECH_ACCENT.deepNavy, highlightBoxColor: TECH_ACCENT.cyan, highlightTextColor: TECH_ACCENT.deepNavy, highlightFrameOffset: 86, sceneFrameOffset: 82, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 88, intensity: 0.9, direction: "center", impactColor: TECH_ACCENT.cyan } }],
    },
  },
  {
    id: 5,
    slug: "rebuild_scratch",
    startFrame: 833,
    durationFrames: 206,
    luminance: "light",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "pan_lr",
    cameraImpulses: [{ frameOffset: 98, type: "punch_in", intensity: 0.56, durationFrames: 12 }],
    lines: {
      spans1: [{ text: "chip rebuilds it", font: "human", size: 76, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "FROM SCRATCH.", font: "monument", size: 106, color: TECH_ACCENT.crimson, tracking: "0.05em", sceneFrameOffset: 94, emphasisTier: "peak" }],
    },
  },
  {
    id: 6,
    slug: "reload_cost",
    startFrame: 1039,
    durationFrames: 237,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 64, type: "impact_jolt", intensity: 0.62, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "heavy reload burns", font: "prestige", size: 74, color: COLORS.darkText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
      spans2: [{ text: "EXTRA BATTERY.", font: "monument", size: 102, color: TECH_ACCENT.crimson, tracking: "0.05em", sceneFrameOffset: 62, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 66, intensity: 0.88, direction: "center", impactColor: TECH_ACCENT.crimson, emitParticles: true } }],
    },
  },
  {
    id: 7,
    slug: "glitch_rule_seal",
    startFrame: 1276,
    durationFrames: 290,
    luminance: "accent",
    transitionOut: "resolving_fade",
    transitionDuration: 32,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 200, type: "impact_jolt", intensity: 0.58, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "only close if it glitches.", font: "prestige", size: 70, color: TECH_ACCENT.ice, sceneFrameOffset: 0, emphasisTier: "anchor" }],
      spans2: [{ text: "LEAVE IT ALONE.", font: "monument", size: 98, color: TECH_ACCENT.deepNavy, highlightBoxColor: TECH_ACCENT.cyan, highlightTextColor: TECH_ACCENT.deepNavy, highlightFrameOffset: 196, sceneFrameOffset: 192, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 198, intensity: 0.88, direction: "center", impactColor: TECH_ACCENT.cyan } }],
    },
  },
];
