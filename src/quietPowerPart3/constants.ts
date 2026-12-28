import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 2538; // 42.30s @ 60 FPS (VO = 41.75s + 0.55s tail)
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

export const LIFETHINGS_BRAND_THEME: BrandTheme = {
  accentBg: "#1E4E79",
  accentText: "#FFFFFF",
  accentSecondary: "#BAE6FD",
  accentVignette: "#0E263D",
};

export const QP_ACCENT = {
  sapphire: "#1E4E79",
  sky: "#38BDF8",
  paleSky: "#BAE6FD",
  deepNavy: "#0E263D",
} as const;

/**
 * 9-scene Whisper-locked timeline for Quiet Power Part 3:
 * "Repeat Their Last 3 Words to Get Truth"
 * Luminance Pendulum (zero consecutive repeats):
 *   dark -> light -> accent -> dark -> light -> accent -> dark -> light -> dark
 */
export const SCENES: SceneMeta[] = [
  {
    id: 1,
    slug: "hook_three_words",
    startFrame: 0,
    durationFrames: 424,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 301, type: "punch_in", intensity: 0.55, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "want the", font: "human", size: 78, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "whole truth?", font: "prestige", size: 102, color: COLORS.darkText, sceneFrameOffset: 42, emphasisTier: "anchor", underlineColor: QP_ACCENT.sky, underlineFrameOffset: 88 }],
    },
    subBeats: [
      {
        startFrameOffset: 230,
        lines: {
          spans1: [{ text: "repeat their last", font: "authority", size: 64, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
          spans2: [
            {
              text: "3 WORDS.",
              font: "monument",
              size: 132,
              color: QP_ACCENT.sky,
              tracking: "0.08em",
              sceneFrameOffset: 68,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: { triggerFrameOffset: 72, intensity: 0.88, direction: "down", impactColor: QP_ACCENT.sky, emitParticles: true },
            },
          ],
          spans3: [{ text: "softly.", font: "human", size: 76, color: QP_ACCENT.paleSky, sceneFrameOffset: 112, emphasisTier: "anchor" }],
        },
      },
    ],
  },
  {
    id: 2,
    slug: "friend_messy",
    startFrame: 424,
    durationFrames: 241,
    luminance: "light",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "gentle_pullback",
    lines: {
      spans1: [{ text: "a friend sighs,", font: "human", size: 72, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "“really messy.”", font: "prestige", size: 96, color: QP_ACCENT.sapphire, sceneFrameOffset: 140, emphasisTier: "anchor", underlineColor: QP_ACCENT.sapphire, underlineFrameOffset: 170 }],
    },
  },
  {
    id: 3,
    slug: "advice_shuts_door",
    startFrame: 665,
    durationFrames: 238,
    luminance: "accent",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 181, type: "impact_jolt", intensity: 0.62, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "jump in with advice?", font: "authority", size: 62, color: QP_ACCENT.paleSky, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [
        {
          text: "DOOR SHUT.",
          font: "monument",
          size: 118,
          color: QP_ACCENT.deepNavy,
          highlightBoxColor: "#FFFFFF",
          highlightTextColor: QP_ACCENT.sapphire,
          highlightFrameOffset: 178,
          sceneFrameOffset: 140,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: { triggerFrameOffset: 180, intensity: 0.9, direction: "center", impactColor: "#FFFFFF" },
        },
      ],
    },
  },
  {
    id: 4,
    slug: "calm_beat",
    startFrame: 903,
    durationFrames: 276,
    luminance: "dark",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "static",
    lines: {
      spans1: [{ text: "pause for", font: "human", size: 74, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "ONE BEAT.", font: "monument", size: 124, color: QP_ACCENT.sky, tracking: "0.08em", sceneFrameOffset: 80, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 158,
        lines: {
          spans1: [{ text: "lift your voice", font: "authority", size: 64, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
          spans2: [{ text: "just a hair.", font: "prestige", size: 96, color: QP_ACCENT.sky, sceneFrameOffset: 44, emphasisTier: "anchor" }],
        },
      },
    ],
  },
  {
    id: 5,
    slug: "echo_question",
    startFrame: 1179,
    durationFrames: 222,
    luminance: "light",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "pan_lr",
    cameraImpulses: [{ frameOffset: 85, type: "punch_in", intensity: 0.5, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "echo softly:", font: "human", size: 72, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "“really messy?”", font: "prestige", size: 98, color: QP_ACCENT.sapphire, sceneFrameOffset: 62, emphasisTier: "peak", underlineColor: QP_ACCENT.sapphire, underlineFrameOffset: 88 }],
      spans3: [{ text: "then stay quiet.", font: "authority", size: 64, color: COLORS.lightText, sceneFrameOffset: 158, emphasisTier: "anchor" }],
    },
  },
  {
    id: 6,
    slug: "safe_and_heard",
    startFrame: 1401,
    durationFrames: 538,
    luminance: "accent",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    lines: {
      spans1: [{ text: "they feel", font: "human", size: 76, color: QP_ACCENT.paleSky, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "SAFE & HEARD.", font: "monument", size: 108, color: "#FFFFFF", tracking: "0.06em", sceneFrameOffset: 136, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 245,
        lines: {
          spans1: [{ text: "they share the", font: "authority", size: 62, color: QP_ACCENT.paleSky, sceneFrameOffset: 0, emphasisTier: "ambient" }],
          spans2: [{ text: "real story.", font: "prestige", size: 108, color: "#FFFFFF", sceneFrameOffset: 36, emphasisTier: "anchor", underlineColor: "#FFFFFF", underlineFrameOffset: 60 }],
        },
      },
      {
        startFrameOffset: 365,
        lines: {
          spans1: [{ text: "what went wrong.", font: "human", size: 76, color: "#FFFFFF", sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "what hurt most.", font: "prestige", size: 84, color: QP_ACCENT.paleSky, sceneFrameOffset: 75, emphasisTier: "anchor" }],
        },
      },
    ],
  },
  {
    id: 7,
    slug: "kind_not_sneaky",
    startFrame: 1939,
    durationFrames: 140,
    luminance: "dark",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "static",
    lines: {
      spans1: [{ text: "keep it", font: "human", size: 76, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "KIND.", font: "monument", size: 138, color: QP_ACCENT.sky, tracking: "0.10em", sceneFrameOffset: 36, emphasisTier: "peak" }],
      spans3: [{ text: "never sneaky.", font: "prestige", size: 74, color: COLORS.darkText, sceneFrameOffset: 78, emphasisTier: "anchor" }],
    },
  },
  {
    id: 8,
    slug: "one_vs_ten",
    startFrame: 2079,
    durationFrames: 244,
    luminance: "light",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [{ frameOffset: 97, type: "impact_jolt", intensity: 0.56, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "1 soft echo", font: "prestige", size: 92, color: QP_ACCENT.sapphire, sceneFrameOffset: 0, emphasisTier: "anchor" }],
      spans2: [{ text: "BEATS 10.", font: "monument", size: 122, color: QP_ACCENT.sapphire, tracking: "0.06em", sceneFrameOffset: 94, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 98, intensity: 0.85, direction: "center", impactColor: QP_ACCENT.sapphire } }],
      spans3: [{ text: "pushy questions.", font: "authority", size: 62, color: COLORS.lightSecondary, sceneFrameOffset: 132, emphasisTier: "ambient" }],
    },
  },
  {
    id: 9,
    slug: "try_three_seal",
    startFrame: 2323,
    durationFrames: 215,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 36,
    cameraMotion: "slow_push",
    lines: {
      spans1: [{ text: "someone holds back?", font: "human", size: 72, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "TRY 3 WORDS.", font: "monument", size: 112, color: QP_ACCENT.sky, tracking: "0.08em", sceneFrameOffset: 118, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 122, intensity: 0.85, direction: "center", impactColor: QP_ACCENT.sky, emitParticles: true } }],
    },
  },
];
