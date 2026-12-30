import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 1914; // 31.90s @ 60 FPS (VO = 31.42s + 0.48s tail)
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

export const BIZ_BRAND_THEME: BrandTheme = {
  accentBg: "#881337",
  accentText: "#FFFFFF",
  accentSecondary: "#FFE4E6",
  accentVignette: "#4C0519",
};

export const BIZ_ACCENT = {
  burgundy: "#881337",
  rose: "#FB7185",
  blush: "#FFE4E6",
  gold: "#FDE68A",
  mint: "#34D399",
} as const;

export const SCENES: SceneMeta[] = [
  {
    id: 1,
    slug: "casino_clock_hook",
    startFrame: 0,
    durationFrames: 297,
    luminance: "dark",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 240, type: "impact_jolt", intensity: 0.62, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "inside a giant casino", font: "human", size: 70, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "SPOT ONE CLOCK", font: "monument", size: 104, color: BIZ_ACCENT.gold, tracking: "0.04em", sceneFrameOffset: 131, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 205,
        lines: {
          spans1: [{ text: "look around — you", font: "prestige", size: 74, color: COLORS.darkText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "WON'T FIND ONE.", font: "monument", size: 104, color: BIZ_ACCENT.rose, tracking: "0.04em", sceneFrameOffset: 35, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 37, intensity: 0.92, direction: "down", impactColor: BIZ_ACCENT.rose, emitParticles: true } }],
        },
      },
    ],
  },
  {
    id: 2,
    slug: "no_windows",
    startFrame: 297,
    durationFrames: 305,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [{ frameOffset: 87, type: "punch_in", intensity: 0.52, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "no clocks — zero", font: "human", size: 74, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "WINDOWS.", font: "monument", size: 120, color: BIZ_ACCENT.burgundy, tracking: "0.05em", sceneFrameOffset: 87, emphasisTier: "peak", underlineColor: BIZ_ACCENT.burgundy, underlineFrameOffset: 97 }],
    },
    subBeats: [
      {
        startFrameOffset: 123,
        lines: {
          spans1: [{ text: "the same warm glow", font: "prestige", size: 74, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "DAY & NIGHT.", font: "monument", size: 112, color: BIZ_ACCENT.burgundy, tracking: "0.04em", sceneFrameOffset: 118, emphasisTier: "peak" }],
        },
      },
    ],
  },
  {
    id: 3,
    slug: "cozy_cave",
    startFrame: 602,
    durationFrames: 229,
    luminance: "dark",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 155, type: "punch_in", intensity: 0.52, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "like a cozy cave where", font: "authority", size: 68, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "SUN NEVER MOVES.", font: "monument", size: 98, color: BIZ_ACCENT.gold, tracking: "0.04em", sceneFrameOffset: 108, emphasisTier: "peak" }],
    },
  },
  {
    id: 4,
    slug: "noon_or_two",
    startFrame: 831,
    durationFrames: 185,
    luminance: "accent",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "static",
    cameraImpulses: [{ frameOffset: 89, type: "impact_jolt", intensity: 0.58, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "brain forgets if it's", font: "human", size: 72, color: BIZ_ACCENT.blush, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "NOON OR 2 AM.", font: "monument", size: 108, color: BIZ_ACCENT.gold, tracking: "0.04em", sceneFrameOffset: 89, emphasisTier: "peak" }],
    },
  },
  {
    id: 5,
    slug: "two_to_four",
    startFrame: 1016,
    durationFrames: 190,
    luminance: "light",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "float_rise",
    cameraImpulses: [{ frameOffset: 149, type: "impact_jolt", intensity: 0.64, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "two quick hours stretch", font: "human", size: 70, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "INTO FOUR.", font: "monument", size: 118, color: BIZ_ACCENT.burgundy, highlightBoxColor: BIZ_ACCENT.gold, highlightTextColor: BIZ_ACCENT.burgundy, highlightFrameOffset: 149, sceneFrameOffset: 149, emphasisTier: "peak" }],
    },
  },
  {
    id: 6,
    slug: "more_spent",
    startFrame: 1206,
    durationFrames: 332,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "pan_lr",
    cameraImpulses: [{ frameOffset: 156, type: "punch_in", intensity: 0.54, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "more hours always mean", font: "prestige", size: 70, color: COLORS.darkText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
      spans2: [{ text: "MORE CASH SPENT.", font: "monument", size: 100, color: BIZ_ACCENT.rose, tracking: "0.04em", sceneFrameOffset: 156, emphasisTier: "peak" }],
    },
  },
  {
    id: 7,
    slug: "check_watch",
    startFrame: 1538,
    durationFrames: 376,
    luminance: "accent",
    transitionOut: "resolving_fade",
    transitionDuration: 36,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 304, type: "impact_jolt", intensity: 0.6, durationFrames: 18 }],
    lines: {
      spans1: [{ text: "next time inside, check", font: "human", size: 70, color: BIZ_ACCENT.blush, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "YOUR WATCH.", font: "monument", size: 114, color: BIZ_ACCENT.gold, tracking: "0.05em", sceneFrameOffset: 119, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 164,
        lines: {
          spans1: [{ text: "that cozy room wants", font: "prestige", size: 72, color: BIZ_ACCENT.blush, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "TIME GONE.", font: "monument", size: 120, color: BIZ_ACCENT.burgundy, highlightBoxColor: BIZ_ACCENT.gold, highlightTextColor: BIZ_ACCENT.burgundy, highlightFrameOffset: 106, sceneFrameOffset: 106, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 108, intensity: 0.92, direction: "center", impactColor: BIZ_ACCENT.gold, emitParticles: true } }],
        },
      },
    ],
  },
];
