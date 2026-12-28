import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { SCENES, SPACETHINGS_THEME } from "./constants";
import {
  DoublingStackHero,
  ExponentialSealHero,
  Fold10MugHero,
  Fold20SkyscraperHero,
  Fold30SpaceHero,
  Fold41HalfwayHero,
  Fold42MoonBlastHero,
  FortyTwoSlamHero,
  PaperToMoonHookHero,
  RealLimitHero,
  TinySheetHero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  hook_moon: <PaperToMoonHookHero />,
  just_42: <FortyTwoSlamHero />,
  double_stack: <DoublingStackHero />,
  tiny_boring: <TinySheetHero />,
  real_limit: <RealLimitHero />,
  fold_10_mug: <Fold10MugHero />,
  fold_20_tower: <Fold20SkyscraperHero />,
  fold_30_space: <Fold30SpaceHero />,
  fold_41_half: <Fold41HalfwayHero />,
  fold_42_blast: <Fold42MoonBlastHero />,
  outro_scale: <ExponentialSealHero />,
};

export const MindBlowingScalePart1Video: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#080808" }}>
      <Audio
        src={staticFile("audio/mind-blowing-scale-part-1/master_audio.mp3")}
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
            brandTheme={SPACETHINGS_THEME}
            fallbackHero={HERO_MAP[scene.slug]}
          />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
