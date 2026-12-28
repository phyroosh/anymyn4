import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 2898; // 48.30s @ 60 FPS (VO ends at 47.16s + 1.14s tail)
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
  rose: "#FB7185",
  blush: "#FECDD3",
  goldSoft: "#FDE68A",
  butter: "#F59E0B",
  cream: "#FEF3C7",
} as const;

/**
 * Exact Whisper-locked scene table for Brand Pricing Tricks — Part 2:
 * "Why Movie Popcorn Costs 10x More Than Corn"
 *
 * Luminance Pendulum: dark -> light -> accent -> dark -> light -> accent -> dark -> light -> dark -> accent
 * Zero consecutive repeats. Zero blank frames at localFrame = 0.
 * All transitions sit cleanly inside measured Whisper breath pauses [▮].
 */
export const SCENES: SceneMeta[] = [
  // SCENE 1 — HOOK (dark, rose #FB7185) | f0000 - f0291 (4.85s)
  // "Why does a giant bucket of movie popcorn cost more than the ticket you just bought to watch the movie?"
  {
    id: 1,
    slug: "popcorn_vs_ticket",
    startFrame: 0,
    durationFrames: 291,
    luminance: "dark",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 96, type: "punch_in", intensity: 0.42, durationFrames: 14 },
      { frameOffset: 148, type: "impact_jolt", intensity: 0.72, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        {
          text: "popcorn",
          font: "prestige",
          size: 108,
          color: COLORS.darkText,
          sceneFrameOffset: 0,
          emphasisTier: "anchor",
        },
        {
          text: "costs",
          font: "human",
          size: 84,
          color: BIZ_COLORS.blush,
          sceneFrameOffset: 118,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "MORE",
          font: "monument",
          size: 132,
          color: BIZ_COLORS.rose,
          tracking: "0.08em",
          sceneFrameOffset: 144,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 148,
            intensity: 0.95,
            direction: "down",
            impactColor: BIZ_COLORS.rose,
            emitParticles: true,
          },
        },
        {
          text: "than the ticket?",
          font: "authority",
          size: 62,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 170,
          emphasisTier: "ambient",
        },
      ],
    },
  },

  // SCENE 2 — CORN MARKUP (light, burgundy #881337) | f0291 - f0644 (5.88s)
  // "Honestly, the corn inside costs less than a buck, yet theaters sell it for around ten times that."
  {
    id: 2,
    slug: "corn_markup",
    startFrame: 291,
    durationFrames: 353,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [
      { frameOffset: 274, type: "impact_jolt", intensity: 0.78, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        {
          text: "corn inside:",
          font: "authority",
          size: 72,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "< $1",
          font: "monument",
          size: 126,
          color: COLORS.lightText,
          tracking: "0.06em",
          sceneFrameOffset: 112,
          emphasisTier: "anchor",
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 185,
        lines: {
          spans1: [
            {
              text: "sold for",
              font: "human",
              size: 84,
              color: COLORS.lightSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "10×",
              font: "monument",
              size: 146,
              color: BIZ_COLORS.burgundy,
              tracking: "0.05em",
              sceneFrameOffset: 82,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 89,
                intensity: 1.0,
                direction: "center",
                impactColor: BIZ_COLORS.burgundy,
                emitParticles: true,
              },
            },
            {
              text: "that.",
              font: "prestige",
              size: 102,
              color: COLORS.lightText,
              sceneFrameOffset: 108,
              emphasisTier: "anchor",
            },
          ],
        },
      },
    ],
  },

  // SCENE 3 — TWO REGISTERS PIVOT (accent Burgundy #881337) | f0644 - f0908 (4.40s)
  // "That feels backwards until you picture two cash registers at the front desk."
  {
    id: 3,
    slug: "two_registers",
    startFrame: 644,
    durationFrames: 264,
    luminance: "accent",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "pan_lr",
    cameraImpulses: [
      { frameOffset: 132, type: "punch_in", intensity: 0.62, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        {
          text: "picture",
          font: "human",
          size: 82,
          color: BIZ_COLORS.blush,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "TWO",
          font: "monument",
          size: 128,
          color: "#FFFFFF",
          tracking: "0.08em",
          underlineColor: BIZ_COLORS.goldSoft,
          underlineFrameOffset: 136,
          sceneFrameOffset: 128,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 132,
            intensity: 0.9,
            direction: "down",
            impactColor: BIZ_COLORS.goldSoft,
          },
        },
      ],
      spans2: [
        {
          text: "cash registers.",
          font: "prestige",
          size: 98,
          color: "#FFFFFF",
          sceneFrameOffset: 152,
          emphasisTier: "anchor",
        },
      ],
    },
  },

  // SCENE 4 — REGISTER 1: HOLLYWOOD (dark, rose #FB7185) | f0908 - f1280 (6.20s)
  // "Register one sells your movie ticket. Almost half of every dollar goes straight back to Hollywood studios far away."
  {
    id: 4,
    slug: "register_hollywood",
    startFrame: 908,
    durationFrames: 372,
    luminance: "dark",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 160, type: "impact_jolt", intensity: 0.72, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        {
          text: "REGISTER 1",
          font: "monument",
          size: 86,
          color: BIZ_COLORS.rose,
          tracking: "0.14em",
          sceneFrameOffset: 0,
          emphasisTier: "anchor",
        },
      ],
      spans2: [
        {
          text: "your movie ticket.",
          font: "prestige",
          size: 90,
          color: COLORS.darkText,
          sceneFrameOffset: 62,
          emphasisTier: "ambient",
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 136,
        lines: {
          spans1: [
            {
              text: "almost",
              font: "human",
              size: 80,
              color: COLORS.darkSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
            {
              text: "HALF",
              font: "monument",
              size: 134,
              color: BIZ_COLORS.rose,
              tracking: "0.08em",
              sceneFrameOffset: 18,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 24,
                intensity: 0.95,
                direction: "down",
                impactColor: BIZ_COLORS.rose,
                emitParticles: true,
              },
            },
          ],
          spans2: [
            {
              text: "leaves to",
              font: "authority",
              size: 62,
              color: COLORS.darkSecondary,
              sceneFrameOffset: 98,
              emphasisTier: "ambient",
            },
            {
              text: "Hollywood.",
              font: "prestige",
              size: 92,
              color: COLORS.darkText,
              sceneFrameOffset: 146,
              emphasisTier: "anchor",
            },
          ],
        },
      },
    ],
  },

  // SCENE 5 — OPENING WEEKENDS (light, burgundy #881337) | f1280 - f1425 (2.42s)
  // "On opening weekends, they can grab even more."
  {
    id: 5,
    slug: "opening_weekend",
    startFrame: 1280,
    durationFrames: 145,
    luminance: "light",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "float_rise",
    cameraImpulses: [
      { frameOffset: 96, type: "punch_in", intensity: 0.55, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        {
          text: "opening weekends:",
          font: "authority",
          size: 66,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "even",
          font: "human",
          size: 86,
          color: COLORS.lightText,
          sceneFrameOffset: 76,
          emphasisTier: "ambient",
        },
        {
          text: "MORE.",
          font: "monument",
          size: 130,
          color: BIZ_COLORS.burgundy,
          tracking: "0.08em",
          sceneFrameOffset: 92,
          emphasisTier: "peak",
          kinetic: "stretch",
          kineticConfig: {
            triggerFrameOffset: 96,
            durationFrames: 26,
            intensity: 0.85,
            impactColor: BIZ_COLORS.burgundy,
          },
        },
      ],
    },
  },

  // SCENE 6 — REGISTER 2: SNACKS (accent Burgundy #881337) | f1425 - f1670 (4.08s)
  // "Register two sells warm buttered popcorn and giant sodas."
  {
    id: 6,
    slug: "register_snacks",
    startFrame: 1425,
    durationFrames: 245,
    luminance: "accent",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "pan_rl",
    cameraImpulses: [
      { frameOffset: 45, type: "punch_in", intensity: 0.58, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        {
          text: "REGISTER",
          font: "monument",
          size: 82,
          color: BIZ_COLORS.blush,
          tracking: "0.14em",
          sceneFrameOffset: 0,
          emphasisTier: "anchor",
        },
        {
          text: "2",
          font: "monument",
          size: 122,
          color: "#FFFFFF",
          tracking: "0.04em",
          sceneFrameOffset: 38,
          emphasisTier: "peak",
          kinetic: "type_strike",
          kineticConfig: {
            triggerFrameOffset: 45,
            intensity: 0.88,
            impactColor: BIZ_COLORS.goldSoft,
          },
        },
      ],
      spans2: [
        {
          text: "popcorn",
          font: "prestige",
          size: 104,
          color: "#FFFFFF",
          sceneFrameOffset: 132,
          emphasisTier: "anchor",
        },
        {
          text: "& soda.",
          font: "human",
          size: 88,
          color: BIZ_COLORS.goldSoft,
          sceneFrameOffset: 168,
          emphasisTier: "ambient",
        },
      ],
    },
  },

  // SCENE 7 — EIGHTY CENTS STAYS (dark, rose #FB7185) | f1670 - f1941 (4.52s)
  // "Out of every dollar you spend there, about 80 cents stays right inside the theater."
  {
    id: 7,
    slug: "eighty_cents",
    startFrame: 1670,
    durationFrames: 271,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 131, type: "shake", intensity: 0.65, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        {
          text: "per $1 spent:",
          font: "authority",
          size: 68,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "80¢",
          font: "monument",
          size: 152,
          color: BIZ_COLORS.rose,
          tracking: "0.05em",
          sceneFrameOffset: 124,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 131,
            intensity: 1.0,
            direction: "center",
            impactColor: BIZ_COLORS.rose,
            emitParticles: true,
          },
        },
      ],
      spans3: [
        {
          text: "stays inside.",
          font: "prestige",
          size: 92,
          color: COLORS.darkText,
          sceneFrameOffset: 170,
          emphasisTier: "anchor",
        },
      ],
    },
  },

  // SCENE 8 — PAYS THE LIGHTS (light, burgundy #881337) | f1941 - f2375 (7.23s)
  // "That's the real business. The ticket pulls you through the door, the popcorn pays the rent, the big screen, and the glowing lights."
  {
    id: 8,
    slug: "pays_the_lights",
    startFrame: 1941,
    durationFrames: 434,
    luminance: "light",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "pan_lr",
    cameraImpulses: [
      { frameOffset: 386, type: "punch_in", intensity: 0.64, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        {
          text: "the real",
          font: "human",
          size: 82,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "BUSINESS.",
          font: "monument",
          size: 118,
          color: BIZ_COLORS.burgundy,
          tracking: "0.09em",
          sceneFrameOffset: 42,
          emphasisTier: "anchor",
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 110,
        lines: {
          spans1: [
            {
              text: "ticket",
              font: "prestige",
              size: 104,
              color: COLORS.lightText,
              sceneFrameOffset: 0,
              emphasisTier: "anchor",
            },
          ],
          spans2: [
            {
              text: "pulls you in.",
              font: "human",
              size: 86,
              color: COLORS.lightSecondary,
              sceneFrameOffset: 38,
              emphasisTier: "ambient",
            },
          ],
        },
      },
      {
        startFrameOffset: 214,
        lines: {
          spans1: [
            {
              text: "popcorn pays",
              font: "authority",
              size: 70,
              color: COLORS.lightSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "the",
              font: "human",
              size: 80,
              color: COLORS.lightText,
              sceneFrameOffset: 146,
              emphasisTier: "ambient",
            },
            {
              text: "LIGHTS.",
              font: "monument",
              size: 130,
              color: "#FFFFFF",
              highlightBoxColor: BIZ_COLORS.burgundy,
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 168,
              tracking: "0.08em",
              sceneFrameOffset: 166,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 172,
                intensity: 0.92,
                direction: "up",
                impactColor: BIZ_COLORS.burgundy,
                emitParticles: true,
              },
            },
          ],
        },
      },
    ],
  },

  // SCENE 9 — NOT SNACK SHOPS (dark, rose #FB7185) | f2375 - f2578 (3.38s)
  // "Movie theaters aren't snack shops pretending to show films."
  {
    id: 9,
    slug: "not_snack_shops",
    startFrame: 2375,
    durationFrames: 203,
    luminance: "dark",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [
      { frameOffset: 54, type: "impact_jolt", intensity: 0.65, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        {
          text: "theaters",
          font: "authority",
          size: 74,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "AREN'T",
          font: "monument",
          size: 118,
          color: BIZ_COLORS.rose,
          tracking: "0.08em",
          sceneFrameOffset: 48,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 54,
            intensity: 0.9,
            direction: "down",
            impactColor: BIZ_COLORS.rose,
          },
        },
      ],
      spans2: [
        {
          text: "snack shops.",
          font: "prestige",
          size: 100,
          color: COLORS.darkText,
          sceneFrameOffset: 74,
          emphasisTier: "anchor",
        },
      ],
    },
  },

  // SCENE 10 — MARQUEE LOOP SEAL (accent Burgundy #881337) | f2578 - f2898 (5.33s)
  // "They share the movie to fill the seats so every crunchy scoop keeps the doors open."
  {
    id: 10,
    slug: "marquee_seal",
    startFrame: 2578,
    durationFrames: 320,
    luminance: "accent",
    transitionOut: "resolving_fade",
    transitionDuration: 42,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [
      { frameOffset: 234, type: "punch_in", intensity: 0.56, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        {
          text: "every scoop",
          font: "human",
          size: 86,
          color: BIZ_COLORS.blush,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "fills the seats.",
          font: "prestige",
          size: 88,
          color: "#FFFFFF",
          sceneFrameOffset: 48,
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
              text: "keeps the doors",
              font: "prestige",
              size: 82,
              color: BIZ_COLORS.blush,
              sceneFrameOffset: 0,
              emphasisTier: "anchor",
            },
          ],
          spans2: [
            {
              text: "OPEN.",
              font: "monument",
              size: 138,
              color: "#FFFFFF",
              tracking: "0.14em",
              underlineColor: BIZ_COLORS.goldSoft,
              underlineFrameOffset: 76,
              sceneFrameOffset: 64,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 72,
                intensity: 0.88,
                direction: "center",
                impactColor: BIZ_COLORS.goldSoft,
              },
            },
          ],
        },
      },
    ],
  },
];
