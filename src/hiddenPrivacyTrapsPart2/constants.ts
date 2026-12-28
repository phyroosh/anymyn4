import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 2850; // 47.50s @ 60 FPS (VO speech ends at 46.38s + 1.12s tail)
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
 * 10-scene frame-locked timeline aligned directly to Whisper word timestamps
 * (videos/hidden-privacy-traps-part-2/audio/voiceover_alignment.json).
 *
 * Luminance Pendulum (zero consecutive repeats):
 *   dark -> light -> accent -> light -> dark -> light -> dark -> accent -> light -> dark
 *
 * Every transition sits cleanly inside a detected breath pause (>=420ms).
 * Zero blank frames at localFrame = 0.
 */
export const SCENES: SceneMeta[] = [
  // S1 — HOOK (dark, crimson #D32F2F) | f0000 - f0364 (6.07s)
  // "Think opening a private browser window makes you invisible online? It only hides you from one person. You."
  {
    id: 1,
    slug: "hook_private_window",
    startFrame: 0,
    durationFrames: 364,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 323, type: "impact_jolt", intensity: 0.72, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        {
          text: "private",
          font: "authority",
          size: 72,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "window",
          font: "prestige",
          size: 92,
          color: INDIGO_BRIGHT,
          sceneFrameOffset: 54,
          emphasisTier: "anchor",
          underlineColor: INDIGO_BRIGHT,
          underlineFrameOffset: 76,
        },
      ],
      spans2: [
        {
          text: "invisible",
          font: "human",
          size: 78,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 118,
          emphasisTier: "ambient",
        },
        {
          text: "online?",
          font: "authority",
          size: 80,
          color: COLORS.darkText,
          sceneFrameOffset: 142,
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
              text: "only hides you from",
              font: "authority",
              size: 56,
              color: COLORS.darkSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "one person:",
              font: "human",
              size: 74,
              color: COLORS.darkText,
              sceneFrameOffset: 56,
              emphasisTier: "ambient",
            },
            {
              text: "YOU.",
              font: "monument",
              size: 138,
              color: COLORS.darkCrimson,
              tracking: "0.12em",
              sceneFrameOffset: 112,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 115,
                intensity: 0.92,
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

  // S2 — ANALOGY: BEDROOM & STREET BLINDS (light, indigo #3730A3) | f0364 - f0732 (6.13s)
  // "Here's the trick. You wipe every mark off your room floor. Then you leave the blinds wide open to the street."
  {
    id: 2,
    slug: "bedroom_footprints",
    startFrame: 364,
    durationFrames: 368,
    luminance: "light",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "pan_lr",
    cameraImpulses: [
      { frameOffset: 284, type: "punch_in", intensity: 0.56, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        {
          text: "wipe your",
          font: "authority",
          size: 62,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "room floor.",
          font: "prestige",
          size: 88,
          color: INDIGO,
          sceneFrameOffset: 92,
          emphasisTier: "anchor",
          underlineColor: INDIGO,
          underlineFrameOffset: 112,
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 218,
        lines: {
          spans1: [
            {
              text: "leave the blinds",
              font: "human",
              size: 72,
              color: COLORS.lightSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "WIDE OPEN.",
              font: "monument",
              size: 118,
              color: INDIGO,
              tracking: "0.08em",
              sceneFrameOffset: 62,
              emphasisTier: "peak",
              kinetic: "stretch",
              kineticConfig: {
                triggerFrameOffset: 66,
                wordEndFrameOffset: 100,
                intensity: 0.82,
                impactColor: INDIGO,
              },
            },
          ],
        },
      },
    ],
  },

  // S3 — REVEAL NAME (accent Indigo #3730A3) | f0732 - f0851 (1.98s)
  // "That's incognito mode."
  {
    id: 3,
    slug: "incognito_label",
    startFrame: 732,
    durationFrames: 119,
    luminance: "accent",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 50, type: "punch_in", intensity: 0.65, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        {
          text: "that's",
          font: "human",
          size: 78,
          color: INDIGO_SOFT,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "INCOGNITO",
          font: "monument",
          size: 126,
          color: "#FFFFFF",
          tracking: "0.09em",
          sceneFrameOffset: 46,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 50,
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
          color: INDIGO_SOFT,
          sceneFrameOffset: 76,
          emphasisTier: "anchor",
        },
      ],
    },
  },

  // S4 — HONEST CREDIT: LOCAL CLEANUP (light, mint #22A06B) | f0851 - f1280 (7.15s)
  // "Close the tab, and your phone or laptop drops your history, cookies, and saved logins. Great when you share a screen with family."
  {
    id: 4,
    slug: "local_cleanup",
    startFrame: 851,
    durationFrames: 429,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "float_rise",
    cameraImpulses: [
      { frameOffset: 128, type: "punch_in", intensity: 0.5, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        {
          text: "close the tab:",
          font: "authority",
          size: 64,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "DROPS IT.",
          font: "monument",
          size: 124,
          color: COLORS.lightMint,
          tracking: "0.08em",
          sceneFrameOffset: 124,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 128,
            intensity: 0.85,
            direction: "down",
            impactColor: COLORS.lightMint,
            emitParticles: true,
          },
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 298,
        lines: {
          spans1: [
            {
              text: "great on a",
              font: "human",
              size: 72,
              color: COLORS.lightSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "shared screen.",
              font: "prestige",
              size: 92,
              color: COLORS.lightMint,
              sceneFrameOffset: 54,
              emphasisTier: "anchor",
              underlineColor: COLORS.lightMint,
              underlineFrameOffset: 76,
            },
          ],
        },
      },
    ],
  },

  // S5 — TENSION PIVOT: THREE WATCHERS (dark, crimson #D32F2F) | f1280 - f1618 (5.63s)
  // "Outside your room, nothing goes away. Three watchers still see right through the glass."
  {
    id: 5,
    slug: "outside_visible",
    startFrame: 1280,
    durationFrames: 338,
    luminance: "dark",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 190, type: "shake", intensity: 0.62, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        {
          text: "outside your room?",
          font: "authority",
          size: 58,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "nothing",
          font: "prestige",
          size: 90,
          color: COLORS.darkText,
          sceneFrameOffset: 104,
          emphasisTier: "anchor",
        },
        {
          text: "disappears.",
          font: "human",
          size: 76,
          color: COLORS.darkCrimson,
          sceneFrameOffset: 124,
          emphasisTier: "anchor",
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 184,
        lines: {
          spans1: [
            {
              text: "3 WATCHERS",
              font: "monument",
              size: 128,
              color: COLORS.darkCrimson,
              tracking: "0.09em",
              sceneFrameOffset: 0,
              emphasisTier: "peak",
              kinetic: "slam",
              kineticConfig: {
                triggerFrameOffset: 6,
                intensity: 0.92,
                direction: "center",
                impactColor: COLORS.darkCrimson,
                emitParticles: true,
              },
            },
          ],
          spans2: [
            {
              text: "see right through.",
              font: "human",
              size: 74,
              color: COLORS.darkText,
              sceneFrameOffset: 48,
              emphasisTier: "ambient",
            },
          ],
        },
      },
    ],
  },

  // S6 — WATCHER 1: WEBSITES (light, indigo #3730A3) | f1618 - f1846 (3.80s)
  // "One: sites you visit still know it's you, if you sign in."
  {
    id: 6,
    slug: "watcher_websites",
    startFrame: 1618,
    durationFrames: 228,
    luminance: "light",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "pan_lr",
    cameraImpulses: [
      { frameOffset: 40, type: "punch_in", intensity: 0.55, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        {
          text: "watcher 01:",
          font: "authority",
          size: 58,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "WEBSITES",
          font: "monument",
          size: 126,
          color: INDIGO,
          tracking: "0.09em",
          sceneFrameOffset: 36,
          emphasisTier: "peak",
          kinetic: "type_strike",
          kineticConfig: {
            triggerFrameOffset: 40,
            intensity: 0.85,
            impactColor: INDIGO,
          },
        },
        {
          text: "know you.",
          font: "prestige",
          size: 84,
          color: COLORS.lightText,
          sceneFrameOffset: 138,
          emphasisTier: "anchor",
        },
      ],
    },
  },

  // S7 — WATCHER 2: SCHOOL / WORK WI-FI (dark, cyan #00E5FF) | f1846 - f2098 (4.20s)
  // "Two: school or work Wi-Fi can log each site you load."
  {
    id: 7,
    slug: "watcher_wifi",
    startFrame: 1846,
    durationFrames: 252,
    luminance: "dark",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [
      { frameOffset: 110, type: "impact_jolt", intensity: 0.58, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        {
          text: "watcher 02:",
          font: "authority",
          size: 58,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "school or work",
          font: "human",
          size: 72,
          color: COLORS.darkText,
          sceneFrameOffset: 68,
          emphasisTier: "ambient",
        },
        {
          text: "WI-FI.",
          font: "monument",
          size: 130,
          color: COLORS.darkCyan,
          tracking: "0.10em",
          sceneFrameOffset: 106,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 110,
            intensity: 0.88,
            direction: "down",
            impactColor: COLORS.darkCyan,
            emitParticles: true,
          },
        },
      ],
    },
  },

  // S8 — WATCHER 3: INTERNET PROVIDER (accent Indigo #3730A3) | f2098 - f2310 (3.53s)
  // "Three: your internet provider still sees your trips, too."
  {
    id: 8,
    slug: "watcher_isp",
    startFrame: 2098,
    durationFrames: 212,
    luminance: "accent",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 90, type: "punch_in", intensity: 0.65, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        {
          text: "watcher 03:",
          font: "authority",
          size: 58,
          color: INDIGO_SOFT,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "internet",
          font: "human",
          size: 76,
          color: INDIGO_SOFT,
          sceneFrameOffset: 72,
          emphasisTier: "ambient",
        },
        {
          text: "PROVIDER.",
          font: "monument",
          size: 118,
          color: "#FFFFFF",
          tracking: "0.08em",
          sceneFrameOffset: 86,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 90,
            intensity: 0.9,
            direction: "center",
            impactColor: "#FFFFFF",
            emitParticles: true,
          },
        },
      ],
    },
  },

  // S9 — HONEST CHECKLIST: LOCAL DEVICE ONLY (light, indigo #3730A3) | f2310 - f2534 (3.73s)
  // "That little hat-and-glasses icon only wipes your own device."
  {
    id: 9,
    slug: "honest_checklist",
    startFrame: 2310,
    durationFrames: 224,
    luminance: "light",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "float_rise",
    cameraImpulses: [
      { frameOffset: 175, type: "punch_in", intensity: 0.55, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        {
          text: "only wipes",
          font: "authority",
          size: 68,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "your own",
          font: "human",
          size: 80,
          color: COLORS.lightText,
          sceneFrameOffset: 148,
          emphasisTier: "ambient",
        },
        {
          text: "DEVICE.",
          font: "monument",
          size: 126,
          color: INDIGO,
          tracking: "0.09em",
          sceneFrameOffset: 172,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 176,
            intensity: 0.88,
            direction: "up",
            impactColor: INDIGO,
            emitParticles: true,
          },
        },
      ],
    },
  },

  // S10 — LOOP CLOSE: WHICH SIDE OF THE GLASS (dark, resolution cyan #38E1E5) | f2534 - f2850 (5.27s)
  // "So next time you tap private mode, check which side of the glass it hides."
  {
    id: 10,
    slug: "window_loop_close",
    startFrame: 2534,
    durationFrames: 316,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 40,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [
      { frameOffset: 206, type: "punch_in", intensity: 0.62, durationFrames: 20 },
    ],
    lines: {
      spans1: [
        {
          text: "CHECK WHICH SIDE",
          font: "monument",
          size: 84,
          color: COLORS.darkSecondary,
          tracking: "0.14em",
          sceneFrameOffset: 0,
          emphasisTier: "anchor",
        },
      ],
      spans2: [
        {
          text: "of the",
          font: "human",
          size: 82,
          color: COLORS.darkText,
          sceneFrameOffset: 178,
          emphasisTier: "ambient",
        },
        {
          text: "GLASS.",
          font: "monument",
          size: 136,
          color: "#38E1E5",
          tracking: "0.10em",
          sceneFrameOffset: 202,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 206,
            intensity: 0.88,
            direction: "center",
            impactColor: "#38E1E5",
            emitParticles: true,
          },
        },
      ],
    },
  },
];
