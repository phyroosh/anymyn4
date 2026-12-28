import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 2160; // 36.00s @ 60 FPS (VO = 35.72s + 0.28s tail)
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

export const SPACE_BRAND_THEME: BrandTheme = {
  accentBg: "#5B21B6",
  accentText: "#FFFFFF",
  accentSecondary: "#DDD6FE",
  accentVignette: "#2E1065",
};

export const SPACE_ACCENT = {
  deepViolet: "#5B21B6",
  softViolet: "#A78BFA",
  paleLavender: "#DDD6FE",
  warmGold: "#FDE68A",
  solarAmber: "#F59E0B",
  earthBlue: "#38BDF8",
} as const;

export const SCENES: SceneMeta[] = [
  {
    id: 1,
    slug: "sun_video_hook",
    startFrame: 0,
    durationFrames: 372,
    luminance: "dark",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 208, type: "punch_in", intensity: 0.58, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "not looking", font: "human", size: 78, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "at the SUN.", font: "monument", size: 112, color: SPACE_ACCENT.warmGold, tracking: "0.06em", sceneFrameOffset: 68, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 158,
        lines: {
          spans1: [{ text: "an 8-min-old", font: "prestige", size: 84, color: COLORS.darkText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "VIDEO.", font: "monument", size: 132, color: SPACE_ACCENT.softViolet, tracking: "0.08em", sceneFrameOffset: 107, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 109, intensity: 0.9, direction: "down", impactColor: SPACE_ACCENT.softViolet, emitParticles: true } }],
        },
      },
    ],
  },
  {
    id: 2,
    slug: "cosmic_postcard",
    startFrame: 372,
    durationFrames: 224,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [{ frameOffset: 118, type: "punch_in", intensity: 0.48, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "every sunbeam", font: "human", size: 78, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "POSTCARD.", font: "monument", size: 116, color: SPACE_ACCENT.deepViolet, tracking: "0.06em", sceneFrameOffset: 118, emphasisTier: "peak", underlineColor: SPACE_ACCENT.deepViolet, underlineFrameOffset: 126 }],
    },
  },
  {
    id: 3,
    slug: "ninety_three_miles",
    startFrame: 596,
    durationFrames: 324,
    luminance: "dark",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 107, type: "impact_jolt", intensity: 0.6, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "at light speed", font: "authority", size: 70, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "93M MILES", font: "monument", size: 120, color: SPACE_ACCENT.warmGold, tracking: "0.06em", sceneFrameOffset: 107, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 109, intensity: 0.9, direction: "center", impactColor: SPACE_ACCENT.warmGold, emitParticles: true } }],
    },
  },
  {
    id: 4,
    slug: "eight_minutes",
    startFrame: 920,
    durationFrames: 245,
    luminance: "accent",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "static",
    cameraImpulses: [{ frameOffset: 15, type: "impact_jolt", intensity: 0.65, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "travel time =", font: "human", size: 76, color: SPACE_ACCENT.paleLavender, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "8m 19s", font: "monument", size: 142, color: SPACE_ACCENT.deepViolet, highlightBoxColor: SPACE_ACCENT.warmGold, highlightTextColor: SPACE_ACCENT.deepViolet, highlightFrameOffset: 16, sceneFrameOffset: 15, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 18, intensity: 0.92, direction: "center", impactColor: SPACE_ACCENT.warmGold } }],
      spans3: [{ text: "flying through space.", font: "prestige", size: 74, color: "#FFFFFF", sceneFrameOffset: 130, emphasisTier: "anchor" }],
    },
  },
  {
    id: 5,
    slug: "sun_vanish",
    startFrame: 1165,
    durationFrames: 325,
    luminance: "light",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "float_rise",
    cameraImpulses: [{ frameOffset: 117, type: "punch_in", intensity: 0.56, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "if the Sun", font: "human", size: 80, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "VANISHED.", font: "monument", size: 118, color: SPACE_ACCENT.deepViolet, tracking: "0.07em", sceneFrameOffset: 117, emphasisTier: "peak" }],
      spans3: [{ text: "no clue yet.", font: "prestige", size: 82, color: COLORS.lightText, sceneFrameOffset: 225, emphasisTier: "anchor" }],
    },
  },
  {
    id: 6,
    slug: "warm_sunshine",
    startFrame: 1490,
    durationFrames: 237,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "pan_lr",
    cameraImpulses: [{ frameOffset: 147, type: "punch_in", intensity: 0.5, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "warm sunshine", font: "prestige", size: 86, color: SPACE_ACCENT.warmGold, sceneFrameOffset: 0, emphasisTier: "anchor" }],
      spans2: [{ text: "FOR 8 MIN.", font: "monument", size: 118, color: SPACE_ACCENT.softViolet, tracking: "0.06em", sceneFrameOffset: 120, emphasisTier: "peak" }],
    },
  },
  {
    id: 7,
    slug: "lights_off",
    startFrame: 1727,
    durationFrames: 182,
    luminance: "light",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "pan_rl",
    cameraImpulses: [{ frameOffset: 84, type: "impact_jolt", intensity: 0.62, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "then lights", font: "human", size: 80, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "CLICK OFF.", font: "monument", size: 118, color: SPACE_ACCENT.deepViolet, tracking: "0.07em", sceneFrameOffset: 84, emphasisTier: "peak" }],
    },
  },
  {
    id: 8,
    slug: "replay_seal",
    startFrame: 1909,
    durationFrames: 251,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 36,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 202, type: "punch_in", intensity: 0.58, durationFrames: 18 }],
    lines: {
      spans1: [{ text: "never live.", font: "human", size: 82, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "ONLY REPLAY.", font: "monument", size: 108, color: SPACE_ACCENT.warmGold, tracking: "0.06em", sceneFrameOffset: 166, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 170, intensity: 0.85, direction: "center", impactColor: SPACE_ACCENT.warmGold, emitParticles: true } }],
    },
  },
];
