import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 2394; // 39.90s @ 60 FPS (VO = 39.31s + 0.59s tail)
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
    slug: "three_sec_hook",
    startFrame: 0,
    durationFrames: 251,
    luminance: "dark",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 44, type: "impact_jolt", intensity: 0.62, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "give AI just", font: "human", size: 78, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "3 SECONDS.", font: "monument", size: 122, color: TECH_ACCENT.cyan, tracking: "0.06em", sceneFrameOffset: 40, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 44, intensity: 0.9, direction: "down", impactColor: TECH_ACCENT.cyan, emitParticles: true } }],
    },
    subBeats: [
      {
        startFrameOffset: 154,
        lines: {
          spans1: [{ text: "and it can make you", font: "human", size: 72, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
          spans2: [{ text: "SAY ANYTHING.", font: "monument", size: 102, color: TECH_ACCENT.crimson, tracking: "0.05em", sceneFrameOffset: 24, emphasisTier: "peak" }],
        },
      },
    ],
  },
  {
    id: 2,
    slug: "no_chop",
    startFrame: 251,
    durationFrames: 138,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [{ frameOffset: 63, type: "punch_in", intensity: 0.52, durationFrames: 12 }],
    lines: {
      spans1: [{ text: "it doesn't chop up", font: "human", size: 74, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "OLD WORDS.", font: "monument", size: 114, color: TECH_ACCENT.navy, tracking: "0.05em", sceneFrameOffset: 54, emphasisTier: "peak", underlineColor: TECH_ACCENT.navy, underlineFrameOffset: 64 }],
    },
  },
  {
    id: 3,
    slug: "math_fingerprint",
    startFrame: 389,
    durationFrames: 228,
    luminance: "dark",
    transitionOut: "floor_dive",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 141, type: "impact_jolt", intensity: 0.58, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "it turns that clip into a", font: "authority", size: 68, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "FINGERPRINT.", font: "monument", size: 108, color: TECH_ACCENT.cyan, tracking: "0.05em", sceneFrameOffset: 132, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 138, intensity: 0.88, direction: "center", impactColor: TECH_ACCENT.cyan, emitParticles: true } }],
    },
  },
  {
    id: 4,
    slug: "three_traits",
    startFrame: 617,
    durationFrames: 374,
    luminance: "accent",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "static",
    cameraImpulses: [{ frameOffset: 93, type: "punch_in", intensity: 0.54, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "measures 3 traits:", font: "human", size: 72, color: TECH_ACCENT.ice, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "PITCH & TONE", font: "monument", size: 106, color: TECH_ACCENT.deepNavy, highlightBoxColor: TECH_ACCENT.cyan, highlightTextColor: TECH_ACCENT.deepNavy, highlightFrameOffset: 90, sceneFrameOffset: 86, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 92, intensity: 0.9, direction: "center", impactColor: TECH_ACCENT.cyan } }],
      spans3: [{ text: "plus how fast you talk.", font: "prestige", size: 72, color: "#FFFFFF", sceneFrameOffset: 138, emphasisTier: "anchor" }],
    },
  },
  {
    id: 5,
    slug: "number_list",
    startFrame: 991,
    durationFrames: 197,
    luminance: "light",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "pan_lr",
    cameraImpulses: [{ frameOffset: 114, type: "punch_in", intensity: 0.52, durationFrames: 12 }],
    lines: {
      spans1: [{ text: "packed into a short", font: "human", size: 74, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "NUMBER LIST.", font: "monument", size: 108, color: TECH_ACCENT.navy, tracking: "0.05em", sceneFrameOffset: 104, emphasisTier: "peak" }],
    },
  },
  {
    id: 6,
    slug: "thousands_hours",
    startFrame: 1188,
    durationFrames: 332,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 92, type: "impact_jolt", intensity: 0.56, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "already studied", font: "prestige", size: 76, color: COLORS.darkText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
      spans2: [{ text: "1,000s OF HOURS", font: "monument", size: 96, color: TECH_ACCENT.cyan, tracking: "0.04em", sceneFrameOffset: 88, emphasisTier: "peak" }],
      spans3: [{ text: "of human speech.", font: "human", size: 70, color: COLORS.darkSecondary, sceneFrameOffset: 162, emphasisTier: "ambient" }],
    },
  },
  {
    id: 7,
    slug: "sheet_music",
    startFrame: 1520,
    durationFrames: 369,
    luminance: "light",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [{ frameOffset: 168, type: "punch_in", intensity: 0.52, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "new script = new", font: "human", size: 74, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "SHEET MUSIC.", font: "monument", size: 108, color: TECH_ACCENT.navy, tracking: "0.05em", sceneFrameOffset: 156, emphasisTier: "peak", underlineColor: TECH_ACCENT.navy, underlineFrameOffset: 168 }],
    },
    subBeats: [
      {
        startFrameOffset: 220,
        lines: {
          spans1: [{ text: "played on your", font: "human", size: 74, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
          spans2: [{ text: "INSTRUMENT.", font: "monument", size: 108, color: TECH_ACCENT.navy, tracking: "0.05em", sceneFrameOffset: 68, emphasisTier: "peak" }],
        },
      },
    ],
  },
  {
    id: 8,
    slug: "voicemail_risk",
    startFrame: 1889,
    durationFrames: 173,
    luminance: "dark",
    transitionOut: "floor_dive",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 81, type: "punch_in", intensity: 0.54, durationFrames: 12 }],
    lines: {
      spans1: [{ text: "a voicemail greeting is", font: "human", size: 72, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "ALL IT TAKES.", font: "monument", size: 108, color: TECH_ACCENT.crimson, tracking: "0.05em", sceneFrameOffset: 80, emphasisTier: "peak" }],
    },
  },
  {
    id: 9,
    slug: "call_back_seal",
    startFrame: 2062,
    durationFrames: 332,
    luminance: "accent",
    transitionOut: "resolving_fade",
    transitionDuration: 32,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 186, type: "impact_jolt", intensity: 0.58, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "familiar voice asks for cash?", font: "prestige", size: 68, color: TECH_ACCENT.ice, sceneFrameOffset: 0, emphasisTier: "anchor" }],
      spans2: [{ text: "CALL THEM BACK.", font: "monument", size: 96, color: TECH_ACCENT.deepNavy, highlightBoxColor: TECH_ACCENT.cyan, highlightTextColor: TECH_ACCENT.deepNavy, highlightFrameOffset: 184, sceneFrameOffset: 180, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 186, intensity: 0.88, direction: "center", impactColor: TECH_ACCENT.cyan } }],
    },
  },
];
