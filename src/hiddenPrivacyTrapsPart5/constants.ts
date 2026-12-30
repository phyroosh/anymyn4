import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 2292; // 38.20s @ 60 FPS (VO = 37.71s + 0.49s tail)
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

export const TECH_BRAND_THEME: BrandTheme = {
  accentBg: "#3730A3",
  accentText: "#FFFFFF",
  accentSecondary: "#E0E7FF",
  accentVignette: "#1E1B4B",
};

export const TECH_ACCENT = {
  indigo: "#3730A3",
  softIndigo: "#818CF8",
  cyan: "#22D3EE",
  amber: "#FDE68A",
  coral: "#F87171",
  paleIndigo: "#E0E7FF",
} as const;

export const SCENES: SceneMeta[] = [
  {
    id: 1,
    slug: "flashlight_hook",
    startFrame: 0,
    durationFrames: 200,
    luminance: "dark",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 131, type: "impact_jolt", intensity: 0.62, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "why does a flashlight want", font: "human", size: 70, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "YOUR CONTACTS?", font: "monument", size: 106, color: TECH_ACCENT.cyan, tracking: "0.04em", sceneFrameOffset: 120, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 131, intensity: 0.9, direction: "down", impactColor: TECH_ACCENT.cyan, emitParticles: true } }],
    },
  },
  {
    id: 2,
    slug: "tiny_light_contrast",
    startFrame: 200,
    durationFrames: 268,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [{ frameOffset: 216, type: "punch_in", intensity: 0.5, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "all it does is shine", font: "human", size: 74, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "ONE TINY LIGHT.", font: "monument", size: 106, color: TECH_ACCENT.indigo, tracking: "0.04em", sceneFrameOffset: 71, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 146,
        lines: {
          spans1: [{ text: "it never needs mom's", font: "prestige", size: 76, color: COLORS.lightText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "PHONE NUMBER.", font: "monument", size: 108, color: TECH_ACCENT.indigo, tracking: "0.04em", sceneFrameOffset: 70, emphasisTier: "peak", underlineColor: TECH_ACCENT.indigo, underlineFrameOffset: 76 }],
        },
      },
    ],
  },
  {
    id: 3,
    slug: "borrow_pen_metaphor",
    startFrame: 468,
    durationFrames: 408,
    luminance: "dark",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 256, type: "impact_jolt", intensity: 0.62, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "like borrowing one pen", font: "authority", size: 70, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "AT A STORE.", font: "monument", size: 112, color: TECH_ACCENT.amber, tracking: "0.05em", sceneFrameOffset: 94, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 170,
        lines: {
          spans1: [{ text: "you'd never hand over your", font: "human", size: 68, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
          spans2: [{ text: "HOUSE KEY RING.", font: "monument", size: 104, color: TECH_ACCENT.amber, tracking: "0.04em", sceneFrameOffset: 86, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 88, intensity: 0.9, direction: "center", impactColor: TECH_ACCENT.amber, emitParticles: true } }],
        },
      },
    ],
  },
  {
    id: 4,
    slug: "apps_beg_data",
    startFrame: 876,
    durationFrames: 306,
    luminance: "accent",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "static",
    cameraImpulses: [{ frameOffset: 136, type: "impact_jolt", intensity: 0.6, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "yet simple apps beg for", font: "human", size: 72, color: TECH_ACCENT.paleIndigo, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "ALL YOUR DATA.", font: "monument", size: 106, color: TECH_ACCENT.indigo, highlightBoxColor: TECH_ACCENT.amber, highlightTextColor: TECH_ACCENT.indigo, highlightFrameOffset: 136, sceneFrameOffset: 134, emphasisTier: "peak" }],
    },
  },
  {
    id: 5,
    slug: "real_price_free",
    startFrame: 1182,
    durationFrames: 378,
    luminance: "light",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "float_rise",
    cameraImpulses: [{ frameOffset: 295, type: "punch_in", intensity: 0.56, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "extra info earns cash for", font: "human", size: 68, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "DATA SELLERS.", font: "monument", size: 108, color: TECH_ACCENT.indigo, tracking: "0.04em", sceneFrameOffset: 140, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 205,
        lines: {
          spans1: [{ text: "your data can be the", font: "prestige", size: 74, color: COLORS.lightText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "REAL PRICE.", font: "monument", size: 116, color: TECH_ACCENT.indigo, tracking: "0.05em", sceneFrameOffset: 90, emphasisTier: "peak", underlineColor: TECH_ACCENT.indigo, underlineFrameOffset: 96 }],
        },
      },
    ],
  },
  {
    id: 6,
    slug: "tap_dont_allow",
    startFrame: 1560,
    durationFrames: 212,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "pan_lr",
    cameraImpulses: [{ frameOffset: 155, type: "impact_jolt", intensity: 0.58, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "when a pop-up asks for more", font: "human", size: 66, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "DON'T ALLOW.", font: "monument", size: 110, color: TECH_ACCENT.coral, tracking: "0.04em", sceneFrameOffset: 150, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 155, intensity: 0.88, direction: "down", impactColor: TECH_ACCENT.coral } }],
    },
  },
  {
    id: 7,
    slug: "monthly_settings",
    startFrame: 1772,
    durationFrames: 208,
    luminance: "light",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "pan_rl",
    cameraImpulses: [{ frameOffset: 111, type: "punch_in", intensity: 0.52, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "check settings monthly to", font: "human", size: 68, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "CUT SPARE ACCESS.", font: "monument", size: 96, color: TECH_ACCENT.indigo, tracking: "0.03em", sceneFrameOffset: 100, emphasisTier: "peak" }],
    },
  },
  {
    id: 8,
    slug: "one_key_seal",
    startFrame: 1980,
    durationFrames: 312,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 36,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 247, type: "impact_jolt", intensity: 0.62, durationFrames: 18 }],
    lines: {
      spans1: [{ text: "give each app only", font: "human", size: 74, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "ONE KEY.", font: "monument", size: 120, color: TECH_ACCENT.cyan, tracking: "0.05em", sceneFrameOffset: 98, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 187,
        lines: {
          spans1: [{ text: "never hand over the", font: "prestige", size: 74, color: COLORS.darkText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "WHOLE RING.", font: "monument", size: 116, color: TECH_ACCENT.cyan, tracking: "0.05em", sceneFrameOffset: 56, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 60, intensity: 0.9, direction: "center", impactColor: TECH_ACCENT.cyan, emitParticles: true } }],
        },
      },
    ],
  },
];
