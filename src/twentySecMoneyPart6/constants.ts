import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 1350; // 22.50s @ 60 FPS (VO = 22.02s + 0.48s tail)
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

export const FINANCE_BRAND_THEME: BrandTheme = {
  accentBg: "#085B3A",
  accentText: "#FFFFFF",
  accentSecondary: "#C8E6D9",
  accentVignette: "#043824",
};

export const TSM6_COLORS = {
  emeraldDeep: "#085B3A",
  emerald: "#22A06B",
  mint: "#6EE7B7",
  gold: "#FDE68A",
} as const;

// Luminance Pendulum: dark -> light -> accent -> light -> dark -> light
export const SCENES: SceneMeta[] = [
  {
    id: 1,
    slug: "double_hook",
    startFrame: 0,
    durationFrames: 170,
    luminance: "dark",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 60, type: "punch_in", intensity: 0.56, durationFrames: 12 }],
    lines: {
      spans1: [{ text: "when does your money", font: "human", size: 70, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "DOUBLE 2X?", font: "monument", size: 118, color: TSM6_COLORS.gold, tracking: "0.05em", sceneFrameOffset: 58, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 60, intensity: 0.9, direction: "down", impactColor: TSM6_COLORS.gold, emitParticles: true } }],
    },
  },
  {
    id: 2,
    slug: "rule_72_formula",
    startFrame: 170,
    durationFrames: 175,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 10,
    cameraMotion: "static",
    cameraImpulses: [{ frameOffset: 39, type: "impact_jolt", intensity: 0.58, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "divide this number by rate:", font: "authority", size: 64, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "72 ÷ RATE.", font: "monument", size: 116, color: TSM6_COLORS.emeraldDeep, tracking: "0.04em", sceneFrameOffset: 39, emphasisTier: "peak", underlineColor: TSM6_COLORS.emerald, underlineFrameOffset: 48 }],
    },
  },
  {
    id: 3,
    slug: "eight_percent_proof",
    startFrame: 345,
    durationFrames: 372,
    luminance: "accent",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 194, type: "impact_jolt", intensity: 0.64, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "at 8% a year", font: "prestige", size: 76, color: "#C8E6D9", sceneFrameOffset: 0, emphasisTier: "anchor" }],
      spans2: [{ text: "9 YEARS FLAT.", font: "monument", size: 108, color: "#043824", highlightBoxColor: TSM6_COLORS.gold, highlightTextColor: "#043824", highlightFrameOffset: 194, sceneFrameOffset: 190, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 194, intensity: 0.92, direction: "center", impactColor: TSM6_COLORS.gold } }],
    },
  },
  {
    id: 4,
    slug: "six_percent_proof",
    startFrame: 717,
    durationFrames: 170,
    luminance: "light",
    transitionOut: "floor_dive",
    transitionDuration: 10,
    cameraMotion: "pan_lr",
    cameraImpulses: [{ frameOffset: 130, type: "punch_in", intensity: 0.52, durationFrames: 12 }],
    lines: {
      spans1: [{ text: "earn 6% instead?", font: "human", size: 74, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "12 YEARS.", font: "monument", size: 122, color: TSM6_COLORS.emeraldDeep, tracking: "0.05em", sceneFrameOffset: 112, emphasisTier: "peak" }],
    },
  },
  {
    id: 5,
    slug: "twelve_percent_proof",
    startFrame: 887,
    durationFrames: 153,
    luminance: "dark",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 117, type: "impact_jolt", intensity: 0.62, durationFrames: 12 }],
    lines: {
      spans1: [{ text: "earn a wild 12%?", font: "human", size: 74, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "JUST 6 YRS.", font: "monument", size: 116, color: TSM6_COLORS.gold, tracking: "0.05em", sceneFrameOffset: 88, emphasisTier: "peak" }],
    },
  },
  {
    id: 6,
    slug: "rule_72_seal",
    startFrame: 1040,
    durationFrames: 310,
    luminance: "light",
    transitionOut: "resolving_fade",
    transitionDuration: 30,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [{ frameOffset: 113, type: "punch_in", intensity: 0.48, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "no fancy app needed", font: "prestige", size: 70, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "anchor" }],
      spans2: [{ text: "RULE OF 72.", font: "monument", size: 118, color: TSM6_COLORS.emeraldDeep, tracking: "0.05em", sceneFrameOffset: 94, emphasisTier: "peak" }],
    },
  },
];
