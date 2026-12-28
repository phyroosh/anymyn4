import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 2808; // 46.80s @ 60 FPS (VO = 46.25s + 0.55s tail)
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

export const LIFETHINGS_BRAND_THEME: BrandTheme = {
  accentBg: "#1E4E79",
  accentText: "#FFFFFF",
  accentSecondary: "#BAE6FD",
  accentVignette: "#0E263D",
};

export const LT_ACCENT = {
  sapphire: "#1E4E79",
  sky: "#38BDF8",
  paleSky: "#BAE6FD",
  deepNavy: "#0E263D",
} as const;

/**
 * 9-scene Whisper-locked timeline for Lifethings Part 15:
 * "Why You Suddenly See New Words Everywhere"
 * Luminance Pendulum (zero consecutive repeats):
 *   dark -> light -> accent -> dark -> light -> accent -> dark -> light -> dark
 */
export const SCENES: SceneMeta[] = [
  {
    id: 1,
    slug: "hook_new_word",
    startFrame: 0,
    durationFrames: 248,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 118, type: "punch_in", intensity: 0.55, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "learn a brand-new", font: "human", size: 70, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [
        {
          text: "WORD.",
          font: "monument",
          size: 132,
          color: LT_ACCENT.sky,
          tracking: "0.08em",
          sceneFrameOffset: 68,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: { triggerFrameOffset: 72, intensity: 0.88, direction: "down", impactColor: LT_ACCENT.sky, emitParticles: true },
        },
      ],
      spans3: [{ text: "hear it everywhere?", font: "prestige", size: 72, color: COLORS.darkText, sceneFrameOffset: 140, emphasisTier: "anchor" }],
    },
  },
  {
    id: 2,
    slug: "overnight_question",
    startFrame: 248,
    durationFrames: 184,
    luminance: "light",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "gentle_pullback",
    lines: {
      spans1: [{ text: "did the whole world", font: "authority", size: 62, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "switch overnight?", font: "prestige", size: 96, color: LT_ACCENT.sapphire, sceneFrameOffset: 72, emphasisTier: "peak", underlineColor: LT_ACCENT.sapphire, underlineFrameOffset: 94 }],
    },
  },
  {
    id: 3,
    slug: "magic_highlighter",
    startFrame: 432,
    durationFrames: 200,
    luminance: "accent",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 118, type: "punch_in", intensity: 0.6, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "nope. your brain lit a", font: "human", size: 68, color: LT_ACCENT.paleSky, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [
        {
          text: "HIGHLIGHTER.",
          font: "monument",
          size: 94,
          color: LT_ACCENT.deepNavy,
          highlightBoxColor: "#FFFFFF",
          highlightTextColor: LT_ACCENT.sapphire,
          highlightFrameOffset: 116,
          sceneFrameOffset: 108,
          emphasisTier: "peak",
        },
      ],
    },
  },
  {
    id: 4,
    slug: "red_jeep",
    startFrame: 632,
    durationFrames: 290,
    luminance: "dark",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "static",
    cameraImpulses: [{ frameOffset: 80, type: "impact_jolt", intensity: 0.56, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "picture buying a", font: "human", size: 70, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "RED JEEP.", font: "monument", size: 122, color: LT_ACCENT.sky, tracking: "0.07em", sceneFrameOffset: 60, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 140,
        lines: {
          spans1: [{ text: "yesterday?", font: "authority", size: 64, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
          spans2: [{ text: "zero spotted.", font: "prestige", size: 104, color: LT_ACCENT.paleSky, sceneFrameOffset: 54, emphasisTier: "anchor" }],
        },
      },
    ],
  },
  {
    id: 5,
    slug: "every_corner",
    startFrame: 922,
    durationFrames: 232,
    luminance: "light",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "pan_lr",
    lines: {
      spans1: [{ text: "suddenly, every", font: "human", size: 70, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "CORNER.", font: "monument", size: 128, color: LT_ACCENT.sapphire, tracking: "0.07em", sceneFrameOffset: 52, emphasisTier: "peak", underlineColor: LT_ACCENT.sapphire, underlineFrameOffset: 70 }],
      spans3: [{ text: "has one parked right there.", font: "authority", size: 58, color: COLORS.lightText, sceneFrameOffset: 120, emphasisTier: "anchor" }],
    },
  },
  {
    id: 6,
    slug: "names_songs",
    startFrame: 1154,
    durationFrames: 418,
    luminance: "accent",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "gentle_pullback",
    lines: {
      spans1: [{ text: "weird names.", font: "prestige", size: 90, color: "#FFFFFF", sceneFrameOffset: 0, emphasisTier: "anchor" }],
      spans2: [{ text: "CATCHY SONGS.", font: "monument", size: 102, color: "#FFFFFF", tracking: "0.06em", sceneFrameOffset: 120, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 256,
        lines: {
          spans1: [{ text: "they were", font: "human", size: 74, color: LT_ACCENT.paleSky, sceneFrameOffset: 0, emphasisTier: "ambient" }],
          spans2: [{ text: "always there.", font: "prestige", size: 106, color: "#FFFFFF", sceneFrameOffset: 48, emphasisTier: "anchor", underlineColor: "#FFFFFF", underlineFrameOffset: 68 }],
        },
      },
    ],
  },
  {
    id: 7,
    slug: "background_bin",
    startFrame: 1572,
    durationFrames: 406,
    luminance: "dark",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    lines: {
      spans1: [{ text: "tossed in the", font: "authority", size: 64, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "BACKGROUND BIN.", font: "monument", size: 92, color: LT_ACCENT.sky, tracking: "0.05em", sceneFrameOffset: 68, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 196,
        lines: {
          spans1: [{ text: "once noticed, pinned to", font: "human", size: 64, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
          spans2: [{ text: "FRONT WALL.", font: "monument", size: 108, color: LT_ACCENT.sky, tracking: "0.06em", sceneFrameOffset: 88, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 94, intensity: 0.85, direction: "down", impactColor: LT_ACCENT.sky } }],
        },
      },
    ],
  },
  {
    id: 8,
    slug: "spotlight_trick",
    startFrame: 1978,
    durationFrames: 667,
    luminance: "light",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "pan_rl",
    cameraImpulses: [{ frameOffset: 295, type: "punch_in", intensity: 0.56, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "brain shouts:", font: "authority", size: 62, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "“it’s everywhere!”", font: "prestige", size: 96, color: LT_ACCENT.sapphire, sceneFrameOffset: 92, emphasisTier: "anchor" }],
    },
    subBeats: [
      {
        startFrameOffset: 246,
        lines: {
          spans1: [{ text: "that’s the", font: "human", size: 74, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
          spans2: [{ text: "SPOTLIGHT.", font: "monument", size: 112, color: LT_ACCENT.sapphire, tracking: "0.07em", sceneFrameOffset: 38, emphasisTier: "peak", underlineColor: LT_ACCENT.sapphire, underlineFrameOffset: 58 }],
          spans3: [{ text: "not a magic spike.", font: "authority", size: 62, color: COLORS.lightText, sceneFrameOffset: 92, emphasisTier: "anchor" }],
        },
      },
      {
        startFrameOffset: 440,
        lines: {
          spans1: [{ text: "feels brand new?", font: "prestige", size: 88, color: LT_ACCENT.sapphire, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "just smile.", font: "human", size: 82, color: COLORS.lightText, sceneFrameOffset: 96, emphasisTier: "anchor" }],
        },
      },
    ],
  },
  {
    id: 9,
    slug: "filter_seal",
    startFrame: 2645,
    durationFrames: 163,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 36,
    cameraMotion: "slow_push",
    lines: {
      spans1: [{ text: "world didn’t change.", font: "authority", size: 62, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "YOUR FILTER.", font: "monument", size: 110, color: LT_ACCENT.sky, tracking: "0.07em", sceneFrameOffset: 80, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 84, intensity: 0.9, direction: "center", impactColor: LT_ACCENT.sky, emitParticles: true } }],
      spans3: [{ text: "did.", font: "prestige", size: 78, color: COLORS.darkText, sceneFrameOffset: 108, emphasisTier: "anchor" }],
    },
  },
];
