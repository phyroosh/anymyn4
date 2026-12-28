import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 2760; // 46.00s @ 60 FPS (VO = 45.44s + 0.56s tail)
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
    slug: "empty_shelf_hook",
    startFrame: 0,
    durationFrames: 312,
    luminance: "dark",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 251, type: "punch_in", intensity: 0.52, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "why pay huge rent for", font: "human", size: 70, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "EMPTY SHELVES?", font: "monument", size: 104, color: BIZ_ACCENT.amber, tracking: "0.05em", sceneFrameOffset: 206, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 251, intensity: 0.86, direction: "down", impactColor: BIZ_ACCENT.amber, emitParticles: true } }],
    },
  },
  {
    id: 2,
    slug: "ten_foot_wall",
    startFrame: 312,
    durationFrames: 204,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 10,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [{ frameOffset: 132, type: "punch_in", intensity: 0.45, durationFrames: 12 }],
    lines: {
      spans1: [{ text: "two stores, exact same", font: "human", size: 70, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "10-FOOT WALL.", font: "monument", size: 108, color: BIZ_ACCENT.burntOrange, tracking: "0.05em", sceneFrameOffset: 132, emphasisTier: "peak", underlineColor: BIZ_ACCENT.amber, underlineFrameOffset: 150 }],
    },
  },
  {
    id: 3,
    slug: "crowded_rack",
    startFrame: 516,
    durationFrames: 400,
    luminance: "dark",
    transitionOut: "floor_dive",
    transitionDuration: 10,
    cameraMotion: "pan_lr",
    cameraImpulses: [{ frameOffset: 64, type: "punch_in", intensity: 0.48, durationFrames: 12 }],
    lines: {
      spans1: [{ text: "discount shop packs", font: "authority", size: 68, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "40 BAGS JAMMED", font: "monument", size: 98, color: BIZ_ACCENT.gold, tracking: "0.04em", sceneFrameOffset: 64, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 169,
        lines: {
          spans1: [{ text: "side by side whispers", font: "prestige", size: 72, color: COLORS.darkText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "CHEAP & EASY.", font: "monument", size: 106, color: BIZ_ACCENT.amber, tracking: "0.05em", sceneFrameOffset: 106, emphasisTier: "peak" }],
        },
      },
    ],
  },
  {
    id: 4,
    slug: "spotlight_bag",
    startFrame: 916,
    durationFrames: 442,
    luminance: "accent",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "static",
    cameraImpulses: [{ frameOffset: 114, type: "impact_jolt", intensity: 0.62, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "step into luxury:", font: "human", size: 74, color: BIZ_ACCENT.gold, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "ONE HANDBAG", font: "monument", size: 112, color: BIZ_ACCENT.espresso, highlightBoxColor: BIZ_ACCENT.gold, highlightTextColor: BIZ_ACCENT.espresso, highlightFrameOffset: 114, sceneFrameOffset: 114, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 128, intensity: 0.9, direction: "center", impactColor: BIZ_ACCENT.gold } }],
    },
    subBeats: [
      {
        startFrameOffset: 237,
        lines: {
          spans1: [{ text: "warm spotlight, wide", font: "prestige", size: 72, color: "#FFFFFF", sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "BLANK SPACE.", font: "monument", size: 112, color: BIZ_ACCENT.gold, tracking: "0.05em", sceneFrameOffset: 94, emphasisTier: "peak" }],
        },
      },
    ],
  },
  {
    id: 5,
    slug: "museum_frame",
    startFrame: 1358,
    durationFrames: 168,
    luminance: "light",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "float_rise",
    cameraImpulses: [{ frameOffset: 99, type: "impact_jolt", intensity: 0.56, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "your brain reads it like", font: "human", size: 68, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "A MUSEUM FRAME.", font: "monument", size: 96, color: BIZ_ACCENT.burntOrange, tracking: "0.04em", sceneFrameOffset: 99, emphasisTier: "peak" }],
    },
  },
  {
    id: 6,
    slug: "rare_special",
    startFrame: 1526,
    durationFrames: 276,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 159, type: "punch_in", intensity: 0.54, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "if only one sits out,", font: "prestige", size: 74, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "IT MUST BE RARE.", font: "monument", size: 100, color: BIZ_ACCENT.gold, tracking: "0.05em", sceneFrameOffset: 159, emphasisTier: "peak" }],
    },
  },
  {
    id: 7,
    slug: "wall_math_compare",
    startFrame: 1802,
    durationFrames: 388,
    luminance: "accent",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "static",
    cameraImpulses: [{ frameOffset: 300, type: "impact_jolt", intensity: 0.65, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "40 bags = $1,200", font: "authority", size: 68, color: "#FFFFFF", sceneFrameOffset: 0, emphasisTier: "anchor" }],
      spans2: [{ text: "1 BAG = $1,500", font: "monument", size: 102, color: BIZ_ACCENT.espresso, highlightBoxColor: BIZ_ACCENT.gold, highlightTextColor: BIZ_ACCENT.espresso, highlightFrameOffset: 233, sceneFrameOffset: 189, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 300, intensity: 0.92, direction: "center", impactColor: BIZ_ACCENT.gold, emitParticles: true } }],
    },
  },
  {
    id: 8,
    slug: "selling_the_air",
    startFrame: 2190,
    durationFrames: 272,
    luminance: "light",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "pan_rl",
    cameraImpulses: [{ frameOffset: 140, type: "punch_in", intensity: 0.48, durationFrames: 12 }],
    lines: {
      spans1: [{ text: "not wasting space —", font: "human", size: 70, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "SELLING THE AIR.", font: "monument", size: 100, color: BIZ_ACCENT.burntOrange, tracking: "0.05em", sceneFrameOffset: 115, emphasisTier: "peak" }],
    },
  },
  {
    id: 9,
    slug: "spotlight_seal",
    startFrame: 2462,
    durationFrames: 298,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 34,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 161, type: "punch_in", intensity: 0.56, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "you're paying for the", font: "prestige", size: 74, color: COLORS.darkText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
      spans2: [{ text: "SPOTLIGHT.", font: "monument", size: 116, color: BIZ_ACCENT.gold, tracking: "0.06em", sceneFrameOffset: 161, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 161, intensity: 0.86, direction: "center", impactColor: BIZ_ACCENT.gold, emitParticles: true } }],
    },
  },
];
