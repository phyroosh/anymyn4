import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 2004; // 33.40s @ 60 FPS (VO ends at 32.46s = f1948)
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

export const LIFETHINGS_BRAND_THEME: BrandTheme = {
  accentBg: "#1E4E79",
  accentText: "#FFFFFF",
  accentSecondary: "#CBE1F4",
  accentVignette: "rgba(10, 30, 50, 0.48)",
};

const GOLD = "#F4C44E";
const SAPPHIRE = "#1E4E79";
const CYAN = "#00E5FF";

/**
 * 7-scene Whisper-locked timeline for 20-Sec Life Part 4
 * "Why Mirroring People Works in 10 Seconds"
 *
 * Luminance Pendulum (zero consecutive repeats):
 *   dark -> light -> accent -> dark -> light -> accent -> dark
 *
 * Every transition executes strictly inside a Whisper breath pause [▮]/[▮▮]:
 *   S1->S2: f0298 (pause f0280–f0318, 640ms)
 *   S2->S3: f0640 (pause f0619–f0660, 680ms)
 *   S3->S4: f0998 (pause f0978–f1019, 680ms)
 *   S4->S5: f1336 (pause f1316–f1358, 700ms)
 *   S5->S6: f1491 (pause f1480–f1502, 380ms)
 *   S6->S7: f1872 (pause f1861–f1884, 380ms)
 */
export const SCENES: SceneMeta[] = [
  // S1 — HOOK: Best friends lean back in sync (dark, cyan) | f0000 - f0298 (4.97s)
  {
    id: 1,
    slug: "hook_twins",
    startFrame: 0,
    durationFrames: 298,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 190, type: "punch_in", intensity: 0.65, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        {
          text: "best friends",
          font: "authority",
          size: 64,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "sync up?",
          font: "prestige",
          size: 92,
          color: COLORS.darkText,
          sceneFrameOffset: 28,
          emphasisTier: "anchor",
          underlineColor: CYAN,
          underlineFrameOffset: 70,
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 150,
        lines: {
          spans1: [
            {
              text: "exact same",
              font: "human",
              size: 72,
              color: COLORS.darkSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
            {
              text: "SECOND.",
              font: "monument",
              size: 132,
              color: CYAN,
              tracking: "0.14em",
              sceneFrameOffset: 24,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 40,
                intensity: 0.9,
                direction: "down",
                impactColor: CYAN,
                emitParticles: true,
              },
            },
          ],
        },
      },
    ],
  },

  // S2 — MIRRORING: Brain copies pace & posture (light, sapphire) | f0298 - f0640 (5.70s)
  {
    id: 2,
    slug: "mirror_brain",
    startFrame: 298,
    durationFrames: 342,
    luminance: "light",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "pan_lr",
    cameraImpulses: [
      { frameOffset: 42, type: "impact_jolt", intensity: 0.45, durationFrames: 12 },
    ],
    lines: {
      spans1: [
        {
          text: "that's",
          font: "human",
          size: 72,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "MIRRORING.",
          font: "monument",
          size: 108,
          color: SAPPHIRE,
          tracking: "0.06em",
          sceneFrameOffset: 20,
          emphasisTier: "peak",
          kinetic: "stretch",
          kineticConfig: {
            triggerFrameOffset: 42,
            intensity: 0.45,
            impactColor: SAPPHIRE,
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
              text: "pace &",
              font: "authority",
              size: 68,
              color: COLORS.lightSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
            {
              text: "posture.",
              font: "prestige",
              size: 104,
              color: COLORS.lightText,
              sceneFrameOffset: 28,
              emphasisTier: "anchor",
              underlineColor: SAPPHIRE,
              underlineFrameOffset: 68,
            },
          ],
        },
      },
    ],
  },

  // S3 — THE TRICK: Invisible Twin Trick / 30% (accent Sapphire, gold) | f0640 - f0998 (5.97s)
  {
    id: 3,
    slug: "thirty_dial",
    startFrame: 640,
    durationFrames: 358,
    luminance: "accent",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 172, type: "punch_in", intensity: 0.65, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        {
          text: "invisible",
          font: "authority",
          size: 64,
          color: LIFETHINGS_BRAND_THEME.accentSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "twin trick.",
          font: "prestige",
          size: 92,
          color: LIFETHINGS_BRAND_THEME.accentText,
          sceneFrameOffset: 40,
          emphasisTier: "anchor",
          underlineColor: GOLD,
          underlineFrameOffset: 84,
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 160,
        lines: {
          spans1: [
            {
              text: "match just",
              font: "human",
              size: 70,
              color: LIFETHINGS_BRAND_THEME.accentSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
            {
              text: "30%",
              font: "monument",
              size: 152,
              color: GOLD,
              tracking: "0.08em",
              sceneFrameOffset: 10,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 12,
                intensity: 0.9,
                direction: "down",
                impactColor: GOLD,
                emitParticles: true,
              },
            },
          ],
          spans2: [
            {
              text: "not every move.",
              font: "prestige",
              size: 66,
              color: LIFETHINGS_BRAND_THEME.accentText,
              sceneFrameOffset: 122,
              emphasisTier: "anchor",
            },
          ],
        },
      },
    ],
  },

  // S4 — TWO MOVES: Slow down + Wait a beat (dark, cyan) | f0998 - f1336 (5.63s)
  {
    id: 4,
    slug: "two_moves",
    startFrame: 998,
    durationFrames: 338,
    luminance: "dark",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "float_rise",
    cameraImpulses: [
      { frameOffset: 257, type: "impact_jolt", intensity: 0.55, durationFrames: 12 },
    ],
    lines: {
      spans1: [
        {
          text: "they slow",
          font: "authority",
          size: 64,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "down?",
          font: "prestige",
          size: 92,
          color: COLORS.darkText,
          sceneFrameOffset: 30,
          emphasisTier: "anchor",
        },
      ],
      spans2: [
        {
          text: "breathe slower.",
          font: "human",
          size: 80,
          color: CYAN,
          sceneFrameOffset: 94,
          emphasisTier: "anchor",
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 166,
        lines: {
          spans1: [
            {
              text: "wait a",
              font: "authority",
              size: 68,
              color: COLORS.darkSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
            {
              text: "BEAT.",
              font: "monument",
              size: 138,
              color: CYAN,
              tracking: "0.14em",
              sceneFrameOffset: 68,
              emphasisTier: "peak",
              kinetic: "type_strike",
              kineticConfig: {
                triggerFrameOffset: 88,
                intensity: 0.85,
                impactColor: CYAN,
                emitParticles: true,
              },
            },
          ],
          spans2: [
            {
              text: "then follow.",
              font: "prestige",
              size: 72,
              color: COLORS.darkText,
              sceneFrameOffset: 126,
              emphasisTier: "anchor",
            },
          ],
        },
      },
    ],
  },

  // S5 — ROBOT WARNING: 100% copy feels creepy (light, crimson) | f1336 - f1491 (2.58s)
  {
    id: 5,
    slug: "robot_warning",
    startFrame: 1336,
    durationFrames: 155,
    luminance: "light",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "static",
    cameraImpulses: [
      { frameOffset: 61, type: "shake", intensity: 0.65, durationFrames: 12 },
    ],
    lines: {
      spans1: [
        {
          text: "copy like a",
          font: "authority",
          size: 62,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "ROBOT?",
          font: "monument",
          size: 126,
          color: COLORS.lightCrimson,
          tracking: "0.10em",
          sceneFrameOffset: 24,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 60,
            intensity: 0.9,
            direction: "down",
            impactColor: COLORS.lightCrimson,
            emitParticles: true,
          },
        },
      ],
      spans2: [
        {
          text: "feels creepy.",
          font: "prestige",
          size: 82,
          color: COLORS.lightText,
          sceneFrameOffset: 108,
          emphasisTier: "anchor",
        },
      ],
    },
  },

  // S6 — SAFE RHYTHM: Gentle = feels safe / home (accent Sapphire, gold) | f1491 - f1872 (6.35s)
  {
    id: 6,
    slug: "safe_rhythm",
    startFrame: 1491,
    durationFrames: 381,
    luminance: "accent",
    transitionOut: "z_tumble",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 160, type: "tilt_kick", intensity: 0.45, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        {
          text: "keep it",
          font: "human",
          size: 74,
          color: LIFETHINGS_BRAND_THEME.accentSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "GENTLE.",
          font: "monument",
          size: 122,
          color: GOLD,
          tracking: "0.12em",
          sceneFrameOffset: 30,
          emphasisTier: "anchor",
        },
      ],
      spans2: [
        {
          text: "brain feels safe.",
          font: "prestige",
          size: 74,
          color: LIFETHINGS_BRAND_THEME.accentText,
          sceneFrameOffset: 148,
          emphasisTier: "anchor",
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 248,
        lines: {
          spans1: [
            {
              text: "familiar rhythm",
              font: "authority",
              size: 62,
              color: LIFETHINGS_BRAND_THEME.accentSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "HOME.",
              font: "monument",
              size: 144,
              color: GOLD,
              tracking: "0.16em",
              sceneFrameOffset: 76,
              emphasisTier: "peak",
              kinetic: "stretch",
              kineticConfig: {
                triggerFrameOffset: 102,
                intensity: 0.6,
                impactColor: GOLD,
              },
            },
          ],
        },
      },
    ],
  },

  // S7 — LOOP SEAL: Just like best friends (dark, resolution cyan) | f1872 - f2004 (2.20s)
  {
    id: 7,
    slug: "loop_seal",
    startFrame: 1872,
    durationFrames: 132,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 36,
    cameraMotion: "gentle_pullback",
    lines: {
      spans1: [
        {
          text: "just like",
          font: "human",
          size: 74,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "BEST FRIENDS.",
          font: "monument",
          size: 106,
          color: COLORS.darkResolutionCyan,
          tracking: "0.14em",
          sceneFrameOffset: 30,
          emphasisTier: "anchor",
        },
      ],
    },
  },
];
