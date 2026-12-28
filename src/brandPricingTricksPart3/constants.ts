import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 2730; // 45.50s @ 60 FPS (VO = 44.97s + 0.53s tail)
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
    slug: "penny_drop_hook",
    startFrame: 0,
    durationFrames: 285,
    luminance: "dark",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 90, type: "punch_in", intensity: 0.52, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "shave off just", font: "human", size: 74, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "ONE PENNY", font: "monument", size: 118, color: BIZ_ACCENT.amber, tracking: "0.05em", sceneFrameOffset: 62, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 90, intensity: 0.86, direction: "down", impactColor: BIZ_ACCENT.amber, emitParticles: true } }],
    },
    subBeats: [
      {
        startFrameOffset: 139,
        lines: {
          spans1: [{ text: "feels like dropping", font: "prestige", size: 74, color: COLORS.darkText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "A WHOLE $1.", font: "monument", size: 114, color: BIZ_ACCENT.gold, tracking: "0.05em", sceneFrameOffset: 80, emphasisTier: "peak" }],
        },
      },
    ],
  },
  {
    id: 2,
    slug: "twins_one_cent",
    startFrame: 285,
    durationFrames: 326,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 10,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [{ frameOffset: 104, type: "punch_in", intensity: 0.48, durationFrames: 12 }],
    lines: {
      spans1: [{ text: "side by side:", font: "human", size: 74, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "$9.99 VS $10", font: "monument", size: 106, color: BIZ_ACCENT.burntOrange, tracking: "0.04em", sceneFrameOffset: 30, emphasisTier: "peak", underlineColor: BIZ_ACCENT.amber, underlineFrameOffset: 100 }],
    },
    subBeats: [
      {
        startFrameOffset: 155,
        lines: {
          spans1: [{ text: "basically twins — just", font: "prestige", size: 70, color: COLORS.lightText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "1¢ APART.", font: "monument", size: 120, color: BIZ_ACCENT.burntOrange, tracking: "0.06em", sceneFrameOffset: 108, emphasisTier: "peak" }],
        },
      },
    ],
  },
  {
    id: 3,
    slug: "left_to_right_eyes",
    startFrame: 611,
    durationFrames: 304,
    luminance: "dark",
    transitionOut: "floor_dive",
    transitionDuration: 10,
    cameraMotion: "pan_lr",
    cameraImpulses: [{ frameOffset: 245, type: "punch_in", intensity: 0.5, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "why does 9 feel", font: "human", size: 74, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "SO LIGHT?", font: "monument", size: 118, color: BIZ_ACCENT.gold, tracking: "0.06em", sceneFrameOffset: 115, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 195,
        lines: {
          spans1: [{ text: "your eyes scan", font: "authority", size: 70, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
          spans2: [{ text: "LEFT → RIGHT", font: "monument", size: 102, color: BIZ_ACCENT.amber, tracking: "0.05em", sceneFrameOffset: 42, emphasisTier: "peak" }],
        },
      },
    ],
  },
  {
    id: 4,
    slug: "bold_nine_focus",
    startFrame: 915,
    durationFrames: 338,
    luminance: "accent",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "static",
    cameraImpulses: [{ frameOffset: 103, type: "impact_jolt", intensity: 0.65, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "brain grabs the", font: "human", size: 76, color: BIZ_ACCENT.gold, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "BOLD 9", font: "monument", size: 138, color: BIZ_ACCENT.espresso, highlightBoxColor: BIZ_ACCENT.gold, highlightTextColor: BIZ_ACCENT.espresso, highlightFrameOffset: 98, sceneFrameOffset: 88, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 103, intensity: 0.92, direction: "center", impactColor: BIZ_ACCENT.gold } }],
    },
    subBeats: [
      {
        startFrameOffset: 163,
        lines: {
          spans1: [{ text: "and zooms right past", font: "prestige", size: 74, color: "#FFFFFF", sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "THE .99.", font: "monument", size: 122, color: BIZ_ACCENT.gold, tracking: "0.06em", sceneFrameOffset: 62, emphasisTier: "peak" }],
        },
      },
    ],
  },
  {
    id: 5,
    slug: "nine_something_stamp",
    startFrame: 1253,
    durationFrames: 240,
    luminance: "light",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "float_rise",
    cameraImpulses: [{ frameOffset: 21, type: "impact_jolt", intensity: 0.62, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "BOOM — stamped as", font: "authority", size: 68, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "9-SOMETHING", font: "monument", size: 96, color: BIZ_ACCENT.burntOrange, tracking: "0.04em", sceneFrameOffset: 118, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 131, intensity: 0.88, direction: "down", impactColor: BIZ_ACCENT.amber } }],
      spans3: [{ text: "instead of ten.", font: "prestige", size: 74, color: COLORS.lightText, sceneFrameOffset: 176, emphasisTier: "anchor" }],
    },
  },
  {
    id: 6,
    slug: "candy_bar_shelf",
    startFrame: 1493,
    durationFrames: 444,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 337, type: "punch_in", intensity: 0.56, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "same chocolate,", font: "human", size: 76, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "SAME SIZE.", font: "monument", size: 116, color: BIZ_ACCENT.gold, tracking: "0.06em", sceneFrameOffset: 215, emphasisTier: "anchor" }],
    },
    subBeats: [
      {
        startFrameOffset: 253,
        lines: {
          spans1: [{ text: "yet ending in .99", font: "prestige", size: 76, color: COLORS.darkText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "FEELS CHEAP.", font: "monument", size: 112, color: BIZ_ACCENT.amber, tracking: "0.05em", sceneFrameOffset: 84, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 100, intensity: 0.84, direction: "center", impactColor: BIZ_ACCENT.amber, emitParticles: true } }],
        },
      },
    ],
  },
  {
    id: 7,
    slug: "magic_decimal_dot",
    startFrame: 1937,
    durationFrames: 140,
    luminance: "accent",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "static",
    cameraImpulses: [{ frameOffset: 86, type: "punch_in", intensity: 0.6, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "that little dot", font: "human", size: 76, color: BIZ_ACCENT.gold, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "IS MAGIC.", font: "monument", size: 124, color: BIZ_ACCENT.espresso, highlightBoxColor: BIZ_ACCENT.gold, highlightTextColor: BIZ_ACCENT.espresso, highlightFrameOffset: 80, sceneFrameOffset: 76, emphasisTier: "peak" }],
    },
  },
  {
    id: 8,
    slug: "stores_everywhere",
    startFrame: 2077,
    durationFrames: 293,
    luminance: "light",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "pan_rl",
    cameraImpulses: [{ frameOffset: 131, type: "punch_in", intensity: 0.44, durationFrames: 12 }],
    lines: {
      spans1: [{ text: "hidden everywhere:", font: "authority", size: 70, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "ALL .99 TAGS.", font: "monument", size: 108, color: BIZ_ACCENT.burntOrange, tracking: "0.05em", sceneFrameOffset: 72, emphasisTier: "peak" }],
    },
  },
  {
    id: 9,
    slug: "round_up_seal",
    startFrame: 2370,
    durationFrames: 360,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 34,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 287, type: "punch_in", intensity: 0.58, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "spot sneaky cents?", font: "human", size: 74, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "ROUND IT UP.", font: "monument", size: 112, color: BIZ_ACCENT.amber, tracking: "0.05em", sceneFrameOffset: 148, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 226,
        lines: {
          spans1: [{ text: "is it worth the", font: "prestige", size: 76, color: COLORS.darkText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "FULL $10?", font: "monument", size: 122, color: BIZ_ACCENT.gold, tracking: "0.06em", sceneFrameOffset: 54, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 61, intensity: 0.86, direction: "center", impactColor: BIZ_ACCENT.gold, emitParticles: true } }],
        },
      },
    ],
  },
];
