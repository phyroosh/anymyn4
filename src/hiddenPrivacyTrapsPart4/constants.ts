import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 2178; // 36.30s @ 60 FPS (VO = 35.71s + 0.59s tail)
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
    slug: "sticker_hook",
    startFrame: 0,
    durationFrames: 247,
    luminance: "dark",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 113, type: "impact_jolt", intensity: 0.62, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "a tiny sticker can", font: "human", size: 78, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "DRAIN YOUR CARD.", font: "monument", size: 98, color: TECH_ACCENT.crimson, tracking: "0.05em", sceneFrameOffset: 110, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 114, intensity: 0.9, direction: "down", impactColor: TECH_ACCENT.crimson, emitParticles: true } }],
    },
  },
  {
    id: 2,
    slug: "sticker_swap",
    startFrame: 247,
    durationFrames: 397,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [{ frameOffset: 113, type: "punch_in", intensity: 0.52, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "fake QR codes for", font: "human", size: 76, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "PENNIES.", font: "monument", size: 118, color: TECH_ACCENT.navy, tracking: "0.06em", sceneFrameOffset: 106, emphasisTier: "peak", underlineColor: TECH_ACCENT.navy, underlineFrameOffset: 116 }],
    },
    subBeats: [
      {
        startFrameOffset: 166,
        lines: {
          spans1: [{ text: "slapped right over", font: "human", size: 74, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
          spans2: [{ text: "MENUS & METERS.", font: "monument", size: 96, color: TECH_ACCENT.crimson, tracking: "0.04em", sceneFrameOffset: 94, emphasisTier: "peak" }],
        },
      },
    ],
  },
  {
    id: 3,
    slug: "normal_square",
    startFrame: 644,
    durationFrames: 156,
    luminance: "dark",
    transitionOut: "floor_dive",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 88, type: "punch_in", intensity: 0.52, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "to your eyes, just a", font: "authority", size: 68, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "NORMAL SQUARE.", font: "monument", size: 100, color: TECH_ACCENT.cyan, tracking: "0.05em", sceneFrameOffset: 80, emphasisTier: "peak" }],
    },
  },
  {
    id: 4,
    slug: "camera_blind",
    startFrame: 800,
    durationFrames: 188,
    luminance: "accent",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "static",
    cameraImpulses: [{ frameOffset: 72, type: "impact_jolt", intensity: 0.6, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "your phone camera", font: "human", size: 74, color: TECH_ACCENT.ice, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "CAN'T TELL", font: "monument", size: 118, color: TECH_ACCENT.deepNavy, highlightBoxColor: TECH_ACCENT.cyan, highlightTextColor: TECH_ACCENT.deepNavy, highlightFrameOffset: 70, sceneFrameOffset: 68, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 72, intensity: 0.9, direction: "center", impactColor: TECH_ACCENT.cyan } }],
      spans3: [{ text: "real from fake either.", font: "prestige", size: 72, color: "#FFFFFF", sceneFrameOffset: 100, emphasisTier: "anchor" }],
    },
  },
  {
    id: 5,
    slug: "reads_squares",
    startFrame: 988,
    durationFrames: 248,
    luminance: "light",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "pan_lr",
    cameraImpulses: [{ frameOffset: 139, type: "punch_in", intensity: 0.54, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "reads black squares,", font: "human", size: 74, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "OPENS THE LINK.", font: "monument", size: 98, color: TECH_ACCENT.navy, tracking: "0.05em", sceneFrameOffset: 88, emphasisTier: "peak" }],
    },
  },
  {
    id: 6,
    slug: "fake_payment",
    startFrame: 1236,
    durationFrames: 335,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 196, type: "impact_jolt", intensity: 0.62, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "a lookalike page built to", font: "prestige", size: 72, color: COLORS.darkText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
      spans2: [{ text: "STEAL CARDS.", font: "monument", size: 112, color: TECH_ACCENT.crimson, tracking: "0.05em", sceneFrameOffset: 186, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 192, intensity: 0.88, direction: "center", impactColor: TECH_ACCENT.crimson, emitParticles: true } }],
    },
  },
  {
    id: 7,
    slug: "two_sec_check",
    startFrame: 1571,
    durationFrames: 230,
    luminance: "light",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [{ frameOffset: 138, type: "punch_in", intensity: 0.52, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "before you scan, take", font: "human", size: 74, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "2 SECONDS FIRST.", font: "monument", size: 96, color: TECH_ACCENT.navy, tracking: "0.04em", sceneFrameOffset: 128, emphasisTier: "peak", underlineColor: TECH_ACCENT.navy, underlineFrameOffset: 140 }],
    },
  },
  {
    id: 8,
    slug: "feel_edge",
    startFrame: 1801,
    durationFrames: 103,
    luminance: "dark",
    transitionOut: "floor_dive",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 33, type: "punch_in", intensity: 0.52, durationFrames: 12 }],
    lines: {
      spans1: [{ text: "feel for a", font: "human", size: 76, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "STICKER EDGE.", font: "monument", size: 108, color: TECH_ACCENT.cyan, tracking: "0.05em", sceneFrameOffset: 28, emphasisTier: "peak" }],
    },
  },
  {
    id: 9,
    slug: "preview_seal",
    startFrame: 1904,
    durationFrames: 274,
    luminance: "accent",
    transitionOut: "resolving_fade",
    transitionDuration: 32,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 164, type: "impact_jolt", intensity: 0.58, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "read the preview box.", font: "prestige", size: 72, color: TECH_ACCENT.ice, sceneFrameOffset: 0, emphasisTier: "anchor" }],
      spans2: [{ text: "SKIP SKETCHY LINKS.", font: "monument", size: 90, color: TECH_ACCENT.deepNavy, highlightBoxColor: TECH_ACCENT.cyan, highlightTextColor: TECH_ACCENT.deepNavy, highlightFrameOffset: 158, sceneFrameOffset: 154, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 162, intensity: 0.88, direction: "center", impactColor: TECH_ACCENT.cyan } }],
    },
  },
];
