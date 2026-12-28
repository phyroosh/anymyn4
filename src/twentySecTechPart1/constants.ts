import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 1860; // 31.00s @ 60 FPS (VO = 30.42s + 0.58s resolve tail)
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

export const TECH_INDIGO = "#3730A3";
export const TECH_INDIGO_LIGHT = "#818CF8";
export const TECH_INDIGO_SOFT = "#C7D2FE";

export const BRAND_THEME: BrandTheme = {
  accentBg: TECH_INDIGO,
  accentText: "#FFFFFF",
  accentSecondary: TECH_INDIGO_SOFT,
  accentVignette:
    "radial-gradient(ellipse at center, rgba(129, 140, 248, 0.28) 0%, rgba(19, 16, 61, 0.68) 100%)",
};

/**
 * Exact Whisper-locked scene table for 20-Sec Tech Part 1:
 * "Why Airplane Mode Charges Your Phone Faster"
 *
 * Luminance Pendulum:
 * dark -> light -> dark -> light -> dark -> accent (#3730A3) -> light -> dark -> light
 * Zero consecutive repeats. Every transition inside a detected breath pause (>=500ms).
 * Zero blank frames at localFrame = 0.
 */
export const SCENES: SceneMeta[] = [
  // SCENE 1 — HOOK (dark, crimson #D32F2F) | f0000 - f0326 (5.43s)
  // "Need 20% battery before you walk out the door, flip this one tiny switch while it's plugged in."
  {
    id: 1,
    slug: "low_battery_rush",
    startFrame: 0,
    durationFrames: 326,
    luminance: "dark",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 16, type: "punch_in", intensity: 0.55, durationFrames: 16 },
      { frameOffset: 227, type: "impact_jolt", intensity: 0.55, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        {
          text: "need",
          font: "authority",
          size: 72,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "20%",
          font: "monument",
          size: 132,
          color: COLORS.darkCrimson,
          tracking: "0.06em",
          sceneFrameOffset: 10,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 15,
            intensity: 0.9,
            direction: "down",
            impactColor: COLORS.darkCrimson,
            emitParticles: true,
          },
        },
      ],
      spans2: [
        {
          text: "before",
          font: "human",
          size: 82,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 68,
          emphasisTier: "ambient",
        },
        {
          text: "you leave?",
          font: "authority",
          size: 86,
          color: COLORS.darkText,
          sceneFrameOffset: 84,
          emphasisTier: "anchor",
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 154,
        lines: {
          spans1: [
            {
              text: "flip this one",
              font: "authority",
              size: 70,
              color: COLORS.darkSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "tiny",
              font: "prestige",
              size: 96,
              color: TECH_INDIGO_LIGHT,
              sceneFrameOffset: 48,
              emphasisTier: "anchor",
            },
            {
              text: "switch.",
              font: "monument",
              size: 120,
              color: COLORS.darkText,
              tracking: "0.07em",
              sceneFrameOffset: 71,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 75,
                intensity: 0.85,
                direction: "center",
                impactColor: TECH_INDIGO_LIGHT,
                emitParticles: true,
              },
            },
          ],
        },
      },
    ],
  },

  // SCENE 2 — LOCKED SCREEN (light, indigo #3730A3) | f0326 - f0496 (2.83s)
  // "Even when you lock the screen, your phone stays busy."
  {
    id: 2,
    slug: "locked_screen_busy",
    startFrame: 326,
    durationFrames: 170,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "float_rise",
    cameraImpulses: [
      { frameOffset: 134, type: "punch_in", intensity: 0.5, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        {
          text: "screen is",
          font: "authority",
          size: 72,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "locked.",
          font: "prestige",
          size: 92,
          color: COLORS.lightText,
          sceneFrameOffset: 50,
          emphasisTier: "anchor",
        },
      ],
      spans2: [
        {
          text: "still",
          font: "human",
          size: 86,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 118,
          emphasisTier: "ambient",
        },
        {
          text: "busy.",
          font: "monument",
          size: 124,
          color: TECH_INDIGO,
          tracking: "0.08em",
          sceneFrameOffset: 130,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 134,
            intensity: 0.85,
            direction: "down",
            impactColor: TECH_INDIGO,
            emitParticles: true,
          },
        },
      ],
    },
  },

  // SCENE 3 — TOWER HUNT (dark, cyan #00E5FF) | f0496 - f0728 (3.87s)
  // "It keeps chatting with Wi-Fi, Bluetooth, and distant cell towers."
  {
    id: 3,
    slug: "tower_hunt_waves",
    startFrame: 496,
    durationFrames: 232,
    luminance: "dark",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [
      { frameOffset: 188, type: "impact_jolt", intensity: 0.5, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        {
          text: "Wi-Fi.",
          font: "authority",
          size: 76,
          color: COLORS.darkCyan,
          sceneFrameOffset: 0,
          emphasisTier: "anchor",
        },
        {
          text: "Bluetooth.",
          font: "authority",
          size: 76,
          color: COLORS.darkText,
          sceneFrameOffset: 110,
          emphasisTier: "anchor",
        },
      ],
      spans2: [
        {
          text: "distant",
          font: "human",
          size: 84,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 150,
          emphasisTier: "ambient",
        },
        {
          text: "towers.",
          font: "monument",
          size: 120,
          color: COLORS.darkCyan,
          tracking: "0.08em",
          sceneFrameOffset: 184,
          emphasisTier: "peak",
          kinetic: "stretch",
          kineticConfig: {
            triggerFrameOffset: 188,
            wordEndFrameOffset: 212,
            intensity: 0.85,
            impactColor: COLORS.darkCyan,
          },
        },
      ],
    },
  },

  // SCENE 4 — WEAK SIGNAL YELL (light, crimson #D32F2F) | f0728 - f0948 (3.67s)
  // "If your signal is weak, it yells even louder just to stay connected."
  {
    id: 4,
    slug: "weak_signal_yell",
    startFrame: 728,
    durationFrames: 220,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 129, type: "shake", intensity: 0.65, durationFrames: 18 },
    ],
    lines: {
      spans1: [
        {
          text: "weak",
          font: "authority",
          size: 78,
          color: COLORS.lightCrimson,
          sceneFrameOffset: 0,
          emphasisTier: "anchor",
        },
        {
          text: "signal?",
          font: "prestige",
          size: 88,
          color: COLORS.lightText,
          sceneFrameOffset: 30,
          emphasisTier: "anchor",
        },
      ],
      spans2: [
        {
          text: "yells",
          font: "human",
          size: 86,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 88,
          emphasisTier: "ambient",
        },
        {
          text: "louder.",
          font: "monument",
          size: 126,
          color: COLORS.lightCrimson,
          tracking: "0.07em",
          sceneFrameOffset: 126,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 130,
            intensity: 0.95,
            direction: "center",
            impactColor: COLORS.lightCrimson,
            emitParticles: true,
          },
        },
      ],
    },
  },

  // SCENE 5 — WASTED WALL POWER (dark, crimson #D32F2F) | f0948 - f1118 (2.83s)
  // "That wastes wall power before it reaches your battery."
  {
    id: 5,
    slug: "wasted_wall_power",
    startFrame: 948,
    durationFrames: 170,
    luminance: "dark",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "pan_lr",
    cameraImpulses: [
      { frameOffset: 32, type: "impact_jolt", intensity: 0.58, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        {
          text: "wall power",
          font: "authority",
          size: 76,
          color: COLORS.darkText,
          sceneFrameOffset: 0,
          emphasisTier: "anchor",
        },
      ],
      spans2: [
        {
          text: "leaks",
          font: "monument",
          size: 128,
          color: COLORS.darkCrimson,
          tracking: "0.08em",
          sceneFrameOffset: 28,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 32,
            intensity: 0.9,
            direction: "down",
            impactColor: COLORS.darkCrimson,
            emitParticles: true,
          },
        },
        {
          text: "away.",
          font: "prestige",
          size: 92,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 46,
          emphasisTier: "ambient",
        },
      ],
    },
  },

  // SCENE 6 — PIVOT: AIRPLANE MODE ON (accent Indigo #3730A3) | f1118 - f1301 (3.05s)
  // "Flip on airplane mode and those radios go quiet."
  {
    id: 6,
    slug: "airplane_toggle_on",
    startFrame: 1118,
    durationFrames: 183,
    luminance: "accent",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 48, type: "punch_in", intensity: 0.65, durationFrames: 18 },
    ],
    lines: {
      spans1: [
        {
          text: "AIRPLANE",
          font: "monument",
          size: 126,
          color: "#FFFFFF",
          tracking: "0.09em",
          sceneFrameOffset: 0,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 46,
            intensity: 0.9,
            direction: "center",
            impactColor: "#FFFFFF",
            emitParticles: true,
          },
        },
        {
          text: "mode.",
          font: "prestige",
          size: 86,
          color: TECH_INDIGO_SOFT,
          sceneFrameOffset: 62,
          emphasisTier: "anchor",
        },
      ],
      spans2: [
        {
          text: "radios go",
          font: "human",
          size: 84,
          color: TECH_INDIGO_SOFT,
          sceneFrameOffset: 110,
          emphasisTier: "ambient",
        },
        {
          text: "quiet.",
          font: "authority",
          size: 88,
          color: "#FFFFFF",
          sceneFrameOffset: 142,
          emphasisTier: "anchor",
        },
      ],
    },
  },

  // SCENE 7 — DIRECT GREEN FILL (light, mint #22A06B) | f1301 - f1462 (2.68s)
  // "Now more of your charger's power fills the tank."
  {
    id: 7,
    slug: "direct_green_fill",
    startFrame: 1301,
    durationFrames: 161,
    luminance: "light",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "float_rise",
    cameraImpulses: [
      { frameOffset: 98, type: "punch_in", intensity: 0.52, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        {
          text: "more power",
          font: "authority",
          size: 76,
          color: COLORS.lightText,
          sceneFrameOffset: 0,
          emphasisTier: "anchor",
        },
      ],
      spans2: [
        {
          text: "fills",
          font: "monument",
          size: 132,
          color: COLORS.lightMint,
          tracking: "0.08em",
          sceneFrameOffset: 96,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 100,
            intensity: 0.85,
            direction: "up",
            impactColor: COLORS.lightMint,
            emitParticles: true,
          },
        },
        {
          text: "the tank.",
          font: "prestige",
          size: 88,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 116,
          emphasisTier: "anchor",
        },
      ],
    },
  },

  // SCENE 8 — HONEST CAVEAT (dark, mint #22A06B) | f1462 - f1654 (3.20s)
  // "It only saves a few minutes, mostly in weak signal spots."
  {
    id: 8,
    slug: "honest_minutes_badge",
    startFrame: 1462,
    durationFrames: 192,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [
      { frameOffset: 70, type: "punch_in", intensity: 0.45, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        {
          text: "saves a",
          font: "authority",
          size: 72,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "few",
          font: "prestige",
          size: 98,
          color: COLORS.darkMint,
          sceneFrameOffset: 64,
          emphasisTier: "peak",
        },
        {
          text: "mins.",
          font: "monument",
          size: 112,
          color: COLORS.darkText,
          tracking: "0.06em",
          sceneFrameOffset: 74,
          emphasisTier: "anchor",
        },
      ],
      spans2: [
        {
          text: "best in",
          font: "human",
          size: 78,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 100,
          emphasisTier: "ambient",
        },
        {
          text: "weak signal.",
          font: "authority",
          size: 80,
          color: COLORS.darkText,
          sceneFrameOffset: 122,
          emphasisTier: "anchor",
        },
      ],
    },
  },

  // SCENE 9 — LOOP PAYOFF (light, indigo #3730A3) | f1654 - f1860 (3.43s)
  // "So when you're rushing out the door, flip that little plane."
  {
    id: 9,
    slug: "flip_little_plane_loop",
    startFrame: 1654,
    durationFrames: 206,
    luminance: "light",
    transitionOut: "resolving_fade",
    transitionDuration: 36,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 142, type: "punch_in", intensity: 0.55, durationFrames: 18 },
    ],
    lines: {
      spans1: [
        {
          text: "RUSHING OUT?",
          font: "monument",
          size: 96,
          color: COLORS.lightSecondary,
          tracking: "0.14em",
          sceneFrameOffset: 0,
          emphasisTier: "anchor",
        },
      ],
      spans2: [
        {
          text: "flip that",
          font: "human",
          size: 88,
          color: COLORS.lightText,
          sceneFrameOffset: 88,
          emphasisTier: "ambient",
        },
        {
          text: "plane.",
          font: "monument",
          size: 132,
          color: TECH_INDIGO,
          tracking: "0.08em",
          sceneFrameOffset: 138,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 144,
            intensity: 0.85,
            direction: "up",
            impactColor: TECH_INDIGO,
            emitParticles: true,
          },
        },
      ],
    },
  },
];
