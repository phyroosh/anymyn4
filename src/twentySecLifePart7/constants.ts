import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 2118; // 35.30s @ 60 FPS (VO = 34.81s + 0.49s tail)
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

export const TSL_BRAND_THEME: BrandTheme = {
  accentBg: "#1E4E79",
  accentText: "#FFFFFF",
  accentSecondary: "#DBEAFE",
  accentVignette: "#0F2B46",
};

export const TSL_ACCENT = {
  brandBlue: "#1E4E79",
  sky: "#38BDF8",
  amber: "#FDE68A",
  emerald: "#22A06B",
  coral: "#F87171",
  paleBlue: "#DBEAFE",
} as const;

export const SCENES: SceneMeta[] = [
  {
    id: 1,
    slug: "huge_favor_hook",
    startFrame: 0,
    durationFrames: 219,
    luminance: "dark",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 138, type: "impact_jolt", intensity: 0.58, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "want a yes to a huge favor?", font: "human", size: 70, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "NOT FIRST.", font: "monument", size: 118, color: TSL_ACCENT.amber, tracking: "0.05em", sceneFrameOffset: 130, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 132, intensity: 0.9, direction: "down", impactColor: TSL_ACCENT.amber, emitParticles: true } }],
    },
  },
  {
    id: 2,
    slug: "giant_lawn_sign",
    startFrame: 219,
    durationFrames: 390,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [{ frameOffset: 304, type: "punch_in", intensity: 0.52, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "classic neighborhood test", font: "human", size: 70, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "BIG ASK.", font: "monument", size: 120, color: TSL_ACCENT.brandBlue, tracking: "0.05em", sceneFrameOffset: 80, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 149,
        lines: {
          spans1: [{ text: "plant a giant ugly", font: "prestige", size: 74, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "LAWN SIGN.", font: "monument", size: 114, color: TSL_ACCENT.coral, tracking: "0.05em", sceneFrameOffset: 155, emphasisTier: "peak" }],
        },
      },
    ],
  },
  {
    id: 3,
    slug: "seventeen_pct",
    startFrame: 609,
    durationFrames: 139,
    luminance: "dark",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 33, type: "impact_jolt", intensity: 0.62, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "asked straight up, only", font: "authority", size: 68, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "17% YES.", font: "monument", size: 124, color: TSL_ACCENT.coral, tracking: "0.05em", sceneFrameOffset: 28, emphasisTier: "peak" }],
    },
  },
  {
    id: 4,
    slug: "tiny_window_card",
    startFrame: 748,
    durationFrames: 368,
    luminance: "accent",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "pan_lr",
    cameraImpulses: [{ frameOffset: 250, type: "punch_in", intensity: 0.52, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "then they tried a", font: "human", size: 74, color: TSL_ACCENT.paleBlue, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "TINY TWIST.", font: "monument", size: 114, color: TSL_ACCENT.amber, tracking: "0.05em", sceneFrameOffset: 60, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 157,
        lines: {
          spans1: [{ text: "a tiny window card —", font: "prestige", size: 72, color: "#FFFFFF", sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "EASY YES.", font: "monument", size: 118, color: TSL_ACCENT.brandBlue, highlightBoxColor: TSL_ACCENT.amber, highlightTextColor: TSL_ACCENT.brandBlue, highlightFrameOffset: 140, sceneFrameOffset: 136, emphasisTier: "peak" }],
        },
      },
    ],
  },
  {
    id: 5,
    slug: "two_weeks_later",
    startFrame: 1116,
    durationFrames: 184,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "float_rise",
    cameraImpulses: [{ frameOffset: 102, type: "punch_in", intensity: 0.5, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "two weeks later, they asked for", font: "human", size: 68, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "THE BIG SIGN.", font: "monument", size: 108, color: TSL_ACCENT.brandBlue, tracking: "0.05em", sceneFrameOffset: 94, emphasisTier: "peak", underlineColor: TSL_ACCENT.brandBlue, underlineFrameOffset: 102 }],
    },
  },
  {
    id: 6,
    slug: "seventy_six_pct",
    startFrame: 1300,
    durationFrames: 151,
    luminance: "dark",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "static",
    cameraImpulses: [{ frameOffset: 21, type: "impact_jolt", intensity: 0.68, durationFrames: 18 }],
    lines: {
      spans1: [{ text: "after one tiny yes", font: "prestige", size: 74, color: COLORS.darkText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
      spans2: [{ text: "76% YES.", font: "monument", size: 128, color: TSL_ACCENT.emerald, tracking: "0.05em", sceneFrameOffset: 18, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 20, intensity: 0.94, direction: "center", impactColor: TSL_ACCENT.emerald, emitParticles: true } }],
    },
  },
  {
    id: 7,
    slug: "changed_story",
    startFrame: 1451,
    durationFrames: 294,
    luminance: "light",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "pan_rl",
    cameraImpulses: [{ frameOffset: 253, type: "punch_in", intensity: 0.52, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "how did one tiny card", font: "human", size: 72, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "FLIP IT?", font: "monument", size: 120, color: TSL_ACCENT.brandBlue, tracking: "0.05em", sceneFrameOffset: 98, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 193,
        lines: {
          spans1: [{ text: "it changed their", font: "prestige", size: 76, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "STORY.", font: "monument", size: 126, color: TSL_ACCENT.brandBlue, tracking: "0.05em", sceneFrameOffset: 50, emphasisTier: "peak" }],
        },
      },
    ],
  },
  {
    id: 8,
    slug: "helpful_type",
    startFrame: 1745,
    durationFrames: 156,
    luminance: "dark",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 105, type: "punch_in", intensity: 0.54, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "they thought: hey, i'm the", font: "human", size: 68, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "HELPFUL TYPE.", font: "monument", size: 106, color: TSL_ACCENT.sky, tracking: "0.05em", sceneFrameOffset: 90, emphasisTier: "peak" }],
    },
  },
  {
    id: 9,
    slug: "wear_the_badge",
    startFrame: 1901,
    durationFrames: 217,
    luminance: "accent",
    transitionOut: "resolving_fade",
    transitionDuration: 30,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 156, type: "impact_jolt", intensity: 0.58, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "once you wear the badge, big yes", font: "human", size: 64, color: TSL_ACCENT.paleBlue, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "FEELS NATURAL.", font: "monument", size: 102, color: TSL_ACCENT.amber, tracking: "0.04em", sceneFrameOffset: 132, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 134, intensity: 0.9, direction: "center", impactColor: TSL_ACCENT.amber, emitParticles: true } }],
    },
  },
];
