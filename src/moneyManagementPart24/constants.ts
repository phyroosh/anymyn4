import { COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 3096; // 51.60s @ 60 FPS
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

/**
 * Frame-locked 60 FPS scene table aligned directly to Whisper timestamps
 * (videos/money-management-part-24/audio/voiceover_alignment.json).
 *
 * Channel: Green Matter (anymyn-finance) — Deep Emerald accentBg #085B3A
 * Luminance Pendulum (zero consecutive repeats):
 *   S1 dark -> S2 light -> S3 dark -> S4 accent -> S5 light
 *   -> S6 dark -> S7 light -> S8 accent -> S9 dark
 */
export const SCENES: SceneMeta[] = [
  // S1 — HOOK (dark, crimson #D32F2F) | f0000 - f0296 (4.93s)
  {
    id: 1,
    slug: "hook_rent_empty",
    startFrame: 0,
    durationFrames: 296,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 124, type: "punch_in", intensity: 0.42, durationFrames: 16 },
      { frameOffset: 240, type: "shake", intensity: 0.35, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        {
          text: "why do",
          font: "authority",
          size: 60,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "SMART PEOPLE",
          font: "monument",
          size: 76,
          color: COLORS.darkText,
          sceneFrameOffset: 0,
          emphasisTier: "anchor",
          underlineColor: COLORS.darkMint,
          underlineFrameOffset: 26,
        },
      ],
      spans2: [
        {
          text: "run out of",
          font: "human",
          size: 58,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 64,
          emphasisTier: "ambient",
        },
        {
          text: "rent money?",
          font: "prestige",
          size: 78,
          color: COLORS.darkCrimson,
          sceneFrameOffset: 98,
          emphasisTier: "anchor",
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 124,
        lines: {
          spans1: [
            {
              text: "3 DAYS",
              font: "monument",
              size: 112,
              color: COLORS.darkCrimson,
              sceneFrameOffset: 0,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 6,
                intensity: 1.0,
                direction: "down",
                impactColor: COLORS.darkCrimson,
              },
            },
          ],
          spans2: [
            {
              text: "before payday",
              font: "prestige",
              size: 74,
              color: COLORS.darkText,
              sceneFrameOffset: 33,
              emphasisTier: "ambient",
            },
          ],
        },
      },
      {
        startFrameOffset: 203,
        lines: {
          spans1: [
            {
              text: "even when they",
              font: "authority",
              size: 60,
              color: COLORS.darkSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "EARN ENOUGH",
              font: "monument",
              size: 88,
              color: COLORS.darkMint,
              sceneFrameOffset: 37,
              emphasisTier: "anchor",
              underlineColor: COLORS.darkMint,
              underlineFrameOffset: 44,
            },
          ],
        },
      },
    ],
  },

  // S2 — ONE MESSY POT (light, crimson #D32F2F) | f0296 - f0460 (2.73s)
  {
    id: 2,
    slug: "one_messy_pot",
    startFrame: 296,
    durationFrames: 164,
    luminance: "light",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [
      { frameOffset: 107, type: "punch_in", intensity: 0.38, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        {
          text: "it all sits in",
          font: "authority",
          size: 62,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "ONE MESSY POT",
          font: "monument",
          size: 88,
          color: COLORS.lightCrimson,
          sceneFrameOffset: 90,
          emphasisTier: "peak",
          kinetic: "collide",
          kineticConfig: {
            triggerFrameOffset: 107,
            intensity: 0.9,
            direction: "center",
            impactColor: COLORS.lightCrimson,
          },
          underlineColor: COLORS.lightCrimson,
          underlineFrameOffset: 112,
        },
      ],
    },
  },

  // S3 — JAR DRAIN & BOUNCE (dark, crimson #D32F2F) | f0460 - f1378 (15.30s)
  {
    id: 3,
    slug: "jar_drain_bounce",
    startFrame: 460,
    durationFrames: 918,
    luminance: "dark",
    transitionOut: "epiphany_flash",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 196, type: "punch_in", intensity: 0.38, durationFrames: 15 },
      { frameOffset: 819, type: "shake", intensity: 0.65, durationFrames: 16 },
      { frameOffset: 873, type: "shake", intensity: 0.85, durationFrames: 20 },
    ],
    lines: {
      spans1: [
        {
          text: "one paycheck lands in",
          font: "authority",
          size: 54,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "one checking account",
          font: "prestige",
          size: 72,
          color: COLORS.darkText,
          sceneFrameOffset: 79,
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
              text: "$1,600",
              font: "monument",
              size: 118,
              color: COLORS.darkMint,
              sceneFrameOffset: 0,
              emphasisTier: "anchor",
              underlineColor: COLORS.darkMint,
              underlineFrameOffset: 24,
            },
          ],
          spans2: [
            {
              text: "every two weeks",
              font: "human",
              size: 62,
              color: COLORS.darkSecondary,
              sceneFrameOffset: 50,
              emphasisTier: "ambient",
            },
          ],
        },
      },
      {
        startFrameOffset: 314,
        lines: {
          spans1: [
            {
              text: "rent · gas · phone",
              font: "authority",
              size: 60,
              color: COLORS.darkText,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "drink from the",
              font: "human",
              size: 56,
              color: COLORS.darkSecondary,
              sceneFrameOffset: 110,
              emphasisTier: "ambient",
            },
            {
              text: "SAME JAR",
              font: "monument",
              size: 80,
              color: COLORS.darkCrimson,
              sceneFrameOffset: 140,
              emphasisTier: "anchor",
              underlineColor: COLORS.darkCrimson,
              underlineFrameOffset: 158,
            },
          ],
        },
      },
      {
        startFrameOffset: 529,
        lines: {
          spans1: [
            {
              text: "dinner · coffee",
              font: "prestige",
              size: 76,
              color: COLORS.darkText,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "one tap at a time",
              font: "human",
              size: 60,
              color: COLORS.darkSecondary,
              sceneFrameOffset: 104,
              emphasisTier: "ambient",
            },
          ],
        },
      },
      {
        startFrameOffset: 748,
        lines: {
          spans1: [
            {
              text: "rent pulls out &",
              font: "authority",
              size: 58,
              color: COLORS.darkSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
            {
              text: "BOUNCES",
              font: "monument",
              size: 82,
              color: COLORS.darkCrimson,
              sceneFrameOffset: 71,
              emphasisTier: "anchor",
            },
          ],
          spans2: [
            {
              text: "SHORT!",
              font: "monument",
              size: 124,
              color: COLORS.darkCrimson,
              sceneFrameOffset: 125,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 125,
                intensity: 1.2,
                direction: "down",
                impactColor: COLORS.darkCrimson,
              },
            },
          ],
        },
      },
    ],
  },

  // S4 — TWO-ACCOUNT SPLIT (accent emerald #085B3A) | f1378 - f1656 (4.63s)
  {
    id: 4,
    slug: "two_account_split",
    startFrame: 1378,
    durationFrames: 278,
    luminance: "accent",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 50, type: "punch_in", intensity: 0.40, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        {
          text: "here's the fix",
          font: "human",
          size: 58,
          color: COLORS.accentSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "2-ACCOUNT TRICK",
          font: "monument",
          size: 84,
          color: COLORS.accentText,
          sceneFrameOffset: 25,
          emphasisTier: "peak",
          kinetic: "type_strike",
          kineticConfig: {
            triggerFrameOffset: 49,
            intensity: 0.95,
          },
          underlineColor: COLORS.accentSecondary,
          underlineFrameOffset: 72,
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 188,
        lines: {
          spans1: [
            {
              text: "open",
              font: "authority",
              size: 62,
              color: COLORS.accentSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
            {
              text: "TWO",
              font: "monument",
              size: 102,
              color: COLORS.accentText,
              sceneFrameOffset: 24,
              emphasisTier: "anchor",
            },
          ],
          spans2: [
            {
              text: "checking accounts",
              font: "prestige",
              size: 76,
              color: COLORS.accentText,
              sceneFrameOffset: 38,
              emphasisTier: "ambient",
            },
          ],
        },
      },
    ],
  },

  // S5 — LOCKED BILL BOX (light, mint #22A06B) | f1656 - f2046 (6.50s)
  {
    id: 5,
    slug: "locked_bill_box",
    startFrame: 1656,
    durationFrames: 390,
    luminance: "light",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "pan_lr",
    cameraImpulses: [
      { frameOffset: 60, type: "punch_in", intensity: 0.35, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        {
          text: "account one",
          font: "authority",
          size: 58,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "LOCKED BILL BOX",
          font: "monument",
          size: 82,
          color: COLORS.lightMint,
          sceneFrameOffset: 60,
          emphasisTier: "anchor",
          underlineColor: COLORS.lightMint,
          underlineFrameOffset: 78,
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 109,
        lines: {
          spans1: [
            {
              text: "paycheck lands",
              font: "prestige",
              size: 72,
              color: COLORS.lightText,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "HERE FIRST",
              font: "monument",
              size: 92,
              color: COLORS.lightMint,
              sceneFrameOffset: 47,
              emphasisTier: "anchor",
            },
          ],
        },
      },
      {
        startFrameOffset: 217,
        lines: {
          spans1: [
            {
              text: "fixed bills stay inside",
              font: "authority",
              size: 54,
              color: COLORS.lightSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "card stays in a",
              font: "human",
              size: 58,
              color: COLORS.lightText,
              sceneFrameOffset: 88,
              emphasisTier: "ambient",
            },
            {
              text: "DRAWER",
              font: "monument",
              size: 84,
              color: COLORS.lightText,
              sceneFrameOffset: 120,
              emphasisTier: "anchor",
              underlineColor: COLORS.lightMint,
              underlineFrameOffset: 132,
            },
          ],
        },
      },
    ],
  },

  // S6 — SNACK WALLET AUTO-PILOT (dark, mint #22A06B) | f2046 - f2478 (7.20s)
  {
    id: 6,
    slug: "snack_wallet_auto",
    startFrame: 2046,
    durationFrames: 432,
    luminance: "dark",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 204, type: "punch_in", intensity: 0.40, durationFrames: 16 },
      { frameOffset: 401, type: "punch_in", intensity: 0.45, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        {
          text: "account two",
          font: "authority",
          size: 58,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "SNACK WALLET",
          font: "monument",
          size: 88,
          color: COLORS.darkMint,
          sceneFrameOffset: 88,
          emphasisTier: "anchor",
          underlineColor: COLORS.darkMint,
          underlineFrameOffset: 102,
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 148,
        lines: {
          spans1: [
            {
              text: "$200 / WK",
              font: "monument",
              size: 106,
              color: COLORS.darkMint,
              sceneFrameOffset: 0,
              emphasisTier: "anchor",
              underlineColor: COLORS.darkMint,
              underlineFrameOffset: 56,
            },
          ],
          spans2: [
            {
              text: "moves on autopilot",
              font: "human",
              size: 62,
              color: COLORS.darkText,
              sceneFrameOffset: 80,
              emphasisTier: "ambient",
            },
          ],
        },
      },
      {
        startFrameOffset: 329,
        lines: {
          spans1: [
            {
              text: "your fun money card",
              font: "authority",
              size: 58,
              color: COLORS.darkSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "GUILT-FREE",
              font: "monument",
              size: 102,
              color: COLORS.darkMint,
              sceneFrameOffset: 72,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 72,
                intensity: 0.95,
                direction: "up",
                impactColor: COLORS.darkMint,
              },
            },
          ],
        },
      },
    ],
  },

  // S7 — GUILT-FREE TREATS (light, mint #22A06B) | f2478 - f2630 (2.53s)
  {
    id: 7,
    slug: "guilt_free_treats",
    startFrame: 2478,
    durationFrames: 152,
    luminance: "light",
    transitionOut: "black_hole_iris",
    transitionDuration: 12,
    cameraMotion: "float_rise",
    lines: {
      spans1: [
        {
          text: "coffee · takeout · treats",
          font: "authority",
          size: 56,
          color: COLORS.lightText,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "whatever you want",
          font: "prestige",
          size: 76,
          color: COLORS.lightMint,
          sceneFrameOffset: 78,
          emphasisTier: "anchor",
          underlineColor: COLORS.lightMint,
          underlineFrameOffset: 94,
        },
      ],
    },
  },

  // S8 — $0 HARD STOP (accent emerald #085B3A) | f2630 - f2884 (4.23s)
  {
    id: 8,
    slug: "zero_hard_stop",
    startFrame: 2630,
    durationFrames: 254,
    luminance: "accent",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 143, type: "shake", intensity: 0.72, durationFrames: 18 },
    ],
    lines: {
      spans1: [
        {
          text: "hits",
          font: "authority",
          size: 62,
          color: COLORS.accentSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "$0",
          font: "monument",
          size: 112,
          color: COLORS.accentText,
          sceneFrameOffset: 65,
          emphasisTier: "anchor",
        },
      ],
      spans2: [
        {
          text: "IT JUST STOPS!",
          font: "monument",
          size: 88,
          color: COLORS.accentText,
          sceneFrameOffset: 135,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 143,
            intensity: 1.05,
            direction: "down",
            impactColor: "#FFFFFF",
          },
          underlineColor: COLORS.accentSecondary,
          underlineFrameOffset: 152,
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 194,
        lines: {
          spans1: [
            {
              text: "NO WILLPOWER",
              font: "monument",
              size: 84,
              color: COLORS.accentText,
              sceneFrameOffset: 0,
              emphasisTier: "anchor",
            },
          ],
          spans2: [
            {
              text: "needed",
              font: "prestige",
              size: 78,
              color: COLORS.accentSecondary,
              sceneFrameOffset: 33,
              emphasisTier: "ambient",
            },
          ],
        },
      },
    ],
  },

  // S9 — RENT SAFE SHIELD (dark, mint #22A06B) | f2884 - f3096 (3.53s)
  {
    id: 9,
    slug: "rent_safe_shield",
    startFrame: 2884,
    durationFrames: 212,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 12,
    cameraMotion: "gentle_pullback",
    lines: {
      spans1: [
        {
          text: "rent stays",
          font: "authority",
          size: 62,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "SAFE",
          font: "monument",
          size: 98,
          color: COLORS.darkMint,
          sceneFrameOffset: 39,
          emphasisTier: "anchor",
          underlineColor: COLORS.darkMint,
          underlineFrameOffset: 48,
        },
      ],
      spans2: [
        {
          text: "inside the locked box",
          font: "human",
          size: 60,
          color: COLORS.darkText,
          sceneFrameOffset: 60,
          emphasisTier: "ambient",
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 120,
        lines: {
          spans1: [
            {
              text: "EVERY",
              font: "monument",
              size: 108,
              color: COLORS.darkMint,
              sceneFrameOffset: 0,
              emphasisTier: "anchor",
              underlineColor: COLORS.darkMint,
              underlineFrameOffset: 24,
            },
          ],
          spans2: [
            {
              text: "single month",
              font: "prestige",
              size: 82,
              color: COLORS.darkText,
              sceneFrameOffset: 25,
              emphasisTier: "ambient",
            },
          ],
        },
      },
    ],
  },
];
