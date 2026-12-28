import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 1404; // 23.40s @ 60 FPS (VO 22.76s + 0.64s tail)
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

export const FINANCE_BRAND_THEME: BrandTheme = {
  accentBg: "#085B3A",
  accentText: "#FFFFFF",
  accentSecondary: "#C8E6D9",
  accentVignette: "#042F1E",
};

export const FINANCE_ACCENT = {
  emeraldDeep: "#085B3A",
  emeraldDark: "#042F1E",
  emerald: "#22A06B",
  mintSoft: "#C8E6D9",
  crimson: "#D32F2F",
} as const;

// Luminance Pendulum: dark -> light -> accent -> light -> dark
export const SCENES: SceneMeta[] = [
  {
    id: 1,
    slug: "loss_hook",
    startFrame: 0,
    durationFrames: 203,
    luminance: "dark",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 167, type: "impact_jolt", intensity: 0.58, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "-50% then +50% is", font: "human", size: 74, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "NOT EVEN.", font: "monument", size: 118, color: FINANCE_ACCENT.crimson, tracking: "0.06em", sceneFrameOffset: 155, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 157, intensity: 0.9, direction: "down", impactColor: FINANCE_ACCENT.crimson, emitParticles: true } }],
    },
  },
  {
    id: 2,
    slug: "nope_even",
    startFrame: 203,
    durationFrames: 192,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [{ frameOffset: 152, type: "impact_jolt", intensity: 0.66, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "back at the start?", font: "human", size: 78, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "NOPE.", font: "monument", size: 146, color: FINANCE_ACCENT.crimson, tracking: "0.08em", sceneFrameOffset: 148, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 150, intensity: 0.95, direction: "center", impactColor: FINANCE_ACCENT.crimson, emitParticles: true } }],
    },
  },
  {
    id: 3,
    slug: "drop_to_fifty",
    startFrame: 395,
    durationFrames: 266,
    luminance: "accent",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 119, type: "punch_in", intensity: 0.54, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "piggy bank: $100", font: "human", size: 72, color: FINANCE_ACCENT.mintSoft, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "DROPS TO $50.", font: "monument", size: 102, color: "#FFFFFF", tracking: "0.05em", sceneFrameOffset: 115, emphasisTier: "peak", underlineColor: FINANCE_ACCENT.mintSoft, underlineFrameOffset: 124 }],
    },
  },
  {
    id: 4,
    slug: "seventy_five_trap",
    startFrame: 661,
    durationFrames: 396,
    luminance: "light",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "pan_lr",
    cameraImpulses: [{ frameOffset: 196, type: "punch_in", intensity: 0.52, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "+50% on a smaller pile", font: "prestige", size: 72, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "anchor" }],
      spans2: [{ text: "ONLY $75.", font: "monument", size: 122, color: "#FFFFFF", highlightBoxColor: FINANCE_ACCENT.crimson, highlightTextColor: "#FFFFFF", highlightFrameOffset: 98, sceneFrameOffset: 96, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 167,
        lines: {
          spans1: [{ text: "still missing", font: "human", size: 74, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
          spans2: [{ text: "A CHUNK (-$25).", font: "monument", size: 96, color: FINANCE_ACCENT.crimson, tracking: "0.05em", sceneFrameOffset: 142, emphasisTier: "peak" }],
        },
      },
    ],
  },
  {
    id: 5,
    slug: "double_back_seal",
    startFrame: 1057,
    durationFrames: 347,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 34,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 81, type: "punch_in", intensity: 0.56, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "you must double it:", font: "human", size: 72, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "+100% GAIN.", font: "monument", size: 118, color: FINANCE_ACCENT.emerald, tracking: "0.06em", sceneFrameOffset: 76, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 78, intensity: 0.9, direction: "down", impactColor: FINANCE_ACCENT.emerald, emitParticles: true } }],
      spans3: [{ text: "losses hit harder than gains.", font: "prestige", size: 64, color: COLORS.darkText, sceneFrameOffset: 205, emphasisTier: "anchor" }],
    },
  },
];
