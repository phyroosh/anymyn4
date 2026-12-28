import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 3000; // 50.00s @ 60 FPS (VO = 49.67s + 0.33s tail)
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
  iceCyan: "#38BDF8",
} as const;

export const SCENES: SceneMeta[] = [
  // SCENE 1 — HOOK (dark) | f0000 - f0348
  {
    id: 1,
    slug: "cousins_hook",
    startFrame: 0,
    durationFrames: 348,
    luminance: "dark",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 65, type: "punch_in", intensity: 0.5, durationFrames: 14 },
      { frameOffset: 280, type: "impact_jolt", intensity: 0.6, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        { text: "1M", font: "monument", size: 120, color: SPACE_ACCENT.softViolet, sceneFrameOffset: 0, emphasisTier: "anchor" },
        { text: "vs", font: "human", size: 78, color: COLORS.darkSecondary, sceneFrameOffset: 28, emphasisTier: "ambient" },
        { text: "1B", font: "monument", size: 120, color: SPACE_ACCENT.warmGold, sceneFrameOffset: 65, emphasisTier: "peak" },
      ],
      spans2: [
        { text: "close cousins?", font: "prestige", size: 90, color: COLORS.darkText, sceneFrameOffset: 128, emphasisTier: "anchor" },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 202,
        lines: {
          spans1: [{ text: "turn them into", font: "human", size: 74, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
          spans2: [
            {
              text: "SECONDS.",
              font: "monument",
              size: 132,
              color: SPACE_ACCENT.softViolet,
              tracking: "0.08em",
              sceneFrameOffset: 76,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: { triggerFrameOffset: 78, intensity: 0.9, direction: "down", impactColor: SPACE_ACCENT.softViolet, emitParticles: true },
            },
          ],
        },
      },
    ],
  },

  // SCENE 2 — CALENDAR TRICK (light) | f0348 - f0665
  {
    id: 2,
    slug: "calendar_trick",
    startFrame: 348,
    durationFrames: 317,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [{ frameOffset: 148, type: "punch_in", intensity: 0.45, durationFrames: 12 }],
    lines: {
      spans1: [{ text: "the calendar", font: "prestige", size: 88, color: COLORS.lightText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
      spans2: [
        { text: "JUMP TRICK", font: "monument", size: 112, color: SPACE_ACCENT.deepViolet, tracking: "0.07em", sceneFrameOffset: 50, emphasisTier: "peak", underlineColor: SPACE_ACCENT.deepViolet, underlineFrameOffset: 58 },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 116,
        lines: {
          spans1: [{ text: "tick by tick", font: "human", size: 80, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
          spans2: [{ text: "1 SECOND", font: "monument", size: 120, color: SPACE_ACCENT.deepViolet, sceneFrameOffset: 124, emphasisTier: "peak" }],
        },
      },
    ],
  },

  // SCENE 3 — 1 MILLION = 11.57 DAYS (dark) | f0665 - f1031
  {
    id: 3,
    slug: "million_days",
    startFrame: 665,
    durationFrames: 366,
    luminance: "dark",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 131, type: "impact_jolt", intensity: 0.58, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "1 MILLION", font: "monument", size: 108, color: SPACE_ACCENT.softViolet, tracking: "0.08em", sceneFrameOffset: 0, emphasisTier: "anchor" }],
      spans2: [
        { text: "seconds =", font: "human", size: 78, color: COLORS.darkSecondary, sceneFrameOffset: 30, emphasisTier: "ambient" },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 120,
        lines: {
          spans1: [{ text: "less than", font: "authority", size: 70, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
          spans2: [
            {
              text: "12 DAYS",
              font: "monument",
              size: 132,
              color: SPACE_ACCENT.warmGold,
              tracking: "0.06em",
              sceneFrameOffset: 10,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: { triggerFrameOffset: 12, intensity: 0.9, direction: "center", impactColor: SPACE_ACCENT.warmGold, emitParticles: true },
            },
          ],
          spans3: [{ text: "not even 2 weeks.", font: "human", size: 74, color: COLORS.darkText, sceneFrameOffset: 72, emphasisTier: "anchor" }],
        },
      },
    ],
  },

  // SCENE 4 — ADD ZEROS (accent #5B21B6) | f1031 - f1255
  {
    id: 4,
    slug: "add_zeros",
    startFrame: 1031,
    durationFrames: 224,
    luminance: "accent",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "pan_lr",
    cameraImpulses: [{ frameOffset: 169, type: "punch_in", intensity: 0.62, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "add extra", font: "human", size: 78, color: SPACE_ACCENT.paleLavender, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "ZEROS", font: "monument", size: 130, color: SPACE_ACCENT.warmGold, tracking: "0.10em", sceneFrameOffset: 84, emphasisTier: "peak" }],
      spans3: [{ text: "→ 1 BILLION", font: "authority", size: 84, color: "#FFFFFF", sceneFrameOffset: 140, emphasisTier: "anchor" }],
    },
  },

  // SCENE 5 — 31.69 YEARS (light) | f1255 - f1649
  {
    id: 5,
    slug: "billion_years",
    startFrame: 1255,
    durationFrames: 394,
    luminance: "light",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "float_rise",
    cameraImpulses: [{ frameOffset: 143, type: "impact_jolt", intensity: 0.65, durationFrames: 18 }],
    lines: {
      spans1: [{ text: "not months.", font: "human", size: 82, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [
        {
          text: "31.7 YRS",
          font: "monument",
          size: 132,
          color: SPACE_ACCENT.deepViolet,
          tracking: "0.06em",
          sceneFrameOffset: 140,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: { triggerFrameOffset: 143, intensity: 0.92, direction: "down", impactColor: SPACE_ACCENT.deepViolet, emitParticles: true },
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 240,
        lines: {
          spans1: [{ text: "a whole", font: "human", size: 78, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
          spans2: [{ text: "GENERATION.", font: "monument", size: 104, color: SPACE_ACCENT.deepViolet, tracking: "0.06em", sceneFrameOffset: 30, emphasisTier: "peak" }],
        },
      },
    ],
  },

  // SCENE 6 — BABY PAYING RENT (dark) | f1649 - f1885
  {
    id: 6,
    slug: "baby_rent",
    startFrame: 1649,
    durationFrames: 236,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 107, type: "punch_in", intensity: 0.52, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "a baby born", font: "prestige", size: 90, color: COLORS.darkText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
      spans2: [{ text: "PAYS RENT", font: "monument", size: 118, color: SPACE_ACCENT.warmGold, tracking: "0.06em", sceneFrameOffset: 90, emphasisTier: "peak" }],
      spans3: [{ text: "before you stop.", font: "human", size: 74, color: COLORS.darkSecondary, sceneFrameOffset: 132, emphasisTier: "ambient" }],
    },
  },

  // SCENE 7 — 1,000X BIGGER (accent #5B21B6) | f1885 - f2060
  {
    id: 7,
    slug: "thousand_bigger",
    startFrame: 1885,
    durationFrames: 175,
    luminance: "accent",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "static",
    cameraImpulses: [{ frameOffset: 51, type: "impact_jolt", intensity: 0.65, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "literally", font: "human", size: 74, color: SPACE_ACCENT.paleLavender, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [
        {
          text: "1,000×",
          font: "monument",
          size: 148,
          color: SPACE_ACCENT.deepViolet,
          highlightBoxColor: SPACE_ACCENT.warmGold,
          highlightTextColor: SPACE_ACCENT.deepViolet,
          highlightFrameOffset: 48,
          sceneFrameOffset: 46,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: { triggerFrameOffset: 51, intensity: 0.92, direction: "center", impactColor: SPACE_ACCENT.warmGold },
        },
      ],
      spans3: [{ text: "bigger.", font: "prestige", size: 96, color: "#FFFFFF", sceneFrameOffset: 102, emphasisTier: "anchor" }],
    },
  },

  // SCENE 8 — 1 TRILLION -> ICE AGE (light) | f2060 - f2503
  {
    id: 8,
    slug: "trillion_ice_age",
    startFrame: 2060,
    durationFrames: 443,
    luminance: "light",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "pan_rl",
    cameraImpulses: [
      { frameOffset: 188, type: "impact_jolt", intensity: 0.65, durationFrames: 18 },
      { frameOffset: 364, type: "punch_in", intensity: 0.58, durationFrames: 16 },
    ],
    lines: {
      spans1: [{ text: "1 TRILLION", font: "monument", size: 106, color: SPACE_ACCENT.deepViolet, tracking: "0.06em", sceneFrameOffset: 0, emphasisTier: "anchor" }],
      spans2: [{ text: "seconds =", font: "human", size: 76, color: COLORS.lightSecondary, sceneFrameOffset: 66, emphasisTier: "ambient" }],
    },
    subBeats: [
      {
        startFrameOffset: 136,
        lines: {
          spans1: [{ text: "31,688 YRS", font: "monument", size: 118, color: SPACE_ACCENT.deepViolet, tracking: "0.04em", sceneFrameOffset: 48, emphasisTier: "peak" }],
          spans2: [{ text: "ICE AGE.", font: "monument", size: 124, color: "#0284C7", tracking: "0.08em", sceneFrameOffset: 224, emphasisTier: "peak" }],
        },
      },
    ],
  },

  // SCENE 9 — LOOP SEAL (dark) | f2503 - f3000
  {
    id: 9,
    slug: "loop_seal",
    startFrame: 2503,
    durationFrames: 497,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 36,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 432, type: "punch_in", intensity: 0.55, durationFrames: 20 }],
    lines: {
      spans1: [{ text: "same clock.", font: "human", size: 80, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "NEW UNIVERSE", font: "monument", size: 102, color: SPACE_ACCENT.softViolet, tracking: "0.06em", sceneFrameOffset: 90, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 210,
        lines: {
          spans1: [{ text: "1M · 1B · 1T", font: "authority", size: 78, color: SPACE_ACCENT.warmGold, sceneFrameOffset: 54, emphasisTier: "anchor" }],
          spans2: [{ text: "CHECK CLOCK.", font: "monument", size: 108, color: SPACE_ACCENT.softViolet, tracking: "0.07em", sceneFrameOffset: 216, emphasisTier: "peak" }],
        },
      },
    ],
  },
];
