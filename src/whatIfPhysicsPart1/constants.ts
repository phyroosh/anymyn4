import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 3390; // 56.50s @ 60 FPS (VO ends at 56.00s)
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

export const SPACETHINGS_BRAND_THEME: BrandTheme = {
  accentBg: "#5B21B6", // Deep Violet
  accentText: "#FFFFFF",
  accentSecondary: "#DDD6FE",
  accentVignette: "rgba(30, 8, 70, 0.52)",
};

export const VIOLET_GLOW = "#A78BFA";
export const VIOLET_DEEP = "#5B21B6";
export const VIOLET_LIGHT = "#DDD6FE";

/**
 * 10-scene timeline frame-locked directly to rescaled real Whisper timestamps
 * (videos/what-if-physics-part-1/audio/voiceover_alignment.json).
 *
 * Strict Luminance Pendulum (zero consecutive repeats):
 *   dark -> light -> dark -> accent -> dark -> light -> accent -> dark -> light -> dark
 */
export const SCENES: SceneMeta[] = [
  // S1 — HOOK: Still vs 1,037 MPH (dark, #A78BFA) | f0000 - f0458 (7.63s)
  {
    id: 1,
    slug: "hook_still",
    startFrame: 0,
    durationFrames: 458,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 322, type: "punch_in", intensity: 0.55, durationFrames: 16 },
      { frameOffset: 368, type: "impact_jolt", intensity: 0.65, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        {
          text: "feel totally",
          font: "authority",
          size: 62,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "still?",
          font: "prestige",
          size: 88,
          color: COLORS.darkText,
          sceneFrameOffset: 60,
          emphasisTier: "anchor",
          underlineColor: VIOLET_GLOW,
          underlineFrameOffset: 74,
        },
      ],
      spans2: [
        {
          text: "hit pause",
          font: "human",
          size: 74,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 172,
          emphasisTier: "ambient",
        },
        {
          text: "1 sec.",
          font: "monument",
          size: 102,
          color: COLORS.darkText,
          tracking: "0.08em",
          sceneFrameOffset: 222,
          emphasisTier: "anchor",
        },
      ],
      spans3: [
        {
          text: "1,037 MPH",
          font: "monument",
          size: 118,
          color: VIOLET_GLOW,
          tracking: "0.08em",
          sceneFrameOffset: 366,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 372,
            intensity: 0.95,
            direction: "down",
            impactColor: VIOLET_GLOW,
            emitParticles: true,
          },
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 170,
        lines: {
          spans1: [
            {
              text: "pause Earth",
              font: "authority",
              size: 66,
              color: COLORS.darkSecondary,
              sceneFrameOffset: 170,
              emphasisTier: "ambient",
            },
            {
              text: "1 sec.",
              font: "prestige",
              size: 88,
              color: COLORS.darkText,
              sceneFrameOffset: 220,
              emphasisTier: "anchor",
            },
          ],
          spans2: [
            {
              text: "fly east",
              font: "human",
              size: 78,
              color: VIOLET_LIGHT,
              sceneFrameOffset: 321,
              emphasisTier: "ambient",
            },
          ],
          spans3: [
            {
              text: "1,037 MPH",
              font: "monument",
              size: 116,
              color: VIOLET_GLOW,
              tracking: "0.08em",
              sceneFrameOffset: 366,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 372,
                intensity: 0.95,
                direction: "down",
                impactColor: VIOLET_GLOW,
                emitParticles: true,
              },
            },
          ],
        },
      },
    ],
  },

  // S2 — ANALOGY PT 1: Smooth Highway Bus (light, #5B21B6) | f0458 - f0789 (5.52s)
  {
    id: 2,
    slug: "smooth_bus",
    startFrame: 458,
    durationFrames: 331,
    luminance: "light",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "pan_lr",
    lines: {
      spans1: [
        {
          text: "picture a",
          font: "authority",
          size: 60,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "smooth",
          font: "prestige",
          size: 90,
          color: VIOLET_DEEP,
          sceneFrameOffset: 146,
          emphasisTier: "anchor",
          underlineColor: VIOLET_DEEP,
          underlineFrameOffset: 158,
        },
      ],
      spans2: [
        {
          text: "highway bus.",
          font: "monument",
          size: 98,
          color: COLORS.lightText,
          tracking: "0.06em",
          sceneFrameOffset: 164,
          emphasisTier: "anchor",
        },
      ],
      spans3: [
        {
          text: "calm roll.",
          font: "human",
          size: 74,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 248,
          emphasisTier: "ambient",
        },
      ],
    },
  },

  // S3 — ANALOGY PT 2: Driver Slams Brakes (dark, #D32F2F crimson tension) | f0789 - f1013 (3.73s)
  {
    id: 3,
    slug: "bus_brakes",
    startFrame: 789,
    durationFrames: 224,
    luminance: "dark",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 45, type: "shake", intensity: 0.85, durationFrames: 18 },
      { frameOffset: 81, type: "impact_jolt", intensity: 0.8, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        {
          text: "driver slams",
          font: "authority",
          size: 66,
          color: COLORS.darkText,
          sceneFrameOffset: 0,
          emphasisTier: "anchor",
        },
      ],
      spans2: [
        {
          text: "THE BRAKES.",
          font: "monument",
          size: 112,
          color: COLORS.darkCrimson,
          tracking: "0.07em",
          sceneFrameOffset: 44,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 80,
            intensity: 1.0,
            direction: "left",
            impactColor: COLORS.darkCrimson,
            emitParticles: true,
          },
        },
      ],
      spans3: [
        {
          text: "you lunge forward.",
          font: "human",
          size: 72,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 142,
          emphasisTier: "ambient",
        },
      ],
    },
  },

  // S4 — EARTH IS A GIANT BUS (accent #5B21B6) | f1013 - f1388 (6.25s)
  {
    id: 4,
    slug: "earth_bus",
    startFrame: 1013,
    durationFrames: 375,
    luminance: "accent",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [
      { frameOffset: 69, type: "punch_in", intensity: 0.5, durationFrames: 15 },
    ],
    lines: {
      spans1: [
        {
          text: "Earth is a",
          font: "authority",
          size: 62,
          color: VIOLET_LIGHT,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "GIANT BUS",
          font: "monument",
          size: 116,
          color: "#FFFFFF",
          tracking: "0.08em",
          sceneFrameOffset: 67,
          emphasisTier: "peak",
          kinetic: "hinge_3d",
          kineticConfig: {
            triggerFrameOffset: 73,
            intensity: 0.85,
          },
        },
      ],
      spans3: [
        {
          text: "spinning east",
          font: "prestige",
          size: 74,
          color: VIOLET_LIGHT,
          sceneFrameOffset: 108,
          emphasisTier: "anchor",
          underlineColor: "#FFFFFF",
          underlineFrameOffset: 138,
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 196,
        lines: {
          spans1: [
            {
              text: "at the equator",
              font: "authority",
              size: 60,
              color: VIOLET_LIGHT,
              sceneFrameOffset: 196,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "1,037 MPH",
              font: "monument",
              size: 118,
              color: "#FFFFFF",
              tracking: "0.08em",
              sceneFrameOffset: 292,
              emphasisTier: "peak",
              kinetic: "stretch",
              kineticConfig: {
                triggerFrameOffset: 295,
                wordEndFrameOffset: 348,
                intensity: 0.7,
              },
            },
          ],
        },
      },
    ],
  },

  // S5 — ROCK STOPS, AIR & OCEANS FLY (dark, #A78BFA) | f1388 - f1747 (5.98s)
  {
    id: 5,
    slug: "rock_stops",
    startFrame: 1388,
    durationFrames: 359,
    luminance: "dark",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "float_rise",
    cameraImpulses: [
      { frameOffset: 58, type: "impact_jolt", intensity: 0.75, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        {
          text: "rock stops.",
          font: "authority",
          size: 72,
          color: COLORS.darkCrimson,
          sceneFrameOffset: 0,
          emphasisTier: "anchor",
          strikethroughColor: COLORS.darkCrimson,
          strikethroughFrameOffset: 58,
        },
      ],
      spans2: [
        {
          text: "air & oceans",
          font: "prestige",
          size: 80,
          color: COLORS.darkText,
          sceneFrameOffset: 230,
          emphasisTier: "anchor",
        },
      ],
      spans3: [
        {
          text: "KEEP FLYING.",
          font: "monument",
          size: 102,
          color: VIOLET_GLOW,
          tracking: "0.08em",
          sceneFrameOffset: 276,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 290,
            intensity: 0.85,
            direction: "right",
            impactColor: VIOLET_GLOW,
            emitParticles: true,
          },
        },
      ],
    },
  },

  // S6 — JET RACE: Nearly 2x a Passenger Jet (light, #5B21B6) | f1747 - f1973 (3.77s)
  {
    id: 6,
    slug: "jet_race",
    startFrame: 1747,
    durationFrames: 226,
    luminance: "light",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "pan_rl",
    lines: {
      spans1: [
        {
          text: "nearly",
          font: "human",
          size: 72,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "1.8× faster",
          font: "prestige",
          size: 88,
          color: VIOLET_DEEP,
          sceneFrameOffset: 115,
          emphasisTier: "peak",
          highlightBoxColor: VIOLET_DEEP,
          highlightTextColor: "#FFFFFF",
          highlightFrameOffset: 120,
        },
      ],
      spans2: [
        {
          text: "PASSENGER JET",
          font: "monument",
          size: 92,
          color: COLORS.lightText,
          tracking: "0.06em",
          sceneFrameOffset: 176,
          emphasisTier: "anchor",
        },
      ],
    },
  },

  // S7 — 5 FOOTBALL FIELDS IN 1 SECOND (accent #5B21B6) | f1973 - f2175 (3.37s)
  {
    id: 7,
    slug: "five_fields",
    startFrame: 1973,
    durationFrames: 202,
    luminance: "accent",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 122, type: "punch_in", intensity: 0.6, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        {
          text: "in one second",
          font: "authority",
          size: 62,
          color: VIOLET_LIGHT,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "5 FIELDS",
          font: "monument",
          size: 126,
          color: "#FFFFFF",
          tracking: "0.08em",
          sceneFrameOffset: 120,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 124,
            intensity: 0.9,
            direction: "down",
            emitParticles: true,
          },
        },
      ],
      spans3: [
        {
          text: "1,526 feet east",
          font: "human",
          size: 68,
          color: VIOLET_LIGHT,
          sceneFrameOffset: 144,
          emphasisTier: "ambient",
        },
      ],
    },
  },

  // S8 — MONSTER WIND: Mach 1.36 (dark, #D32F2F / #A78BFA) | f2175 - f2380 (3.42s)
  {
    id: 8,
    slug: "monster_wind",
    startFrame: 2175,
    durationFrames: 205,
    luminance: "dark",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "pan_lr",
    cameraImpulses: [
      { frameOffset: 65, type: "shake", intensity: 0.65, durationFrames: 22 },
    ],
    lines: {
      spans1: [
        {
          text: "monster wind",
          font: "prestige",
          size: 86,
          color: COLORS.darkText,
          sceneFrameOffset: 0,
          emphasisTier: "anchor",
          underlineColor: VIOLET_GLOW,
          underlineFrameOffset: 64,
        },
      ],
      spans2: [
        {
          text: "BLASTS LOOSE",
          font: "monument",
          size: 100,
          color: VIOLET_GLOW,
          tracking: "0.07em",
          sceneFrameOffset: 116,
          emphasisTier: "peak",
          kinetic: "tremble",
          kineticConfig: {
            triggerFrameOffset: 118,
            intensity: 0.8,
          },
        },
      ],
      spans3: [
        {
          text: "Mach 1.36",
          font: "authority",
          size: 56,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 145,
          emphasisTier: "ambient",
        },
      ],
    },
  },

  // S9 — POLES PLOT TWIST (light, #5B21B6) | f2380 - f2871 (8.18s)
  {
    id: 9,
    slug: "poles_twist",
    startFrame: 2380,
    durationFrames: 491,
    luminance: "light",
    transitionOut: "z_tumble",
    transitionDuration: 12,
    cameraMotion: "gentle_pullback",
    lines: {
      spans1: [
        {
          text: "every spot?",
          font: "authority",
          size: 64,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "NOPE.",
          font: "monument",
          size: 104,
          color: VIOLET_DEEP,
          tracking: "0.08em",
          sceneFrameOffset: 168,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 170,
            intensity: 0.9,
            direction: "down",
            impactColor: VIOLET_DEEP,
          },
        },
      ],
      spans2: [
        {
          text: "at the poles:",
          font: "human",
          size: 72,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 212,
          emphasisTier: "ambient",
        },
      ],
      spans3: [
        {
          text: "0 MPH",
          font: "monument",
          size: 124,
          color: COLORS.lightMint,
          tracking: "0.08em",
          sceneFrameOffset: 305,
          emphasisTier: "anchor",
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 292,
        lines: {
          spans1: [
            {
              text: "at the poles",
              font: "authority",
              size: 62,
              color: COLORS.lightSecondary,
              sceneFrameOffset: 292,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "0 MPH",
              font: "monument",
              size: 128,
              color: COLORS.lightMint,
              tracking: "0.08em",
              sceneFrameOffset: 305,
              emphasisTier: "anchor",
            },
          ],
          spans3: [
            {
              text: "barely a tug.",
              font: "prestige",
              size: 76,
              color: COLORS.lightText,
              sceneFrameOffset: 430,
              emphasisTier: "ambient",
            },
          ],
        },
      },
    ],
  },

  // S10 — CLOSING ORBITAL INERTIA SEAL (dark, #38E1E5 + #A78BFA) | f2871 - f3390 (8.65s)
  {
    id: 10,
    slug: "inertia_seal",
    startFrame: 2871,
    durationFrames: 519,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 45,
    cameraMotion: "slow_push",
    lines: {
      spans1: [
        {
          text: "moving hides",
          font: "authority",
          size: 64,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "speed.",
          font: "prestige",
          size: 86,
          color: COLORS.darkText,
          sceneFrameOffset: 65,
          emphasisTier: "anchor",
        },
      ],
      spans2: [
        {
          text: "INERTIA",
          font: "monument",
          size: 122,
          color: COLORS.darkResolutionCyan,
          tracking: "0.14em",
          sceneFrameOffset: 398,
          emphasisTier: "peak",
          kinetic: "morph",
          kineticConfig: {
            triggerFrameOffset: 401,
            intensity: 0.75,
          },
        },
      ],
      spans3: [
        {
          text: "NEVER STOPS.",
          font: "monument",
          size: 88,
          color: VIOLET_GLOW,
          tracking: "0.18em",
          sceneFrameOffset: 418,
          emphasisTier: "anchor",
        },
      ],
    },
  },
];
