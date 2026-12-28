import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { BIZ_BRAND_THEME, SCENES } from "./constants";
import {
  CouchWinsHero,
  DoorsBurstQuestionHero,
  EmptyGymHookHero,
  GiantLineStreetHero,
  NoDustSealHero,
  SellsHopeModelHero,
  TenDollarLeakHero,
  TreadmillVsPassesHero,
  VisitsPerDollarHero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  empty_gym_hook: <EmptyGymHookHero />,
  treadmill_vs_passes: <TreadmillVsPassesHero />,
  doors_burst_question: <DoorsBurstQuestionHero />,
  couch_wins: <CouchWinsHero />,
  ten_dollar_leak: <TenDollarLeakHero />,
  giant_line_street: <GiantLineStreetHero />,
  sells_hope_model: <SellsHopeModelHero />,
  visits_per_dollar: <VisitsPerDollarHero />,
  no_dust_seal: <NoDustSealHero />,
};

export const SecretBusinessModelsPart3Video: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#080808" }}>
    <Audio src={staticFile("audio/secret-business-models-part-3/master_audio.mp3")} volume={1} />
    {SCENES.map((scene) => (
      <Sequence key={scene.id} from={scene.startFrame} durationInFrames={scene.durationFrames} name={`${scene.id}_${scene.slug}`}>
        <UnifiedSceneRenderer scene={scene} brandTheme={BIZ_BRAND_THEME} fallbackHero={HERO_MAP[scene.slug]} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
