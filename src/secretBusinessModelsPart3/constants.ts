import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 2424; // 40.40s @ 60 FPS (VO = 39.74s + 0.66s tail)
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
    slug: "empty_gym_hook",
    startFrame: 0,
    durationFrames: 250,
    luminance: "dark",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 148, type: "punch_in", intensity: 0.54, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "cheap gyms hope you", font: "human", size: 74, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "NEVER SHOW.", font: "monument", size: 112, color: BIZ_ACCENT.amber, tracking: "0.05em", sceneFrameOffset: 130, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 148, intensity: 0.88, direction: "down", impactColor: BIZ_ACCENT.amber, emitParticles: true } }],
    },
  },
  {
    id: 2,
    slug: "treadmill_vs_passes",
    startFrame: 250,
    durationFrames: 426,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 10,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [{ frameOffset: 301, type: "impact_jolt", intensity: 0.56, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "a shiny gym with only", font: "human", size: 70, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "50 TREADMILLS", font: "monument", size: 96, color: BIZ_ACCENT.burntOrange, tracking: "0.04em", sceneFrameOffset: 108, emphasisTier: "anchor" }],
    },
    subBeats: [
      {
        startFrameOffset: 201,
        lines: {
          spans1: [{ text: "sells", font: "prestige", size: 78, color: COLORS.lightText, sceneFrameOffset: 0, emphasisTier: "ambient" }],
          spans2: [{ text: "5,000 PASSES.", font: "monument", size: 106, color: BIZ_ACCENT.burntOrange, tracking: "0.05em", sceneFrameOffset: 94, emphasisTier: "peak", underlineColor: BIZ_ACCENT.amber, underlineFrameOffset: 112 }],
        },
      },
    ],
  },
  {
    id: 3,
    slug: "doors_burst_question",
    startFrame: 676,
    durationFrames: 175,
    luminance: "dark",
    transitionOut: "floor_dive",
    transitionDuration: 10,
    cameraMotion: "pan_lr",
    cameraImpulses: [{ frameOffset: 87, type: "punch_in", intensity: 0.52, durationFrames: 12 }],
    lines: {
      spans1: [{ text: "why don't the doors", font: "authority", size: 70, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "BURST OPEN?", font: "monument", size: 112, color: BIZ_ACCENT.gold, tracking: "0.05em", sceneFrameOffset: 76, emphasisTier: "peak" }],
    },
  },
  {
    id: 4,
    slug: "couch_wins",
    startFrame: 851,
    durationFrames: 401,
    luminance: "accent",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "static",
    cameraImpulses: [{ frameOffset: 273, type: "impact_jolt", intensity: 0.65, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "folks sign up with", font: "human", size: 74, color: BIZ_ACCENT.gold, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "BIG DREAMS.", font: "monument", size: 112, color: "#FFFFFF", tracking: "0.05em", sceneFrameOffset: 124, emphasisTier: "anchor" }],
    },
    subBeats: [
      {
        startFrameOffset: 191,
        lines: {
          spans1: [{ text: "then life gets busy &", font: "prestige", size: 70, color: BIZ_ACCENT.gold, sceneFrameOffset: 0, emphasisTier: "ambient" }],
          spans2: [{ text: "COUCH WINS.", font: "monument", size: 118, color: BIZ_ACCENT.espresso, highlightBoxColor: BIZ_ACCENT.gold, highlightTextColor: BIZ_ACCENT.espresso, highlightFrameOffset: 76, sceneFrameOffset: 74, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 82, intensity: 0.9, direction: "center", impactColor: BIZ_ACCENT.gold } }],
        },
      },
    ],
  },
  {
    id: 5,
    slug: "ten_dollar_leak",
    startFrame: 1252,
    durationFrames: 304,
    luminance: "light",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "float_rise",
    cameraImpulses: [{ frameOffset: 40, type: "punch_in", intensity: 0.5, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "still, every month:", font: "human", size: 72, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "$10 SNEAKS OUT.", font: "monument", size: 96, color: BIZ_ACCENT.burntOrange, tracking: "0.04em", sceneFrameOffset: 34, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 208,
        lines: {
          spans1: [{ text: "feels way too small", font: "prestige", size: 72, color: COLORS.lightText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "TO CANCEL.", font: "monument", size: 116, color: BIZ_ACCENT.burntOrange, tracking: "0.06em", sceneFrameOffset: 46, emphasisTier: "peak" }],
        },
      },
    ],
  },
  {
    id: 6,
    slug: "giant_line_street",
    startFrame: 1556,
    durationFrames: 245,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 142, type: "punch_in", intensity: 0.54, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "if everyone came tonight:", font: "human", size: 68, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "GIANT LINE.", font: "monument", size: 116, color: BIZ_ACCENT.amber, tracking: "0.06em", sceneFrameOffset: 132, emphasisTier: "peak" }],
    },
  },
  {
    id: 7,
    slug: "sells_hope_model",
    startFrame: 1801,
    durationFrames: 292,
    luminance: "accent",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "static",
    cameraImpulses: [{ frameOffset: 150, type: "impact_jolt", intensity: 0.64, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "not really selling", font: "human", size: 74, color: BIZ_ACCENT.gold, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "MUSCLES.", font: "monument", size: 120, color: "#FFFFFF", tracking: "0.06em", sceneFrameOffset: 76, emphasisTier: "anchor" }],
    },
    subBeats: [
      {
        startFrameOffset: 130,
        lines: {
          spans1: [{ text: "it's selling", font: "prestige", size: 76, color: BIZ_ACCENT.gold, sceneFrameOffset: 0, emphasisTier: "ambient" }],
          spans2: [{ text: "HOPE + FORGET.", font: "monument", size: 102, color: BIZ_ACCENT.espresso, highlightBoxColor: BIZ_ACCENT.gold, highlightTextColor: BIZ_ACCENT.espresso, highlightFrameOffset: 18, sceneFrameOffset: 16, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 20, intensity: 0.88, direction: "center", impactColor: BIZ_ACCENT.gold } }],
        },
      },
    ],
  },
  {
    id: 8,
    slug: "visits_per_dollar",
    startFrame: 2093,
    durationFrames: 223,
    luminance: "light",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "pan_rl",
    cameraImpulses: [{ frameOffset: 149, type: "punch_in", intensity: 0.48, durationFrames: 12 }],
    lines: {
      spans1: [{ text: "before you sign up:", font: "authority", size: 70, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "CHECK VISITS.", font: "monument", size: 108, color: BIZ_ACCENT.burntOrange, tracking: "0.05em", sceneFrameOffset: 118, emphasisTier: "peak" }],
    },
  },
  {
    id: 9,
    slug: "no_dust_seal",
    startFrame: 2316,
    durationFrames: 108,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 26,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 41, type: "impact_jolt", intensity: 0.58, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "don't pay", font: "human", size: 78, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "FOR DUST.", font: "monument", size: 122, color: BIZ_ACCENT.gold, tracking: "0.06em", sceneFrameOffset: 28, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 41, intensity: 0.88, direction: "center", impactColor: BIZ_ACCENT.gold, emitParticles: true } }],
    },
  },
];
