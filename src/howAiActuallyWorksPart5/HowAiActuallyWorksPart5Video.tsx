import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { SCENES, TECH_BRAND_THEME } from "./constants";
import {
  CantReadHookHero,
  CatDogNeighborsHero,
  ChecksDistanceHero,
  CloseSpotsHero,
  FastMathSealHero,
  HugeWordTownHero,
  NumberPinsHero,
  PizzaVsRocketHero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  cant_read_hook: <CantReadHookHero />,
  huge_word_town: <HugeWordTownHero />,
  cat_dog_neighbors: <CatDogNeighborsHero />,
  pizza_vs_rocket: <PizzaVsRocketHero />,
  number_pins: <NumberPinsHero />,
  close_spots: <CloseSpotsHero />,
  checks_distance: <ChecksDistanceHero />,
  fast_math_seal: <FastMathSealHero />,
};

export const HowAiActuallyWorksPart5Video: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#080808" }}>
    <Audio src={staticFile("audio/how-ai-actually-works-part-5/master_audio.mp3")} volume={1} />
    {SCENES.map((scene) => (
      <Sequence key={scene.id} from={scene.startFrame} durationInFrames={scene.durationFrames} name={`${scene.id}_${scene.slug}`}>
        <UnifiedSceneRenderer scene={scene} brandTheme={TECH_BRAND_THEME} fallbackHero={HERO_MAP[scene.slug]} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
