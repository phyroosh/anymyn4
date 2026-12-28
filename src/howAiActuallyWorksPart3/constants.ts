import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 3210; // 53.50s @ 60 FPS (VO = 52.93s + 0.57s tail)
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

export const TECH_BRAND_THEME: BrandTheme = {
  accentBg: "#102A6B",
  accentText: "#FFFFFF",
  accentSecondary: "#BAE6FD",
  accentVignette: "#071436",
};

export const TECH_ACCENT = {
  navy: "#102A6B",
  deepNavy: "#071436",
  cyan: "#00E5FF",
  ice: "#BAE6FD",
  crimson: "#D32F2F",
} as const;

export const SCENES: SceneMeta[] = [
  {
    id: 1,
    slug: "calm_lie_hook",
    startFrame: 0,
    durationFrames: 344,
    luminance: "dark",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 94, type: "impact_jolt", intensity: 0.62, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "AI can tell a", font: "human", size: 78, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "TOTAL LIE.", font: "monument", size: 122, color: TECH_ACCENT.crimson, tracking: "0.06em", sceneFrameOffset: 62, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 66, intensity: 0.9, direction: "down", impactColor: TECH_ACCENT.crimson, emitParticles: true } }],
    },
    subBeats: [
      {
        startFrameOffset: 174,
        lines: {
          spans1: [{ text: "in the exact same", font: "human", size: 74, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
          spans2: [{ text: "CALM VOICE.", font: "monument", size: 112, color: COLORS.darkText, tracking: "0.06em", sceneFrameOffset: 18, emphasisTier: "peak" }],
        },
      },
    ],
  },
  {
    id: 2,
    slug: "improv_storyteller",
    startFrame: 344,
    durationFrames: 241,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [{ frameOffset: 101, type: "punch_in", intensity: 0.52, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "a super fast", font: "human", size: 78, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "STORYTELLER.", font: "monument", size: 106, color: TECH_ACCENT.navy, tracking: "0.05em", sceneFrameOffset: 100, emphasisTier: "peak", underlineColor: TECH_ACCENT.navy, underlineFrameOffset: 110 }],
    },
  },
  {
    id: 3,
    slug: "no_book_check",
    startFrame: 585,
    durationFrames: 289,
    luminance: "dark",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 224, type: "punch_in", intensity: 0.54, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "ask a date or rule", font: "prestige", size: 76, color: COLORS.darkText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
      spans2: [{ text: "NEVER CHECKS.", font: "monument", size: 106, color: TECH_ACCENT.cyan, tracking: "0.05em", sceneFrameOffset: 180, emphasisTier: "peak" }],
    },
  },
  {
    id: 4,
    slug: "librarian_compare",
    startFrame: 874,
    durationFrames: 333,
    luminance: "accent",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "static",
    cameraImpulses: [{ frameOffset: 45, type: "impact_jolt", intensity: 0.58, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "a careful", font: "human", size: 76, color: TECH_ACCENT.ice, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "LIBRARIAN", font: "monument", size: 120, color: TECH_ACCENT.deepNavy, highlightBoxColor: TECH_ACCENT.cyan, highlightTextColor: TECH_ACCENT.deepNavy, highlightFrameOffset: 46, sceneFrameOffset: 44, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 48, intensity: 0.88, direction: "center", impactColor: TECH_ACCENT.cyan } }],
      spans3: [{ text: "pulls real books first.", font: "prestige", size: 74, color: "#FFFFFF", sceneFrameOffset: 118, emphasisTier: "anchor" }],
    },
  },
  {
    id: 5,
    slug: "word_game",
    startFrame: 1207,
    durationFrames: 128,
    luminance: "light",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "pan_lr",
    cameraImpulses: [{ frameOffset: 78, type: "punch_in", intensity: 0.54, durationFrames: 12 }],
    lines: {
      spans1: [{ text: "instead, it plays a", font: "human", size: 74, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "WORD GAME.", font: "monument", size: 116, color: TECH_ACCENT.navy, tracking: "0.06em", sceneFrameOffset: 62, emphasisTier: "peak" }],
    },
  },
  {
    id: 6,
    slug: "smooth_grammar",
    startFrame: 1335,
    durationFrames: 488,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 98, type: "punch_in", intensity: 0.5, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "next word that sounds", font: "human", size: 74, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "SMOOTH.", font: "monument", size: 128, color: TECH_ACCENT.cyan, tracking: "0.07em", sceneFrameOffset: 96, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 261,
        lines: {
          spans1: [{ text: "learned calm, neat", font: "prestige", size: 78, color: COLORS.darkText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "GRAMMAR.", font: "monument", size: 118, color: TECH_ACCENT.cyan, tracking: "0.06em", sceneFrameOffset: 92, emphasisTier: "peak" }],
        },
      },
    ],
  },
  {
    id: 7,
    slug: "confident_mask",
    startFrame: 1823,
    durationFrames: 191,
    luminance: "light",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "pan_rl",
    cameraImpulses: [{ frameOffset: 132, type: "impact_jolt", intensity: 0.58, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "its guesses wear a", font: "human", size: 76, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "CONFIDENT MASK.", font: "monument", size: 98, color: TECH_ACCENT.crimson, tracking: "0.04em", sceneFrameOffset: 96, emphasisTier: "peak" }],
    },
  },
  {
    id: 8,
    slug: "fake_details",
    startFrame: 2014,
    durationFrames: 267,
    luminance: "dark",
    transitionOut: "floor_dive",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 127, type: "punch_in", intensity: 0.52, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "fake quotes & dates", font: "authority", size: 72, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "LOOK SO NEAT.", font: "monument", size: 110, color: TECH_ACCENT.crimson, tracking: "0.05em", sceneFrameOffset: 142, emphasisTier: "peak" }],
    },
  },
  {
    id: 9,
    slug: "broken_fact",
    startFrame: 2281,
    durationFrames: 334,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [{ frameOffset: 287, type: "impact_jolt", intensity: 0.62, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "smooth writing", font: "prestige", size: 80, color: COLORS.lightText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
      spans2: [{ text: "FEELS LIKE PROOF.", font: "monument", size: 96, color: TECH_ACCENT.navy, tracking: "0.04em", sceneFrameOffset: 62, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 171,
        lines: {
          spans1: [{ text: "even when the fact is", font: "human", size: 74, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
          spans2: [{ text: "TOTALLY BROKEN.", font: "monument", size: 98, color: TECH_ACCENT.navy, tracking: "0.04em", sceneFrameOffset: 94, emphasisTier: "peak", underlineColor: TECH_ACCENT.navy, underlineFrameOffset: 104 }],
        },
      },
    ],
  },
  {
    id: 10,
    slug: "check_receipts",
    startFrame: 2615,
    durationFrames: 275,
    luminance: "accent",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "static",
    cameraImpulses: [{ frameOffset: 237, type: "punch_in", intensity: 0.6, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "crisp answer? smile,", font: "human", size: 74, color: TECH_ACCENT.ice, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "CHECK RECEIPTS.", font: "monument", size: 102, color: TECH_ACCENT.deepNavy, highlightBoxColor: TECH_ACCENT.cyan, highlightTextColor: TECH_ACCENT.deepNavy, highlightFrameOffset: 174, sceneFrameOffset: 172, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 176, intensity: 0.88, direction: "center", impactColor: TECH_ACCENT.cyan } }],
    },
  },
  {
    id: 11,
    slug: "verify_seal",
    startFrame: 2890,
    durationFrames: 320,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 36,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 150, type: "impact_jolt", intensity: 0.56, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "always double-check", font: "human", size: 72, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "NAMES · DATES.", font: "monument", size: 102, color: TECH_ACCENT.cyan, tracking: "0.05em", sceneFrameOffset: 82, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 86, intensity: 0.84, direction: "center", impactColor: TECH_ACCENT.cyan, emitParticles: true } }],
    },
  },
];
