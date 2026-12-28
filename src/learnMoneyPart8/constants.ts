import { COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 3372; // 56.20s @ 60 FPS
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

/**
 * Frame-locked 60 FPS scene table aligned directly to Whisper timestamps
 * (videos/learn-money-part-8/audio/voiceover_alignment.json).
 *
 * Luminance Pendulum (zero consecutive repeats):
 *   S1 dark -> S2 light -> S3 dark -> S4 accent -> S5 light
 *   -> S6 dark -> S7 light -> S8 accent -> S9 dark
 */
export const SCENES: SceneMeta[] = [
  // S1 — HOOK (dark, crimson #D32F2F) | f0000 - f0424 (7.07s)
  {
    id: 1,
    slug: "hook_shoebox",
    startFrame: 0,
    durationFrames: 424,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 370, type: "shake", intensity: 0.72, durationFrames: 18 },
      { frameOffset: 322, type: "punch_in", intensity: 0.45, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        {
          text: "keep a crisp",
          font: "authority",
          size: 64,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "$1",
          font: "monument",
          size: 112,
          color: COLORS.darkMint,
          sceneFrameOffset: 0,
          emphasisTier: "anchor",
          underlineColor: COLORS.darkMint,
          underlineFrameOffset: 42,
        },
      ],
      spans2: [
        {
          text: "in a shoebox",
          font: "human",
          size: 72,
          color: COLORS.darkText,
          sceneFrameOffset: 86,
          emphasisTier: "ambient",
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 138,
        lines: {
          spans1: [
            {
              text: "for",
              font: "authority",
              size: 62,
              color: COLORS.darkSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
            {
              text: "25 years",
              font: "prestige",
              size: 98,
              color: COLORS.darkText,
              sceneFrameOffset: 0,
              emphasisTier: "anchor",
              underlineColor: COLORS.darkCyan,
              underlineFrameOffset: 24,
            },
          ],
          spans2: [
            {
              text: "no thief steals a penny",
              font: "human",
              size: 56,
              color: COLORS.darkSecondary,
              sceneFrameOffset: 82,
              emphasisTier: "ambient",
            },
          ],
        },
      },
      {
        startFrameOffset: 311,
        lines: {
          spans1: [
            {
              text: "half its power",
              font: "authority",
              size: 66,
              color: COLORS.darkSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "VANISHES",
              font: "monument",
              size: 108,
              color: COLORS.darkCrimson,
              sceneFrameOffset: 54,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 59,
                intensity: 1.0,
                direction: "down",
                impactColor: COLORS.darkCrimson,
                emitParticles: true,
              },
            },
          ],
        },
      },
    ],
  },

  // S2 — MOVIE-SNACK BASKET THEN (light, emerald #22A06B) | f0424 - f0865 (7.35s)
  {
    id: 2,
    slug: "snack_basket_then",
    startFrame: 424,
    durationFrames: 441,
    luminance: "light",
    transitionOut: "whip_pan_left",
    transitionDuration: 12,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [
      { frameOffset: 265, type: "punch_in", intensity: 0.45, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        {
          text: "way back in",
          font: "authority",
          size: 60,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "2000",
          font: "prestige",
          size: 98,
          color: COLORS.lightText,
          sceneFrameOffset: 0,
          emphasisTier: "anchor",
          underlineColor: COLORS.lightMint,
          underlineFrameOffset: 36,
        },
      ],
      spans2: [
        {
          text: "a full snack basket",
          font: "human",
          size: 68,
          color: COLORS.lightText,
          sceneFrameOffset: 73,
          emphasisTier: "ambient",
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 193,
        lines: {
          spans1: [
            {
              text: "one single",
              font: "authority",
              size: 62,
              color: COLORS.lightSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
            {
              text: "$1",
              font: "monument",
              size: 116,
              color: COLORS.lightMint,
              sceneFrameOffset: 18,
              emphasisTier: "anchor",
              underlineColor: COLORS.lightMint,
              underlineFrameOffset: 40,
            },
          ],
          spans2: [
            {
              text: "bought the whole treat",
              font: "human",
              size: 62,
              color: COLORS.lightText,
              sceneFrameOffset: 62,
              emphasisTier: "ambient",
            },
          ],
        },
      },
    ],
  },

  // S3 — OPEN LID TODAY (dark, cyan #00E5FF) | f0865 - f1332 (7.78s)
  {
    id: 3,
    slug: "open_lid_today",
    startFrame: 865,
    durationFrames: 467,
    luminance: "dark",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 89, type: "punch_in", intensity: 0.55, durationFrames: 16 },
      { frameOffset: 421, type: "tilt_kick", intensity: 0.5, durationFrames: 14, direction: "right" },
    ],
    lines: {
      spans1: [
        {
          text: "pop that lid",
          font: "authority",
          size: 66,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "TODAY",
          font: "monument",
          size: 114,
          color: COLORS.darkCyan,
          sceneFrameOffset: 85,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 89,
            intensity: 0.9,
            direction: "down",
            impactColor: COLORS.darkCyan,
          },
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 135,
        lines: {
          spans1: [
            {
              text: "same crisp green",
              font: "human",
              size: 64,
              color: COLORS.darkSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "$1 BILL",
              font: "prestige",
              size: 104,
              color: COLORS.darkMint,
              sceneFrameOffset: 28,
              emphasisTier: "anchor",
              underlineColor: COLORS.darkMint,
              underlineFrameOffset: 62,
            },
          ],
        },
      },
      {
        startFrameOffset: 313,
        lines: {
          spans1: [
            {
              text: "walk to the counter",
              font: "authority",
              size: 58,
              color: COLORS.darkSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "stop cold",
              font: "prestige",
              size: 98,
              color: COLORS.darkText,
              sceneFrameOffset: 88,
              emphasisTier: "anchor",
              underlineColor: COLORS.darkCyan,
              underlineFrameOffset: 108,
            },
          ],
        },
      },
    ],
  },

  // S4 — PRICE TAG FLIP (accent Emerald, white) | f1332 - f1530 (3.30s)
  {
    id: 4,
    slug: "price_tag_flip",
    startFrame: 1332,
    durationFrames: 198,
    luminance: "accent",
    transitionOut: "diagonal_slice",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 146, type: "punch_in", intensity: 0.78, durationFrames: 18 },
    ],
    lines: {
      spans1: [
        {
          text: "same basket now costs",
          font: "authority",
          size: 54,
          color: COLORS.accentSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "$1.87",
          font: "monument",
          size: 152,
          color: COLORS.accentText,
          sceneFrameOffset: 132,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 146,
            intensity: 1.05,
            direction: "down",
            impactColor: COLORS.accentText,
            emitParticles: true,
          },
        },
      ],
    },
  },

  // S5 — FIFTY-THREE CENTS (light, crimson #D32F2F) | f1530 - f1798 (4.47s)
  {
    id: 5,
    slug: "fifty_three_cents",
    startFrame: 1530,
    durationFrames: 268,
    luminance: "light",
    transitionOut: "whip_pan_right",
    transitionDuration: 12,
    cameraMotion: "pan_lr",
    cameraImpulses: [
      { frameOffset: 80, type: "punch_in", intensity: 0.6, durationFrames: 14 },
      { frameOffset: 232, type: "shake", intensity: 0.68, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        {
          text: "your old bill buys",
          font: "authority",
          size: 58,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "53¢",
          font: "monument",
          size: 148,
          color: COLORS.lightCrimson,
          sceneFrameOffset: 76,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 80,
            intensity: 0.95,
            direction: "down",
            impactColor: COLORS.lightCrimson,
            emitParticles: true,
          },
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 144,
        lines: {
          spans1: [
            {
              text: "almost half your snacks",
              font: "human",
              size: 62,
              color: COLORS.lightText,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "ARE GONE",
              font: "monument",
              size: 98,
              color: COLORS.lightCrimson,
              sceneFrameOffset: 64,
              emphasisTier: "anchor",
              underlineColor: COLORS.lightCrimson,
              underlineFrameOffset: 88,
            },
          ],
        },
      },
    ],
  },

  // S6 — NO THIEF IN CLOSET (dark, cyan #00E5FF) | f1798 - f2008 (3.50s)
  {
    id: 6,
    slug: "no_thief_closet",
    startFrame: 1798,
    durationFrames: 210,
    luminance: "dark",
    transitionOut: "epiphany_flash",
    transitionDuration: 12,
    cameraMotion: "float_rise",
    cameraImpulses: [
      { frameOffset: 110, type: "punch_in", intensity: 0.65, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        {
          text: "wait—how'd that happen?",
          font: "human",
          size: 56,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "NO THIEF",
          font: "monument",
          size: 118,
          color: COLORS.darkCyan,
          sceneFrameOffset: 108,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 110,
            intensity: 0.9,
            direction: "up",
            impactColor: COLORS.darkCyan,
          },
        },
      ],
    },
  },

  // S7 — 25 TINY STEPS (light, crimson #D32F2F) | f2008 - f2708 (11.67s)
  {
    id: 7,
    slug: "twenty_five_steps",
    startFrame: 2008,
    durationFrames: 700,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "pan_rl",
    cameraImpulses: [
      { frameOffset: 543, type: "shake", intensity: 0.85, durationFrames: 20 },
      { frameOffset: 545, type: "punch_in", intensity: 0.72, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        {
          text: "prices creep up",
          font: "authority",
          size: 64,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "every single year",
          font: "prestige",
          size: 80,
          color: COLORS.lightText,
          sceneFrameOffset: 104,
          emphasisTier: "anchor",
          underlineColor: COLORS.lightCrimson,
          underlineFrameOffset: 168,
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 234,
        lines: {
          spans1: [
            {
              text: "just a couple pennies",
              font: "human",
              size: 62,
              color: COLORS.lightText,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "~2.5% a year",
              font: "prestige",
              size: 94,
              color: COLORS.lightCrimson,
              sceneFrameOffset: 62,
              emphasisTier: "anchor",
              underlineColor: COLORS.lightCrimson,
              underlineFrameOffset: 98,
            },
          ],
        },
      },
      {
        startFrameOffset: 442,
        lines: {
          spans1: [
            {
              text: "stack 25 steps",
              font: "authority",
              size: 64,
              color: COLORS.lightSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "BOOM",
              font: "monument",
              size: 138,
              color: COLORS.lightCrimson,
              sceneFrameOffset: 98,
              emphasisTier: "peak",
              kinetic: "collide",
              kineticConfig: {
                triggerFrameOffset: 101,
                intensity: 1.1,
                impactColor: COLORS.lightCrimson,
                emitParticles: true,
              },
            },
          ],
        },
      },
    ],
  },

  // S8 — INFLATION STAMP (accent Emerald, white) | f2708 - f3074 (6.10s)
  {
    id: 8,
    slug: "inflation_stamp",
    startFrame: 2708,
    durationFrames: 366,
    luminance: "accent",
    transitionOut: "black_hole_iris",
    transitionDuration: 14,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 82, type: "punch_in", intensity: 0.72, durationFrames: 18 },
    ],
    lines: {
      spans1: [
        {
          text: "folks call that",
          font: "human",
          size: 60,
          color: COLORS.accentSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "INFLATION",
          font: "monument",
          size: 112,
          color: COLORS.accentText,
          sceneFrameOffset: 78,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 82,
            intensity: 1.0,
            direction: "down",
            impactColor: COLORS.accentText,
            emitParticles: true,
          },
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 156,
        lines: {
          spans1: [
            {
              text: "same intact bill",
              font: "authority",
              size: 62,
              color: COLORS.accentSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "pricier stuff",
              font: "prestige",
              size: 94,
              color: COLORS.accentText,
              sceneFrameOffset: 96,
              emphasisTier: "anchor",
              underlineColor: COLORS.accentSecondary,
              underlineFrameOffset: 120,
            },
          ],
        },
      },
    ],
  },

  // S9 — FINAL LOOP SEAL (dark, resolution cyan #38E1E5) | f3074 - f3372 (4.97s)
  {
    id: 9,
    slug: "final_loop_seal",
    startFrame: 3074,
    durationFrames: 298,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 18,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [
      { frameOffset: 113, type: "punch_in", intensity: 0.48, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        {
          text: "idle cash loses",
          font: "authority",
          size: 62,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "REAL POWER",
          font: "monument",
          size: 102,
          color: COLORS.darkResolutionCyan,
          sceneFrameOffset: 110,
          emphasisTier: "anchor",
          underlineColor: COLORS.darkResolutionCyan,
          underlineFrameOffset: 140,
        },
      ],
    },
  },
];
