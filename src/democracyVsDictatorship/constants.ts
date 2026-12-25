import { COLORS, SceneMeta } from "../kit/scene/types";

export const DVD_FPS = 60;
export const DVD_DURATION_FRAMES = 1200; // Exact 20.00s @ 60 FPS
export const DVD_WIDTH = 1080;
export const DVD_HEIGHT = 1920;

/**
 * Exact frame-locked scene table aligned to real Whisper word timestamps (tempo 1.15x).
 * Luminance Pendulum: dark -> light -> dark -> accent -> light -> dark (zero consecutive repeats).
 *
 * Audio placement map (timeline_map.json):
 *  seg1: 0.14s - 3.96s  (f0008 - f0237) "Democracy versus dictatorship. One simple difference."
 *  seg2: 4.18s - 7.46s  (f0251 - f0447) "In a democracy, power belongs to the people. You vote."
 *  seg3: 7.68s - 10.42s (f0461 - f0625) "In a dictatorship, one ruler holds all the power."
 *  seg4: 10.64s - 13.09s (f0638 - f0786) "Democracies follow laws and share control."
 *  seg5: 13.31s - 16.61s (f0799 - f0997) "Dictators silence critics, and stay as long as they want."
 *  seg6: 16.83s - 19.99s (f1010 - f1199) "One is ruled by many. The other, by one."
 */
export const DVD_SCENES: SceneMeta[] = [
  // SCENE 1 — HOOK (dark, mint #22A06B) | f0000 - f0244 (4.07s)
  {
    id: 1,
    slug: "hook_vs",
    startFrame: 0,
    durationFrames: 244,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 76, type: "punch_in", intensity: 0.55, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        {
          text: "democracy",
          font: "prestige",
          size: 86,
          color: COLORS.darkMint,
          sceneFrameOffset: 0,
          emphasisTier: "anchor",
          underlineColor: COLORS.darkMint,
          underlineFrameOffset: 24,
        },
        {
          text: "vs",
          font: "human",
          size: 74,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 35,
          emphasisTier: "ambient",
        },
      ],
      spans2: [
        {
          text: "dictatorship.",
          font: "authority",
          size: 82,
          color: COLORS.darkText,
          sceneFrameOffset: 72,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 76,
            intensity: 0.9,
            direction: "down",
            impactColor: COLORS.darkText,
            emitParticles: true,
          },
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 140,
        lines: {
          spans1: [
            {
              text: "one simple",
              font: "human",
              size: 78,
              color: COLORS.darkSecondary,
              sceneFrameOffset: 0,
              emphasisTier: "ambient",
            },
          ],
          spans2: [
            {
              text: "DIFFERENCE.",
              font: "monument",
              size: 112,
              color: COLORS.darkMint,
              tracking: "0.14em",
              sceneFrameOffset: 36,
              emphasisTier: "peak",
              kinetic: "hinge_3d",
              kineticConfig: {
                triggerFrameOffset: 42,
                intensity: 0.8,
                impactColor: COLORS.darkMint,
              },
            },
          ],
        },
      },
    ],
  },

  // SCENE 2 — DEMOCRACY (light, mint #22A06B) | f0244 - f0454 (3.50s)
  {
    id: 2,
    slug: "democracy",
    startFrame: 244,
    durationFrames: 210,
    luminance: "light",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "pan_lr",
    cameraImpulses: [
      { frameOffset: 184, type: "punch_in", intensity: 0.65, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        {
          text: "in a",
          font: "human",
          size: 68,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "democracy,",
          font: "prestige",
          size: 86,
          color: COLORS.lightMint,
          sceneFrameOffset: 18,
          emphasisTier: "anchor",
          underlineColor: COLORS.lightMint,
          underlineFrameOffset: 38,
        },
      ],
      spans2: [
        {
          text: "the people",
          font: "authority",
          size: 78,
          color: COLORS.lightText,
          sceneFrameOffset: 68,
          emphasisTier: "anchor",
        },
        {
          text: "vote.",
          font: "prestige",
          size: 98,
          color: COLORS.lightMint,
          sceneFrameOffset: 166,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 174,
            intensity: 0.9,
            direction: "down",
            impactColor: COLORS.lightMint,
            emitParticles: true,
          },
        },
      ],
    },
  },

  // SCENE 3 — DICTATORSHIP (dark, crimson #D32F2F) | f0454 - f0632 (2.97s)
  {
    id: 3,
    slug: "dictatorship",
    startFrame: 454,
    durationFrames: 178,
    luminance: "dark",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 148, type: "impact_jolt", intensity: 0.72, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        {
          text: "in a",
          font: "human",
          size: 68,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "dictatorship,",
          font: "prestige",
          size: 80,
          color: COLORS.darkCrimson,
          sceneFrameOffset: 18,
          emphasisTier: "anchor",
        },
      ],
      spans2: [
        {
          text: "one ruler holds",
          font: "authority",
          size: 68,
          color: COLORS.darkText,
          sceneFrameOffset: 66,
          emphasisTier: "ambient",
        },
      ],
      spans3: [
        {
          text: "ALL POWER.",
          font: "monument",
          size: 118,
          color: COLORS.darkCrimson,
          tracking: "0.14em",
          sceneFrameOffset: 130,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 138,
            intensity: 1.0,
            direction: "down",
            impactColor: COLORS.darkCrimson,
            emitParticles: true,
          },
        },
      ],
    },
  },

  // SCENE 4 — LAWS & SHARED CONTROL (accent emerald #085B3A, warm glow #FFF0BD) | f0632 - f0792 (2.67s)
  {
    id: 4,
    slug: "laws_control",
    startFrame: 632,
    durationFrames: 160,
    luminance: "accent",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [
      { frameOffset: 112, type: "punch_in", intensity: 0.55, durationFrames: 18 },
    ],
    lines: {
      spans1: [
        {
          text: "democracies",
          font: "authority",
          size: 76,
          color: COLORS.accentText,
          sceneFrameOffset: 0,
          emphasisTier: "anchor",
        },
      ],
      spans2: [
        {
          text: "follow laws",
          font: "human",
          size: 78,
          color: COLORS.accentSecondary,
          sceneFrameOffset: 38,
          emphasisTier: "ambient",
        },
      ],
      spans3: [
        {
          text: "share control.",
          font: "prestige",
          size: 86,
          color: "#085B3A",
          highlightBoxColor: COLORS.darkMonitorGlow,
          highlightTextColor: "#085B3A",
          highlightFrameOffset: 102,
          sceneFrameOffset: 94,
          emphasisTier: "peak",
          kinetic: "stretch",
          kineticConfig: {
            triggerFrameOffset: 106,
            wordEndFrameOffset: 136,
            intensity: 0.65,
          },
        },
      ],
    },
  },

  // SCENE 5 — SILENCE CRITICS & NO LIMITS (light, crimson #D32F2F) | f0792 - f1004 (3.53s)
  {
    id: 5,
    slug: "silence_stay",
    startFrame: 792,
    durationFrames: 212,
    luminance: "light",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "float_rise",
    cameraImpulses: [
      { frameOffset: 54, type: "impact_jolt", intensity: 0.5, durationFrames: 12 },
    ],
    lines: {
      spans1: [
        {
          text: "dictators",
          font: "authority",
          size: 74,
          color: COLORS.lightText,
          sceneFrameOffset: 0,
          emphasisTier: "anchor",
        },
        {
          text: "silence",
          font: "prestige",
          size: 88,
          color: COLORS.lightCrimson,
          sceneFrameOffset: 30,
          emphasisTier: "peak",
          strikethroughColor: COLORS.lightCrimson,
          strikethroughFrameOffset: 56,
        },
      ],
      spans2: [
        {
          text: "critics",
          font: "human",
          size: 82,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 72,
          emphasisTier: "ambient",
        },
        {
          text: "& stay",
          font: "authority",
          size: 76,
          color: COLORS.lightText,
          sceneFrameOffset: 118,
          emphasisTier: "anchor",
        },
        {
          text: "forever.",
          font: "prestige",
          size: 86,
          color: COLORS.lightCrimson,
          sceneFrameOffset: 148,
          emphasisTier: "anchor",
          underlineColor: COLORS.lightCrimson,
          underlineFrameOffset: 164,
        },
      ],
    },
  },

  // SCENE 6 — RESOLUTION (dark, resolution cyan #38E1E5 + warm glow #FFF0BD) | f1004 - f1200 (3.27s)
  {
    id: 6,
    slug: "many_vs_one",
    startFrame: 1004,
    durationFrames: 196,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 45,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 160, type: "punch_in", intensity: 0.68, durationFrames: 22 },
    ],
    lines: {
      spans1: [
        {
          text: "ruled by",
          font: "authority",
          size: 70,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 0,
          emphasisTier: "ambient",
        },
        {
          text: "MANY.",
          font: "monument",
          size: 114,
          color: COLORS.darkResolutionCyan,
          tracking: "0.14em",
          sceneFrameOffset: 54,
          emphasisTier: "anchor",
          underlineColor: COLORS.darkResolutionCyan,
          underlineFrameOffset: 72,
        },
      ],
      spans2: [
        {
          text: "the other, by",
          font: "human",
          size: 74,
          color: COLORS.darkMonitorGlow,
          sceneFrameOffset: 108,
          emphasisTier: "ambient",
        },
      ],
      spans3: [
        {
          text: "ONE.",
          font: "monument",
          size: 148,
          color: COLORS.darkText,
          tracking: "0.18em",
          sceneFrameOffset: 148,
          emphasisTier: "peak",
          kinetic: "slam",
          kineticConfig: {
            triggerFrameOffset: 158,
            intensity: 0.9,
            direction: "center",
            impactColor: COLORS.darkResolutionCyan,
            emitParticles: true,
          },
        },
      ],
    },
  },
];
