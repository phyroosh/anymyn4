import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 1752; // 29.20s @ 60 FPS (VO = 28.67s + 0.53s tail)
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
  warmInk: "#291408",
  cream: "#FEF3C7",
  slate: "#374151",
} as const;

export const SCENES: SceneMeta[] = [
  {
    id: 1,
    slug: "shipping_trap_hook",
    startFrame: 0,
    durationFrames: 276,
    luminance: "dark",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 31, type: "punch_in", intensity: 0.55, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "you just spent", font: "human", size: 74, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "+$15 EXTRA", font: "monument", size: 118, color: BIZ_ACCENT.amber, tracking: "0.05em", sceneFrameOffset: 24, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 31, intensity: 0.88, direction: "down", impactColor: BIZ_ACCENT.amber, emitParticles: true } }],
    },
    subBeats: [
      {
        startFrameOffset: 145,
        lines: {
          spans1: [{ text: "just to skip a", font: "prestige", size: 78, color: COLORS.darkText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "$6 FEE.", font: "monument", size: 128, color: BIZ_ACCENT.gold, tracking: "0.06em", sceneFrameOffset: 30, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 32, intensity: 0.86, direction: "center", impactColor: BIZ_ACCENT.gold } }],
        },
      },
    ],
  },
  {
    id: 2,
    slug: "twenty_dollar_mug",
    startFrame: 276,
    durationFrames: 124,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 10,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [{ frameOffset: 43, type: "punch_in", intensity: 0.48, durationFrames: 12 }],
    lines: {
      spans1: [{ text: "in your cart:", font: "human", size: 74, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "$20 MUG.", font: "monument", size: 120, color: BIZ_ACCENT.burntOrange, tracking: "0.05em", sceneFrameOffset: 32, emphasisTier: "peak", underlineColor: BIZ_ACCENT.amber, underlineFrameOffset: 46 }],
    },
  },
  {
    id: 3,
    slug: "box_and_truck",
    startFrame: 400,
    durationFrames: 160,
    luminance: "dark",
    transitionOut: "floor_dive",
    transitionDuration: 10,
    cameraMotion: "pan_lr",
    cameraImpulses: [{ frameOffset: 68, type: "punch_in", intensity: 0.45, durationFrames: 12 }],
    lines: {
      spans1: [{ text: "the store pays for", font: "authority", size: 68, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "BOX + TRUCK.", font: "monument", size: 108, color: BIZ_ACCENT.gold, tracking: "0.05em", sceneFrameOffset: 60, emphasisTier: "peak" }],
    },
  },
  {
    id: 4,
    slug: "thirty_five_goal",
    startFrame: 560,
    durationFrames: 212,
    luminance: "accent",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "static",
    cameraImpulses: [{ frameOffset: 52, type: "impact_jolt", intensity: 0.65, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "so it sets a", font: "human", size: 76, color: BIZ_ACCENT.gold, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "$35 GOAL", font: "monument", size: 136, color: BIZ_ACCENT.espresso, highlightBoxColor: BIZ_ACCENT.gold, highlightTextColor: BIZ_ACCENT.espresso, highlightFrameOffset: 50, sceneFrameOffset: 48, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 52, intensity: 0.9, direction: "center", impactColor: BIZ_ACCENT.gold } }],
      spans3: [{ text: "to unlock free shipping.", font: "prestige", size: 70, color: "#FFFFFF", sceneFrameOffset: 112, emphasisTier: "anchor" }],
    },
  },
  {
    id: 5,
    slug: "candle_add_on",
    startFrame: 772,
    durationFrames: 280,
    luminance: "light",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "float_rise",
    cameraImpulses: [{ frameOffset: 152, type: "punch_in", intensity: 0.56, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "feels so close.", font: "human", size: 80, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "ALMOST THERE.", font: "monument", size: 102, color: BIZ_ACCENT.burntOrange, tracking: "0.06em", sceneFrameOffset: 56, emphasisTier: "anchor" }],
    },
    subBeats: [
      {
        startFrameOffset: 121,
        lines: {
          spans1: [{ text: "so you grab an unplanned", font: "prestige", size: 70, color: COLORS.lightText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "$15 CANDLE.", font: "monument", size: 112, color: BIZ_ACCENT.burntOrange, tracking: "0.05em", sceneFrameOffset: 28, emphasisTier: "peak", underlineColor: BIZ_ACCENT.amber, underlineFrameOffset: 38 }],
        },
      },
    ],
  },
  {
    id: 6,
    slug: "receipt_compare",
    startFrame: 1052,
    durationFrames: 216,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 72, type: "impact_jolt", intensity: 0.58, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "you paid", font: "human", size: 76, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "$35 NOT $26", font: "monument", size: 108, color: BIZ_ACCENT.amber, tracking: "0.04em", sceneFrameOffset: 62, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 72, intensity: 0.85, direction: "center", impactColor: BIZ_ACCENT.amber, emitParticles: true } }],
    },
  },
  {
    id: 7,
    slug: "nine_extra_gone",
    startFrame: 1268,
    durationFrames: 162,
    luminance: "accent",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "static",
    cameraImpulses: [{ frameOffset: 33, type: "impact_jolt", intensity: 0.68, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "that's", font: "human", size: 78, color: BIZ_ACCENT.gold, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "$9 GONE.", font: "monument", size: 142, color: BIZ_ACCENT.espresso, highlightBoxColor: BIZ_ACCENT.amber, highlightTextColor: BIZ_ACCENT.espresso, highlightFrameOffset: 32, sceneFrameOffset: 28, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 33, intensity: 0.94, direction: "down", impactColor: BIZ_ACCENT.amber } }],
    },
  },
  {
    id: 8,
    slug: "not_really_free",
    startFrame: 1430,
    durationFrames: 124,
    luminance: "light",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "pan_rl",
    cameraImpulses: [{ frameOffset: 54, type: "punch_in", intensity: 0.55, durationFrames: 12 }],
    lines: {
      spans1: [{ text: "free shipping", font: "authority", size: 74, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "ISN'T FREE.", font: "monument", size: 118, color: BIZ_ACCENT.burntOrange, tracking: "0.06em", sceneFrameOffset: 48, emphasisTier: "peak" }],
    },
  },
  {
    id: 9,
    slug: "check_total_seal",
    startFrame: 1554,
    durationFrames: 198,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 30,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 145, type: "punch_in", intensity: 0.56, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "always compare", font: "human", size: 74, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "TOTAL CASH.", font: "monument", size: 110, color: BIZ_ACCENT.gold, tracking: "0.06em", sceneFrameOffset: 48, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 52, intensity: 0.85, direction: "center", impactColor: BIZ_ACCENT.gold, emitParticles: true } }],
    },
  },
];
