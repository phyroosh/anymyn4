import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 2862; // 47.70s @ 60 FPS (VO = 47.17s + 0.53s tail)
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
} as const;

export const SCENES: SceneMeta[] = [
  {
    id: 1,
    slug: "sun_vanish_hook",
    startFrame: 0,
    durationFrames: 318,
    luminance: "dark",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 234, type: "punch_in", intensity: 0.56, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "if the Sun vanished", font: "human", size: 76, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "RIGHT NOW...", font: "monument", size: 112, color: SPACE_ACCENT.warmGold, tracking: "0.06em", sceneFrameOffset: 70, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 151,
        lines: {
          spans1: [{ text: "no one would notice for", font: "prestige", size: 74, color: COLORS.darkText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "8+ MINUTES.", font: "monument", size: 112, color: SPACE_ACCENT.warmGold, tracking: "0.05em", sceneFrameOffset: 83, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 85, intensity: 0.9, direction: "down", impactColor: SPACE_ACCENT.warmGold, emitParticles: true } }],
        },
      },
    ],
  },
  {
    id: 2,
    slug: "instant_black_myth",
    startFrame: 318,
    durationFrames: 272,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [{ frameOffset: 208, type: "punch_in", intensity: 0.52, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "pitch black right away?", font: "human", size: 74, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "NOPE.", font: "monument", size: 132, color: SPACE_ACCENT.deepViolet, tracking: "0.06em", sceneFrameOffset: 208, emphasisTier: "peak", underlineColor: SPACE_ACCENT.deepViolet, underlineFrameOffset: 216 }],
    },
  },
  {
    id: 3,
    slug: "ninety_three_m",
    startFrame: 590,
    durationFrames: 356,
    luminance: "dark",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 30, type: "impact_jolt", intensity: 0.58, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "the Sun is away by", font: "human", size: 76, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "93M MILES.", font: "monument", size: 118, color: SPACE_ACCENT.softViolet, tracking: "0.05em", sceneFrameOffset: 30, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 32, intensity: 0.88, direction: "center", impactColor: SPACE_ACCENT.softViolet } }],
    },
  },
  {
    id: 4,
    slug: "eight_min_twenty",
    startFrame: 946,
    durationFrames: 283,
    luminance: "accent",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "static",
    cameraImpulses: [{ frameOffset: 85, type: "impact_jolt", intensity: 0.65, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "light takes", font: "human", size: 76, color: SPACE_ACCENT.paleLavender, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "8 MIN 20 SEC", font: "monument", size: 106, color: SPACE_ACCENT.deepViolet, highlightBoxColor: SPACE_ACCENT.warmGold, highlightTextColor: SPACE_ACCENT.deepViolet, highlightFrameOffset: 87, sceneFrameOffset: 85, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 87, intensity: 0.92, direction: "center", impactColor: SPACE_ACCENT.warmGold } }],
      spans3: [{ text: "to reach your eyes.", font: "prestige", size: 72, color: "#FFFFFF", sceneFrameOffset: 180, emphasisTier: "anchor" }],
    },
  },
  {
    id: 5,
    slug: "gravity_same_limit",
    startFrame: 1229,
    durationFrames: 283,
    luminance: "light",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "float_rise",
    cameraImpulses: [{ frameOffset: 198, type: "punch_in", intensity: 0.56, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "gravity has the", font: "human", size: 78, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "SAME LIMIT.", font: "monument", size: 112, color: SPACE_ACCENT.deepViolet, tracking: "0.05em", sceneFrameOffset: 198, emphasisTier: "peak" }],
    },
  },
  {
    id: 6,
    slug: "ball_string_analogy",
    startFrame: 1512,
    durationFrames: 288,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "pan_lr",
    cameraImpulses: [{ frameOffset: 143, type: "punch_in", intensity: 0.56, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "snip a spinning string", font: "prestige", size: 76, color: COLORS.darkText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
      spans2: [{ text: "FLIES STRAIGHT.", font: "monument", size: 102, color: SPACE_ACCENT.warmGold, tracking: "0.05em", sceneFrameOffset: 204, emphasisTier: "peak" }],
    },
  },
  {
    id: 7,
    slug: "ghost_sun_orbit",
    startFrame: 1800,
    durationFrames: 475,
    luminance: "light",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "pan_rl",
    cameraImpulses: [{ frameOffset: 329, type: "punch_in", intensity: 0.56, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "the sky stays", font: "human", size: 76, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "BRIGHT BLUE.", font: "monument", size: 112, color: SPACE_ACCENT.deepViolet, tracking: "0.05em", sceneFrameOffset: 166, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 245,
        lines: {
          spans1: [{ text: "curving around a", font: "prestige", size: 76, color: COLORS.lightText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "GHOST SUN.", font: "monument", size: 116, color: SPACE_ACCENT.deepViolet, tracking: "0.05em", sceneFrameOffset: 84, emphasisTier: "peak" }],
        },
      },
    ],
  },
  {
    id: 8,
    slug: "lights_out_snap",
    startFrame: 2275,
    durationFrames: 143,
    luminance: "dark",
    transitionOut: "floor_dive",
    transitionDuration: 10,
    cameraMotion: "static",
    cameraImpulses: [{ frameOffset: 71, type: "impact_jolt", intensity: 0.65, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "then boom —", font: "human", size: 76, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "LIGHTS OUT.", font: "monument", size: 116, color: SPACE_ACCENT.warmGold, tracking: "0.06em", sceneFrameOffset: 71, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 73, intensity: 0.92, direction: "center", impactColor: SPACE_ACCENT.warmGold, emitParticles: true } }],
    },
  },
  {
    id: 9,
    slug: "straight_line_launch",
    startFrame: 2418,
    durationFrames: 245,
    luminance: "light",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [{ frameOffset: 107, type: "punch_in", intensity: 0.52, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "Earth lets go into", font: "human", size: 74, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "A STRAIGHT LINE.", font: "monument", size: 100, color: SPACE_ACCENT.deepViolet, tracking: "0.04em", sceneFrameOffset: 107, emphasisTier: "peak" }],
    },
  },
  {
    id: 10,
    slug: "sixty_seven_k_seal",
    startFrame: 2663,
    durationFrames: 199,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 30,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 43, type: "impact_jolt", intensity: 0.62, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "shooting off at", font: "authority", size: 68, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "67,000 MPH.", font: "monument", size: 112, color: SPACE_ACCENT.softViolet, tracking: "0.05em", sceneFrameOffset: 43, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 45, intensity: 0.9, direction: "center", impactColor: SPACE_ACCENT.softViolet, emitParticles: true } }],
    },
  },
];
