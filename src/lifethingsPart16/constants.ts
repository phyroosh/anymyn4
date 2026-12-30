import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 2466; // 41.10s @ 60 FPS (VO = 40.61s + 0.49s tail)
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

export const LT_BRAND_THEME: BrandTheme = {
  accentBg: "#1E4E79",
  accentText: "#FFFFFF",
  accentSecondary: "#DBEAFE",
  accentVignette: "#0F2B46",
};

export const LT_ACCENT = {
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
    slug: "guitar_day_one",
    startFrame: 0,
    durationFrames: 418,
    luminance: "dark",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 380, type: "impact_jolt", intensity: 0.56, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "pick up a guitar on day one", font: "human", size: 70, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "ROCK STAR.", font: "monument", size: 118, color: LT_ACCENT.amber, tracking: "0.05em", sceneFrameOffset: 139, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 191,
        lines: {
          spans1: [{ text: "three messy chords, brain yells", font: "prestige", size: 68, color: COLORS.darkText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "SO EASY!", font: "monument", size: 118, color: LT_ACCENT.amber, tracking: "0.05em", sceneFrameOffset: 170, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 172, intensity: 0.88, direction: "down", impactColor: LT_ACCENT.amber, emitParticles: true } }],
        },
      },
    ],
  },
  {
    id: 2,
    slug: "day_ten_buzz",
    startFrame: 418,
    durationFrames: 336,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [{ frameOffset: 224, type: "punch_in", intensity: 0.5, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "then day ten rolls around", font: "human", size: 72, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "REALITY HITS.", font: "monument", size: 108, color: LT_ACCENT.brandBlue, tracking: "0.05em", sceneFrameOffset: 45, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 134,
        lines: {
          spans1: [{ text: "you hear every buzzing string", font: "authority", size: 66, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
          spans2: [{ text: "MISSED BEAT.", font: "monument", size: 108, color: LT_ACCENT.coral, tracking: "0.05em", sceneFrameOffset: 150, emphasisTier: "peak", underlineColor: LT_ACCENT.coral, underlineFrameOffset: 158 }],
        },
      },
    ],
  },
  {
    id: 3,
    slug: "got_smarter",
    startFrame: 754,
    durationFrames: 281,
    luminance: "dark",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 236, type: "impact_jolt", intensity: 0.58, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "wait, did you somehow", font: "human", size: 74, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "GET WORSE?", font: "monument", size: 114, color: LT_ACCENT.sky, tracking: "0.05em", sceneFrameOffset: 84, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 160,
        lines: {
          spans1: [{ text: "nope. you actually got", font: "prestige", size: 74, color: COLORS.darkText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "SMARTER.", font: "monument", size: 120, color: LT_ACCENT.emerald, tracking: "0.05em", sceneFrameOffset: 62, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 64, intensity: 0.9, direction: "center", impactColor: LT_ACCENT.emerald, emitParticles: true } }],
        },
      },
    ],
  },
  {
    id: 4,
    slug: "door_vs_house",
    startFrame: 1035,
    durationFrames: 445,
    luminance: "accent",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "pan_lr",
    cameraImpulses: [{ frameOffset: 356, type: "punch_in", intensity: 0.54, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "day one lacked the tools to", font: "human", size: 70, color: LT_ACCENT.paleBlue, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "SPOT MISTAKES.", font: "monument", size: 102, color: LT_ACCENT.amber, tracking: "0.04em", sceneFrameOffset: 131, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 217,
        lines: {
          spans1: [{ text: "you only saw the front door, not", font: "prestige", size: 68, color: "#FFFFFF", sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "HUGE HOUSE.", font: "monument", size: 112, color: LT_ACCENT.brandBlue, highlightBoxColor: LT_ACCENT.amber, highlightTextColor: LT_ACCENT.brandBlue, highlightFrameOffset: 139, sceneFrameOffset: 136, emphasisTier: "peak" }],
        },
      },
    ],
  },
  {
    id: 5,
    slug: "messy_dip",
    startFrame: 1480,
    durationFrames: 468,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "float_rise",
    cameraImpulses: [{ frameOffset: 230, type: "impact_jolt", intensity: 0.56, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "beginners feel bold, then hit", font: "authority", size: 60, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "A MESSY DIP.", font: "monument", size: 110, color: LT_ACCENT.brandBlue, tracking: "0.05em", sceneFrameOffset: 190, emphasisTier: "peak", underlineColor: LT_ACCENT.brandBlue, underlineFrameOffset: 200 }],
    },
    subBeats: [
      {
        startFrameOffset: 248,
        lines: {
          spans1: [{ text: "scary, like you lost your", font: "human", size: 74, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
          spans2: [{ text: "SPARK.", font: "monument", size: 124, color: LT_ACCENT.coral, tracking: "0.05em", sceneFrameOffset: 142, emphasisTier: "peak" }],
        },
      },
    ],
  },
  {
    id: 6,
    slug: "flip_it_around",
    startFrame: 1948,
    durationFrames: 312,
    luminance: "dark",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "pan_rl",
    cameraImpulses: [{ frameOffset: 258, type: "punch_in", intensity: 0.56, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "now take that feeling and", font: "human", size: 72, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "FLIP IT.", font: "monument", size: 124, color: LT_ACCENT.sky, tracking: "0.05em", sceneFrameOffset: 24, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 94,
        lines: {
          spans1: [{ text: "your eyes and ears finally", font: "prestige", size: 72, color: COLORS.darkText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "LEVELED UP.", font: "monument", size: 110, color: LT_ACCENT.emerald, tracking: "0.05em", sceneFrameOffset: 140, emphasisTier: "peak" }],
        },
      },
    ],
  },
  {
    id: 7,
    slug: "dip_is_proof",
    startFrame: 2260,
    durationFrames: 206,
    luminance: "accent",
    transitionOut: "resolving_fade",
    transitionDuration: 30,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 153, type: "impact_jolt", intensity: 0.6, durationFrames: 18 }],
    lines: {
      spans1: [{ text: "keep climbing. the dip proves", font: "human", size: 70, color: LT_ACCENT.paleBlue, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "GETTING REAL.", font: "monument", size: 106, color: LT_ACCENT.amber, tracking: "0.05em", sceneFrameOffset: 111, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 113, intensity: 0.9, direction: "center", impactColor: LT_ACCENT.amber, emitParticles: true } }],
    },
  },
];
