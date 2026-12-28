import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 2766; // 46.10s @ 60 FPS (VO 45.50s + 0.60s tail)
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

// Luminance Pendulum: dark -> light -> accent -> light -> dark -> light -> accent -> dark
export const SCENES: SceneMeta[] = [
  {
    id: 1,
    slug: "ticket_hook",
    startFrame: 0,
    durationFrames: 334,
    luminance: "dark",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 62, type: "punch_in", intensity: 0.5, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "$1 buys", font: "human", size: 78, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "100 TICKETS", font: "monument", size: 112, color: FINANCE_ACCENT.emerald, tracking: "0.05em", sceneFrameOffset: 62, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 64, intensity: 0.88, direction: "down", impactColor: FINANCE_ACCENT.emerald, emitParticles: true } }],
    },
    subBeats: [
      {
        startFrameOffset: 151,
        lines: {
          spans1: [{ text: "and under 1 coin", font: "prestige", size: 78, color: COLORS.darkText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "WAIT, WHY?", font: "monument", size: 114, color: FINANCE_ACCENT.emerald, tracking: "0.06em", sceneFrameOffset: 103, emphasisTier: "peak" }],
        },
      },
    ],
  },
  {
    id: 2,
    slug: "carnival_world",
    startFrame: 334,
    durationFrames: 290,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [{ frameOffset: 114, type: "punch_in", intensity: 0.48, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "each country is", font: "human", size: 76, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "A CARNIVAL.", font: "monument", size: 112, color: FINANCE_ACCENT.emeraldDeep, tracking: "0.05em", sceneFrameOffset: 114, emphasisTier: "peak", underlineColor: FINANCE_ACCENT.emerald, underlineFrameOffset: 122 }],
      spans3: [{ text: "printing its own tickets.", font: "prestige", size: 68, color: COLORS.lightText, sceneFrameOffset: 162, emphasisTier: "anchor" }],
    },
  },
  {
    id: 3,
    slug: "booth_swap",
    startFrame: 624,
    durationFrames: 396,
    luminance: "accent",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 101, type: "punch_in", intensity: 0.48, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "first park: $1 =", font: "human", size: 72, color: FINANCE_ACCENT.mintSoft, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "100 TICKETS", font: "monument", size: 106, color: FINANCE_ACCENT.emeraldDeep, highlightBoxColor: FINANCE_ACCENT.mintSoft, highlightTextColor: FINANCE_ACCENT.emeraldDeep, highlightFrameOffset: 103, sceneFrameOffset: 101, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 172,
        lines: {
          spans1: [{ text: "next park: same $1 =", font: "authority", size: 64, color: FINANCE_ACCENT.mintSoft, sceneFrameOffset: 0, emphasisTier: "ambient" }],
          spans2: [{ text: "0.8 COIN.", font: "monument", size: 122, color: "#FFFFFF", tracking: "0.06em", sceneFrameOffset: 122, emphasisTier: "peak", underlineColor: FINANCE_ACCENT.mintSoft, underlineFrameOffset: 130 }],
        },
      },
    ],
  },
  {
    id: 4,
    slug: "cheaper_nope",
    startFrame: 1020,
    durationFrames: 154,
    luminance: "light",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "static",
    cameraImpulses: [{ frameOffset: 116, type: "impact_jolt", intensity: 0.7, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "blue park cheaper?", font: "prestige", size: 76, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "anchor" }],
      spans2: [{ text: "NOPE.", font: "monument", size: 148, color: FINANCE_ACCENT.crimson, tracking: "0.08em", sceneFrameOffset: 116, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 118, intensity: 0.95, direction: "center", impactColor: FINANCE_ACCENT.crimson, emitParticles: true } }],
    },
  },
  {
    id: 5,
    slug: "same_soda_test",
    startFrame: 1174,
    durationFrames: 384,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "pan_lr",
    cameraImpulses: [{ frameOffset: 114, type: "punch_in", intensity: 0.5, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "same tiny soda =", font: "human", size: 74, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "100 TICKETS", font: "monument", size: 106, color: FINANCE_ACCENT.emerald, tracking: "0.05em", sceneFrameOffset: 114, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 180,
        lines: {
          spans1: [{ text: "exact same soda =", font: "authority", size: 68, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
          spans2: [{ text: "0.8 COIN.", font: "monument", size: 122, color: FINANCE_ACCENT.emerald, tracking: "0.06em", sceneFrameOffset: 117, emphasisTier: "peak", underlineColor: FINANCE_ACCENT.emerald, underlineFrameOffset: 125 }],
        },
      },
    ],
  },
  {
    id: 6,
    slug: "slice_size_rule",
    startFrame: 1558,
    durationFrames: 276,
    luminance: "light",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [{ frameOffset: 196, type: "punch_in", intensity: 0.5, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "not a richness scoreboard.", font: "human", size: 66, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "SLICE SIZE.", font: "monument", size: 120, color: "#FFFFFF", highlightBoxColor: FINANCE_ACCENT.emeraldDeep, highlightTextColor: "#FFFFFF", highlightFrameOffset: 198, sceneFrameOffset: 196, emphasisTier: "peak" }],
    },
  },
  {
    id: 7,
    slug: "demand_engine",
    startFrame: 1834,
    durationFrames: 554,
    luminance: "accent",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 338, type: "impact_jolt", intensity: 0.58, durationFrames: 14 },
      { frameOffset: 494, type: "punch_in", intensity: 0.52, durationFrames: 14 },
    ],
    lines: {
      spans1: [{ text: "that swap price", font: "human", size: 74, color: FINANCE_ACCENT.mintSoft, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "MOVES DAILY.", font: "monument", size: 108, color: "#FFFFFF", tracking: "0.06em", sceneFrameOffset: 58, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 177,
        lines: {
          spans1: [{ text: "crowds rush in →", font: "prestige", size: 74, color: FINANCE_ACCENT.mintSoft, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "PRICE JUMPS.", font: "monument", size: 112, color: FINANCE_ACCENT.emeraldDeep, highlightBoxColor: FINANCE_ACCENT.mintSoft, highlightTextColor: FINANCE_ACCENT.emeraldDeep, highlightFrameOffset: 163, sceneFrameOffset: 161, emphasisTier: "peak" }],
        },
      },
      {
        startFrameOffset: 408,
        lines: {
          spans1: [{ text: "fewer crowds →", font: "prestige", size: 74, color: FINANCE_ACCENT.mintSoft, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "PRICE DROPS.", font: "monument", size: 112, color: "#FFFFFF", tracking: "0.06em", sceneFrameOffset: 86, emphasisTier: "peak" }],
        },
      },
    ],
  },
  {
    id: 8,
    slug: "pizza_check_seal",
    startFrame: 2388,
    durationFrames: 378,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 34,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 242, type: "punch_in", intensity: 0.56, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "skip huge numbers.", font: "human", size: 74, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "CHECK PIZZA.", font: "monument", size: 112, color: FINANCE_ACCENT.emerald, tracking: "0.06em", sceneFrameOffset: 242, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 244, intensity: 0.85, direction: "center", impactColor: FINANCE_ACCENT.emerald, emitParticles: true } }],
      spans3: [{ text: "inside the park.", font: "prestige", size: 72, color: COLORS.darkText, sceneFrameOffset: 275, emphasisTier: "anchor" }],
    },
  },
];
