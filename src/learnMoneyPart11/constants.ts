import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 2634; // 43.90s @ 60 FPS (VO = 43.44s + 0.46s tail)
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

export const FINANCE_BRAND_THEME: BrandTheme = {
  accentBg: "#085B3A",
  accentText: "#FFFFFF",
  accentSecondary: "#C8E6D9",
  accentVignette: "#043824",
};

export const LM11_COLORS = {
  emeraldDeep: "#085B3A",
  emerald: "#22A06B",
  mint: "#6EE7B7",
  gold: "#FDE68A",
  crimson: "#EF4444",
} as const;

// Luminance Pendulum: dark -> light -> accent -> light -> dark -> light -> accent -> dark
export const SCENES: SceneMeta[] = [
  {
    id: 1,
    slug: "giant_receipt_hook",
    startFrame: 0,
    durationFrames: 186,
    luminance: "dark",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 43, type: "punch_in", intensity: 0.5, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "one giant receipt measures", font: "human", size: 68, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "A COUNTRY.", font: "monument", size: 112, color: LM11_COLORS.mint, tracking: "0.05em", sceneFrameOffset: 83, emphasisTier: "peak" }],
    },
  },
  {
    id: 2,
    slug: "toy_town_setup",
    startFrame: 186,
    durationFrames: 388,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [{ frameOffset: 168, type: "punch_in", intensity: 0.45, durationFrames: 12 }],
    lines: {
      spans1: [{ text: "shrink America to", font: "human", size: 70, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "ONE TINY TOWN.", font: "monument", size: 102, color: LM11_COLORS.emeraldDeep, tracking: "0.04em", sceneFrameOffset: 127, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 210,
        lines: {
          spans1: [{ text: "add up everything", font: "prestige", size: 74, color: COLORS.lightText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "BRAND NEW.", font: "monument", size: 112, color: LM11_COLORS.emeraldDeep, tracking: "0.05em", sceneFrameOffset: 76, emphasisTier: "peak", underlineColor: LM11_COLORS.emerald, underlineFrameOffset: 86 }],
        },
      },
    ],
  },
  {
    id: 3,
    slug: "receipt_items",
    startFrame: 574,
    durationFrames: 353,
    luminance: "accent",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 69, type: "punch_in", intensity: 0.42, durationFrames: 12 },
      { frameOffset: 182, type: "punch_in", intensity: 0.44, durationFrames: 12 },
      { frameOffset: 298, type: "impact_jolt", intensity: 0.5, durationFrames: 12 },
    ],
    lines: {
      spans1: [{ text: "lemonade • haircuts • bikes", font: "human", size: 62, color: "#C8E6D9", sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "EVERY NEW SALE.", font: "monument", size: 96, color: "#FFFFFF", tracking: "0.04em", sceneFrameOffset: 69, emphasisTier: "peak" }],
    },
  },
  {
    id: 4,
    slug: "town_total_thousand",
    startFrame: 927,
    durationFrames: 201,
    luminance: "light",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "static",
    cameraImpulses: [{ frameOffset: 134, type: "impact_jolt", intensity: 0.62, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "the town's yearly score:", font: "prestige", size: 70, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "anchor" }],
      spans2: [{ text: "$1,000.", font: "monument", size: 136, color: LM11_COLORS.emeraldDeep, tracking: "0.04em", sceneFrameOffset: 128, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 130, intensity: 0.92, direction: "down", impactColor: LM11_COLORS.emerald, emitParticles: true } }],
    },
  },
  {
    id: 5,
    slug: "skip_ingredients",
    startFrame: 1128,
    durationFrames: 384,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "pan_lr",
    cameraImpulses: [{ frameOffset: 137, type: "impact_jolt", intensity: 0.56, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "don't count", font: "human", size: 72, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "RAW LEMONS.", font: "monument", size: 108, color: LM11_COLORS.crimson, tracking: "0.05em", sceneFrameOffset: 137, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 264,
        lines: {
          spans1: [{ text: "they're already inside", font: "prestige", size: 70, color: COLORS.darkText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "THE CUP PRICE.", font: "monument", size: 102, color: LM11_COLORS.mint, tracking: "0.04em", sceneFrameOffset: 44, emphasisTier: "peak" }],
        },
      },
    ],
  },
  {
    id: 6,
    slug: "skip_used_bike",
    startFrame: 1512,
    durationFrames: 355,
    luminance: "light",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "pan_rl",
    cameraImpulses: [{ frameOffset: 257, type: "punch_in", intensity: 0.52, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "skip used bikes too", font: "human", size: 72, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "NO DOUBLE COUNT.", font: "monument", size: 92, color: LM11_COLORS.crimson, tracking: "0.04em", sceneFrameOffset: 242, emphasisTier: "peak" }],
    },
  },
  {
    id: 7,
    slug: "gdp_reveal",
    startFrame: 1867,
    durationFrames: 213,
    luminance: "accent",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 162, type: "impact_jolt", intensity: 0.66, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "that giant receipt is", font: "human", size: 72, color: "#C8E6D9", sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "GDP.", font: "monument", size: 148, color: "#043824", highlightBoxColor: LM11_COLORS.gold, highlightTextColor: "#043824", highlightFrameOffset: 162, sceneFrameOffset: 158, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 162, intensity: 0.94, direction: "center", impactColor: LM11_COLORS.gold } }],
    },
  },
  {
    id: 8,
    slug: "usa_trillion_seal",
    startFrame: 2080,
    durationFrames: 554,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 36,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 160, type: "impact_jolt", intensity: 0.62, durationFrames: 18 }],
    lines: {
      spans1: [{ text: "America's receipt tops", font: "prestige", size: 72, color: COLORS.darkText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
      spans2: [{ text: "$30 TRILLION.", font: "monument", size: 106, color: LM11_COLORS.gold, tracking: "0.04em", sceneFrameOffset: 160, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 162, intensity: 0.92, direction: "down", impactColor: LM11_COLORS.gold, emitParticles: true } }],
    },
    subBeats: [
      {
        startFrameOffset: 286,
        lines: {
          spans1: [{ text: "all brand-new stuff", font: "human", size: 72, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
          spans2: [{ text: "IN ONE YEAR.", font: "monument", size: 112, color: LM11_COLORS.mint, tracking: "0.05em", sceneFrameOffset: 120, emphasisTier: "peak" }],
        },
      },
    ],
  },
];
