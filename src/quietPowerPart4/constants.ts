import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 2408; // 40.14s @ 60 FPS (VO = 39.59s + 0.55s tail)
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
 * 9-scene Whisper-locked timeline for Quiet Power Part 4:
 * "The Calm Line That Stops Someone Interrupting You"
 * Luminance Pendulum (zero consecutive repeats):
 *   dark -> light -> accent -> dark -> light -> accent -> dark -> light -> dark
 */
export const SCENES: SceneMeta[] = [
  {
    id: 1,
    slug: "hook_cutoff",
    startFrame: 0,
    durationFrames: 244,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 72, type: "punch_in", intensity: 0.56, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "someone cuts you off", font: "human", size: 70, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [
        {
          text: "MID-SENTENCE.",
          font: "monument",
          size: 86,
          color: QP_ACCENT.sky,
          tracking: "0.06em",
          sceneFrameOffset: 68,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: { triggerFrameOffset: 72, intensity: 0.88, direction: "down", impactColor: QP_ACCENT.sky, emitParticles: true },
        },
      ],
      spans3: [{ text: "most people pick wrong.", font: "prestige", size: 68, color: COLORS.darkText, sceneFrameOffset: 136, emphasisTier: "anchor" }],
    },
  },
  {
    id: 2,
    slug: "shrink_or_snap",
    startFrame: 244,
    durationFrames: 240,
    luminance: "light",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "gentle_pullback",
    lines: {
      spans1: [{ text: "shrink back quiet.", font: "prestige", size: 84, color: QP_ACCENT.sapphire, sceneFrameOffset: 0, emphasisTier: "anchor" }],
      spans2: [{ text: "OR SNAP LOUD.", font: "monument", size: 100, color: QP_ACCENT.sapphire, tracking: "0.06em", sceneFrameOffset: 112, emphasisTier: "peak", underlineColor: QP_ACCENT.sapphire, underlineFrameOffset: 134 }],
    },
  },
  {
    id: 3,
    slug: "hand_over_power",
    startFrame: 484,
    durationFrames: 140,
    luminance: "accent",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 75, type: "impact_jolt", intensity: 0.6, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "both hand over", font: "human", size: 74, color: QP_ACCENT.paleSky, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [
        {
          text: "THE POWER.",
          font: "monument",
          size: 110,
          color: QP_ACCENT.deepNavy,
          highlightBoxColor: "#FFFFFF",
          highlightTextColor: QP_ACCENT.sapphire,
          highlightFrameOffset: 74,
          sceneFrameOffset: 68,
          emphasisTier: "peak",
        },
      ],
    },
  },
  {
    id: 4,
    slug: "calm_line_setup",
    startFrame: 624,
    durationFrames: 386,
    luminance: "dark",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "static",
    lines: {
      spans1: [{ text: "the calm line that", font: "human", size: 70, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "STOPS IT COLD.", font: "monument", size: 96, color: QP_ACCENT.sky, tracking: "0.06em", sceneFrameOffset: 72, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 184,
        lines: {
          spans1: [{ text: "smooth & steady voice.", font: "prestige", size: 78, color: COLORS.darkText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "don’t speed up.", font: "authority", size: 68, color: QP_ACCENT.sky, sceneFrameOffset: 120, emphasisTier: "anchor" }],
        },
      },
    ],
  },
  {
    id: 5,
    slug: "palm_stop_sign",
    startFrame: 1010,
    durationFrames: 212,
    luminance: "light",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "pan_lr",
    lines: {
      spans1: [{ text: "one tiny palm up.", font: "human", size: 72, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "POLITE PAUSE.", font: "monument", size: 104, color: QP_ACCENT.sapphire, tracking: "0.06em", sceneFrameOffset: 92, emphasisTier: "peak", underlineColor: QP_ACCENT.sapphire, underlineFrameOffset: 112 }],
    },
  },
  {
    id: 6,
    slug: "exact_script",
    startFrame: 1222,
    durationFrames: 345,
    luminance: "accent",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    lines: {
      spans1: [{ text: "say calmly:", font: "authority", size: 62, color: QP_ACCENT.paleSky, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "“hold on.”", font: "prestige", size: 108, color: "#FFFFFF", sceneFrameOffset: 42, emphasisTier: "peak", underlineColor: "#FFFFFF", underlineFrameOffset: 62 }],
      spans3: [{ text: "let me finish this thought.", font: "human", size: 62, color: QP_ACCENT.paleSky, sceneFrameOffset: 98, emphasisTier: "anchor" }],
    },
    subBeats: [
      {
        startFrameOffset: 244,
        lines: {
          spans1: [{ text: "“then I’m", font: "human", size: 72, color: QP_ACCENT.paleSky, sceneFrameOffset: 0, emphasisTier: "ambient" }],
          spans2: [{ text: "all yours.”", font: "prestige", size: 110, color: "#FFFFFF", sceneFrameOffset: 26, emphasisTier: "anchor" }],
        },
      },
    ],
  },
  {
    id: 7,
    slug: "friendly_bookmark",
    startFrame: 1567,
    durationFrames: 271,
    luminance: "dark",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "static",
    lines: {
      spans1: [{ text: "no anger. no apology.", font: "authority", size: 62, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "BOOKMARK.", font: "monument", size: 116, color: QP_ACCENT.sky, tracking: "0.07em", sceneFrameOffset: 112, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 118, intensity: 0.85, direction: "center", impactColor: QP_ACCENT.sky } }],
      spans3: [{ text: "in the talk.", font: "prestige", size: 72, color: COLORS.darkText, sceneFrameOffset: 186, emphasisTier: "anchor" }],
    },
  },
  {
    id: 8,
    slug: "quiet_clear_zero",
    startFrame: 1838,
    durationFrames: 412,
    luminance: "light",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "gentle_pullback",
    lines: {
      spans1: [{ text: "keep your spot.", font: "prestige", size: 92, color: QP_ACCENT.sapphire, sceneFrameOffset: 0, emphasisTier: "anchor" }],
      spans2: [{ text: "RESPECT INTACT.", font: "monument", size: 92, color: QP_ACCENT.sapphire, tracking: "0.05em", sceneFrameOffset: 88, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 194,
        lines: {
          spans1: [{ text: "quiet voice. clear wall.", font: "authority", size: 60, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
          spans2: [{ text: "ZERO DRAMA.", font: "monument", size: 108, color: QP_ACCENT.sapphire, tracking: "0.07em", sceneFrameOffset: 102, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 108, intensity: 0.88, direction: "center", impactColor: QP_ACCENT.sapphire } }],
        },
      },
    ],
  },
  {
    id: 9,
    slug: "calm_line_seal",
    startFrame: 2250,
    durationFrames: 158,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 36,
    cameraMotion: "slow_push",
    lines: {
      spans1: [{ text: "next cut-off?", font: "human", size: 74, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "CALM LINE.", font: "monument", size: 118, color: QP_ACCENT.sky, tracking: "0.08em", sceneFrameOffset: 38, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 42, intensity: 0.88, direction: "center", impactColor: QP_ACCENT.sky, emitParticles: true } }],
    },
  },
];
