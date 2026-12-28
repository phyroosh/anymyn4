import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { SCENES, SPACE_BRAND_THEME } from "./constants";
import {
  BallStringAnalogyHero,
  EightMinTwentyHero,
  GhostSunOrbitHero,
  GravitySameLimitHero,
  InstantBlackMythHero,
  LightsOutSnapHero,
  NinetyThreeMHero,
  SixtySevenKSealHero,
  StraightLineLaunchHero,
  SunVanishHookHero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  sun_vanish_hook: <SunVanishHookHero />,
  instant_black_myth: <InstantBlackMythHero />,
  ninety_three_m: <NinetyThreeMHero />,
  eight_min_twenty: <EightMinTwentyHero />,
  gravity_same_limit: <GravitySameLimitHero />,
  ball_string_analogy: <BallStringAnalogyHero />,
  ghost_sun_orbit: <GhostSunOrbitHero />,
  lights_out_snap: <LightsOutSnapHero />,
  straight_line_launch: <StraightLineLaunchHero />,
  sixty_seven_k_seal: <SixtySevenKSealHero />,
};

export const WhatIfPhysicsPart4Video: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#080808" }}>
    <Audio src={staticFile("audio/what-if-physics-part-4/master_audio.mp3")} volume={1} />
    {SCENES.map((scene) => (
      <Sequence key={scene.id} from={scene.startFrame} durationInFrames={scene.durationFrames} name={`${scene.id}_${scene.slug}`}>
        <UnifiedSceneRenderer scene={scene} brandTheme={SPACE_BRAND_THEME} fallbackHero={HERO_MAP[scene.slug]} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
