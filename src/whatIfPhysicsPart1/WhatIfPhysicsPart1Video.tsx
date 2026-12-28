import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { SCENES, SPACETHINGS_BRAND_THEME } from "./constants";
import {
  BusBrakesHero,
  EarthBusHero,
  FiveFieldsHero,
  HookGlobeHero,
  InertiaSealHero,
  JetRaceHero,
  MonsterWindHero,
  PolesTwistHero,
  RockStopsHero,
  SmoothBusHero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  hook_still: <HookGlobeHero />,
  smooth_bus: <SmoothBusHero />,
  bus_brakes: <BusBrakesHero />,
  earth_bus: <EarthBusHero />,
  rock_stops: <RockStopsHero />,
  jet_race: <JetRaceHero />,
  five_fields: <FiveFieldsHero />,
  monster_wind: <MonsterWindHero />,
  poles_twist: <PolesTwistHero />,
  inertia_seal: <InertiaSealHero />,
};

export const WhatIfPhysicsPart1Video: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#080808" }}>
      <Audio src={staticFile("audio/what-if-physics-part-1/master_audio.mp3")} volume={1} />
      {SCENES.map((scene) => (
        <Sequence
          key={scene.id}
          from={scene.startFrame}
          durationInFrames={scene.durationFrames}
          name={`${scene.id}_${scene.slug}`}
        >
          <UnifiedSceneRenderer
            scene={scene}
            brandTheme={SPACETHINGS_BRAND_THEME}
            fallbackHero={HERO_MAP[scene.slug]}
          />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
