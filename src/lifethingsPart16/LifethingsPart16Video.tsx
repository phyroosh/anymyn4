import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { LT_BRAND_THEME, SCENES } from "./constants";
import {
  DayTenBuzzHero,
  DipIsProofHero,
  DoorVsHouseHero,
  FlipItAroundHero,
  GotSmarterHero,
  GuitarDayOneHero,
  MessyDipHero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  guitar_day_one: <GuitarDayOneHero />,
  day_ten_buzz: <DayTenBuzzHero />,
  got_smarter: <GotSmarterHero />,
  door_vs_house: <DoorVsHouseHero />,
  messy_dip: <MessyDipHero />,
  flip_it_around: <FlipItAroundHero />,
  dip_is_proof: <DipIsProofHero />,
};

export const LifethingsPart16Video: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#080808" }}>
    <Audio src={staticFile("audio/lifethings-part-16/master_audio.mp3")} volume={1} />
    {SCENES.map((scene) => (
      <Sequence key={scene.id} from={scene.startFrame} durationInFrames={scene.durationFrames} name={`${scene.id}_${scene.slug}`}>
        <UnifiedSceneRenderer scene={scene} brandTheme={LT_BRAND_THEME} fallbackHero={HERO_MAP[scene.slug]} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
