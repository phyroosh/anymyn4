import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 3270; // 54.50s @ 60 FPS (speech ends 53.14s + 1.36s resolving tail)
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

export const TECHTHINGS_COLORS = {
  indigo: "#3730A3",
  indigoGlow: "#818CF8",
  indigoSoft: "#C7D2FE",
  indigoDeep: "#1E1B4B",
  mint: "#22A06B",
  crimson: "#D32F2F",
  warm: "#FFF0BD",
} as const;

export const TECHTHINGS_THEME: BrandTheme = {
  accentBg: TECHTHINGS_COLORS.indigo,
  accentText: "#FFFFFF",
  accentSecondary: TECHTHINGS_COLORS.indigoSoft,
  accentVignette:
    "radial-gradient(ellipse at 50% 42%, rgba(129, 140, 248, 0.24) 0%, rgba(55, 48, 163, 0.0) 58%, rgba(15, 12, 48, 0.44) 100%)",
};

/**
 * Exact Whisper-locked 9-scene table for How AI Actually Works — Part 2:
 * "How Your Feed Knows You Before You Click"
 *
 * Luminance Pendulum:
 *   dark -> light -> dark -> accent -> light -> dark -> accent -> light -> dark
 * ZERO consecutive repeats. Every transition inside a detected [▮▮] / [▮▮▮] breath pause.
 * Zero-blank-frame guaranteed at localFrame = 0 for every scene.
 */
export const SCENES: SceneMeta[] = [
  // SCENE 1 — HOOK (dark) | f0000 - f0311 (5.18s)
  // "Ever pause on a weird video without liking it—and suddenly your whole feed is full of it?"
  {
    id: 1,
    slug: "feed_pause_hook",
    startFrame: 0,
    durationFrames: 311,
    luminance: "dark",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 13, type: "punch_in", intensity: 0.5, durationFrames: 16 },
      { frameOffset: 215, type: "impact_jolt", intensity: 0.45, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        {
          text: "ever",
          font: "authority",
          size: 70,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "PAUSE",
          font: "monument",
          size: 136,
          color: TECHTHINGS_COLORS.indigoGlow,
          tracking: "0.08em",
          sceneFrameOffset: 8,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 12,
            intensity: 0.85,
            direction: "down",
            impactColor: TECHTHINGS_COLORS.indigoGlow,
            emitParticles: true,
          },
        },
      ],
      spans2: [
        {
          text: "without",
          font: "human",
          size: 72,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 98,
          emphasisTier: "ambient",
        },
        {
          text: "liking it?",
          font: "prestige",
          size: 92,
          color: COLORS.darkText,
          sceneFrameOffset: 112,
          emphasisTier: "anchor",
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 178,
        lines: {
          spans1: [
            {
              text: "suddenly your",
              font: "authority",
              size: 64,
              color: COLORS.darkSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "whole feed",
              font: "monument",
              size: 118,
              color: TECHTHINGS_COLORS.indigoGlow,
              tracking: "0.07em",
              sceneFrameOffset: 34,
              emphasisTier: "peak",
              kinetic: "stretch",
              kineticConfig: {
                triggerFrameOffset: 38,
                intensity: 0.72,
              },
            },
            {
              text: "fills up.",
              font: "authority",
              size: 68,
              color: COLORS.darkText,
              sceneFrameOffset: 68,
              emphasisTier: "anchor",
            },
          ],
        },
      },
    ],
  },

  // SCENE 2 — NO HEART / NO FOLLOW (light) | f0311 - f0633 (5.37s)
  // "You didn't tap a heart. You didn't follow anyone. Yet the app acted like you asked for more."
  {
    id: 2,
    slug: "no_heart_no_follow",
    startFrame: 311,
    durationFrames: 322,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "float_rise",
    cameraImpulses: [
      { frameOffset: 61, type: "tilt_kick", intensity: 0.4, durationFrames: 12 },
    ],
    lines: {
      spans1: [
        {
          text: "no",
          font: "authority",
          size: 76,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "heart.",
          font: "prestige",
          size: 108,
          color: TECHTHINGS_COLORS.crimson,
          sceneFrameOffset: 56,
          emphasisTier: "peak",
          kinetic: "type_strike",
          kineticConfig: {
            triggerFrameOffset: 60,
            intensity: 0.78,
          },
        },
      ],
      spans2: [
        {
          text: "no",
          font: "authority",
          size: 76,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 102,
          emphasisTier: "ambient",
        },
        {
          text: "follow.",
          font: "authority",
          size: 92,
          color: COLORS.lightText,
          sceneFrameOffset: 112,
          emphasisTier: "anchor",
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 175,
        lines: {
          spans1: [
            {
              text: "yet it acted like",
              font: "human",
              size: 70,
              color: COLORS.lightSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "you asked for",
              font: "authority",
              size: 66,
              color: COLORS.lightText,
              sceneFrameOffset: 66,
              emphasisTier: "ambient",
            },
            {
              text: "MORE.",
              font: "monument",
              size: 122,
              color: TECHTHINGS_COLORS.indigo,
              tracking: "0.08em",
              sceneFrameOffset: 104,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 108,
                intensity: 0.8,
                direction: "down",
                impactColor: TECHTHINGS_COLORS.indigo,
              },
            },
          ],
        },
      },
    ],
  },

  // SCENE 3 — SILENT STOPWATCH (dark) | f0633 - f0879 (4.10s)
  // "Here's why. Your feed runs a silent stopwatch."
  {
    id: 3,
    slug: "silent_stopwatch",
    startFrame: 633,
    durationFrames: 246,
    luminance: "dark",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 182, type: "punch_in", intensity: 0.65, durationFrames: 18 },
    ],
    lines: {
      spans1: [
        {
          text: "here's why:",
          font: "human",
          size: 78,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "your feed runs a",
          font: "authority",
          size: 62,
          color: COLORS.darkText,
          sceneFrameOffset: 98,
          emphasisTier: "ambient",
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 152,
        lines: {
          spans1: [
            {
              text: "silent",
              font: "prestige",
              size: 98,
              color: TECHTHINGS_COLORS.indigoSoft,
              sceneFrameOffset: 0,
              emphasisTier: "anchor",
            },
          ],
          spans2: [
            {
              text: "STOPWATCH.",
              font: "monument",
              size: 120,
              color: TECHTHINGS_COLORS.indigoGlow,
              tracking: "0.08em",
              sceneFrameOffset: 26,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 30,
                intensity: 0.9,
                direction: "down",
                impactColor: TECHTHINGS_COLORS.indigoGlow,
                emitParticles: true,
              },
            },
          ],
        },
      },
    ],
  },

  // SCENE 4 — FLICK VS FREEZE (accent Indigo) | f0879 - f1341 (7.70s)
  // "Imagine flicking past fast. It tosses that clip aside. Slow your thumb for half a second? The timer wakes up."
  {
    id: 4,
    slug: "flick_vs_freeze",
    startFrame: 879,
    durationFrames: 462,
    luminance: "accent",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "pan_lr",
    cameraImpulses: [
      { frameOffset: 298, type: "impact_jolt", intensity: 0.5, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        {
          text: "flick",
          font: "authority",
          size: 82,
          color: TECHTHINGS_COLORS.indigoSoft,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "FAST",
          font: "monument",
          size: 128,
          color: "#FFFFFF",
          tracking: "0.08em",
          sceneFrameOffset: 94,
          emphasisTier: "anchor",
        },
      ],
      spans2: [
        {
          text: "it tosses that clip aside.",
          font: "human",
          size: 62,
          color: TECHTHINGS_COLORS.indigoSoft,
          sceneFrameOffset: 158,
          emphasisTier: "ambient",
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 268,
        lines: {
          spans1: [
            {
              text: "pause",
              font: "authority",
              size: 76,
              color: TECHTHINGS_COLORS.indigoSoft,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
            {
              text: "0.5s",
              font: "monument",
              size: 138,
              color: TECHTHINGS_COLORS.warm,
              tracking: "0.06em",
              sceneFrameOffset: 54,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 58,
                intensity: 0.85,
                direction: "down",
                impactColor: TECHTHINGS_COLORS.warm,
                emitParticles: true,
              },
            },
          ],
          spans2: [
            {
              text: "the timer",
              font: "prestige",
              size: 84,
              color: "#FFFFFF",
              sceneFrameOffset: 122,
              emphasisTier: "ambient",
            },
            {
              text: "wakes up.",
              font: "authority",
              size: 86,
              color: TECHTHINGS_COLORS.indigoSoft,
              sceneFrameOffset: 140,
              emphasisTier: "anchor",
            },
          ],
        },
      },
    ],
  },

  // SCENE 5 — FINISH & LOOP (light) | f1341 - f1768 (7.12s)
  // "Did you finish it? Did you let it loop twice? To the app, your stuck eyes speak louder than a quick like."
  {
    id: 5,
    slug: "finish_and_loop",
    startFrame: 1341,
    durationFrames: 427,
    luminance: "light",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 282, type: "punch_in", intensity: 0.55, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        {
          text: "finish it?",
          font: "authority",
          size: 88,
          color: COLORS.lightText,
          sceneFrameOffset: 0,
          emphasisTier: "anchor",
        },
      ],
      spans2: [
        {
          text: "loop",
          font: "human",
          size: 86,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 118,
          emphasisTier: "ambient",
        },
        {
          text: "TWICE?",
          font: "monument",
          size: 124,
          color: TECHTHINGS_COLORS.indigo,
          tracking: "0.08em",
          sceneFrameOffset: 132,
          emphasisTier: "anchor",
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 256,
        lines: {
          spans1: [
            {
              text: "stuck",
              font: "prestige",
              size: 84,
              color: COLORS.lightSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
            {
              text: "EYES",
              font: "monument",
              size: 136,
              color: TECHTHINGS_COLORS.indigo,
              tracking: "0.08em",
              sceneFrameOffset: 22,
              emphasisTier: "peak",
              kinetic: "collide",
              kineticConfig: {
                triggerFrameOffset: 26,
                intensity: 0.85,
                impactColor: TECHTHINGS_COLORS.indigo,
                emitParticles: true,
              },
            },
          ],
          spans2: [
            {
              text: "beat a quick",
              font: "authority",
              size: 68,
              color: COLORS.lightSecondary,
              sceneFrameOffset: 76,
              emphasisTier: "ambient",
            },
            {
              text: "like.",
              font: "prestige",
              size: 92,
              color: COLORS.lightText,
              sceneFrameOffset: 128,
              emphasisTier: "anchor",
            },
          ],
        },
      },
    ],
  },

  // SCENE 6 — SECRET SCOREBOARD (dark) | f1768 - f2195 (7.12s)
  // "It's like a quiet game. An invisible scoreboard takes notes. Clips that hold you win points."
  {
    id: 6,
    slug: "secret_scoreboard",
    startFrame: 1768,
    durationFrames: 427,
    luminance: "dark",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "float_rise",
    cameraImpulses: [
      { frameOffset: 176, type: "punch_in", intensity: 0.6, durationFrames: 18 },
    ],
    lines: {
      spans1: [
        {
          text: "a quiet",
          font: "human",
          size: 76,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "game.",
          font: "prestige",
          size: 98,
          color: COLORS.darkText,
          sceneFrameOffset: 82,
          emphasisTier: "anchor",
        },
      ],
      spans2: [
        {
          text: "invisible notes behind the screen",
          font: "authority",
          size: 46,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 104,
          emphasisTier: "ambient",
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 146,
        lines: {
          spans1: [
            {
              text: "SCOREBOARD",
              font: "monument",
              size: 106,
              color: TECHTHINGS_COLORS.mint,
              tracking: "0.06em",
              sceneFrameOffset: 24,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 28,
                intensity: 0.85,
                direction: "down",
                impactColor: TECHTHINGS_COLORS.mint,
                emitParticles: true,
              },
            },
          ],
          spans2: [
            {
              text: "hold you longer =",
              font: "authority",
              size: 56,
              color: COLORS.darkSecondary,
              sceneFrameOffset: 162,
              emphasisTier: "ambient",
            },
            {
              text: "more points.",
              font: "prestige",
              size: 76,
              color: COLORS.darkText,
              sceneFrameOffset: 214,
              emphasisTier: "anchor",
            },
          ],
        },
      },
    ],
  },

  // SCENE 7 — MAGNETIC FEED REFILL (accent Indigo) | f2195 - f2462 (4.45s)
  // "Then your feed refills with close copies of whatever froze your thumb."
  {
    id: 7,
    slug: "magnetic_feed_refill",
    startFrame: 2195,
    durationFrames: 267,
    luminance: "accent",
    transitionOut: "z_tumble",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 50, type: "punch_in", intensity: 0.5, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        {
          text: "your feed",
          font: "authority",
          size: 72,
          color: TECHTHINGS_COLORS.indigoSoft,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "REFILLS",
          font: "monument",
          size: 122,
          color: "#FFFFFF",
          tracking: "0.08em",
          sceneFrameOffset: 44,
          emphasisTier: "peak",
          kinetic: "stretch",
          kineticConfig: {
            triggerFrameOffset: 48,
            intensity: 0.78,
          },
        },
      ],
      spans2: [
        {
          text: "with close copies of",
          font: "human",
          size: 62,
          color: TECHTHINGS_COLORS.indigoSoft,
          sceneFrameOffset: 102,
          emphasisTier: "ambient",
        },
        {
          text: "what froze you.",
          font: "prestige",
          size: 76,
          color: TECHTHINGS_COLORS.warm,
          sceneFrameOffset: 180,
          emphasisTier: "anchor",
        },
      ],
    },
  },

  // SCENE 8 — SCROLL RESET SHIELD (light) | f2462 - f2773 (5.18s)
  // "Scroll fast, and it forgets. Freeze for three seconds, and it remembers."
  {
    id: 8,
    slug: "scroll_reset_shield",
    startFrame: 2462,
    durationFrames: 311,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "pan_rl",
    cameraImpulses: [
      { frameOffset: 196, type: "impact_jolt", intensity: 0.55, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        {
          text: "scroll fast →",
          font: "authority",
          size: 68,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "forgets.",
          font: "prestige",
          size: 88,
          color: COLORS.lightText,
          sceneFrameOffset: 98,
          emphasisTier: "anchor",
        },
      ],
      spans2: [
        {
          text: "freeze",
          font: "authority",
          size: 70,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 158,
          emphasisTier: "ambient",
        },
        {
          text: "3 SEC",
          font: "monument",
          size: 122,
          color: TECHTHINGS_COLORS.indigo,
          tracking: "0.08em",
          sceneFrameOffset: 192,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 196,
            intensity: 0.86,
            direction: "down",
            impactColor: TECHTHINGS_COLORS.indigo,
            emitParticles: true,
          },
        },
        {
          text: "remembers.",
          font: "prestige",
          size: 74,
          color: TECHTHINGS_COLORS.indigo,
          sceneFrameOffset: 256,
          emphasisTier: "anchor",
        },
      ],
    },
  },

  // SCENE 9 — ATTENTION TAKEAWAY (dark) | f2773 - f3270 (8.28s)
  // "Feeds track where your attention slows down—so even a silent pause trains your feed faster than a like."
  {
    id: 9,
    slug: "attention_takeaway",
    startFrame: 2773,
    durationFrames: 497,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 45,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 282, type: "punch_in", intensity: 0.55, durationFrames: 18 },
    ],
    lines: {
      spans1: [
        {
          text: "feeds track where",
          font: "authority",
          size: 62,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "attention",
          font: "prestige",
          size: 98,
          color: TECHTHINGS_COLORS.indigoSoft,
          sceneFrameOffset: 102,
          emphasisTier: "anchor",
        },
        {
          text: "slows.",
          font: "authority",
          size: 94,
          color: COLORS.darkText,
          sceneFrameOffset: 128,
          emphasisTier: "anchor",
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 208,
        lines: {
          spans1: [
            {
              text: "SILENT",
              font: "authority",
              size: 74,
              color: TECHTHINGS_COLORS.indigoSoft,
              sceneFrameOffset: 44,
              emphasisTier: "anchor",
            },
            {
              text: "PAUSE",
              font: "monument",
              size: 136,
              color: TECHTHINGS_COLORS.indigoGlow,
              tracking: "0.08em",
              sceneFrameOffset: 70,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 74,
                intensity: 0.9,
                direction: "down",
                impactColor: TECHTHINGS_COLORS.indigoGlow,
                emitParticles: true,
              },
            },
          ],
          spans2: [
            {
              text: "trains it faster than a",
              font: "human",
              size: 62,
              color: COLORS.darkSecondary,
              sceneFrameOffset: 112,
              emphasisTier: "ambient",
            },
            {
              text: "like.",
              font: "prestige",
              size: 86,
              color: TECHTHINGS_COLORS.warm,
              sceneFrameOffset: 196,
              emphasisTier: "anchor",
            },
          ],
        },
      },
    ],
  },
];
