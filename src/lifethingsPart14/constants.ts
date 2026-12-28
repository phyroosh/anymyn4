import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 3063; // 51.05s @ 60 FPS (VO = 50.50s + 0.55s tail)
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
 * 10-scene Whisper-locked timeline for Lifethings Part 14:
 * "Why Winning Feels Boring After 20 Minutes"
 * Luminance Pendulum (zero consecutive repeats):
 *   dark -> light -> accent -> dark -> light -> accent -> dark -> light -> accent -> dark
 */
export const SCENES: SceneMeta[] = [
  {
    id: 1,
    slug: "hook_thermostat",
    startFrame: 0,
    durationFrames: 328,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 82, type: "punch_in", intensity: 0.56, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "brain has a secret", font: "human", size: 70, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [
        {
          text: "THERMOSTAT.",
          font: "monument",
          size: 98,
          color: LT_ACCENT.sky,
          tracking: "0.06em",
          sceneFrameOffset: 80,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: { triggerFrameOffset: 84, intensity: 0.88, direction: "down", impactColor: LT_ACCENT.sky, emitParticles: true },
        },
      ],
      spans3: [{ text: "steals the thrill fast.", font: "prestige", size: 70, color: COLORS.darkText, sceneFrameOffset: 199, emphasisTier: "anchor" }],
    },
  },
  {
    id: 2,
    slug: "new_shoes_win",
    startFrame: 328,
    durationFrames: 219,
    luminance: "light",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "gentle_pullback",
    lines: {
      spans1: [{ text: "new shoes. or a", font: "human", size: 72, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "BIG WIN.", font: "monument", size: 126, color: LT_ACCENT.sapphire, tracking: "0.07em", sceneFrameOffset: 152, emphasisTier: "peak", underlineColor: LT_ACCENT.sapphire, underlineFrameOffset: 168 }],
    },
  },
  {
    id: 3,
    slug: "twenty_minutes",
    startFrame: 547,
    durationFrames: 302,
    luminance: "accent",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 24, type: "punch_in", intensity: 0.56, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "for just", font: "human", size: 74, color: LT_ACCENT.paleSky, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [
        {
          text: "20 MIN.",
          font: "monument",
          size: 136,
          color: LT_ACCENT.deepNavy,
          highlightBoxColor: "#FFFFFF",
          highlightTextColor: LT_ACCENT.sapphire,
          highlightFrameOffset: 26,
          sceneFrameOffset: 22,
          emphasisTier: "peak",
        },
      ],
      spans3: [{ text: "top of the world.", font: "prestige", size: 76, color: "#FFFFFF", sceneFrameOffset: 130, emphasisTier: "anchor" }],
    },
  },
  {
    id: 4,
    slug: "tuesday_normal",
    startFrame: 849,
    durationFrames: 333,
    luminance: "dark",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "static",
    cameraImpulses: [{ frameOffset: 289, type: "impact_jolt", intensity: 0.55, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "something weird", font: "authority", size: 64, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "happens.", font: "prestige", size: 100, color: COLORS.darkText, sceneFrameOffset: 64, emphasisTier: "anchor" }],
    },
    subBeats: [
      {
        startFrameOffset: 140,
        lines: {
          spans1: [{ text: "by next Tuesday,", font: "human", size: 70, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
          spans2: [{ text: "NORMAL.", font: "monument", size: 126, color: LT_ACCENT.sky, tracking: "0.08em", sceneFrameOffset: 142, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 148, intensity: 0.85, direction: "down", impactColor: LT_ACCENT.sky } }],
        },
      },
    ],
  },
  {
    id: 5,
    slug: "seventy_degrees",
    startFrame: 1182,
    durationFrames: 159,
    luminance: "light",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "pan_lr",
    lines: {
      spans1: [{ text: "heater clicks back to", font: "authority", size: 60, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "70°F", font: "monument", size: 148, color: LT_ACCENT.sapphire, tracking: "0.05em", sceneFrameOffset: 94, emphasisTier: "peak", underlineColor: LT_ACCENT.sapphire, underlineFrameOffset: 108 }],
    },
  },
  {
    id: 6,
    slug: "joy_dial_neutral",
    startFrame: 1341,
    durationFrames: 205,
    luminance: "accent",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [{ frameOffset: 165, type: "impact_jolt", intensity: 0.56, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "joy dial resets to", font: "human", size: 72, color: LT_ACCENT.paleSky, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "NEUTRAL.", font: "monument", size: 116, color: "#FFFFFF", tracking: "0.08em", sceneFrameOffset: 154, emphasisTier: "peak" }],
    },
  },
  {
    id: 7,
    slug: "shiny_shelf",
    startFrame: 1546,
    durationFrames: 467,
    luminance: "dark",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    lines: {
      spans1: [{ text: "new phone. bigger check.", font: "authority", size: 60, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "GIANT PRIZE.", font: "monument", size: 106, color: LT_ACCENT.sky, tracking: "0.06em", sceneFrameOffset: 200, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 295,
        lines: {
          spans1: [{ text: "sits on the shelf", font: "human", size: 72, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
          spans2: [{ text: "fades fast.", font: "prestige", size: 108, color: LT_ACCENT.paleSky, sceneFrameOffset: 112, emphasisTier: "anchor" }],
        },
      },
    ],
  },
  {
    id: 8,
    slug: "small_moments",
    startFrame: 2013,
    durationFrames: 432,
    luminance: "light",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "pan_rl",
    lines: {
      spans1: [{ text: "small moments", font: "prestige", size: 88, color: LT_ACCENT.sapphire, sceneFrameOffset: 0, emphasisTier: "anchor" }],
      spans2: [{ text: "FOOL THE DIAL.", font: "monument", size: 96, color: LT_ACCENT.sapphire, tracking: "0.06em", sceneFrameOffset: 138, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 245,
        lines: {
          spans1: [{ text: "a walk. a new song.", font: "authority", size: 62, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
          spans2: [{ text: "coffee with a friend.", font: "human", size: 74, color: LT_ACCENT.sapphire, sceneFrameOffset: 120, emphasisTier: "anchor" }],
        },
      },
    ],
  },
  {
    id: 9,
    slug: "surprises_beat",
    startFrame: 2445,
    durationFrames: 444,
    luminance: "accent",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    lines: {
      spans1: [{ text: "can’t get bored of", font: "human", size: 72, color: LT_ACCENT.paleSky, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "SURPRISES.", font: "monument", size: 112, color: "#FFFFFF", tracking: "0.07em", sceneFrameOffset: 94, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 220,
        lines: {
          spans1: [{ text: "trade 1 big buy for", font: "authority", size: 62, color: LT_ACCENT.paleSky, sceneFrameOffset: 0, emphasisTier: "ambient" }],
          spans2: [{ text: "3 MOMENTS.", font: "monument", size: 116, color: "#FFFFFF", tracking: "0.06em", sceneFrameOffset: 92, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 100, intensity: 0.85, direction: "center", impactColor: "#FFFFFF" } }],
        },
      },
    ],
  },
  {
    id: 10,
    slug: "chase_moments_seal",
    startFrame: 2889,
    durationFrames: 174,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 36,
    cameraMotion: "slow_push",
    lines: {
      spans1: [{ text: "chase", font: "human", size: 76, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "MOMENTS.", font: "monument", size: 128, color: LT_ACCENT.sky, tracking: "0.08em", sceneFrameOffset: 30, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 36, intensity: 0.88, direction: "center", impactColor: LT_ACCENT.sky, emitParticles: true } }],
      spans3: [{ text: "not just trophies.", font: "prestige", size: 70, color: COLORS.darkText, sceneFrameOffset: 92, emphasisTier: "anchor" }],
    },
  },
];
