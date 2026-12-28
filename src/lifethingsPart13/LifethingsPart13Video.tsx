import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { LIFETHINGS_THEME, SCENES } from "./constants";
import {
  BrainCameraHero,
  BronzeDownHero,
  EverydayStingsHero,
  FlipAndShineHero,
  HeavyVsJoyHero,
  HookSmilesHero,
  PodiumParadoxHero,
  SamePodiumHero,
  SilverUpHero,
  SneakyTrickHero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  hook_smiles: <HookSmilesHero />,
  podium_paradox: <PodiumParadoxHero />,
  heavy_vs_joy: <HeavyVsJoyHero />,
  sneaky_trick: <SneakyTrickHero />,
  silver_up: <SilverUpHero />,
  bronze_down: <BronzeDownHero />,
  same_podium: <SamePodiumHero />,
  everyday_stings: <EverydayStingsHero />,
  brain_camera: <BrainCameraHero />,
  flip_and_shine: <FlipAndShineHero />,
};

export const LifethingsPart13Video: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#080808" }}>
      <Audio src={staticFile("audio/lifethings-part-13/master_audio.mp3")} volume={1} />
      {SCENES.map((scene) => (
        <Sequence
          key={scene.id}
          from={scene.startFrame}
          durationInFrames={scene.durationFrames}
          name={`${scene.id}_${scene.slug}`}
        >
          <UnifiedSceneRenderer
            scene={scene}
            brandTheme={LIFETHINGS_THEME}
            fallbackHero={HERO_MAP[scene.slug]}
          />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
