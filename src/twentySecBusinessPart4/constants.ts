import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 1380; // 23.00s @ 60 FPS (VO = 22.44s + 0.56s tail)
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

export const BIZ_BRAND_THEME: BrandTheme = {
  accentBg: "#7C2D12",
  accentText: "#FFFFFF",
  accentSecondary: "#FDE68A",
  accentVignette: "#431407",
};

export const BIZ_ACCENT = {
  burntOrange: "#7C2D12",
  espresso: "#431407",
  amber: "#F59E0B",
  gold: "#FDE68A",
  cream: "#FEF3C7",
  slate: "#374151",
} as const;

export const SCENES: SceneMeta[] = [
  {
    id: 1,
    slug: "milk_door_hook",
    startFrame: 0,
    durationFrames: 170,
    luminance: "dark",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 35, type: "punch_in", intensity: 0.5, durationFrames: 12 }],
    lines: {
      spans1: [{ text: "why is milk never by", font: "human", size: 70, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "THE FRONT DOOR?", font: "monument", size: 102, color: BIZ_ACCENT.amber, tracking: "0.05em", sceneFrameOffset: 35, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 115, intensity: 0.85, direction: "down", impactColor: BIZ_ACCENT.amber, emitParticles: true } }],
    },
  },
  {
    id: 2,
    slug: "back_wall_plan",
    startFrame: 170,
    durationFrames: 260,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 10,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [{ frameOffset: 144, type: "punch_in", intensity: 0.48, durationFrames: 12 }],
    lines: {
      spans1: [{ text: "daily essentials sit at", font: "human", size: 70, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "THE BACK WALL.", font: "monument", size: 106, color: BIZ_ACCENT.burntOrange, tracking: "0.05em", sceneFrameOffset: 144, emphasisTier: "peak", underlineColor: BIZ_ACCENT.amber, underlineFrameOffset: 161 }],
    },
  },
  {
    id: 3,
    slug: "snack_gauntlet",
    startFrame: 430,
    durationFrames: 350,
    luminance: "dark",
    transitionOut: "floor_dive",
    transitionDuration: 10,
    cameraMotion: "pan_lr",
    cameraImpulses: [{ frameOffset: 174, type: "punch_in", intensity: 0.5, durationFrames: 12 }],
    lines: {
      spans1: [{ text: "to grab one $4 jug,", font: "authority", size: 70, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "CANDY & CHIPS.", font: "monument", size: 102, color: BIZ_ACCENT.gold, tracking: "0.05em", sceneFrameOffset: 174, emphasisTier: "peak" }],
    },
  },
  {
    id: 4,
    slug: "impulse_grab",
    startFrame: 780,
    durationFrames: 178,
    luminance: "accent",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "static",
    cameraImpulses: [{ frameOffset: 144, type: "impact_jolt", intensity: 0.68, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "grab one $5 snack —", font: "human", size: 72, color: BIZ_ACCENT.gold, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "BOOM!", font: "monument", size: 138, color: BIZ_ACCENT.espresso, highlightBoxColor: BIZ_ACCENT.gold, highlightTextColor: BIZ_ACCENT.espresso, highlightFrameOffset: 139, sceneFrameOffset: 139, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 144, intensity: 0.94, direction: "center", impactColor: BIZ_ACCENT.gold, emitParticles: true } }],
    },
  },
  {
    id: 5,
    slug: "receipt_jump",
    startFrame: 958,
    durationFrames: 170,
    luminance: "light",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "float_rise",
    cameraImpulses: [{ frameOffset: 99, type: "impact_jolt", intensity: 0.56, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "$4 errand turns into", font: "prestige", size: 72, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "NINE BUCKS.", font: "monument", size: 112, color: BIZ_ACCENT.burntOrange, tracking: "0.05em", sceneFrameOffset: 99, emphasisTier: "peak" }],
    },
  },
  {
    id: 6,
    slug: "not_bad_design",
    startFrame: 1128,
    durationFrames: 108,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 67, type: "punch_in", intensity: 0.48, durationFrames: 12 }],
    lines: {
      spans1: [{ text: "that long walk isn't", font: "human", size: 70, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "BAD DESIGN.", font: "monument", size: 108, color: BIZ_ACCENT.amber, tracking: "0.05em", sceneFrameOffset: 67, emphasisTier: "peak" }],
    },
  },
  {
    id: 7,
    slug: "profit_path_seal",
    startFrame: 1236,
    durationFrames: 144,
    luminance: "accent",
    transitionOut: "resolving_fade",
    transitionDuration: 28,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 67, type: "impact_jolt", intensity: 0.62, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "it's the store's real", font: "prestige", size: 72, color: "#FFFFFF", sceneFrameOffset: 0, emphasisTier: "anchor" }],
      spans2: [{ text: "PROFIT PATH.", font: "monument", size: 108, color: BIZ_ACCENT.espresso, highlightBoxColor: BIZ_ACCENT.gold, highlightTextColor: BIZ_ACCENT.espresso, highlightFrameOffset: 67, sceneFrameOffset: 67, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 67, intensity: 0.88, direction: "center", impactColor: BIZ_ACCENT.gold, emitParticles: true } }],
    },
  },
];
