import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 3264; // 54.40s @ 60 FPS (VO = 53.91s + 0.49s tail)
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
    slug: "moon_next_door",
    startFrame: 0,
    durationFrames: 220,
    luminance: "dark",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 173, type: "impact_jolt", intensity: 0.62, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "you think the moon is", font: "human", size: 72, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "NEXT DOOR.", font: "monument", size: 112, color: SPACE_ACCENT.warmGold, tracking: "0.05em", sceneFrameOffset: 56, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 156,
        lines: {
          spans1: [{ text: "wait—", font: "prestige", size: 76, color: COLORS.darkText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "IT DOESN'T.", font: "monument", size: 118, color: SPACE_ACCENT.warmGold, tracking: "0.04em", sceneFrameOffset: 16, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 18, intensity: 0.92, direction: "down", impactColor: SPACE_ACCENT.warmGold, emitParticles: true } }],
        },
      },
    ],
  },
  {
    id: 2,
    slug: "line_em_up",
    startFrame: 220,
    durationFrames: 494,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [{ frameOffset: 278, type: "punch_in", intensity: 0.56, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "line up every planet", font: "human", size: 74, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "SIDE BY SIDE.", font: "monument", size: 108, color: SPACE_ACCENT.deepViolet, tracking: "0.04em", sceneFrameOffset: 187, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 246,
        lines: {
          spans1: [{ text: "all seven fit between", font: "prestige", size: 72, color: COLORS.lightText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "EARTH & MOON.", font: "monument", size: 104, color: SPACE_ACCENT.deepViolet, tracking: "0.04em", sceneFrameOffset: 147, emphasisTier: "peak", underlineColor: SPACE_ACCENT.deepViolet, underlineFrameOffset: 158 }],
        },
      },
    ],
  },
  {
    id: 3,
    slug: "jupiter_saturn",
    startFrame: 714,
    durationFrames: 330,
    luminance: "dark",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 180, type: "impact_jolt", intensity: 0.58, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "start with the giants", font: "authority", size: 68, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "JUPITER + SATURN", font: "monument", size: 88, color: SPACE_ACCENT.warmGold, tracking: "0.04em", sceneFrameOffset: 42, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 98,
        lines: {
          spans1: [{ text: "those two eat up", font: "human", size: 74, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
          spans2: [{ text: "TWO-THIRDS.", font: "monument", size: 118, color: SPACE_ACCENT.warmGold, tracking: "0.04em", sceneFrameOffset: 82, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 84, intensity: 0.9, direction: "center", impactColor: SPACE_ACCENT.warmGold } }],
        },
      },
    ],
  },
  {
    id: 4,
    slug: "rest_squeeze_in",
    startFrame: 1044,
    durationFrames: 382,
    luminance: "accent",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "pan_lr",
    cameraImpulses: [{ frameOffset: 211, type: "punch_in", intensity: 0.52, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "then drop right in", font: "human", size: 74, color: SPACE_ACCENT.paleLavender, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "URANUS & NEPTUNE", font: "monument", size: 86, color: SPACE_ACCENT.warmGold, tracking: "0.04em", sceneFrameOffset: 66, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 148,
        lines: {
          spans1: [{ text: "plus venus, mars, and", font: "human", size: 70, color: SPACE_ACCENT.paleLavender, sceneFrameOffset: 0, emphasisTier: "ambient" }],
          spans2: [{ text: "TINY MERCURY.", font: "monument", size: 102, color: SPACE_ACCENT.deepViolet, highlightBoxColor: SPACE_ACCENT.warmGold, highlightTextColor: SPACE_ACCENT.deepViolet, highlightFrameOffset: 145, sceneFrameOffset: 142, emphasisTier: "peak" }],
        },
      },
    ],
  },
  {
    id: 5,
    slug: "sum_236k",
    startFrame: 1426,
    durationFrames: 336,
    luminance: "light",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "float_rise",
    cameraImpulses: [{ frameOffset: 152, type: "punch_in", intensity: 0.54, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "all 7 widths add to", font: "human", size: 74, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "236,100 MI.", font: "monument", size: 112, color: SPACE_ACCENT.deepViolet, tracking: "0.04em", sceneFrameOffset: 152, emphasisTier: "peak" }],
    },
  },
  {
    id: 6,
    slug: "gap_238k",
    startFrame: 1762,
    durationFrames: 314,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 120, type: "impact_jolt", intensity: 0.58, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "average moon distance", font: "prestige", size: 72, color: COLORS.darkText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
      spans2: [{ text: "238,855 MI.", font: "monument", size: 112, color: SPACE_ACCENT.softViolet, tracking: "0.04em", sceneFrameOffset: 120, emphasisTier: "peak" }],
    },
  },
  {
    id: 7,
    slug: "spare_2700",
    startFrame: 2076,
    durationFrames: 324,
    luminance: "light",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [{ frameOffset: 161, type: "punch_in", intensity: 0.58, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "every planet fits with", font: "human", size: 74, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "2,700 MI SPARE.", font: "monument", size: 96, color: SPACE_ACCENT.deepViolet, tracking: "0.04em", sceneFrameOffset: 161, emphasisTier: "peak", underlineColor: SPACE_ACCENT.deepViolet, underlineFrameOffset: 172 }],
    },
  },
  {
    id: 8,
    slug: "orbit_wobble",
    startFrame: 2400,
    durationFrames: 616,
    luminance: "accent",
    transitionOut: "black_hole_iris",
    transitionDuration: 12,
    cameraMotion: "pan_rl",
    cameraImpulses: [{ frameOffset: 499, type: "impact_jolt", intensity: 0.56, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "here's the honest catch", font: "human", size: 72, color: SPACE_ACCENT.paleLavender, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "ORBIT WOBBLES.", font: "monument", size: 104, color: SPACE_ACCENT.warmGold, tracking: "0.04em", sceneFrameOffset: 132, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 232,
        lines: {
          spans1: [{ text: "when it swings close", font: "human", size: 72, color: SPACE_ACCENT.paleLavender, sceneFrameOffset: 0, emphasisTier: "ambient" }],
          spans2: [{ text: "TOO TIGHT.", font: "monument", size: 112, color: "#FFFFFF", tracking: "0.05em", sceneFrameOffset: 68, emphasisTier: "peak" }],
        },
      },
      {
        startFrameOffset: 388,
        lines: {
          spans1: [{ text: "when it swings far", font: "human", size: 72, color: SPACE_ACCENT.paleLavender, sceneFrameOffset: 0, emphasisTier: "ambient" }],
          spans2: [{ text: "+10,000 MI.", font: "monument", size: 112, color: SPACE_ACCENT.deepViolet, highlightBoxColor: SPACE_ACCENT.warmGold, highlightTextColor: SPACE_ACCENT.deepViolet, highlightFrameOffset: 112, sceneFrameOffset: 111, emphasisTier: "peak" }],
        },
      },
    ],
  },
  {
    id: 9,
    slug: "empty_space_seal",
    startFrame: 3016,
    durationFrames: 248,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 30,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 166, type: "impact_jolt", intensity: 0.65, durationFrames: 18 }],
    lines: {
      spans1: [{ text: "space isn't crowded", font: "human", size: 74, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "NOT AT ALL.", font: "monument", size: 112, color: SPACE_ACCENT.softViolet, tracking: "0.05em", sceneFrameOffset: 45, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 116,
        lines: {
          spans1: [{ text: "it's mostly", font: "prestige", size: 78, color: COLORS.darkText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "EMPTY AIR.", font: "monument", size: 120, color: SPACE_ACCENT.softViolet, tracking: "0.05em", sceneFrameOffset: 50, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 52, intensity: 0.92, direction: "center", impactColor: SPACE_ACCENT.softViolet, emitParticles: true } }],
        },
      },
    ],
  },
];
