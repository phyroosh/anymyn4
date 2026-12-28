import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 1946; // 32.43s @ 60 FPS (VO = 31.88s + 0.55s tail)
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

export const LIFETHINGS_BRAND_THEME: BrandTheme = {
  accentBg: "#1E4E79",
  accentText: "#FFFFFF",
  accentSecondary: "#BAE6FD",
  accentVignette: "#0E263D",
};

export const LIFE_ACCENT = {
  sapphire: "#1E4E79",
  sky: "#38BDF8",
  paleSky: "#BAE6FD",
  deepNavy: "#0E263D",
} as const;

/**
 * 7-scene Whisper-locked timeline for 20-Sec Life Part 6:
 * "Why Expecting Less Makes People Do Worse"
 * Luminance Pendulum (zero consecutive repeats):
 *   dark -> light -> accent -> dark -> light -> accent -> dark
 */
export const SCENES: SceneMeta[] = [
  {
    id: 1,
    slug: "hook_slow_player",
    startFrame: 0,
    durationFrames: 218,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 76, type: "punch_in", intensity: 0.55, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "treat them like a", font: "human", size: 70, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [
        {
          text: "SLOW PLAYER.",
          font: "monument",
          size: 92,
          color: LIFE_ACCENT.sky,
          tracking: "0.06em",
          sceneFrameOffset: 64,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: { triggerFrameOffset: 68, intensity: 0.88, direction: "down", impactColor: LIFE_ACCENT.sky, emitParticles: true },
        },
      ],
      spans3: [{ text: "watch them slow down.", font: "prestige", size: 68, color: COLORS.darkText, sceneFrameOffset: 132, emphasisTier: "anchor" }],
    },
  },
  {
    id: 2,
    slug: "expect_shine",
    startFrame: 218,
    durationFrames: 201,
    luminance: "light",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "gentle_pullback",
    lines: {
      spans1: [{ text: "expect them to", font: "human", size: 72, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "SHINE.", font: "monument", size: 138, color: LIFE_ACCENT.sapphire, tracking: "0.08em", sceneFrameOffset: 44, emphasisTier: "peak", underlineColor: LIFE_ACCENT.sapphire, underlineFrameOffset: 62 }],
      spans3: [{ text: "something wild happens.", font: "prestige", size: 68, color: COLORS.lightText, sceneFrameOffset: 112, emphasisTier: "anchor" }],
    },
  },
  {
    id: 3,
    slug: "rising_stars",
    startFrame: 419,
    durationFrames: 285,
    luminance: "accent",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 196, type: "punch_in", intensity: 0.58, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "random kids picked as", font: "authority", size: 60, color: LIFE_ACCENT.paleSky, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [
        {
          text: "RISING STARS.",
          font: "monument",
          size: 94,
          color: LIFE_ACCENT.deepNavy,
          highlightBoxColor: "#FFFFFF",
          highlightTextColor: LIFE_ACCENT.sapphire,
          highlightFrameOffset: 194,
          sceneFrameOffset: 186,
          emphasisTier: "peak",
        },
      ],
    },
  },
  {
    id: 4,
    slug: "teachers_hope",
    startFrame: 704,
    durationFrames: 231,
    luminance: "dark",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "static",
    lines: {
      spans1: [{ text: "nothing about them changed.", font: "authority", size: 58, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "ONLY HOPE.", font: "monument", size: 118, color: LIFE_ACCENT.sky, tracking: "0.07em", sceneFrameOffset: 120, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 124, intensity: 0.85, direction: "center", impactColor: LIFE_ACCENT.sky } }],
    },
  },
  {
    id: 5,
    slug: "warm_smiles",
    startFrame: 935,
    durationFrames: 203,
    luminance: "light",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "pan_lr",
    lines: {
      spans1: [{ text: "warm smiles. extra hints.", font: "prestige", size: 74, color: LIFE_ACCENT.sapphire, sceneFrameOffset: 0, emphasisTier: "anchor" }],
      spans2: [{ text: "PATIENCE.", font: "monument", size: 116, color: LIFE_ACCENT.sapphire, tracking: "0.07em", sceneFrameOffset: 112, emphasisTier: "peak", underlineColor: LIFE_ACCENT.sapphire, underlineFrameOffset: 132 }],
    },
  },
  {
    id: 6,
    slug: "tiny_mirror",
    startFrame: 1138,
    durationFrames: 421,
    luminance: "accent",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "gentle_pullback",
    lines: {
      spans1: [{ text: "those random kids", font: "human", size: 70, color: LIFE_ACCENT.paleSky, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "JUMPED AHEAD.", font: "monument", size: 96, color: "#FFFFFF", tracking: "0.06em", sceneFrameOffset: 112, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 222,
        lines: {
          spans1: [{ text: "like a tiny", font: "human", size: 72, color: LIFE_ACCENT.paleSky, sceneFrameOffset: 0, emphasisTier: "ambient" }],
          spans2: [{ text: "MIRROR.", font: "monument", size: 132, color: "#FFFFFF", tracking: "0.08em", sceneFrameOffset: 38, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 44, intensity: 0.88, direction: "center", impactColor: "#FFFFFF" } }],
        },
      },
    ],
  },
  {
    id: 7,
    slug: "bet_big_seal",
    startFrame: 1559,
    durationFrames: 387,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 36,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 202, type: "punch_in", intensity: 0.56, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "expect less?", font: "authority", size: 68, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "you pull them down.", font: "prestige", size: 84, color: COLORS.darkText, sceneFrameOffset: 54, emphasisTier: "anchor" }],
    },
    subBeats: [
      {
        startFrameOffset: 182,
        lines: {
          spans1: [{ text: "bet big today.", font: "human", size: 74, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
          spans2: [{ text: "WATCH THEM GROW.", font: "monument", size: 86, color: LIFE_ACCENT.sky, tracking: "0.06em", sceneFrameOffset: 112, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 118, intensity: 0.88, direction: "center", impactColor: LIFE_ACCENT.sky, emitParticles: true } }],
        },
      },
    ],
  },
];
