import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 2238; // 37.30s @ 60 FPS (VO = 36.67s + 0.63s tail)
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

export const BIZ_BRAND_THEME: BrandTheme = {
  accentBg: "#7C2D12",
  accentText: "#FFFFFF",
  accentSecondary: "#FDE68A",
  accentVignette: "#431407",
};

export const BIZ_ACCENT = {
  burntOrange: "#7C2D12",
  espresso: "#431407",
  amber: "#F59E0B",
  gold: "#FDE68A",
  cream: "#FEF3C7",
  slate: "#374151",
} as const;

export const SCENES: SceneMeta[] = [
  {
    id: 1,
    slug: "cashback_hook",
    startFrame: 0,
    durationFrames: 324,
    luminance: "dark",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 65, type: "punch_in", intensity: 0.52, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "banks don't give", font: "human", size: 74, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "FREE CASH BACK", font: "monument", size: 98, color: BIZ_ACCENT.amber, tracking: "0.04em", sceneFrameOffset: 65, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 79, intensity: 0.86, direction: "down", impactColor: BIZ_ACCENT.amber, emitParticles: true } }],
    },
    subBeats: [
      {
        startFrameOffset: 200,
        lines: {
          spans1: [{ text: "somebody else", font: "prestige", size: 74, color: COLORS.darkText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "PICKS UP THE TAB.", font: "monument", size: 94, color: BIZ_ACCENT.gold, tracking: "0.04em", sceneFrameOffset: 56, emphasisTier: "peak" }],
        },
      },
    ],
  },
  {
    id: 2,
    slug: "hundred_tap",
    startFrame: 324,
    durationFrames: 288,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 10,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [{ frameOffset: 120, type: "punch_in", intensity: 0.48, durationFrames: 12 }],
    lines: {
      spans1: [{ text: "tap your card for", font: "human", size: 72, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "$100 AT CHECKOUT", font: "monument", size: 94, color: BIZ_ACCENT.burntOrange, tracking: "0.04em", sceneFrameOffset: 120, emphasisTier: "peak", underlineColor: BIZ_ACCENT.amber, underlineFrameOffset: 150 }],
    },
  },
  {
    id: 3,
    slug: "swipe_fee_slice",
    startFrame: 612,
    durationFrames: 254,
    luminance: "dark",
    transitionOut: "floor_dive",
    transitionDuration: 10,
    cameraMotion: "pan_lr",
    cameraImpulses: [{ frameOffset: 114, type: "impact_jolt", intensity: 0.56, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "bank quietly slices off", font: "authority", size: 68, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "$2 TO $3 PER SWIPE", font: "monument", size: 90, color: BIZ_ACCENT.amber, tracking: "0.04em", sceneFrameOffset: 114, emphasisTier: "peak" }],
    },
  },
  {
    id: 4,
    slug: "where_money_goes",
    startFrame: 866,
    durationFrames: 312,
    luminance: "accent",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "static",
    cameraImpulses: [{ frameOffset: 142, type: "impact_jolt", intensity: 0.62, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "store bakes fees into", font: "human", size: 72, color: BIZ_ACCENT.gold, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "SHELF PRICES.", font: "monument", size: 108, color: BIZ_ACCENT.espresso, highlightBoxColor: BIZ_ACCENT.gold, highlightTextColor: BIZ_ACCENT.espresso, highlightFrameOffset: 142, sceneFrameOffset: 142, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 142, intensity: 0.9, direction: "center", impactColor: BIZ_ACCENT.gold } }],
    },
  },
  {
    id: 5,
    slug: "cash_shoppers_pay",
    startFrame: 1178,
    durationFrames: 212,
    luminance: "light",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "float_rise",
    cameraImpulses: [{ frameOffset: 24, type: "punch_in", intensity: 0.46, durationFrames: 12 }],
    lines: {
      spans1: [{ text: "so cash shoppers help", font: "prestige", size: 72, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "PAY FOR POINTS.", font: "monument", size: 100, color: BIZ_ACCENT.burntOrange, tracking: "0.04em", sceneFrameOffset: 99, emphasisTier: "peak" }],
    },
  },
  {
    id: 6,
    slug: "second_piggy_bank",
    startFrame: 1390,
    durationFrames: 110,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 49, type: "punch_in", intensity: 0.5, durationFrames: 12 }],
    lines: {
      spans1: [{ text: "plus a second", font: "human", size: 72, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "PIGGY BANK.", font: "monument", size: 112, color: BIZ_ACCENT.gold, tracking: "0.05em", sceneFrameOffset: 49, emphasisTier: "peak" }],
    },
  },
  {
    id: 7,
    slug: "steep_interest",
    startFrame: 1500,
    durationFrames: 246,
    luminance: "accent",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "static",
    cameraImpulses: [{ frameOffset: 101, type: "impact_jolt", intensity: 0.65, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "carried balances pay", font: "authority", size: 68, color: "#FFFFFF", sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "STEEP INTEREST.", font: "monument", size: 102, color: BIZ_ACCENT.espresso, highlightBoxColor: BIZ_ACCENT.gold, highlightTextColor: BIZ_ACCENT.espresso, highlightFrameOffset: 101, sceneFrameOffset: 101, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 101, intensity: 0.9, direction: "center", impactColor: BIZ_ACCENT.gold, emitParticles: true } }],
    },
  },
  {
    id: 8,
    slug: "funds_rewards",
    startFrame: 1746,
    durationFrames: 308,
    luminance: "light",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "pan_rl",
    cameraImpulses: [{ frameOffset: 214, type: "punch_in", intensity: 0.48, durationFrames: 12 }],
    lines: {
      spans1: [{ text: "fees + interest fund", font: "human", size: 70, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "FLIGHTS & CASH.", font: "monument", size: 102, color: BIZ_ACCENT.burntOrange, tracking: "0.05em", sceneFrameOffset: 214, emphasisTier: "peak" }],
    },
  },
  {
    id: 9,
    slug: "never_free_seal",
    startFrame: 2054,
    durationFrames: 184,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 34,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 105, type: "punch_in", intensity: 0.58, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "rewards are real — just", font: "prestige", size: 70, color: COLORS.darkText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
      spans2: [{ text: "NEVER FREE.", font: "monument", size: 118, color: BIZ_ACCENT.gold, tracking: "0.06em", sceneFrameOffset: 105, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 105, intensity: 0.88, direction: "center", impactColor: BIZ_ACCENT.gold, emitParticles: true } }],
    },
  },
];
