import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_FPS = 60;
export const VIDEO_DURATION_FRAMES = 1890; // 31.50s @ 60 FPS (VO = 30.90s + 0.60s tail)
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

export const TECH_BRAND_THEME: BrandTheme = {
  accentBg: "#102A6B",
  accentText: "#FFFFFF",
  accentSecondary: "#BAE6FD",
  accentVignette: "#071436",
};

export const TECH_ACCENT = {
  navy: "#102A6B",
  deepNavy: "#071436",
  cyan: "#00E5FF",
  ice: "#BAE6FD",
  crimson: "#D32F2F",
} as const;

export const SCENES: SceneMeta[] = [
  {
    id: 1,
    slug: "wifi_bars_hook",
    startFrame: 0,
    durationFrames: 312,
    luminance: "dark",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 97, type: "punch_in", intensity: 0.55, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "full Wi-Fi bars", font: "human", size: 78, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "NOT FAST.", font: "monument", size: 122, color: TECH_ACCENT.cyan, tracking: "0.06em", sceneFrameOffset: 62, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 66, intensity: 0.88, direction: "down", impactColor: TECH_ACCENT.cyan, emitParticles: true } }],
    },
    subBeats: [
      {
        startFrameOffset: 162,
        lines: {
          spans1: [{ text: "your phone hears", font: "prestige", size: 80, color: COLORS.darkText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
          spans2: [{ text: "THE ROUTER.", font: "monument", size: 112, color: TECH_ACCENT.cyan, tracking: "0.06em", sceneFrameOffset: 64, emphasisTier: "peak" }],
        },
      },
    ],
  },
  {
    id: 2,
    slug: "unplugged_router",
    startFrame: 312,
    durationFrames: 280,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [{ frameOffset: 199, type: "impact_jolt", intensity: 0.58, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "unplug the cable", font: "human", size: 76, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "NO INTERNET.", font: "monument", size: 112, color: TECH_ACCENT.navy, tracking: "0.05em", sceneFrameOffset: 49, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 135,
        lines: {
          spans1: [{ text: "screen still shows", font: "human", size: 74, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
          spans2: [{ text: "5 FULL BARS.", font: "monument", size: 118, color: TECH_ACCENT.navy, tracking: "0.06em", sceneFrameOffset: 64, emphasisTier: "peak", underlineColor: TECH_ACCENT.navy, underlineFrameOffset: 74 }],
        },
      },
    ],
  },
  {
    id: 3,
    slug: "walkie_highway",
    startFrame: 592,
    durationFrames: 154,
    luminance: "dark",
    transitionOut: "floor_dive",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 117, type: "punch_in", intensity: 0.52, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "a walkie-talkie", font: "prestige", size: 80, color: COLORS.darkText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
      spans2: [{ text: "+ HIGHWAY.", font: "monument", size: 116, color: TECH_ACCENT.cyan, tracking: "0.06em", sceneFrameOffset: 94, emphasisTier: "peak" }],
    },
  },
  {
    id: 4,
    slug: "room_loudness",
    startFrame: 746,
    durationFrames: 252,
    luminance: "accent",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "static",
    cameraImpulses: [{ frameOffset: 78, type: "impact_jolt", intensity: 0.62, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "bars only check", font: "human", size: 74, color: TECH_ACCENT.ice, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "HOW LOUD", font: "monument", size: 132, color: TECH_ACCENT.deepNavy, highlightBoxColor: TECH_ACCENT.cyan, highlightTextColor: TECH_ACCENT.deepNavy, highlightFrameOffset: 78, sceneFrameOffset: 76, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 80, intensity: 0.9, direction: "center", impactColor: TECH_ACCENT.cyan } }],
      spans3: [{ text: "inside your room.", font: "prestige", size: 74, color: "#FFFFFF", sceneFrameOffset: 168, emphasisTier: "anchor" }],
    },
  },
  {
    id: 5,
    slug: "traffic_jam",
    startFrame: 998,
    durationFrames: 134,
    luminance: "light",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "pan_lr",
    cameraImpulses: [{ frameOffset: 54, type: "punch_in", intensity: 0.56, durationFrames: 14 }],
    lines: {
      spans1: [{ text: "can't see the", font: "human", size: 76, color: COLORS.lightSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "TRAFFIC JAM.", font: "monument", size: 112, color: TECH_ACCENT.crimson, tracking: "0.06em", sceneFrameOffset: 42, emphasisTier: "peak" }],
    },
  },
  {
    id: 6,
    slug: "twenty_five_phones",
    startFrame: 1132,
    durationFrames: 368,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 259, type: "impact_jolt", intensity: 0.66, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "25 phones on", font: "authority", size: 74, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "1 SMALL LINE.", font: "monument", size: 112, color: COLORS.darkText, tracking: "0.06em", sceneFrameOffset: 66, emphasisTier: "peak" }],
    },
    subBeats: [
      {
        startFrameOffset: 185,
        lines: {
          spans1: [{ text: "one page stalls", font: "human", size: 76, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
          spans2: [{ text: "25x SLOWER.", font: "monument", size: 122, color: TECH_ACCENT.crimson, tracking: "0.06em", sceneFrameOffset: 74, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 76, intensity: 0.92, direction: "center", impactColor: TECH_ACCENT.crimson, emitParticles: true } }],
        },
      },
    ],
  },
  {
    id: 7,
    slug: "nothing_loads",
    startFrame: 1500,
    durationFrames: 162,
    luminance: "light",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "pan_rl",
    cameraImpulses: [{ frameOffset: 107, type: "punch_in", intensity: 0.5, durationFrames: 12 }],
    lines: {
      spans1: [{ text: "bars are full,", font: "prestige", size: 80, color: COLORS.lightText, sceneFrameOffset: 0, emphasisTier: "anchor" }],
      spans2: [{ text: "STILL FROZEN.", font: "monument", size: 108, color: TECH_ACCENT.navy, tracking: "0.05em", sceneFrameOffset: 77, emphasisTier: "peak" }],
    },
  },
  {
    id: 8,
    slug: "road_jammed_seal",
    startFrame: 1662,
    durationFrames: 228,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 32,
    cameraMotion: "slow_push",
    cameraImpulses: [{ frameOffset: 162, type: "impact_jolt", intensity: 0.6, durationFrames: 16 }],
    lines: {
      spans1: [{ text: "don't blame your room.", font: "human", size: 70, color: COLORS.darkSecondary, sceneFrameOffset: 0, emphasisTier: "ambient" }],
      spans2: [{ text: "ROAD JAMMED.", font: "monument", size: 118, color: TECH_ACCENT.cyan, tracking: "0.06em", sceneFrameOffset: 152, emphasisTier: "peak", kinetic: "slam", kineticConfig: { triggerFrameOffset: 156, intensity: 0.88, direction: "center", impactColor: TECH_ACCENT.cyan, emitParticles: true } }],
    },
  },
];
