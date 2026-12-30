import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 3000; // 50.00s @ 60 FPS (VO = 49.51s + 0.49s tail)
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
    slug: "cable_snaps_hook",
    startFrame: 0,
    durationFrames: 305,
    luminance: "dark",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 77, type: "impact_jolt", intensity: 0.62, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "imagine the elevator", font: "human", size: 74, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "CABLE SNAPS.", font: "monument", size: 108, color: SPACE_ACCENT.warmGold, tracking: "0.04em", sceneFrameOffset: 50, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 146,
        lines: {
          spans1: [{ text: "can you jump right", font: "prestige", size: 72, color: COLORS.darkText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "BEFORE IT HITS?", font: "monument", size: 96, color: SPACE_ACCENT.warmGold, tracking: "0.04em", sceneFrameOffset: 48, emphasisTier: "peak" }],
        },
      },
    ],
  },
  {
    id: 2,
    slug: "nope_math",
    startFrame: 305,
    durationFrames: 247,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [{ frameOffset: 20, type: "impact_jolt", intensity: 0.58, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "the short answer?", font: "human", size: 72, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "NOPE.", font: "monument", size: 132, color: SPACE_ACCENT.deepViolet, tracking: "0.06em", sceneFrameOffset: 20, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 22, intensity: 0.92, direction: "down", impactColor: SPACE_ACCENT.deepViolet } }],
    },
    subBeats: [
      {
        startFrameOffset: 158,
        lines: {
          spans1: [{ text: "let's do the", font: "human", size: 74, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
          spans2: [{ text: "QUICK MATH.", font: "monument", size: 112, color: SPACE_ACCENT.deepViolet, tracking: "0.04em", sceneFrameOffset: 46, emphasisTier: "peak", underlineColor: SPACE_ACCENT.deepViolet, underlineFrameOffset: 56 }],
        },
      },
    ],
  },
  {
    id: 3,
    slug: "fall_50_mph",
    startFrame: 552,
    durationFrames: 182,
    luminance: "dark",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 102, type: "punch_in", intensity: 0.56, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "say the box drops at", font: "authority", size: 68, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "50 MPH.", font: "monument", size: 130, color: SPACE_ACCENT.warmGold, tracking: "0.05em", sceneFrameOffset: 102, emphasisTier: "peak" }],
    },
  },
  {
    id: 4,
    slug: "jump_5_mph",
    startFrame: 734,
    durationFrames: 326,
    luminance: "accent",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "float_rise",
    cameraImpulses: [{ frameOffset: 102, type: "punch_in", intensity: 0.5, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "you push off upward", font: "human", size: 74, color: SPACE_ACCENT.paleLavender, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "STRONG JUMP.", font: "monument", size: 106, color: SPACE_ACCENT.warmGold, tracking: "0.04em", sceneFrameOffset: 75, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 170,
        lines: {
          spans1: [{ text: "that's only about", font: "human", size: 74, color: SPACE_ACCENT.paleLavender, sceneFrameOffset: 0, emphasisTier: "ambient" }],
          spans2: [{ text: "+5 MPH UP.", font: "monument", size: 112, color: SPACE_ACCENT.deepViolet, highlightBoxColor: SPACE_ACCENT.warmGold, highlightTextColor: SPACE_ACCENT.deepViolet, highlightFrameOffset: 58, sceneFrameOffset: 56, emphasisTier: "peak" }],
        },
      },
    ],
  },
  {
    id: 5,
    slug: "minus_math",
    startFrame: 1060,
    durationFrames: 418,
    luminance: "light",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "static",
    cameraImpulses: [{ frameOffset: 295, type: "impact_jolt", intensity: 0.65, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "simple subtraction", font: "human", size: 72, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "50 − 5 = ?", font: "monument", size: 118, color: SPACE_ACCENT.deepViolet, tracking: "0.04em", sceneFrameOffset: 74, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 166,
        lines: {
          spans1: [{ text: "you still slam down at", font: "prestige", size: 70, color: COLORS.lightText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "45 MPH.", font: "monument", size: 132, color: SPACE_ACCENT.deepViolet, tracking: "0.05em", sceneFrameOffset: 129, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 131, intensity: 0.94, direction: "down", impactColor: SPACE_ACCENT.deepViolet, emitParticles: true } }],
        },
      },
    ],
  },
  {
    id: 6,
    slug: "pickup_truck",
    startFrame: 1478,
    durationFrames: 210,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "pan_lr",
    cameraImpulses: [{ frameOffset: 107, type: "punch_in", intensity: 0.52, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "like hopping up on a", font: "human", size: 72, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "SPEEDING TRUCK.", font: "monument", size: 96, color: SPACE_ACCENT.softViolet, tracking: "0.04em", sceneFrameOffset: 107, emphasisTier: "peak" }],
    },
  },
  {
    id: 7,
    slug: "pro_athlete_43",
    startFrame: 1688,
    durationFrames: 492,
    luminance: "light",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [{ frameOffset: 225, type: "impact_jolt", intensity: 0.56, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "even a pro athlete", font: "human", size: 74, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "STILL 43 MPH.", font: "monument", size: 102, color: SPACE_ACCENT.deepViolet, tracking: "0.04em", sceneFrameOffset: 225, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 312,
        lines: {
          spans1: [{ text: "most of the crash", font: "prestige", size: 74, color: COLORS.lightText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "PUNCH REMAINS.", font: "monument", size: 96, color: SPACE_ACCENT.deepViolet, tracking: "0.04em", sceneFrameOffset: 46, emphasisTier: "peak", underlineColor: SPACE_ACCENT.deepViolet, underlineFrameOffset: 56 }],
        },
      },
    ],
  },
  {
    id: 8,
    slug: "doors_shut_blind",
    startFrame: 2180,
    durationFrames: 422,
    luminance: "accent",
    transitionOut: "black_hole_iris",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 129, type: "impact_jolt", intensity: 0.55, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "and the worse catch?", font: "human", size: 72, color: SPACE_ACCENT.paleLavender, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "DOORS SHUT.", font: "monument", size: 112, color: SPACE_ACCENT.warmGold, tracking: "0.04em", sceneFrameOffset: 129, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 220,
        lines: {
          spans1: [{ text: "you can't even see", font: "human", size: 72, color: SPACE_ACCENT.paleLavender, sceneFrameOffset: 0, emphasisTier: "ambient" }],
          spans2: [{ text: "THE BOTTOM.", font: "monument", size: 112, color: SPACE_ACCENT.deepViolet, highlightBoxColor: SPACE_ACCENT.warmGold, highlightTextColor: SPACE_ACCENT.deepViolet, highlightFrameOffset: 58, sceneFrameOffset: 58, emphasisTier: "peak" }],
        },
      },
    ],
  },
  {
    id: 9,
    slug: "lie_flat_seal",
    startFrame: 2602,
    durationFrames: 398,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 34,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 129, type: "punch_in", intensity: 0.58, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "the real move?", font: "prestige", size: 76, color: COLORS.darkText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
      spans2: [{ text: "DON'T JUMP.", font: "monument", size: 118, color: SPACE_ACCENT.warmGold, tracking: "0.05em", sceneFrameOffset: 31, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 116,
        lines: {
          spans1: [{ text: "cover your head and", font: "human", size: 72, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
          spans2: [{ text: "LIE FLAT.", font: "monument", size: 124, color: SPACE_ACCENT.softViolet, tracking: "0.05em", sceneFrameOffset: 14, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 16, intensity: 0.9, direction: "center", impactColor: SPACE_ACCENT.softViolet, emitParticles: true } }],
        },
      },
    ],
  },
];
