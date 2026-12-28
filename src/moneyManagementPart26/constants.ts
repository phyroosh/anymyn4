import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 2238; // 37.30s @ 60 FPS (VO 36.67s + 0.63s tail)
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

export const FINANCE_BRAND_THEME: BrandTheme = {
  accentBg: "#085B3A",
  accentText: "#FFFFFF",
  accentSecondary: "#C8E6D9",
  accentVignette: "#042F1E",
};

export const FINANCE_ACCENT = {
  emeraldDeep: "#085B3A",
  emeraldDark: "#042F1E",
  emerald: "#22A06B",
  mintSoft: "#C8E6D9",
  crimson: "#D32F2F",
} as const;

// Luminance Pendulum: dark -> light -> accent -> light -> dark -> light -> dark
export const SCENES: SceneMeta[] = [
  {
    id: 1,
    slug: "warranty_hook",
    startFrame: 0,
    durationFrames: 278,
    luminance: "dark",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 230, type: "impact_jolt", intensity: 0.56, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "extended warranty =", font: "human", size: 72, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "BAD DEAL.", font: "monument", size: 118, color: FINANCE_ACCENT.crimson, tracking: "0.06em", sceneFrameOffset: 218, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 220, intensity: 0.9, direction: "down", impactColor: FINANCE_ACCENT.crimson, emitParticles: true } }],
    },
  },
  {
    id: 2,
    slug: "store_profit_card",
    startFrame: 278,
    durationFrames: 200,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [{ frameOffset: 106, type: "impact_jolt", intensity: 0.6, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "stores love selling", font: "human", size: 76, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "THAT CARD.", font: "monument", size: 114, color: FINANCE_ACCENT.crimson, tracking: "0.05em", sceneFrameOffset: 95, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 97, intensity: 0.88, direction: "center", impactColor: FINANCE_ACCENT.crimson, emitParticles: true } }],
    },
  },
  {
    id: 3,
    slug: "margin_split",
    startFrame: 478,
    durationFrames: 220,
    luminance: "accent",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 21, type: "punch_in", intensity: 0.5, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "over half goes to", font: "human", size: 72, color: FINANCE_ACCENT.mintSoft, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "STORE PROFIT.", font: "monument", size: 102, color: "#FFFFFF", tracking: "0.05em", sceneFrameOffset: 21, emphasisTier: "peak", underlineColor: FINANCE_ACCENT.mintSoft, underlineFrameOffset: 30 }],
      spans3: [{ text: "straight in their pocket.", font: "prestige", size: 66, color: FINANCE_ACCENT.mintSoft, sceneFrameOffset: 138, emphasisTier: "anchor" }],
    },
  },
  {
    id: 4,
    slug: "overlap_trap",
    startFrame: 698,
    durationFrames: 489,
    luminance: "light",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "pan_lr",
    cameraImpulses: [{ frameOffset: 350, type: "impact_jolt", intensity: 0.58, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "and here's the", font: "human", size: 76, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "SNEAKY PART.", font: "monument", size: 104, color: FINANCE_ACCENT.crimson, tracking: "0.05em", sceneFrameOffset: 30, emphasisTier: "anchor" }],
    },
    subBeats: [
      {
        startFrameOffset: 94,
        lines: {
          spans1: [{ text: "year 1 is already free.", font: "prestige", size: 70, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "PAYING TWICE.", font: "monument", size: 106, color: "#FFFFFF", highlightBoxColor: FINANCE_ACCENT.crimson, highlightTextColor: "#FFFFFF", highlightFrameOffset: 256, sceneFrameOffset: 242, emphasisTier: "peak" }],
        },
      },
    ],
  },
  {
    id: 5,
    slug: "repair_jar",
    startFrame: 1187,
    durationFrames: 435,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 367, type: "punch_in", intensity: 0.55, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "skip the store plan.", font: "human", size: 72, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "TRY THIS MOVE.", font: "monument", size: 100, color: COLORS.darkText, tracking: "0.05em", sceneFrameOffset: 42, emphasisTier: "anchor" }],
    },
    subBeats: [
      {
        startFrameOffset: 277,
        lines: {
          spans1: [{ text: "drop that cash in a", font: "prestige", size: 72, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
          spans2: [{ text: "REPAIR JAR.", font: "monument", size: 114, color: FINANCE_ACCENT.emerald, tracking: "0.06em", sceneFrameOffset: 90, emphasisTier: "peak", underlineColor: FINANCE_ACCENT.emerald, underlineFrameOffset: 98 }],
        },
      },
    ],
  },
  {
    id: 6,
    slug: "self_insure_win",
    startFrame: 1622,
    durationFrames: 461,
    luminance: "light",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [{ frameOffset: 273, type: "punch_in", intensity: 0.52, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "most things never", font: "human", size: 74, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "BREAK IN TIME.", font: "monument", size: 100, color: FINANCE_ACCENT.emeraldDeep, tracking: "0.05em", sceneFrameOffset: 66, emphasisTier: "anchor" }],
    },
    subBeats: [
      {
        startFrameOffset: 171,
        lines: {
          spans1: [{ text: "your jar covers fixes.", font: "prestige", size: 72, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "YOU KEEP IT.", font: "monument", size: 114, color: "#FFFFFF", highlightBoxColor: FINANCE_ACCENT.emeraldDeep, highlightTextColor: "#FFFFFF", highlightFrameOffset: 192, sceneFrameOffset: 190, emphasisTier: "peak" }],
        },
      },
    ],
  },
  {
    id: 7,
    slug: "keep_cash_seal",
    startFrame: 2083,
    durationFrames: 155,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 30,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 34, type: "punch_in", intensity: 0.5, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "keep warranty cash", font: "human", size: 72, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "YOUR POCKET.", font: "monument", size: 108, color: FINANCE_ACCENT.emerald, tracking: "0.05em", sceneFrameOffset: 62, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 64, intensity: 0.85, direction: "down", impactColor: FINANCE_ACCENT.emerald, emitParticles: true } }],
    },
  },
];
