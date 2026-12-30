import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { SCENES, SPACE_BRAND_THEME } from "./constants";
import {
  CableSnapsHookHero,
  DoorsShutBlindHero,
  Fall50MphHero,
  Jump5MphHero,
  LieFlatSealHero,
  MinusMathHero,
  NopeMathHero,
  PickupTruckHero,
  ProAthlete43Hero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  cable_snaps_hook: <CableSnapsHookHero />,
  nope_math: <NopeMathHero />,
  fall_50_mph: <Fall50MphHero />,
  jump_5_mph: <Jump5MphHero />,
  minus_math: <MinusMathHero />,
  pickup_truck: <PickupTruckHero />,
  pro_athlete_43: <ProAthlete43Hero />,
  doors_shut_blind: <DoorsShutBlindHero />,
  lie_flat_seal: <LieFlatSealHero />,
};

export const WhatIfPhysicsPart5Video: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#080808" }}>
    <Audio src={staticFile("audio/what-if-physics-part-5/master_audio.mp3")} volume={1} />
    {SCENES.map((scene) => (
      <Sequence key={scene.id} from={scene.startFrame} durationInFrames={scene.durationFrames} name={`${scene.id}_${scene.slug}`}>
        <UnifiedSceneRenderer scene={scene} brandTheme={SPACE_BRAND_THEME} fallbackHero={HERO_MAP[scene.slug]} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
