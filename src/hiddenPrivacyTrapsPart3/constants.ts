import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 2748; // 45.80s @ 60 FPS (VO = 45.21s + 0.59s tail)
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
    slug: "copycat_hook",
    startFrame: 0,
    durationFrames: 332,
    luminance: "dark",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 133, type: "impact_jolt", intensity: 0.62, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "free cafe Wi-Fi", font: "human", size: 78, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "COPYCAT BOX.", font: "monument", size: 112, color: TECH_ACCENT.crimson, tracking: "0.05em", sceneFrameOffset: 110, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 114, intensity: 0.9, direction: "down", impactColor: TECH_ACCENT.crimson, emitParticles: true } }],
    },
  },
  {
    id: 2,
    slug: "fake_mailbox",
    startFrame: 332,
    durationFrames: 227,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [{ frameOffset: 100, type: "punch_in", intensity: 0.52, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "like a painted", font: "human", size: 78, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "FAKE MAILBOX.", font: "monument", size: 108, color: TECH_ACCENT.navy, tracking: "0.05em", sceneFrameOffset: 82, emphasisTier: "peak", underlineColor: TECH_ACCENT.navy, underlineFrameOffset: 92 }],
    },
  },
  {
    id: 3,
    slug: "cafe_guest_free",
    startFrame: 559,
    durationFrames: 209,
    luminance: "dark",
    transitionOut: "floor_dive",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 125, type: "punch_in", intensity: 0.52, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "anyone can broadcast", font: "authority", size: 68, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "CAFE FREE.", font: "monument", size: 116, color: TECH_ACCENT.cyan, tracking: "0.06em", sceneFrameOffset: 112, emphasisTier: "peak" }],
    },
  },
  {
    id: 4,
    slug: "auto_join_trap",
    startFrame: 768,
    durationFrames: 271,
    luminance: "accent",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "static",
    cameraImpulses: [{ frameOffset: 49, type: "impact_jolt", intensity: 0.6, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "if your phone", font: "human", size: 76, color: TECH_ACCENT.ice, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "AUTO-JOINS", font: "monument", size: 116, color: TECH_ACCENT.deepNavy, highlightBoxColor: TECH_ACCENT.cyan, highlightTextColor: TECH_ACCENT.deepNavy, highlightFrameOffset: 50, sceneFrameOffset: 48, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 52, intensity: 0.9, direction: "center", impactColor: TECH_ACCENT.cyan } }],
      spans3: [{ text: "it walks right in.", font: "prestige", size: 76, color: "#FFFFFF", sceneFrameOffset: 146, emphasisTier: "anchor" }],
    },
  },
  {
    id: 5,
    slug: "own_doorway",
    startFrame: 1039,
    durationFrames: 154,
    luminance: "light",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "pan_lr",
    cameraImpulses: [{ frameOffset: 98, type: "punch_in", intensity: 0.56, durationFrames: 12 }],
    lines: {
      spans1: [{ text: "once connected, they", font: "human", size: 72, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "OWN THE DOOR.", font: "monument", size: 104, color: TECH_ACCENT.crimson, tracking: "0.05em", sceneFrameOffset: 76, emphasisTier: "peak" }],
    },
  },
  {
    id: 6,
    slug: "sealed_envelope",
    startFrame: 1193,
    durationFrames: 319,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 213, type: "punch_in", intensity: 0.52, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "locked sites seal", font: "prestige", size: 80, color: COLORS.darkText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
      spans2: [{ text: "PASSWORDS.", font: "monument", size: 116, color: TECH_ACCENT.cyan, tracking: "0.06em", sceneFrameOffset: 126, emphasisTier: "peak" }],
    },
  },
  {
    id: 7,
    slug: "outside_label",
    startFrame: 1512,
    durationFrames: 358,
    luminance: "light",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "pan_rl",
    cameraImpulses: [{ frameOffset: 161, type: "impact_jolt", intensity: 0.6, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "still reads the", font: "human", size: 78, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "OUTSIDE LABEL.", font: "monument", size: 102, color: TECH_ACCENT.crimson, tracking: "0.04em", sceneFrameOffset: 104, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 196,
        lines: {
          spans1: [{ text: "sees every site", font: "prestige", size: 78, color: COLORS.lightText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "YOU VISIT.", font: "monument", size: 116, color: TECH_ACCENT.crimson, tracking: "0.06em", sceneFrameOffset: 44, emphasisTier: "peak" }],
        },
      },
    ],
  },
  {
    id: 8,
    slug: "trick_popup",
    startFrame: 1870,
    durationFrames: 303,
    luminance: "dark",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 178, type: "impact_jolt", intensity: 0.62, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "unlocked sites &", font: "human", size: 76, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "TRICK POP-UPS.", font: "monument", size: 106, color: TECH_ACCENT.crimson, tracking: "0.05em", sceneFrameOffset: 142, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 146, intensity: 0.88, direction: "center", impactColor: TECH_ACCENT.crimson, emitParticles: true } }],
    },
  },
  {
    id: 9,
    slug: "skip_open_wifi",
    startFrame: 2173,
    durationFrames: 344,
    luminance: "light",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [{ frameOffset: 136, type: "punch_in", intensity: 0.52, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "for logins or banks", font: "prestige", size: 78, color: COLORS.lightText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
      spans2: [{ text: "SKIP OPEN WI-FI.", font: "monument", size: 96, color: TECH_ACCENT.navy, tracking: "0.04em", sceneFrameOffset: 136, emphasisTier: "peak" }],
    },
  },
  {
    id: 10,
    slug: "cell_data_seal",
    startFrame: 2517,
    durationFrames: 231,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 32,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 117, type: "impact_jolt", intensity: 0.58, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "auto-join off. use", font: "human", size: 74, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "CELL DATA.", font: "monument", size: 122, color: TECH_ACCENT.cyan, tracking: "0.06em", sceneFrameOffset: 92, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 96, intensity: 0.88, direction: "center", impactColor: TECH_ACCENT.cyan, emitParticles: true } }],
    },
  },
];
