import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 3462; // 57.70s @ 60 FPS (VO ends at 56.92s)
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

export const LIFETHINGS_THEME: BrandTheme = {
  accentBg: "#1E4E79",
  accentText: "#FFFFFF",
  accentSecondary: "#CBE1F4",
  accentVignette: "rgba(10, 30, 50, 0.48)",
};

const GOLD = "#F4C44E";
const GOLD_LIGHT = "#D99B00"; // High-contrast gold on light studio canvas
const SAPPHIRE = "#1E4E79";

/**
 * 11-scene frame-locked timeline aligned directly to Whisper word timestamps
 * (videos/lifethings-part-11/audio/voiceover_alignment.json).
 *
 * Luminance Pendulum (zero consecutive repeats):
 *   dark -> light -> dark -> accent -> light -> dark -> accent -> light -> dark -> light -> dark
 */
export const SCENES: SceneMeta[] = [
  // S1 — HOOK: SKIP (dark, crimson) | f0000 - f0186 (3.10s)
  {
    id: 1,
    slug: "skip_song",
    startFrame: 0,
    durationFrames: 186,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 114, type: "impact_jolt", intensity: 0.65, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        {
          text: "hear a",
          font: "authority",
          size: 62,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "weird song",
          font: "prestige",
          size: 86,
          color: COLORS.darkText,
          sceneFrameOffset: 22,
          emphasisTier: "anchor",
          underlineColor: COLORS.darkCrimson,
          underlineFrameOffset: 38,
        },
      ],
      spans2: [
        {
          text: "skip in",
          font: "human",
          size: 74,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 112,
          emphasisTier: "ambient",
        },
        {
          text: "2 sec.",
          font: "monument",
          size: 110,
          color: COLORS.darkCrimson,
          tracking: "0.08em",
          sceneFrameOffset: 141,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 147,
            intensity: 0.9,
            direction: "down",
            impactColor: COLORS.darkCrimson,
            emitParticles: true,
          },
        },
      ],
    },
  },

  // S2 — HOOK PAYOFF: SHOWER (light, mint) | f0186 - f0374 (3.13s)
  {
    id: 2,
    slug: "shower_song",
    startFrame: 186,
    durationFrames: 188,
    luminance: "light",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "pan_lr",
    cameraImpulses: [
      { frameOffset: 49, type: "punch_in", intensity: 0.55, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        {
          text: "hear it",
          font: "authority",
          size: 60,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "10 times.",
          font: "prestige",
          size: 92,
          color: COLORS.lightMint,
          sceneFrameOffset: 34,
          emphasisTier: "anchor",
          underlineColor: COLORS.lightMint,
          underlineFrameOffset: 52,
        },
      ],
      spans2: [
        {
          text: "singing in the",
          font: "human",
          size: 66,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 110,
          emphasisTier: "ambient",
        },
      ],
      spans3: [
        {
          text: "shower.",
          font: "prestige",
          size: 104,
          color: COLORS.lightText,
          sceneFrameOffset: 150,
          emphasisTier: "peak",
          kinetic: "stretch",
          kineticConfig: {
            triggerFrameOffset: 154,
            wordEndFrameOffset: 172,
            intensity: 0.72,
          },
        },
      ],
    },
  },

  // S3 — OPEN LOOP: HOW DID IT FLIP? (dark, cyan) | f0374 - f0566 (3.20s)
  {
    id: 3,
    slug: "how_flip",
    startFrame: 374,
    durationFrames: 192,
    luminance: "dark",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 107, type: "tilt_kick", intensity: 0.5, durationFrames: 14, direction: "right" },
    ],
    lines: {
      spans1: [
        {
          text: "how did a song",
          font: "authority",
          size: 58,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "you",
          font: "human",
          size: 72,
          color: COLORS.darkText,
          sceneFrameOffset: 68,
          emphasisTier: "ambient",
        },
        {
          text: "hated",
          font: "prestige",
          size: 92,
          color: COLORS.darkText,
          sceneFrameOffset: 82,
          strikethroughColor: COLORS.darkCrimson,
          strikethroughFrameOffset: 106,
          emphasisTier: "anchor",
        },
      ],
      spans3: [
        {
          text: "become",
          font: "authority",
          size: 58,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 112,
          emphasisTier: "ambient",
        },
        {
          text: "favorite?",
          font: "prestige",
          size: 94,
          color: COLORS.darkCyan,
          sceneFrameOffset: 154,
          emphasisTier: "peak",
          kinetic: "hinge_3d",
          kineticConfig: {
            triggerFrameOffset: 158,
            intensity: 0.85,
            impactColor: COLORS.darkCyan,
          },
        },
      ],
    },
  },

  // S4 — BRIDGE: LAZY SHORTCUT (accent sapphire #1E4E79, warm gold) | f0566 - f0796 (3.83s)
  {
    id: 4,
    slug: "brain_shortcut",
    startFrame: 566,
    durationFrames: 230,
    luminance: "accent",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [
      { frameOffset: 178, type: "punch_in", intensity: 0.65, durationFrames: 18 },
    ],
    lines: {
      spans1: [
        {
          text: "the music",
          font: "authority",
          size: 62,
          color: "#CBE1F4",
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "didn't change.",
          font: "prestige",
          size: 92,
          color: "#FFFFFF",
          sceneFrameOffset: 44,
          underlineColor: GOLD,
          underlineFrameOffset: 62,
          emphasisTier: "anchor",
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 102,
        lines: {
          spans1: [
            {
              text: "your brain took a",
              font: "human",
              size: 66,
              color: "#CBE1F4",
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "SHORTCUT.",
              font: "monument",
              size: 122,
              color: SAPPHIRE,
              tracking: "0.10em",
              highlightBoxColor: GOLD,
              highlightTextColor: SAPPHIRE,
              highlightFrameOffset: 70,
              sceneFrameOffset: 68,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 74,
                intensity: 0.85,
                direction: "down",
                impactColor: GOLD,
                emitParticles: true,
              },
            },
          ],
        },
      },
    ],
  },

  // S5 — TOY INTRO: GOLD "SAFE!" STICKERS (light, gold) | f0796 - f1180 (6.40s)
  {
    id: 5,
    slug: "gold_stickers",
    startFrame: 796,
    durationFrames: 384,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "float_rise",
    cameraImpulses: [
      { frameOffset: 346, type: "punch_in", intensity: 0.65, durationFrames: 18 },
    ],
    lines: {
      spans1: [
        {
          text: "a giant roll of",
          font: "authority",
          size: 58,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "gold stickers.",
          font: "prestige",
          size: 94,
          color: GOLD_LIGHT,
          sceneFrameOffset: 120,
          underlineColor: GOLD_LIGHT,
          underlineFrameOffset: 150,
          emphasisTier: "anchor",
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 228,
        lines: {
          spans1: [
            {
              text: "every sticker says",
              font: "human",
              size: 64,
              color: COLORS.lightSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "SAFE.",
              font: "monument",
              size: 152,
              color: "#191919",
              tracking: "0.18em",
              highlightBoxColor: GOLD,
              highlightTextColor: "#191919",
              highlightFrameOffset: 112,
              sceneFrameOffset: 110,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 118,
                intensity: 0.9,
                direction: "center",
                impactColor: GOLD,
                emitParticles: true,
              },
            },
          ],
        },
      },
    ],
  },

  // S6 — ZERO STICKERS = WARNING (dark, crimson) | f1180 - f1505 (5.42s)
  {
    id: 6,
    slug: "zero_warning",
    startFrame: 1180,
    durationFrames: 325,
    luminance: "dark",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 271, type: "shake", intensity: 0.5, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        {
          text: "a weird new beat",
          font: "authority",
          size: 58,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "ZERO",
          font: "monument",
          size: 120,
          color: COLORS.darkCrimson,
          tracking: "0.14em",
          sceneFrameOffset: 104,
          emphasisTier: "anchor",
        },
        {
          text: "stickers.",
          font: "prestige",
          size: 86,
          color: COLORS.darkText,
          sceneFrameOffset: 122,
          emphasisTier: "ambient",
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 178,
        lines: {
          spans1: [
            {
              text: "new feels like a",
              font: "human",
              size: 66,
              color: COLORS.darkSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "WARNING.",
              font: "monument",
              size: 118,
              color: COLORS.darkCrimson,
              tracking: "0.14em",
              sceneFrameOffset: 88,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 94,
                intensity: 0.85,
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

  // S7 — TRIPLE RAPID STICKER BEAT (accent sapphire #1E4E79, gold) | f1505 - f1838 (5.55s)
  {
    id: 7,
    slug: "triple_sticker",
    startFrame: 1505,
    durationFrames: 333,
    luminance: "accent",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "pan_rl",
    cameraImpulses: [
      { frameOffset: 113, type: "impact_jolt", intensity: 0.55, durationFrames: 10 },
      { frameOffset: 197, type: "impact_jolt", intensity: 0.6, durationFrames: 10 },
      { frameOffset: 294, type: "punch_in", intensity: 0.65, durationFrames: 12 },
    ],
    lines: {
      spans1: [
        {
          text: "in the car.",
          font: "authority",
          size: 74,
          color: "#CBE1F4",
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "STICKER.",
          font: "monument",
          size: 118,
          color: GOLD,
          tracking: "0.16em",
          sceneFrameOffset: 108,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 113,
            intensity: 0.8,
            direction: "down",
            impactColor: GOLD,
          },
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 132,
        lines: {
          spans1: [
            {
              text: "at the store.",
              font: "authority",
              size: 74,
              color: "#CBE1F4",
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "STICKER.",
              font: "monument",
              size: 122,
              color: GOLD,
              tracking: "0.16em",
              sceneFrameOffset: 60,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 65,
                intensity: 0.85,
                direction: "down",
                impactColor: GOLD,
              },
            },
          ],
        },
      },
      {
        startFrameOffset: 238,
        lines: {
          spans1: [
            {
              text: "from a friend.",
              font: "authority",
              size: 74,
              color: "#CBE1F4",
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "STICKER.",
              font: "monument",
              size: 128,
              color: SAPPHIRE,
              tracking: "0.16em",
              highlightBoxColor: GOLD,
              highlightTextColor: SAPPHIRE,
              highlightFrameOffset: 54,
              sceneFrameOffset: 52,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 56,
                intensity: 0.92,
                direction: "center",
                impactColor: GOLD,
                emitParticles: true,
              },
            },
          ],
        },
      },
    ],
  },

  // S8 — SLAPPING FASTER (light, mint) | f1838 - f2084 (4.10s)
  {
    id: 8,
    slug: "slapping_faster",
    startFrame: 1838,
    durationFrames: 246,
    luminance: "light",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "float_rise",
    lines: {
      spans1: [
        {
          text: "nothing bad",
          font: "authority",
          size: 62,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "happened.",
          font: "prestige",
          size: 98,
          color: COLORS.lightMint,
          sceneFrameOffset: 44,
          underlineColor: COLORS.lightMint,
          underlineFrameOffset: 62,
          emphasisTier: "anchor",
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 86,
        lines: {
          spans1: [
            {
              text: "slapping stickers",
              font: "human",
              size: 68,
              color: COLORS.lightSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "FASTER.",
              font: "monument",
              size: 132,
              color: COLORS.lightMint,
              tracking: "0.14em",
              sceneFrameOffset: 108,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 114,
                intensity: 0.85,
                direction: "up",
                impactColor: COLORS.lightMint,
                emitParticles: true,
              },
            },
          ],
        },
      },
    ],
  },

  // S9 — THE SNEAKY MIX-UP: FAMILIAR = GOOD (dark, cyan) | f2084 - f2330 (4.10s)
  {
    id: 9,
    slug: "familiar_good",
    startFrame: 2084,
    durationFrames: 246,
    luminance: "dark",
    transitionOut: "z_tumble",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 204, type: "punch_in", intensity: 0.72, durationFrames: 20 },
    ],
    lines: {
      spans1: [
        {
          text: "the sneaky",
          font: "human",
          size: 72,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "mix-up.",
          font: "prestige",
          size: 108,
          color: COLORS.darkCyan,
          sceneFrameOffset: 56,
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
              text: "familiar",
              font: "prestige",
              size: 92,
              color: COLORS.darkText,
              sceneFrameOffset: 16,
              underlineColor: COLORS.darkCyan,
              underlineFrameOffset: 36,
              emphasisTier: "anchor",
            },
            {
              text: "means",
              font: "human",
              size: 68,
              color: COLORS.darkSecondary,
              sceneFrameOffset: 52,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "GOOD.",
              font: "monument",
              size: 152,
              color: COLORS.darkCyan,
              tracking: "0.18em",
              sceneFrameOffset: 88,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 94,
                intensity: 0.95,
                direction: "center",
                impactColor: COLORS.darkCyan,
                emitParticles: true,
              },
            },
          ],
        },
      },
    ],
  },

  // S10 — REAL WORLD: LOGOS, FACES, SNACKS (light, sapphire) | f2330 - f2914 (9.73s)
  {
    id: 10,
    slug: "not_just_songs",
    startFrame: 2330,
    durationFrames: 584,
    luminance: "light",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "pan_lr",
    lines: {
      spans1: [
        {
          text: "not just",
          font: "authority",
          size: 64,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "songs.",
          font: "prestige",
          size: 106,
          color: SAPPHIRE,
          sceneFrameOffset: 44,
          underlineColor: SAPPHIRE,
          underlineFrameOffset: 62,
          emphasisTier: "anchor",
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 98,
        lines: {
          spans1: [
            {
              text: "ugly logos",
              font: "authority",
              size: 62,
              color: COLORS.lightSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "look clean.",
              font: "prestige",
              size: 96,
              color: SAPPHIRE,
              sceneFrameOffset: 76,
              emphasisTier: "anchor",
            },
          ],
        },
      },
      {
        startFrameOffset: 224,
        lines: {
          spans1: [
            {
              text: "hallway faces",
              font: "authority",
              size: 62,
              color: COLORS.lightSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "feel friendly.",
              font: "prestige",
              size: 92,
              color: SAPPHIRE,
              sceneFrameOffset: 84,
              emphasisTier: "anchor",
            },
          ],
        },
      },
      {
        startFrameOffset: 364,
        lines: {
          spans1: [
            {
              text: "same snack,",
              font: "authority",
              size: 64,
              color: COLORS.lightSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "even when",
              font: "human",
              size: 64,
              color: COLORS.lightSecondary,
              sceneFrameOffset: 100,
              emphasisTier: "ambient",
            },
            {
              text: "better",
              font: "prestige",
              size: 98,
              color: SAPPHIRE,
              sceneFrameOffset: 122,
              underlineColor: SAPPHIRE,
              underlineFrameOffset: 138,
              emphasisTier: "peak",
            },
          ],
          spans3: [
            {
              text: "sits right beside it.",
              font: "authority",
              size: 52,
              color: COLORS.lightText,
              sceneFrameOffset: 152,
              emphasisTier: "ambient",
            },
          ],
        },
      },
    ],
  },

  // S11 — RESOLUTION: LOVE IT OR SEEN 5×? (dark, resolution cyan + warm gold) | f2914 - f3462 (9.13s)
  {
    id: 11,
    slug: "five_times_check",
    startFrame: 2914,
    durationFrames: 548,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 45,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 199, type: "punch_in", intensity: 0.55, durationFrames: 18 },
      { frameOffset: 482, type: "punch_in", intensity: 0.72, durationFrames: 24 },
    ],
    lines: {
      spans1: [
        {
          text: "song · brand · habit",
          font: "authority",
          size: 54,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "PAUSE.",
          font: "monument",
          size: 132,
          color: COLORS.darkMonitorGlow,
          tracking: "0.20em",
          sceneFrameOffset: 192,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 199,
            intensity: 0.8,
            direction: "center",
            impactColor: COLORS.darkMonitorGlow,
          },
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 240,
        lines: {
          spans1: [
            {
              text: "ask one quick",
              font: "human",
              size: 68,
              color: COLORS.darkSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "question.",
              font: "prestige",
              size: 108,
              color: COLORS.darkText,
              sceneFrameOffset: 54,
              underlineColor: COLORS.darkResolutionCyan,
              underlineFrameOffset: 72,
              emphasisTier: "anchor",
            },
          ],
        },
      },
      {
        startFrameOffset: 344,
        lines: {
          spans1: [
            {
              text: "do i",
              font: "authority",
              size: 64,
              color: COLORS.darkSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
            {
              text: "love it?",
              font: "prestige",
              size: 94,
              color: COLORS.darkMonitorGlow,
              sceneFrameOffset: 16,
              emphasisTier: "anchor",
            },
          ],
          spans2: [
            {
              text: "or seen it",
              font: "human",
              size: 68,
              color: COLORS.darkText,
              sceneFrameOffset: 94,
              emphasisTier: "ambient",
            },
            {
              text: "5×?",
              font: "monument",
              size: 146,
              color: COLORS.darkResolutionCyan,
              tracking: "0.10em",
              sceneFrameOffset: 120,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 126,
                intensity: 0.92,
                direction: "center",
                impactColor: COLORS.darkResolutionCyan,
                emitParticles: true,
              },
            },
          ],
        },
      },
    ],
  },
];
