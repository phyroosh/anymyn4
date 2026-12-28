import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 3360; // 56.00s @ 60 FPS (VO ends at 55.34s)
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

export const TECHTHINGS_THEME: BrandTheme = {
  accentBg: "#3730A3",
  accentText: "#FFFFFF",
  accentSecondary: "#C7D2FE",
  accentVignette: "rgba(21, 18, 68, 0.52)",
};

export const INDIGO = "#3730A3";
export const INDIGO_BRIGHT = "#818CF8";
export const INDIGO_SOFT = "#C7D2FE";

/**
 * 11-scene frame-locked timeline aligned directly to Whisper word timestamps
 * (videos/hidden-privacy-traps-part-1/audio/voiceover_alignment.json).
 *
 * Luminance Pendulum (zero consecutive repeats):
 *   dark -> light -> dark -> accent -> light -> dark -> accent -> light -> dark -> light -> dark
 */
export const SCENES: SceneMeta[] = [
  // S1 — HOOK: FREE VPN -> STRANGER (dark, crimson) | f0000 - f0360 (6.00s)
  {
    id: 1,
    slug: "hook_vpn",
    startFrame: 0,
    durationFrames: 360,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 318, type: "impact_jolt", intensity: 0.72, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        {
          text: "download a",
          font: "authority",
          size: 60,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "free VPN",
          font: "prestige",
          size: 92,
          color: INDIGO_BRIGHT,
          sceneFrameOffset: 33,
          emphasisTier: "anchor",
          underlineColor: INDIGO_BRIGHT,
          underlineFrameOffset: 52,
        },
      ],
      spans2: [
        {
          text: "hide your phone",
          font: "human",
          size: 68,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 104,
          emphasisTier: "ambient",
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 170,
        lines: {
          spans1: [
            {
              text: "hand your history",
              font: "authority",
              size: 58,
              color: COLORS.darkSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "to a",
              font: "human",
              size: 70,
              color: COLORS.darkText,
              sceneFrameOffset: 130,
              emphasisTier: "ambient",
            },
            {
              text: "STRANGER?",
              font: "monument",
              size: 112,
              color: COLORS.darkCrimson,
              tracking: "0.10em",
              sceneFrameOffset: 146,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 150,
                intensity: 0.9,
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

  // S2 — ANALOGY INTRO: FREE TAXI (light, indigo) | f0360 - f0720 (6.00s)
  {
    id: 2,
    slug: "free_taxi",
    startFrame: 360,
    durationFrames: 360,
    luminance: "light",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "pan_lr",
    cameraImpulses: [
      { frameOffset: 294, type: "punch_in", intensity: 0.58, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        {
          text: "here's the",
          font: "authority",
          size: 60,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "catch.",
          font: "prestige",
          size: 98,
          color: INDIGO,
          sceneFrameOffset: 50,
          emphasisTier: "anchor",
          underlineColor: INDIGO,
          underlineFrameOffset: 64,
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 94,
        lines: {
          spans1: [
            {
              text: "picture a",
              font: "human",
              size: 66,
              color: COLORS.lightSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
            {
              text: "free taxi.",
              font: "prestige",
              size: 90,
              color: COLORS.lightText,
              sceneFrameOffset: 50,
              emphasisTier: "anchor",
            },
          ],
          spans2: [
            {
              text: "$0",
              font: "monument",
              size: 132,
              color: "#FFFFFF",
              tracking: "0.06em",
              highlightBoxColor: INDIGO,
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 196,
              sceneFrameOffset: 194,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 200,
                intensity: 0.85,
                direction: "center",
                impactColor: INDIGO,
                emitParticles: true,
              },
            },
            {
              text: "BUCKS.",
              font: "monument",
              size: 112,
              color: INDIGO,
              tracking: "0.10em",
              sceneFrameOffset: 214,
              emphasisTier: "anchor",
            },
          ],
        },
      },
    ],
  },

  // S3 — TENSION: STILL BURNS GAS (dark, crimson) | f0720 - f0892 (2.87s)
  {
    id: 3,
    slug: "burns_gas",
    startFrame: 720,
    durationFrames: 172,
    luminance: "dark",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 131, type: "shake", intensity: 0.58, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        {
          text: "wait.",
          font: "prestige",
          size: 86,
          color: COLORS.darkText,
          sceneFrameOffset: 0,
          emphasisTier: "anchor",
        },
      ],
      spans2: [
        {
          text: "still burns",
          font: "human",
          size: 68,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 76,
          emphasisTier: "ambient",
        },
        {
          text: "GAS.",
          font: "monument",
          size: 124,
          color: COLORS.darkCrimson,
          tracking: "0.14em",
          sceneFrameOffset: 128,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 132,
            intensity: 0.9,
            direction: "down",
            impactColor: COLORS.darkCrimson,
            emitParticles: true,
          },
        },
      ],
    },
  },

  // S4 — THE TWIST: SOLD OUT THE BACK WINDOW (accent indigo #3730A3) | f0892 - f1156 (4.40s)
  {
    id: 4,
    slug: "back_window",
    startFrame: 892,
    durationFrames: 264,
    luminance: "accent",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [
      { frameOffset: 168, type: "impact_jolt", intensity: 0.7, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        {
          text: "skip the",
          font: "authority",
          size: 60,
          color: INDIGO_SOFT,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "front door,",
          font: "prestige",
          size: 92,
          color: "#FFFFFF",
          sceneFrameOffset: 56,
          strikethroughColor: COLORS.darkCrimson,
          strikethroughFrameOffset: 82,
          emphasisTier: "anchor",
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 112,
        lines: {
          spans1: [
            {
              text: "your trip list",
              font: "human",
              size: 68,
              color: INDIGO_SOFT,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "SOLD",
              font: "monument",
              size: 130,
              color: INDIGO,
              tracking: "0.14em",
              highlightBoxColor: "#FFFFFF",
              highlightTextColor: INDIGO,
              highlightFrameOffset: 54,
              sceneFrameOffset: 52,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 58,
                intensity: 0.9,
                direction: "right",
                impactColor: "#FFFFFF",
                emitParticles: true,
              },
            },
            {
              text: "out back.",
              font: "prestige",
              size: 80,
              color: "#FFFFFF",
              sceneFrameOffset: 98,
              emphasisTier: "anchor",
            },
          ],
        },
      },
    ],
  },

  // S5 — BRIDGE: SERVERS COST REAL MONEY (light, indigo) | f1156 - f1438 (4.70s)
  {
    id: 5,
    slug: "server_bills",
    startFrame: 1156,
    durationFrames: 282,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "float_rise",
    lines: {
      spans1: [
        {
          text: "free VPNs work",
          font: "authority",
          size: 58,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "the same way.",
          font: "prestige",
          size: 88,
          color: INDIGO,
          sceneFrameOffset: 82,
          underlineColor: INDIGO,
          underlineFrameOffset: 102,
          emphasisTier: "anchor",
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 160,
        lines: {
          spans1: [
            {
              text: "servers cost",
              font: "human",
              size: 68,
              color: COLORS.lightSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "REAL MONEY.",
              font: "monument",
              size: 114,
              color: INDIGO,
              tracking: "0.09em",
              sceneFrameOffset: 54,
              emphasisTier: "peak",
              kinetic: "stretch",
              kineticConfig: {
                triggerFrameOffset: 58,
                wordEndFrameOffset: 88,
                intensity: 0.72,
              },
            },
          ],
        },
      },
    ],
  },

  // S6 — PROOF 1 INTRO: HIDDEN TRACKERS (dark, crimson) | f1438 - f1578 (2.33s)
  {
    id: 6,
    slug: "hidden_trackers",
    startFrame: 1438,
    durationFrames: 140,
    luminance: "dark",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 88, type: "punch_in", intensity: 0.68, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        {
          text: "first:",
          font: "authority",
          size: 64,
          color: INDIGO_BRIGHT,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "hidden",
          font: "human",
          size: 72,
          color: COLORS.darkText,
          sceneFrameOffset: 70,
          emphasisTier: "ambient",
        },
        {
          text: "TRACKERS.",
          font: "monument",
          size: 112,
          color: COLORS.darkCrimson,
          tracking: "0.10em",
          sceneFrameOffset: 86,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 90,
            intensity: 0.88,
            direction: "down",
            impactColor: COLORS.darkCrimson,
            emitParticles: true,
          },
        },
      ],
    },
  },

  // S7 — PROOF 1 STAT: 7 IN 10 (accent indigo #3730A3) | f1578 - f1832 (4.23s)
  {
    id: 7,
    slug: "seven_of_ten",
    startFrame: 1578,
    durationFrames: 254,
    luminance: "accent",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "pan_rl",
    cameraImpulses: [
      { frameOffset: 16, type: "impact_jolt", intensity: 0.72, durationFrames: 14 },
      { frameOffset: 156, type: "shake", intensity: 0.45, durationFrames: 12 },
    ],
    lines: {
      spans1: [
        {
          text: "7 IN 10",
          font: "monument",
          size: 146,
          color: "#FFFFFF",
          tracking: "0.10em",
          highlightBoxColor: COLORS.darkCrimson,
          highlightTextColor: "#FFFFFF",
          highlightFrameOffset: 14,
          sceneFrameOffset: 0,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 18,
            intensity: 0.92,
            direction: "center",
            impactColor: COLORS.darkCrimson,
            emitParticles: true,
          },
        },
      ],
      spans2: [
        {
          text: "sneak spy tools",
          font: "prestige",
          size: 80,
          color: "#FFFFFF",
          sceneFrameOffset: 132,
          emphasisTier: "anchor",
        },
      ],
      spans3: [
        {
          text: "right inside.",
          font: "human",
          size: 68,
          color: INDIGO_SOFT,
          sceneFrameOffset: 196,
          emphasisTier: "ambient",
        },
      ],
    },
  },

  // S8 — PROOF 2: SOLD TO AD BUYERS (light, crimson) | f1832 - f2028 (3.27s)
  {
    id: 8,
    slug: "ad_buyers",
    startFrame: 1832,
    durationFrames: 196,
    luminance: "light",
    transitionOut: "z_tumble",
    transitionDuration: 12,
    cameraMotion: "pan_lr",
    cameraImpulses: [
      { frameOffset: 108, type: "punch_in", intensity: 0.62, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        {
          text: "log where you go",
          font: "authority",
          size: 58,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "SOLD TO",
          font: "monument",
          size: 108,
          color: COLORS.lightText,
          tracking: "0.08em",
          sceneFrameOffset: 104,
          emphasisTier: "anchor",
        },
        {
          text: "ADS.",
          font: "monument",
          size: 118,
          color: COLORS.lightCrimson,
          tracking: "0.12em",
          sceneFrameOffset: 140,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 144,
            intensity: 0.88,
            direction: "right",
            impactColor: COLORS.lightCrimson,
            emitParticles: true,
          },
        },
      ],
    },
  },

  // S9 — PROOF 3: RENT OUT YOUR SPEED (dark, indigo) | f2028 - f2430 (6.70s)
  {
    id: 9,
    slug: "share_speed",
    startFrame: 2028,
    durationFrames: 402,
    luminance: "dark",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 168, type: "tilt_kick", intensity: 0.58, durationFrames: 14, direction: "right" },
    ],
    lines: {
      spans1: [
        {
          text: "second:",
          font: "authority",
          size: 62,
          color: INDIGO_BRIGHT,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "rent out your",
          font: "human",
          size: 66,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 94,
          emphasisTier: "ambient",
        },
        {
          text: "SPEED.",
          font: "monument",
          size: 122,
          color: INDIGO_BRIGHT,
          tracking: "0.12em",
          sceneFrameOffset: 168,
          emphasisTier: "peak",
          kinetic: "hinge_3d",
          kineticConfig: {
            triggerFrameOffset: 172,
            intensity: 0.86,
            impactColor: INDIGO_BRIGHT,
          },
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 266,
        lines: {
          spans1: [
            {
              text: "wild for a big",
              font: "authority",
              size: 58,
              color: COLORS.darkSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "shield icon.",
              font: "prestige",
              size: 98,
              color: COLORS.darkText,
              sceneFrameOffset: 58,
              strikethroughColor: COLORS.darkCrimson,
              strikethroughFrameOffset: 82,
              emphasisTier: "anchor",
            },
          ],
        },
      },
    ],
  },

  // S10 — 1-TAP FIX: HTTPS + PRIVATE DNS + PERMISSIONS (light, mint) | f2430 - f2996 (9.43s)
  {
    id: 10,
    slug: "one_tap_fix",
    startFrame: 2430,
    durationFrames: 566,
    luminance: "light",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "float_rise",
    lines: {
      spans1: [
        {
          text: "good news.",
          font: "human",
          size: 72,
          color: COLORS.lightMint,
          sceneFrameOffset: 0,
          emphasisTier: "anchor",
        },
      ],
      spans2: [
        {
          text: "already locked:",
          font: "authority",
          size: 56,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 98,
          emphasisTier: "ambient",
        },
        {
          text: "HTTPS.",
          font: "monument",
          size: 112,
          color: COLORS.lightMint,
          tracking: "0.10em",
          sceneFrameOffset: 210,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 214,
            intensity: 0.8,
            direction: "up",
            impactColor: COLORS.lightMint,
          },
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 296,
        lines: {
          spans1: [
            {
              text: "one extra tap:",
              font: "human",
              size: 66,
              color: COLORS.lightSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "PRIVATE DNS.",
              font: "monument",
              size: 108,
              color: "#FFFFFF",
              tracking: "0.08em",
              highlightBoxColor: INDIGO,
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 102,
              sceneFrameOffset: 100,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 104,
                intensity: 0.82,
                direction: "center",
                impactColor: INDIGO,
              },
            },
          ],
          spans3: [
            {
              text: "or check app permissions.",
              font: "authority",
              size: 46,
              color: COLORS.lightSecondary,
              sceneFrameOffset: 184,
              emphasisTier: "ambient",
            },
          ],
        },
      },
    ],
  },

  // S11 — RESOLUTION: CHECK THE BILL (dark, indigo) | f2996 - f3360 (6.07s)
  {
    id: 11,
    slug: "check_the_bill",
    startFrame: 2996,
    durationFrames: 364,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 45,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [
      { frameOffset: 236, type: "punch_in", intensity: 0.65, durationFrames: 20 },
    ],
    lines: {
      spans1: [
        {
          text: "completely",
          font: "authority",
          size: 60,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "free?",
          font: "prestige",
          size: 98,
          color: INDIGO_BRIGHT,
          sceneFrameOffset: 120,
          emphasisTier: "anchor",
          underlineColor: INDIGO_BRIGHT,
          underlineFrameOffset: 136,
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 148,
        lines: {
          spans1: [
            {
              text: "check how it",
              font: "human",
              size: 66,
              color: COLORS.darkSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "PAYS THE BILL.",
              font: "monument",
              size: 108,
              color: "#FFFFFF",
              tracking: "0.09em",
              highlightBoxColor: INDIGO,
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 84,
              sceneFrameOffset: 82,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 88,
                intensity: 0.88,
                direction: "center",
                impactColor: INDIGO_BRIGHT,
                emitParticles: true,
              },
            },
          ],
          spans3: [
            {
              text: "before tapping install.",
              font: "authority",
              size: 46,
              color: INDIGO_SOFT,
              sceneFrameOffset: 132,
              emphasisTier: "ambient",
            },
          ],
        },
      },
    ],
  },
];
