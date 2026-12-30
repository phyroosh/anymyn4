import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { QP_BRAND_THEME, SCENES } from "./constants";
import {
  CalendarDebateHero,
  CleanLineHero,
  ErrandsCounterHero,
  HandleHookHero,
  LetItBreatheHero,
  ProblemsToSolveHero,
  TenMinCounterHero,
  TiredExcuseHero,
  ZeroHandlesHero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  handle_hook: <HandleHookHero />,
  tired_excuse: <TiredExcuseHero />,
  ten_min_counter: <TenMinCounterHero />,
  errands_counter: <ErrandsCounterHero />,
  calendar_debate: <CalendarDebateHero />,
  problems_to_solve: <ProblemsToSolveHero />,
  the_clean_line: <CleanLineHero />,
  zero_handles: <ZeroHandlesHero />,
  let_it_breathe: <LetItBreatheHero />,
};

export const QuietPowerPart5Video: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#080808" }}>
    <Audio src={staticFile("audio/quiet-power-part-5/master_audio.mp3")} volume={1} />
    {SCENES.map((scene) => (
      <Sequence key={scene.id} from={scene.startFrame} durationInFrames={scene.durationFrames} name={`${scene.id}_${scene.slug}`}>
        <UnifiedSceneRenderer scene={scene} brandTheme={QP_BRAND_THEME} fallbackHero={HERO_MAP[scene.slug]} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
