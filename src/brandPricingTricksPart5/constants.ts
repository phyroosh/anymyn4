import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 2393; // 39.88s @ 60 FPS (VO = 39.40s + 0.48s tail)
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
    slug: "menu_hook",
    startFrame: 0,
    durationFrames: 311,
    luminance: "dark",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 246, type: "impact_jolt", intensity: 0.58, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "fancy dinner menus hide", font: "human", size: 70, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "ONE TINY TRICK", font: "monument", size: 104, color: BIZ_ACCENT.gold, tracking: "0.04em", sceneFrameOffset: 119, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 218,
        lines: {
          spans1: [{ text: "look closely — there is", font: "prestige", size: 72, color: COLORS.darkText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "NO $ SIGN.", font: "monument", size: 116, color: BIZ_ACCENT.rose, tracking: "0.04em", sceneFrameOffset: 28, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 30, intensity: 0.9, direction: "down", impactColor: BIZ_ACCENT.rose, emitParticles: true } }],
        },
      },
    ],
  },
  {
    id: 2,
    slug: "brain_alarm",
    startFrame: 311,
    durationFrames: 167,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [{ frameOffset: 56, type: "punch_in", intensity: 0.52, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "a little alarm bell inside", font: "human", size: 68, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "YOUR BRAIN.", font: "monument", size: 116, color: BIZ_ACCENT.burgundy, tracking: "0.05em", sceneFrameOffset: 81, emphasisTier: "peak", underlineColor: BIZ_ACCENT.burgundy, underlineFrameOffset: 90 }],
    },
  },
  {
    id: 3,
    slug: "cash_sting",
    startFrame: 478,
    durationFrames: 334,
    luminance: "dark",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 150, type: "impact_jolt", intensity: 0.56, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "every $ sign makes it", font: "authority", size: 68, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "RING LOUD.", font: "monument", size: 116, color: BIZ_ACCENT.rose, tracking: "0.05em", sceneFrameOffset: 138, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 185,
        lines: {
          spans1: [{ text: "it yells cash is", font: "human", size: 74, color: COLORS.darkText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "LEAVING NOW!", font: "monument", size: 108, color: BIZ_ACCENT.gold, tracking: "0.04em", sceneFrameOffset: 68, emphasisTier: "peak" }],
        },
      },
    ],
  },
  {
    id: 4,
    slug: "erase_symbol",
    startFrame: 812,
    durationFrames: 279,
    luminance: "accent",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "static",
    cameraImpulses: [{ frameOffset: 83, type: "impact_jolt", intensity: 0.62, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "so fancy spots just", font: "human", size: 74, color: BIZ_ACCENT.blush, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "ERASE IT.", font: "monument", size: 118, color: BIZ_ACCENT.burgundy, highlightBoxColor: BIZ_ACCENT.gold, highlightTextColor: BIZ_ACCENT.burgundy, highlightFrameOffset: 85, sceneFrameOffset: 83, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 133,
        lines: {
          spans1: [{ text: "just print the number", font: "prestige", size: 72, color: BIZ_ACCENT.blush, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "BY ITSELF.", font: "monument", size: 116, color: BIZ_ACCENT.gold, tracking: "0.05em", sceneFrameOffset: 76, emphasisTier: "peak" }],
        },
      },
    ],
  },
  {
    id: 5,
    slug: "brain_quiet",
    startFrame: 1091,
    durationFrames: 397,
    luminance: "light",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "float_rise",
    cameraImpulses: [{ frameOffset: 125, type: "punch_in", intensity: 0.5, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "without that sign, brain", font: "human", size: 68, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "GOES QUIET.", font: "monument", size: 112, color: BIZ_ACCENT.burgundy, tracking: "0.05em", sceneFrameOffset: 111, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 164,
        lines: {
          spans1: [{ text: "prices feel just like", font: "prestige", size: 72, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "GAME SCORES.", font: "monument", size: 110, color: BIZ_ACCENT.burgundy, tracking: "0.04em", sceneFrameOffset: 129, emphasisTier: "peak" }],
        },
      },
    ],
  },
  {
    id: 6,
    slug: "extra_snack",
    startFrame: 1488,
    durationFrames: 160,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "pan_lr",
    cameraImpulses: [{ frameOffset: 71, type: "punch_in", intensity: 0.52, durationFrames: 12 }],
    lines: {
      spans1: [{ text: "so you say yes to", font: "human", size: 72, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "EXTRA SNACKS.", font: "monument", size: 108, color: BIZ_ACCENT.gold, tracking: "0.04em", sceneFrameOffset: 71, emphasisTier: "peak" }],
    },
  },
  {
    id: 7,
    slug: "bill_jump",
    startFrame: 1648,
    durationFrames: 320,
    luminance: "accent",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "pan_rl",
    cameraImpulses: [{ frameOffset: 258, type: "impact_jolt", intensity: 0.66, durationFrames: 18 }],
    lines: {
      spans1: [{ text: "your bill jumps roughly", font: "human", size: 72, color: BIZ_ACCENT.blush, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "+8% MORE", font: "monument", size: 116, color: BIZ_ACCENT.gold, tracking: "0.05em", sceneFrameOffset: 104, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 180,
        lines: {
          spans1: [{ text: "$100 turns into", font: "prestige", size: 76, color: BIZ_ACCENT.blush, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "$108.", font: "monument", size: 132, color: BIZ_ACCENT.burgundy, highlightBoxColor: BIZ_ACCENT.gold, highlightTextColor: BIZ_ACCENT.burgundy, highlightFrameOffset: 78, sceneFrameOffset: 78, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 80, intensity: 0.92, direction: "center", impactColor: BIZ_ACCENT.gold, emitParticles: true } }],
        },
      },
    ],
  },
  {
    id: 8,
    slug: "watch_numbers",
    startFrame: 1968,
    durationFrames: 425,
    luminance: "light",
    transitionOut: "resolving_fade",
    transitionDuration: 36,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 296, type: "impact_jolt", intensity: 0.56, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "next time you eat out", font: "human", size: 70, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "SPOT THE SIGN.", font: "monument", size: 106, color: BIZ_ACCENT.burgundy, tracking: "0.04em", sceneFrameOffset: 116, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 183,
        lines: {
          spans1: [{ text: "that missing symbol is", font: "prestige", size: 70, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "COSTING MORE.", font: "monument", size: 108, color: BIZ_ACCENT.burgundy, tracking: "0.04em", sceneFrameOffset: 154, emphasisTier: "peak", underlineColor: BIZ_ACCENT.burgundy, underlineFrameOffset: 164 }],
        },
      },
    ],
  },
];
