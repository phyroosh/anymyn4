import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 1620; // 27.00s @ 60 FPS (VO = 26.54s + 0.46s tail)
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
    slug: "delete_hook",
    startFrame: 0,
    durationFrames: 135,
    luminance: "dark",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 60, type: "impact_jolt", intensity: 0.62, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "deleting a file never", font: "human", size: 72, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "ERASES IT.", font: "monument", size: 118, color: TECH_ACCENT.coral, tracking: "0.04em", sceneFrameOffset: 54, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 60, intensity: 0.9, direction: "down", impactColor: TECH_ACCENT.coral, emitParticles: true } }],
    },
  },
  {
    id: 2,
    slug: "big_book_toc",
    startFrame: 135,
    durationFrames: 92,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 10,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [{ frameOffset: 44, type: "punch_in", intensity: 0.48, durationFrames: 12 }],
    lines: {
      spans1: [{ text: "picture one giant", font: "human", size: 76, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "BIG BOOK.", font: "monument", size: 122, color: TECH_ACCENT.indigo, tracking: "0.05em", sceneFrameOffset: 44, emphasisTier: "peak" }],
    },
  },
  {
    id: 3,
    slug: "rips_one_line",
    startFrame: 227,
    durationFrames: 245,
    luminance: "dark",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 116, type: "impact_jolt", intensity: 0.58, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "delete rips one line from", font: "authority", size: 68, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "THE CONTENTS.", font: "monument", size: 108, color: TECH_ACCENT.amber, tracking: "0.04em", sceneFrameOffset: 179, emphasisTier: "peak" }],
    },
  },
  {
    id: 4,
    slug: "pages_stay",
    startFrame: 472,
    durationFrames: 158,
    luminance: "accent",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "static",
    cameraImpulses: [{ frameOffset: 44, type: "punch_in", intensity: 0.56, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "the pages stay", font: "human", size: 74, color: TECH_ACCENT.paleIndigo, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "RIGHT INSIDE.", font: "monument", size: 112, color: TECH_ACCENT.indigo, highlightBoxColor: TECH_ACCENT.amber, highlightTextColor: TECH_ACCENT.indigo, highlightFrameOffset: 46, sceneFrameOffset: 44, emphasisTier: "peak" }],
    },
  },
  {
    id: 5,
    slug: "marked_free",
    startFrame: 630,
    durationFrames: 189,
    luminance: "light",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "float_rise",
    cameraImpulses: [{ frameOffset: 118, type: "punch_in", intensity: 0.52, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "your phone marks it as", font: "human", size: 70, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "FREE SPACE.", font: "monument", size: 116, color: TECH_ACCENT.indigo, tracking: "0.04em", sceneFrameOffset: 118, emphasisTier: "peak", underlineColor: TECH_ACCENT.indigo, underlineFrameOffset: 126 }],
    },
  },
  {
    id: 6,
    slug: "older_drives",
    startFrame: 819,
    durationFrames: 250,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "pan_lr",
    cameraImpulses: [{ frameOffset: 155, type: "punch_in", intensity: 0.54, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "older drives wait until", font: "human", size: 70, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "OVERWRITTEN.", font: "monument", size: 108, color: TECH_ACCENT.cyan, tracking: "0.04em", sceneFrameOffset: 155, emphasisTier: "peak" }],
    },
  },
  {
    id: 7,
    slug: "ssd_trim",
    startFrame: 1069,
    durationFrames: 267,
    luminance: "light",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "pan_rl",
    cameraImpulses: [{ frameOffset: 125, type: "punch_in", intensity: 0.54, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "modern flash drives use", font: "prestige", size: 72, color: COLORS.lightText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
      spans2: [{ text: "SSD TRIM.", font: "monument", size: 118, color: TECH_ACCENT.indigo, tracking: "0.05em", sceneFrameOffset: 125, emphasisTier: "peak" }],
    },
  },
  {
    id: 8,
    slug: "hides_path_seal",
    startFrame: 1336,
    durationFrames: 284,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 32,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 176, type: "impact_jolt", intensity: 0.65, durationFrames: 18 }],
    lines: {
      spans1: [{ text: "so delete only", font: "human", size: 76, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "HIDES THE PATH.", font: "monument", size: 104, color: TECH_ACCENT.cyan, tracking: "0.04em", sceneFrameOffset: 60, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 142,
        lines: {
          spans1: [{ text: "doesn't wipe the page", font: "prestige", size: 72, color: COLORS.darkText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "RIGHT AWAY.", font: "monument", size: 116, color: TECH_ACCENT.cyan, tracking: "0.05em", sceneFrameOffset: 34, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 77, intensity: 0.92, direction: "center", impactColor: TECH_ACCENT.cyan, emitParticles: true } }],
        },
      },
    ],
  },
];
