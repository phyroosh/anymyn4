import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 2598; // 43.30s @ 60 FPS (VO 42.66s + 0.64s tail)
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

// Luminance Pendulum: dark -> light -> accent -> light -> dark -> light -> accent -> dark
export const SCENES: SceneMeta[] = [
  {
    id: 1,
    slug: "bulk_trap_hook",
    startFrame: 0,
    durationFrames: 282,
    luminance: "dark",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 185, type: "impact_jolt", intensity: 0.56, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "giant family box =", font: "human", size: 74, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "MORE FOR LESS.", font: "monument", size: 102, color: FINANCE_ACCENT.emerald, tracking: "0.05em", sceneFrameOffset: 156, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 158, intensity: 0.88, direction: "down", impactColor: FINANCE_ACCENT.emerald, emitParticles: true } }],
    },
  },
  {
    id: 2,
    slug: "sneaky_habit",
    startFrame: 282,
    durationFrames: 406,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [{ frameOffset: 82, type: "impact_jolt", intensity: 0.65, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "yep, a sneaky", font: "human", size: 78, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "STORE TRICK.", font: "monument", size: 112, color: FINANCE_ACCENT.crimson, tracking: "0.06em", sceneFrameOffset: 64, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 66, intensity: 0.92, direction: "center", impactColor: FINANCE_ACCENT.crimson, emitParticles: true } }],
    },
    subBeats: [
      {
        startFrameOffset: 138,
        lines: {
          spans1: [{ text: "bigger box ≠", font: "prestige", size: 80, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "BETTER DEAL.", font: "monument", size: 108, color: FINANCE_ACCENT.crimson, tracking: "0.05em", sceneFrameOffset: 110, emphasisTier: "peak" }],
        },
      },
    ],
  },
  {
    id: 3,
    slug: "shelf_compare",
    startFrame: 688,
    durationFrames: 267,
    luminance: "accent",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 132, type: "punch_in", intensity: 0.48, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "on the shelf:", font: "human", size: 74, color: FINANCE_ACCENT.mintSoft, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "SMALL vs HUGE.", font: "monument", size: 102, color: "#FFFFFF", tracking: "0.05em", sceneFrameOffset: 132, emphasisTier: "peak", underlineColor: FINANCE_ACCENT.mintSoft, underlineFrameOffset: 140 }],
    },
  },
  {
    id: 4,
    slug: "two_small_win",
    startFrame: 955,
    durationFrames: 281,
    luminance: "light",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "pan_lr",
    cameraImpulses: [{ frameOffset: 64, type: "punch_in", intensity: 0.5, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "2 small boxes", font: "prestige", size: 78, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "anchor" }],
      spans2: [{ text: "COST LESS.", font: "monument", size: 116, color: "#FFFFFF", highlightBoxColor: FINANCE_ACCENT.emeraldDeep, highlightTextColor: "#FFFFFF", highlightFrameOffset: 66, sceneFrameOffset: 64, emphasisTier: "peak" }],
      spans3: [{ text: "more food inside.", font: "human", size: 70, color: FINANCE_ACCENT.emeraldDeep, sceneFrameOffset: 132, emphasisTier: "anchor" }],
    },
  },
  {
    id: 5,
    slug: "tiny_corner_clue",
    startFrame: 1236,
    durationFrames: 424,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 323, type: "punch_in", intensity: 0.55, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "big price distracts.", font: "human", size: 72, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "HOW THEY HIDE IT.", font: "monument", size: 96, color: COLORS.darkText, tracking: "0.04em", sceneFrameOffset: 30, emphasisTier: "anchor" }],
    },
    subBeats: [
      {
        startFrameOffset: 224,
        lines: {
          spans1: [{ text: "the real clue:", font: "prestige", size: 76, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
          spans2: [{ text: "TINY CORNER.", font: "monument", size: 112, color: FINANCE_ACCENT.emerald, tracking: "0.06em", sceneFrameOffset: 99, emphasisTier: "peak", underlineColor: FINANCE_ACCENT.emerald, underlineFrameOffset: 107 }],
        },
      },
    ],
  },
  {
    id: 6,
    slug: "price_per_ounce",
    startFrame: 1660,
    durationFrames: 252,
    luminance: "light",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [{ frameOffset: 80, type: "punch_in", intensity: 0.52, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "shows price for", font: "human", size: 74, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "1 OUNCE.", font: "monument", size: 128, color: "#FFFFFF", highlightBoxColor: FINANCE_ACCENT.emeraldDeep, highlightTextColor: "#FFFFFF", highlightFrameOffset: 82, sceneFrameOffset: 80, emphasisTier: "peak" }],
      spans3: [{ text: "never lies.", font: "prestige", size: 72, color: FINANCE_ACCENT.emeraldDeep, sceneFrameOffset: 168, emphasisTier: "anchor" }],
    },
  },
  {
    id: 7,
    slug: "shrink_box_catch",
    startFrame: 1912,
    durationFrames: 290,
    luminance: "accent",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 62, type: "impact_jolt", intensity: 0.58, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "even catches", font: "human", size: 72, color: FINANCE_ACCENT.mintSoft, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "SHRINKING BOX.", font: "monument", size: 98, color: FINANCE_ACCENT.emeraldDeep, highlightBoxColor: FINANCE_ACCENT.mintSoft, highlightTextColor: FINANCE_ACCENT.emeraldDeep, highlightFrameOffset: 64, sceneFrameOffset: 62, emphasisTier: "peak" }],
      spans3: [{ text: "same price, less food.", font: "prestige", size: 68, color: "#FFFFFF", sceneFrameOffset: 147, emphasisTier: "anchor" }],
    },
  },
  {
    id: 8,
    slug: "corner_first_seal",
    startFrame: 2202,
    durationFrames: 396,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 34,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 151, type: "punch_in", intensity: 0.56, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "skip big-box hype.", font: "human", size: 74, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "EYES DOWN.", font: "monument", size: 118, color: FINANCE_ACCENT.emerald, tracking: "0.06em", sceneFrameOffset: 107, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 109, intensity: 0.88, direction: "down", impactColor: FINANCE_ACCENT.emerald, emitParticles: true } }],
      spans3: [{ text: "corner sticker first.", font: "prestige", size: 72, color: COLORS.darkText, sceneFrameOffset: 172, emphasisTier: "anchor" }],
    },
  },
];
