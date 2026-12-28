import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 1608; // 26.80s @ 60 FPS (VO = 26.43s + 0.37s tail)
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

/** Business Things (businessthingsxd) — Burgundy Accent System */
export const BUSINESS_BRAND_THEME: BrandTheme = {
  accentBg: "#881337",
  accentText: "#FFFFFF",
  accentSecondary: "#FECDD3",
  accentVignette: "rgba(136, 19, 55, 0.38)",
};

export const BIZ_COLORS = {
  burgundy: "#881337",
  burgundyDeep: "#4C0519",
  rose: "#FB7185",
  blush: "#FECDD3",
  goldSoft: "#FDE68A",
  goldRich: "#F59E0B",
  ink: "#0F172A",
  muted: "#64748B",
} as const;

/**
 * Exact Whisper-locked scene table for 20-Sec Business — Part 2:
 * "Why Ikea Makes You Walk One Giant Maze"
 *
 * Luminance Pendulum: dark -> light -> accent -> dark -> light -> accent
 */
export const SCENES: SceneMeta[] = [
  // SCENE 1 — HOOK (dark, rose) | f0000 - f0311 (5.18s)
  {
    id: 1,
    slug: "lamp_to_cart",
    startFrame: 0,
    durationFrames: 311,
    luminance: "dark",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 115, type: "punch_in", intensity: 0.45, durationFrames: 12 },
      { frameOffset: 270, type: "impact_jolt", intensity: 0.72, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        { text: "one tiny", font: "human", size: 80, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" },
        { text: "lamp.", font: "prestige", size: 108, color: BIZ_COLORS.goldSoft, sceneFrameOffset: 92, emphasisTier: "anchor" },
      ],
      spans2: [
        { text: "cart full of", font: "authority", size: 68, color: COLORS.darkText, sceneFrameOffset: 214, emphasisTier: "ambient" },
        {
          text: "CANDLES?",
          font: "monument",
          size: 110,
          color: BIZ_COLORS.rose,
          tracking: "0.06em",
          sceneFrameOffset: 264,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: { triggerFrameOffset: 270, intensity: 0.94, direction: "down", impactColor: BIZ_COLORS.rose, emitParticles: true },
        },
      ],
    },
  },

  // SCENE 2 — TWIST (light, burgundy) | f0311 - f0422 (1.85s)
  {
    id: 2,
    slug: "not_mistake",
    startFrame: 311,
    durationFrames: 111,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 10,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [{ frameOffset: 78, type: "impact_jolt", intensity: 0.68, durationFrames: 12 }],
    lines: {
      spans1: [{ text: "that maze isn't a", font: "human", size: 70, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [
        {
          text: "MISTAKE.",
          font: "monument",
          size: 106,
          color: "#FFFFFF",
          highlightBoxColor: BIZ_COLORS.burgundy,
          highlightTextColor: "#FFFFFF",
          highlightFrameOffset: 64,
          sceneFrameOffset: 62,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: { triggerFrameOffset: 72, intensity: 0.72, direction: "up", impactColor: BIZ_COLORS.burgundy },
        },
      ],
    },
  },

  // SCENE 3 — NAME THE TRICK (accent Burgundy) | f0422 - f0604 (3.03s)
  {
    id: 3,
    slug: "gruen_trap",
    startFrame: 422,
    durationFrames: 182,
    luminance: "accent",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 114, type: "punch_in", intensity: 0.65, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "called the", font: "human", size: 80, color: BIZ_COLORS.blush, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [
        {
          text: "GRUEN",
          font: "monument",
          size: 126,
          color: "#FFFFFF",
          tracking: "0.08em",
          underlineColor: BIZ_COLORS.goldSoft,
          underlineFrameOffset: 118,
          sceneFrameOffset: 108,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: { triggerFrameOffset: 114, intensity: 0.96, direction: "center", impactColor: BIZ_COLORS.goldSoft, emitParticles: true },
        },
        { text: "effect.", font: "prestige", size: 102, color: BIZ_COLORS.goldSoft, sceneFrameOffset: 134, emphasisTier: "anchor" },
      ],
    },
  },

  // SCENE 4 — MECHANISM (dark, rose) | f0604 - f0975 (6.18s)
  {
    id: 4,
    slug: "curving_path",
    startFrame: 604,
    durationFrames: 371,
    luminance: "dark",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "pan_lr",
    cameraImpulses: [{ frameOffset: 97, type: "punch_in", intensity: 0.55, durationFrames: 14 }],
    lines: {
      spans1: [
        { text: "one", font: "human", size: 80, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" },
        {
          text: "CURVING",
          font: "monument",
          size: 112,
          color: BIZ_COLORS.rose,
          tracking: "0.06em",
          sceneFrameOffset: 90,
          emphasisTier: "peak",
          kinetic: "stretch",
          kineticConfig: { triggerFrameOffset: 97, intensity: 0.85, direction: "center", impactColor: BIZ_COLORS.rose },
        },
      ],
      spans2: [{ text: "path past cozy rooms.", font: "prestige", size: 84, color: COLORS.darkText, sceneFrameOffset: 168, emphasisTier: "anchor" }],
    },
    subBeats: [
      {
        startFrameOffset: 218,
        lines: {
          spans1: [{ text: "stuff you", font: "human", size: 80, color: BIZ_COLORS.blush, sceneFrameOffset: 0, emphasisTier: "ambient" }],
          spans2: [{ text: "didn't plan to buy.", font: "authority", size: 78, color: "#FFFFFF", sceneFrameOffset: 54, emphasisTier: "anchor" }],
        },
      },
    ],
  },

  // SCENE 5 — PSYCHOLOGY (light, burgundy) | f0975 - f1252 (4.62s)
  {
    id: 5,
    slug: "brain_clicks",
    startFrame: 975,
    durationFrames: 277,
    luminance: "light",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "float_rise",
    cameraImpulses: [{ frameOffset: 202, type: "impact_jolt", intensity: 0.72, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "more time inside", font: "authority", size: 76, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "means more", font: "human", size: 82, color: COLORS.lightText, sceneFrameOffset: 70, emphasisTier: "anchor" }],
    },
    subBeats: [
      {
        startFrameOffset: 130,
        lines: {
          spans1: [{ text: "“ooh, I need that”", font: "prestige", size: 86, color: BIZ_COLORS.burgundy, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [
            {
              text: "CLICKS.",
              font: "monument",
              size: 122,
              color: BIZ_COLORS.burgundy,
              tracking: "0.08em",
              sceneFrameOffset: 64,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: { triggerFrameOffset: 72, intensity: 0.92, direction: "up", impactColor: BIZ_COLORS.burgundy, emitParticles: true },
            },
          ],
        },
      },
    ],
  },

  // SCENE 6 — SHORTCUT SEAL (accent Burgundy) | f1252 - f1608 (5.93s)
  {
    id: 6,
    slug: "shortcut_seal",
    startFrame: 1252,
    durationFrames: 356,
    luminance: "accent",
    transitionOut: "resolving_fade",
    transitionDuration: 28,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [{ frameOffset: 180, type: "punch_in", intensity: 0.65, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "use the secret", font: "human", size: 80, color: BIZ_COLORS.blush, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [
        {
          text: "SHORTCUTS.",
          font: "monument",
          size: 106,
          color: "#FFFFFF",
          tracking: "0.06em",
          underlineColor: BIZ_COLORS.goldSoft,
          underlineFrameOffset: 186,
          sceneFrameOffset: 174,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: { triggerFrameOffset: 180, intensity: 0.95, direction: "center", impactColor: BIZ_COLORS.goldSoft, emitParticles: true },
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 222,
        lines: {
          spans1: [{ text: "or your cart", font: "human", size: 82, color: BIZ_COLORS.blush, sceneFrameOffset: 0, emphasisTier: "ambient" }],
          spans2: [{ text: "wins again.", font: "prestige", size: 112, color: BIZ_COLORS.goldSoft, sceneFrameOffset: 56, emphasisTier: "anchor" }],
        },
      },
    ],
  },
];
