import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 2088; // 34.80s @ 60 FPS (VO 34.14s + 0.66s tail)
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

// Luminance Pendulum: dark -> light -> accent -> light -> accent -> dark
export const SCENES: SceneMeta[] = [
  {
    id: 1,
    slug: "paycheck_slice",
    startFrame: 0,
    durationFrames: 310,
    luminance: "dark",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 113, type: "impact_jolt", intensity: 0.54, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "every paycheck slice", font: "human", size: 72, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "DISAPPEARS.", font: "monument", size: 110, color: FINANCE_ACCENT.emerald, tracking: "0.05em", sceneFrameOffset: 110, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 112, intensity: 0.86, direction: "down", impactColor: FINANCE_ACCENT.emerald, emitParticles: true } }],
    },
  },
  {
    id: 2,
    slug: "neighborhood_jar",
    startFrame: 310,
    durationFrames: 415,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [{ frameOffset: 367, type: "punch_in", intensity: 0.54, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "whole neighborhood:", font: "human", size: 72, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "BIG GLASS JAR.", font: "monument", size: 104, color: FINANCE_ACCENT.emeraldDeep, tracking: "0.05em", sceneFrameOffset: 206, emphasisTier: "anchor" }],
    },
    subBeats: [
      {
        startFrameOffset: 321,
        lines: {
          spans1: [{ text: "that shared jar is", font: "prestige", size: 74, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
          spans2: [{ text: "TAXES.", font: "monument", size: 132, color: "#FFFFFF", highlightBoxColor: FINANCE_ACCENT.emeraldDeep, highlightTextColor: "#FFFFFF", highlightFrameOffset: 44, sceneFrameOffset: 42, emphasisTier: "peak" }],
        },
      },
    ],
  },
  {
    id: 3,
    slug: "solo_impossible",
    startFrame: 725,
    durationFrames: 315,
    luminance: "accent",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 260, type: "impact_jolt", intensity: 0.52, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "nobody can buy their own", font: "human", size: 68, color: FINANCE_ACCENT.mintSoft, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "FIRE TRUCK.", font: "monument", size: 108, color: "#FFFFFF", tracking: "0.05em", sceneFrameOffset: 252, emphasisTier: "peak", underlineColor: FINANCE_ACCENT.mintSoft, underlineFrameOffset: 260 }],
    },
  },
  {
    id: 4,
    slug: "shared_block",
    startFrame: 1040,
    durationFrames: 478,
    luminance: "light",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "pan_lr",
    cameraImpulses: [{ frameOffset: 292, type: "punch_in", intensity: 0.5, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "drop a small slice in.", font: "human", size: 72, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "SHARED JAR.", font: "monument", size: 112, color: FINANCE_ACCENT.emeraldDeep, tracking: "0.05em", sceneFrameOffset: 110, emphasisTier: "anchor" }],
    },
    subBeats: [
      {
        startFrameOffset: 224,
        lines: {
          spans1: [{ text: "the whole block gets", font: "prestige", size: 70, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
          spans2: [{ text: "ROADS & SCHOOLS.", font: "monument", size: 92, color: "#FFFFFF", highlightBoxColor: FINANCE_ACCENT.emeraldDeep, highlightTextColor: "#FFFFFF", highlightFrameOffset: 68, sceneFrameOffset: 64, emphasisTier: "peak" }],
        },
      },
    ],
  },
  {
    id: 5,
    slug: "group_tab",
    startFrame: 1518,
    durationFrames: 316,
    luminance: "accent",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 174, type: "punch_in", intensity: 0.54, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "not a black hole —", font: "human", size: 72, color: FINANCE_ACCENT.mintSoft, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "GROUP TAB.", font: "monument", size: 116, color: FINANCE_ACCENT.emeraldDeep, highlightBoxColor: FINANCE_ACCENT.mintSoft, highlightTextColor: FINANCE_ACCENT.emeraldDeep, highlightFrameOffset: 174, sceneFrameOffset: 168, emphasisTier: "peak" }],
    },
  },
  {
    id: 6,
    slug: "road_jar_seal",
    startFrame: 1834,
    durationFrames: 254,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 34,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 153, type: "punch_in", intensity: 0.52, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "next payday, see the", font: "human", size: 72, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "ROAD JAR.", font: "monument", size: 120, color: FINANCE_ACCENT.emerald, tracking: "0.06em", sceneFrameOffset: 146, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 148, intensity: 0.86, direction: "down", impactColor: FINANCE_ACCENT.emerald, emitParticles: true } }],
    },
  },
];
