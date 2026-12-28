import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { LIFETHINGS_BRAND_THEME, SCENES } from "./constants";
import {
  LoopSealHero,
  MirrorWaveHero,
  RobotWarningHero,
  SafeRhythmHero,
  ThirtyDialHero,
  TwinLeanHookHero,
  TwoMovesHero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  hook_twins: <TwinLeanHookHero />,
  mirror_brain: <MirrorWaveHero />,
  thirty_dial: <ThirtyDialHero />,
  two_moves: <TwoMovesHero />,
  robot_warning: <RobotWarningHero />,
  safe_rhythm: <SafeRhythmHero />,
  loop_seal: <LoopSealHero />,
};

export const TwentySecLifePart4Video: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#080808" }}>
      <Audio
        src={staticFile("audio/20-sec-life-part-4/master_audio.mp3")}
        volume={1}
      />
      {SCENES.map((scene) => (
        <Sequence
          key={scene.id}
          from={scene.startFrame}
          durationInFrames={scene.durationFrames}
          name={`${scene.id}_${scene.slug}`}
        >
          <UnifiedSceneRenderer
            scene={scene}
            brandTheme={LIFETHINGS_BRAND_THEME}
            fallbackHero={HERO_MAP[scene.slug]}
          />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
