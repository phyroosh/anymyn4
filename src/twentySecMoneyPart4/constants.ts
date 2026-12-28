import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 1710; // 28.50s @ 60 FPS (VO 27.94s + 0.56s tail)
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

export const FINANCE_BRAND_THEME: BrandTheme = {
  accentBg: "#085B3A",
  accentText: "#FFFFFF",
  accentSecondary: "#C8E6D9",
  accentVignette: "#042F1E",
};

export const FINANCE_ACCENT = {
  emeraldDeep: "#085B3A",
  emeraldDark: "#042F1E",
  emerald: "#22A06B",
  mintSoft: "#C8E6D9",
  crimson: "#D32F2F",
} as const;

// Luminance Pendulum: dark -> light -> accent -> light -> dark -> light -> dark
// Single Accent Rule: max 1 accent family per scene.
export const SCENES: SceneMeta[] = [
  {
    id: 1,
    slug: "dividend_hook",
    startFrame: 0,
    durationFrames: 224,
    luminance: "dark",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 52, type: "punch_in", intensity: 0.45, durationFrames: 14 },
      { frameOffset: 127, type: "impact_jolt", intensity: 0.62, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        { text: "company pays", font: "human", size: 78, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" },
      ],
      spans2: [
        { text: "$2 CASH.", font: "monument", size: 128, color: FINANCE_ACCENT.emerald, tracking: "0.06em", sceneFrameOffset: 52, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 54, intensity: 0.85, direction: "down", impactColor: FINANCE_ACCENT.emerald, emitParticles: true } },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 101,
        lines: {
          spans1: [{ text: "its stock", font: "prestige", size: 84, color: COLORS.darkText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "DROPS $2.", font: "monument", size: 126, color: FINANCE_ACCENT.emerald, tracking: "0.06em", sceneFrameOffset: 26, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 28, intensity: 0.92, direction: "down", impactColor: FINANCE_ACCENT.emerald, emitParticles: true } }],
        },
      },
    ],
  },
  {
    id: 2,
    slug: "free_cash_nope",
    startFrame: 224,
    durationFrames: 196,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [{ frameOffset: 155, type: "impact_jolt", intensity: 0.68, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "wait, what?", font: "human", size: 82, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "FREE CASH?", font: "monument", size: 112, color: COLORS.lightText, tracking: "0.05em", sceneFrameOffset: 78, emphasisTier: "anchor" }],
    },
    subBeats: [
      {
        startFrameOffset: 132,
        lines: {
          spans1: [{ text: "think it's a bonus?", font: "prestige", size: 70, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
          spans2: [{ text: "NOPE.", font: "monument", size: 148, color: FINANCE_ACCENT.crimson, tracking: "0.08em", sceneFrameOffset: 23, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 25, intensity: 0.95, direction: "center", impactColor: FINANCE_ACCENT.crimson, emitParticles: true } }],
        },
      },
    ],
  },
  {
    id: 3,
    slug: "company_vault",
    startFrame: 420,
    durationFrames: 340,
    luminance: "accent",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 74, type: "punch_in", intensity: 0.48, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "own one share worth", font: "human", size: 72, color: FINANCE_ACCENT.mintSoft, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "$100.", font: "monument", size: 142, color: FINANCE_ACCENT.emeraldDeep, highlightBoxColor: FINANCE_ACCENT.mintSoft, highlightTextColor: FINANCE_ACCENT.emeraldDeep, highlightFrameOffset: 76, sceneFrameOffset: 74, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 154,
        lines: {
          spans1: [{ text: "part of that price =", font: "authority", size: 68, color: FINANCE_ACCENT.mintSoft, sceneFrameOffset: 0, emphasisTier: "ambient" }],
          spans2: [{ text: "VAULT CASH.", font: "monument", size: 114, color: "#FFFFFF", tracking: "0.06em", sceneFrameOffset: 140, emphasisTier: "peak", underlineColor: FINANCE_ACCENT.mintSoft, underlineFrameOffset: 148 }],
        },
      },
    ],
  },
  {
    id: 4,
    slug: "payout_slide",
    startFrame: 760,
    durationFrames: 205,
    luminance: "light",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "pan_lr",
    cameraImpulses: [{ frameOffset: 82, type: "punch_in", intensity: 0.5, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "on payout day", font: "prestige", size: 78, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "$2 SLIDES OUT", font: "monument", size: 104, color: FINANCE_ACCENT.emeraldDeep, tracking: "0.05em", sceneFrameOffset: 82, emphasisTier: "peak", underlineColor: FINANCE_ACCENT.emerald, underlineFrameOffset: 90 }],
      spans3: [{ text: "straight to your pocket.", font: "human", size: 70, color: COLORS.lightText, sceneFrameOffset: 132, emphasisTier: "anchor" }],
    },
  },
  {
    id: 5,
    slug: "price_drops",
    startFrame: 965,
    durationFrames: 245,
    luminance: "dark",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "static",
    cameraImpulses: [{ frameOffset: 181, type: "impact_jolt", intensity: 0.65, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "less cash inside", font: "human", size: 78, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "SO STOCK DROPS", font: "authority", size: 76, color: COLORS.darkText, sceneFrameOffset: 120, emphasisTier: "anchor" }],
      spans3: [{ text: "TO $98.", font: "monument", size: 134, color: FINANCE_ACCENT.crimson, tracking: "0.06em", sceneFrameOffset: 181, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 183, intensity: 0.9, direction: "down", impactColor: FINANCE_ACCENT.crimson, emitParticles: true } }],
    },
  },
  {
    id: 6,
    slug: "still_hundred",
    startFrame: 1210,
    durationFrames: 238,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [{ frameOffset: 46, type: "punch_in", intensity: 0.48, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "you still own", font: "human", size: 76, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "$100 TOTAL", font: "monument", size: 112, color: "#FFFFFF", highlightBoxColor: FINANCE_ACCENT.emeraldDeep, highlightTextColor: "#FFFFFF", highlightFrameOffset: 48, sceneFrameOffset: 46, emphasisTier: "peak" }],
      spans3: [{ text: "$98 stock  +  $2 cash", font: "prestige", size: 74, color: FINANCE_ACCENT.emeraldDeep, sceneFrameOffset: 127, emphasisTier: "anchor" }],
    },
  },
  {
    id: 7,
    slug: "pocket_swap_seal",
    startFrame: 1448,
    durationFrames: 262,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 30,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 214, type: "punch_in", intensity: 0.56, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "zero free money.", font: "human", size: 78, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "LEFT → RIGHT", font: "monument", size: 110, color: FINANCE_ACCENT.emerald, tracking: "0.06em", sceneFrameOffset: 158, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 160, intensity: 0.85, direction: "right", impactColor: FINANCE_ACCENT.emerald, emitParticles: true } }],
      spans3: [{ text: "same cash, new pocket.", font: "prestige", size: 72, color: COLORS.darkText, sceneFrameOffset: 198, emphasisTier: "anchor" }],
    },
  },
];
