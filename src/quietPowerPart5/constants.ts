import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 2259; // 37.65s @ 60 FPS (VO = 37.15s + 0.50s tail)
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

export const QP_BRAND_THEME: BrandTheme = {
  accentBg: "#1E4E79",
  accentText: "#FFFFFF",
  accentSecondary: "#DBEAFE",
  accentVignette: "#0F2B46",
};

export const QP_ACCENT = {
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
    slug: "handle_hook",
    startFrame: 0,
    durationFrames: 230,
    luminance: "dark",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 143, type: "impact_jolt", intensity: 0.6, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "every excuse you add is a", font: "human", size: 70, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "HANDLE.", font: "monument", size: 122, color: QP_ACCENT.coral, tracking: "0.05em", sceneFrameOffset: 130, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 132, intensity: 0.9, direction: "down", impactColor: QP_ACCENT.coral, emitParticles: true } }],
    },
  },
  {
    id: 2,
    slug: "tired_excuse",
    startFrame: 230,
    durationFrames: 275,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [{ frameOffset: 242, type: "punch_in", intensity: 0.5, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "someone asks for a big favor", font: "human", size: 68, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "TONIGHT.", font: "monument", size: 118, color: QP_ACCENT.brandBlue, tracking: "0.05em", sceneFrameOffset: 120, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 171,
        lines: {
          spans1: [{ text: "you say, i'm just really", font: "prestige", size: 72, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "TIRED.", font: "monument", size: 124, color: QP_ACCENT.brandBlue, tracking: "0.05em", sceneFrameOffset: 56, emphasisTier: "peak" }],
        },
      },
    ],
  },
  {
    id: 3,
    slug: "ten_min_counter",
    startFrame: 505,
    durationFrames: 200,
    luminance: "dark",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 151, type: "impact_jolt", intensity: 0.54, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "they smile: don't worry, only", font: "authority", size: 64, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "10 MINUTES.", font: "monument", size: 112, color: QP_ACCENT.amber, tracking: "0.05em", sceneFrameOffset: 120, emphasisTier: "peak" }],
    },
  },
  {
    id: 4,
    slug: "errands_counter",
    startFrame: 705,
    durationFrames: 253,
    luminance: "light",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "pan_lr",
    cameraImpulses: [{ frameOffset: 213, type: "punch_in", intensity: 0.52, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "you say: i have errands", font: "human", size: 70, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "TO RUN.", font: "monument", size: 120, color: QP_ACCENT.brandBlue, tracking: "0.05em", sceneFrameOffset: 78, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 127,
        lines: {
          spans1: [{ text: "cool, we'll do it", font: "prestige", size: 74, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "RIGHT AFTER.", font: "monument", size: 110, color: QP_ACCENT.coral, tracking: "0.05em", sceneFrameOffset: 70, emphasisTier: "peak" }],
        },
      },
    ],
  },
  {
    id: 5,
    slug: "calendar_debate",
    startFrame: 958,
    durationFrames: 214,
    luminance: "accent",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "static",
    cameraImpulses: [{ frameOffset: 121, type: "impact_jolt", intensity: 0.58, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "now you're stuck debating your", font: "human", size: 68, color: QP_ACCENT.paleBlue, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "CALENDAR.", font: "monument", size: 112, color: QP_ACCENT.brandBlue, highlightBoxColor: QP_ACCENT.amber, highlightTextColor: QP_ACCENT.brandBlue, highlightFrameOffset: 112, sceneFrameOffset: 108, emphasisTier: "peak" }],
    },
  },
  {
    id: 6,
    slug: "problems_to_solve",
    startFrame: 1172,
    durationFrames: 186,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "float_rise",
    cameraImpulses: [{ frameOffset: 101, type: "punch_in", intensity: 0.54, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "because excuses sound like", font: "authority", size: 66, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "PROBLEMS.", font: "monument", size: 118, color: QP_ACCENT.sky, tracking: "0.05em", sceneFrameOffset: 88, emphasisTier: "peak" }],
    },
  },
  {
    id: 7,
    slug: "the_clean_line",
    startFrame: 1358,
    durationFrames: 342,
    luminance: "light",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "pan_rl",
    cameraImpulses: [{ frameOffset: 281, type: "impact_jolt", intensity: 0.56, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "try one calm, kind line", font: "human", size: 72, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "INSTEAD.", font: "monument", size: 120, color: QP_ACCENT.emerald, tracking: "0.05em", sceneFrameOffset: 118, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 180,
        lines: {
          spans1: [{ text: "thanks for asking —", font: "prestige", size: 72, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "CAN'T MAKE IT.", font: "monument", size: 104, color: QP_ACCENT.brandBlue, tracking: "0.04em", sceneFrameOffset: 86, emphasisTier: "peak", underlineColor: QP_ACCENT.brandBlue, underlineFrameOffset: 94 }],
        },
      },
    ],
  },
  {
    id: 8,
    slug: "zero_handles",
    startFrame: 1700,
    durationFrames: 209,
    luminance: "dark",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 174, type: "punch_in", intensity: 0.54, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "no story. no defense.", font: "human", size: 72, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "NO HANDLE.", font: "monument", size: 116, color: QP_ACCENT.amber, tracking: "0.05em", sceneFrameOffset: 140, emphasisTier: "peak" }],
    },
  },
  {
    id: 9,
    slug: "let_it_breathe",
    startFrame: 1909,
    durationFrames: 350,
    luminance: "accent",
    transitionOut: "resolving_fade",
    transitionDuration: 34,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 294, type: "impact_jolt", intensity: 0.5, durationFrames: 18 }],
    lines: {
      spans1: [{ text: "warm, clear, and totally", font: "human", size: 72, color: QP_ACCENT.paleBlue, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "FINAL.", font: "monument", size: 128, color: QP_ACCENT.amber, tracking: "0.06em", sceneFrameOffset: 118, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 197,
        lines: {
          spans1: [{ text: "close your mouth and", font: "prestige", size: 74, color: "#FFFFFF", sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "BREATHE.", font: "monument", size: 126, color: QP_ACCENT.amber, tracking: "0.06em", sceneFrameOffset: 82, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 84, intensity: 0.85, direction: "center", impactColor: QP_ACCENT.amber, emitParticles: true } }],
        },
      },
    ],
  },
];
