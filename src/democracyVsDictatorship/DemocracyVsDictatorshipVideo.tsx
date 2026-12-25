import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { DVD_SCENES } from "./constants";
import {
  DemocracyVoteHero,
  DictatorshipCrownHero,
  HookVsHero,
  LawsShareControlHero,
  ManyVsOneHero,
  SilenceCriticsHero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  hook_vs: <HookVsHero />,
  democracy: <DemocracyVoteHero />,
  dictatorship: <DictatorshipCrownHero />,
  laws_control: <LawsShareControlHero />,
  silence_stay: <SilenceCriticsHero />,
  many_vs_one: <ManyVsOneHero />,
};

export const DemocracyVsDictatorshipVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#080808" }}>
      <Audio src={staticFile("audio/democracy-vs-dictatorship/master_audio.mp3")} volume={1} />
      {DVD_SCENES.map((scene) => (
        <Sequence
          key={scene.id}
          from={scene.startFrame}
          durationInFrames={scene.durationFrames}
          name={`${scene.id}_${scene.slug}`}
        >
          <UnifiedSceneRenderer
            scene={scene}
            fallbackHero={HERO_MAP[scene.slug]}
          />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
