import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 2389; // 39.82s @ 60 FPS (VO = 39.32s + 0.50s tail)
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

export const BIZ_BRAND_THEME: BrandTheme = {
  accentBg: "#881337",
  accentText: "#FFFFFF",
  accentSecondary: "#FFE4E6",
  accentVignette: "#4C0519",
};

export const BIZ_ACCENT = {
  burgundy: "#881337",
  rose: "#FB7185",
  blush: "#FFE4E6",
  gold: "#FDE68A",
  mint: "#34D399",
} as const;

export const SCENES: SceneMeta[] = [
  {
    id: 1,
    slug: "dealer_hook",
    startFrame: 0,
    durationFrames: 315,
    luminance: "dark",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 265, type: "impact_jolt", intensity: 0.6, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "dealers don't profit most", font: "human", size: 68, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "SELLING CARS", font: "monument", size: 108, color: BIZ_ACCENT.gold, tracking: "0.04em", sceneFrameOffset: 118, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 208,
        lines: {
          spans1: [{ text: "they make it on your", font: "prestige", size: 74, color: COLORS.darkText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "CAR LOAN.", font: "monument", size: 122, color: BIZ_ACCENT.rose, tracking: "0.04em", sceneFrameOffset: 50, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 52, intensity: 0.92, direction: "down", impactColor: BIZ_ACCENT.rose, emitParticles: true } }],
        },
      },
    ],
  },
  {
    id: 2,
    slug: "lemonade_straw",
    startFrame: 315,
    durationFrames: 291,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [{ frameOffset: 187, type: "punch_in", intensity: 0.54, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "pennies on the cup", font: "human", size: 74, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "LEMONADE STAND", font: "monument", size: 98, color: BIZ_ACCENT.burgundy, tracking: "0.04em", sceneFrameOffset: 63, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 175,
        lines: {
          spans1: [{ text: "big bucks renting you", font: "prestige", size: 72, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "THE STRAW.", font: "monument", size: 118, color: BIZ_ACCENT.burgundy, tracking: "0.05em", sceneFrameOffset: 80, emphasisTier: "peak", underlineColor: BIZ_ACCENT.burgundy, underlineFrameOffset: 90 }],
        },
      },
    ],
  },
  {
    id: 3,
    slug: "windshield_bait",
    startFrame: 606,
    durationFrames: 253,
    luminance: "dark",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 133, type: "punch_in", intensity: 0.5, durationFrames: 12 }],
    lines: {
      spans1: [{ text: "the sticker price stays", font: "authority", size: 68, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "TIGHT LOW.", font: "monument", size: 116, color: BIZ_ACCENT.mint, tracking: "0.05em", sceneFrameOffset: 133, emphasisTier: "peak" }],
    },
  },
  {
    id: 4,
    slug: "back_office",
    startFrame: 859,
    durationFrames: 162,
    luminance: "accent",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "static",
    cameraImpulses: [{ frameOffset: 76, type: "impact_jolt", intensity: 0.56, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "then you walk into", font: "human", size: 74, color: BIZ_ACCENT.blush, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "BACK OFFICE.", font: "monument", size: 108, color: BIZ_ACCENT.gold, tracking: "0.04em", sceneFrameOffset: 76, emphasisTier: "peak" }],
    },
  },
  {
    id: 5,
    slug: "bank_rate",
    startFrame: 1021,
    durationFrames: 244,
    luminance: "light",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "float_rise",
    cameraImpulses: [{ frameOffset: 90, type: "punch_in", intensity: 0.52, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "bank says yes to", font: "human", size: 76, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "6% APR.", font: "monument", size: 122, color: BIZ_ACCENT.burgundy, tracking: "0.05em", sceneFrameOffset: 90, emphasisTier: "peak" }],
    },
  },
  {
    id: 6,
    slug: "dealer_markup",
    startFrame: 1265,
    durationFrames: 204,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "pan_lr",
    cameraImpulses: [{ frameOffset: 121, type: "impact_jolt", intensity: 0.62, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "the desk writes down", font: "prestige", size: 74, color: COLORS.darkText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
      spans2: [{ text: "8% INSTEAD.", font: "monument", size: 112, color: BIZ_ACCENT.rose, tracking: "0.04em", sceneFrameOffset: 121, emphasisTier: "peak" }],
    },
  },
  {
    id: 7,
    slug: "tiny_bump",
    startFrame: 1469,
    durationFrames: 242,
    luminance: "accent",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "pan_rl",
    cameraImpulses: [{ frameOffset: 156, type: "punch_in", intensity: 0.52, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "sounds tiny — just a", font: "human", size: 72, color: BIZ_ACCENT.blush, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "SMALL BUMP.", font: "monument", size: 112, color: BIZ_ACCENT.gold, tracking: "0.05em", sceneFrameOffset: 156, emphasisTier: "peak" }],
    },
  },
  {
    id: 8,
    slug: "seventeen_hundred",
    startFrame: 1711,
    durationFrames: 280,
    luminance: "light",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 125, type: "impact_jolt", intensity: 0.68, durationFrames: 18 }],
    lines: {
      spans1: [{ text: "over five years you pay", font: "human", size: 70, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "+$1,700.", font: "monument", size: 128, color: BIZ_ACCENT.burgundy, highlightBoxColor: BIZ_ACCENT.gold, highlightTextColor: BIZ_ACCENT.burgundy, highlightFrameOffset: 125, sceneFrameOffset: 125, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 127, intensity: 0.94, direction: "center", impactColor: BIZ_ACCENT.gold, emitParticles: true } }],
    },
  },
  {
    id: 9,
    slug: "bring_own_loan",
    startFrame: 1991,
    durationFrames: 398,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 36,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 294, type: "impact_jolt", intensity: 0.58, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "the dealer pockets a", font: "human", size: 72, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "BIG SLICE.", font: "monument", size: 118, color: BIZ_ACCENT.rose, tracking: "0.05em", sceneFrameOffset: 72, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 160,
        lines: {
          spans1: [{ text: "next time you buy, bring", font: "prestige", size: 68, color: COLORS.darkText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "YOUR OWN LOAN.", font: "monument", size: 102, color: BIZ_ACCENT.mint, tracking: "0.04em", sceneFrameOffset: 112, emphasisTier: "peak" }],
        },
      },
    ],
  },
];
