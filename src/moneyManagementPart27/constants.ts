import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 2394; // 39.90s @ 60 FPS (VO = 39.38s + 0.52s tail)
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

export const FINANCE_BRAND_THEME: BrandTheme = {
  accentBg: "#085B3A",
  accentText: "#FFFFFF",
  accentSecondary: "#C8E6D9",
  accentVignette: "#043824",
};

export const MM27_COLORS = {
  emeraldDeep: "#085B3A",
  emerald: "#22A06B",
  mint: "#6EE7B7",
  gold: "#FDE68A",
  crimson: "#EF4444",
} as const;

// Luminance Pendulum: dark -> light -> accent -> light -> dark -> light -> dark
export const SCENES: SceneMeta[] = [
  {
    id: 1,
    slug: "zero_loan_hook",
    startFrame: 0,
    durationFrames: 201,
    luminance: "dark",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 132, type: "impact_jolt", intensity: 0.58, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "a 0% loan quietly costs", font: "human", size: 68, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "$3,000 EXTRA.", font: "monument", size: 104, color: MM27_COLORS.crimson, tracking: "0.04em", sceneFrameOffset: 132, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 134, intensity: 0.9, direction: "down", impactColor: MM27_COLORS.crimson, emitParticles: true } }],
    },
  },
  {
    id: 2,
    slug: "dealer_sticker",
    startFrame: 201,
    durationFrames: 452,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [{ frameOffset: 179, type: "punch_in", intensity: 0.48, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "picture a", font: "human", size: 70, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "$30,000 CAR.", font: "monument", size: 108, color: MM27_COLORS.emeraldDeep, tracking: "0.04em", sceneFrameOffset: 33, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 245,
        lines: {
          spans1: [{ text: "sounds free, right?", font: "prestige", size: 74, color: COLORS.lightText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "CHECK FINE PRINT.", font: "monument", size: 96, color: MM27_COLORS.emeraldDeep, tracking: "0.04em", sceneFrameOffset: 102, emphasisTier: "peak", underlineColor: MM27_COLORS.emeraldDeep, underlineFrameOffset: 112 }],
        },
      },
    ],
  },
  {
    id: 3,
    slug: "lost_rebate",
    startFrame: 653,
    durationFrames: 218,
    luminance: "accent",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "static",
    cameraImpulses: [{ frameOffset: 128, type: "impact_jolt", intensity: 0.62, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "you often give up a", font: "human", size: 70, color: "#C8E6D9", sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "$3K DISCOUNT.", font: "monument", size: 104, color: "#043824", highlightBoxColor: MM27_COLORS.gold, highlightTextColor: "#043824", highlightFrameOffset: 130, sceneFrameOffset: 128, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 130, intensity: 0.9, direction: "center", impactColor: MM27_COLORS.gold } }],
    },
  },
  {
    id: 4,
    slug: "real_cash_price",
    startFrame: 871,
    durationFrames: 425,
    luminance: "light",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "pan_lr",
    cameraImpulses: [{ frameOffset: 93, type: "punch_in", intensity: 0.52, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "the real cash price was", font: "human", size: 70, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "$27,000.", font: "monument", size: 122, color: MM27_COLORS.emeraldDeep, tracking: "0.04em", sceneFrameOffset: 93, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 170,
        lines: {
          spans1: [{ text: "that extra cash is", font: "prestige", size: 72, color: COLORS.lightText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "HIDDEN INTEREST.", font: "monument", size: 96, color: MM27_COLORS.crimson, tracking: "0.04em", sceneFrameOffset: 118, emphasisTier: "peak" }],
        },
      },
    ],
  },
  {
    id: 5,
    slug: "hidden_apr_math",
    startFrame: 1296,
    durationFrames: 307,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 169, type: "impact_jolt", intensity: 0.64, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "across 60 months that's", font: "authority", size: 68, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "4.23% APR.", font: "monument", size: 112, color: MM27_COLORS.crimson, tracking: "0.05em", sceneFrameOffset: 169, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 171, intensity: 0.92, direction: "down", impactColor: MM27_COLORS.crimson, emitParticles: true } }],
    },
  },
  {
    id: 6,
    slug: "smart_comparison",
    startFrame: 1603,
    durationFrames: 269,
    luminance: "light",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "pan_rl",
    cameraImpulses: [{ frameOffset: 180, type: "punch_in", intensity: 0.5, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "take the rebate + bank loan", font: "human", size: 64, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "SAVE $891.", font: "monument", size: 118, color: MM27_COLORS.emeraldDeep, tracking: "0.05em", sceneFrameOffset: 143, emphasisTier: "peak", underlineColor: MM27_COLORS.emerald, underlineFrameOffset: 152 }],
    },
  },
  {
    id: 7,
    slug: "cash_price_seal",
    startFrame: 1872,
    durationFrames: 522,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 36,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 380, type: "punch_in", intensity: 0.52, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "next time ask this:", font: "prestige", size: 72, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "anchor" }],
      spans2: [{ text: "CASH PRICE?", font: "monument", size: 114, color: MM27_COLORS.mint, tracking: "0.05em", sceneFrameOffset: 236, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 346,
        lines: {
          spans1: [{ text: "compare both totals", font: "human", size: 72, color: COLORS.darkText, sceneFrameOffset: 0, emphasisTier: "ambient" }],
          spans2: [{ text: "SMALLER BILL.", font: "monument", size: 108, color: MM27_COLORS.mint, tracking: "0.05em", sceneFrameOffset: 90, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 92, intensity: 0.88, direction: "center", impactColor: MM27_COLORS.mint, emitParticles: true } }],
        },
      },
    ],
  },
];
