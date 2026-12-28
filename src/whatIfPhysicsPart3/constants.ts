import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 3000; // 50.00s @ 60 FPS (VO = 49.34s + 0.66s tail)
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
    slug: "star_silence_hook",
    startFrame: 0,
    durationFrames: 348,
    luminance: "dark",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 259, type: "punch_in", intensity: 0.56, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "a giant star blowing up", font: "human", size: 74, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "IN SPACE...", font: "monument", size: 112, color: SPACE_ACCENT.warmGold, tracking: "0.06em", sceneFrameOffset: 53, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 181,
        lines: {
          spans1: [{ text: "would sound like", font: "prestige", size: 80, color: COLORS.darkText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "TOTAL SILENCE.", font: "monument", size: 104, color: SPACE_ACCENT.warmGold, tracking: "0.05em", sceneFrameOffset: 78, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 80, intensity: 0.9, direction: "down", impactColor: SPACE_ACCENT.warmGold, emitParticles: true } }],
        },
      },
    ],
  },
  {
    id: 2,
    slug: "movie_booms",
    startFrame: 348,
    durationFrames: 220,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [{ frameOffset: 121, type: "punch_in", intensity: 0.5, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "we love huge", font: "human", size: 78, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "MOVIE BOOMS.", font: "monument", size: 108, color: SPACE_ACCENT.deepViolet, tracking: "0.05em", sceneFrameOffset: 121, emphasisTier: "peak", underlineColor: SPACE_ACCENT.deepViolet, underlineFrameOffset: 130 }],
    },
  },
  {
    id: 3,
    slug: "zero_pops",
    startFrame: 568,
    durationFrames: 242,
    luminance: "dark",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 158, type: "impact_jolt", intensity: 0.58, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "your ears wouldn't hear", font: "authority", size: 68, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "ONE SINGLE POP.", font: "monument", size: 100, color: SPACE_ACCENT.softViolet, tracking: "0.05em", sceneFrameOffset: 158, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 160, intensity: 0.88, direction: "center", impactColor: SPACE_ACCENT.softViolet } }],
    },
  },
  {
    id: 4,
    slug: "no_magic_signal",
    startFrame: 810,
    durationFrames: 272,
    luminance: "accent",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "static",
    cameraImpulses: [{ frameOffset: 120, type: "impact_jolt", intensity: 0.62, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "sound isn't", font: "human", size: 78, color: SPACE_ACCENT.paleLavender, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "MAGIC WAVES", font: "monument", size: 106, color: SPACE_ACCENT.deepViolet, highlightBoxColor: SPACE_ACCENT.warmGold, highlightTextColor: SPACE_ACCENT.deepViolet, highlightFrameOffset: 122, sceneFrameOffset: 120, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 122, intensity: 0.9, direction: "center", impactColor: SPACE_ACCENT.warmGold } }],
      spans3: [{ text: "flying through nothing.", font: "prestige", size: 72, color: "#FFFFFF", sceneFrameOffset: 190, emphasisTier: "anchor" }],
    },
  },
  {
    id: 5,
    slug: "domino_row",
    startFrame: 1082,
    durationFrames: 224,
    luminance: "light",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "float_rise",
    cameraImpulses: [{ frameOffset: 102, type: "punch_in", intensity: 0.5, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "picture a row of", font: "human", size: 78, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "DOMINOES.", font: "monument", size: 118, color: SPACE_ACCENT.deepViolet, tracking: "0.06em", sceneFrameOffset: 102, emphasisTier: "peak" }],
    },
  },
  {
    id: 6,
    slug: "clap_chain",
    startFrame: 1306,
    durationFrames: 348,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "pan_lr",
    cameraImpulses: [{ frameOffset: 207, type: "punch_in", intensity: 0.56, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "when you clap", font: "human", size: 78, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "AIR BITS BUMP.", font: "monument", size: 106, color: SPACE_ACCENT.warmGold, tracking: "0.05em", sceneFrameOffset: 104, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 207,
        lines: {
          spans1: [{ text: "passing the wave", font: "prestige", size: 78, color: COLORS.darkText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "TO YOUR EAR.", font: "monument", size: 108, color: SPACE_ACCENT.warmGold, tracking: "0.05em", sceneFrameOffset: 76, emphasisTier: "peak" }],
        },
      },
    ],
  },
  {
    id: 7,
    slug: "earth_packed_air",
    startFrame: 1654,
    durationFrames: 170,
    luminance: "light",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "pan_rl",
    cameraImpulses: [{ frameOffset: 104, type: "punch_in", intensity: 0.5, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "on Earth, air is", font: "human", size: 76, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "PACKED TIGHT.", font: "monument", size: 108, color: SPACE_ACCENT.deepViolet, tracking: "0.05em", sceneFrameOffset: 104, emphasisTier: "peak" }],
    },
  },
  {
    id: 8,
    slug: "sound_speed_767",
    startFrame: 1824,
    durationFrames: 246,
    luminance: "dark",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 89, type: "impact_jolt", intensity: 0.62, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "so sound zooms at", font: "authority", size: 70, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "767 MPH", font: "monument", size: 128, color: SPACE_ACCENT.softViolet, tracking: "0.06em", sceneFrameOffset: 89, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 91, intensity: 0.92, direction: "center", impactColor: SPACE_ACCENT.softViolet, emitParticles: true } }],
    },
  },
  {
    id: 9,
    slug: "empty_space_gap",
    startFrame: 2070,
    durationFrames: 434,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [{ frameOffset: 319, type: "punch_in", intensity: 0.56, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "out in deep space", font: "human", size: 76, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "ALMOST NO AIR.", font: "monument", size: 104, color: SPACE_ACCENT.deepViolet, tracking: "0.05em", sceneFrameOffset: 130, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 239,
        lines: {
          spans1: [{ text: "tiny bits are", font: "prestige", size: 78, color: COLORS.lightText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "TOO FAR APART.", font: "monument", size: 104, color: SPACE_ACCENT.deepViolet, tracking: "0.05em", sceneFrameOffset: 80, emphasisTier: "peak" }],
        },
      },
    ],
  },
  {
    id: 10,
    slug: "zero_sound_seal",
    startFrame: 2504,
    durationFrames: 182,
    luminance: "dark",
    transitionOut: "floor_dive",
    transitionDuration: 10,
    cameraMotion: "static",
    cameraImpulses: [{ frameOffset: 93, type: "impact_jolt", intensity: 0.62, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "no dominoes means", font: "human", size: 76, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "ZERO SOUND.", font: "monument", size: 114, color: SPACE_ACCENT.warmGold, tracking: "0.06em", sceneFrameOffset: 93, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 95, intensity: 0.88, direction: "center", impactColor: SPACE_ACCENT.warmGold } }],
    },
  },
  {
    id: 11,
    slug: "movies_fake_boom",
    startFrame: 2686,
    durationFrames: 314,
    luminance: "light",
    transitionOut: "resolving_fade",
    transitionDuration: 36,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 156, type: "punch_in", intensity: 0.56, durationFrames: 18 }],
    lines: {
      spans1: [{ text: "movies fake the boom", font: "human", size: 74, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "PURE SILENCE", font: "monument", size: 108, color: SPACE_ACCENT.deepViolet, tracking: "0.06em", sceneFrameOffset: 156, emphasisTier: "peak" }],
      spans3: [{ text: "feels way too spooky.", font: "prestige", size: 72, color: COLORS.lightText, sceneFrameOffset: 204, emphasisTier: "anchor" }],
    },
  },
];
