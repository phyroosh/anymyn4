import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { FINANCE_BRAND_THEME, SCENES } from "./constants";
import {
  GroupTabHero,
  NeighborhoodJarHero,
  PaycheckSliceHero,
  RoadJarSealHero,
  SharedBlockHero,
  SoloImpossibleHero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  paycheck_slice: <PaycheckSliceHero />,
  neighborhood_jar: <NeighborhoodJarHero />,
  solo_impossible: <SoloImpossibleHero />,
  shared_block: <SharedBlockHero />,
  group_tab: <GroupTabHero />,
  road_jar_seal: <RoadJarSealHero />,
};

export const LearnMoneyPart10Video: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#080808" }}>
    <Audio src={staticFile("audio/learn-money-part-10/master_audio.mp3")} volume={1} />
    {SCENES.map((scene) => (
      <Sequence
        key={scene.id}
        from={scene.startFrame}
        durationInFrames={scene.durationFrames}
        name={`${scene.id}_${scene.slug}`}
      >
        <UnifiedSceneRenderer
          scene={scene}
          brandTheme={FINANCE_BRAND_THEME}
          fallbackHero={HERO_MAP[scene.slug]}
        />
      </Sequence>
    ))}
  </AbsoluteFill>
);
