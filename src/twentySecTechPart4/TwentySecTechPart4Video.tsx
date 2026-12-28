import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { SCENES, TECH_BRAND_THEME } from "./constants";
import {
  DumpMemoryHero,
  GlitchRuleSealHero,
  NotRunningHero,
  PausedMovieHero,
  RebuildScratchHero,
  ReloadCostHero,
  SwipeHookHero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  swipe_hook: <SwipeHookHero />,
  not_running: <NotRunningHero />,
  paused_movie: <PausedMovieHero />,
  dump_memory: <DumpMemoryHero />,
  rebuild_scratch: <RebuildScratchHero />,
  reload_cost: <ReloadCostHero />,
  glitch_rule_seal: <GlitchRuleSealHero />,
};

export const TwentySecTechPart4Video: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#080808" }}>
    <Audio src={staticFile("audio/20-sec-tech-part-4/master_audio.mp3")} volume={1} />
    {SCENES.map((scene) => (
      <Sequence key={scene.id} from={scene.startFrame} durationInFrames={scene.durationFrames} name={`${scene.id}_${scene.slug}`}>
        <UnifiedSceneRenderer scene={scene} brandTheme={TECH_BRAND_THEME} fallbackHero={HERO_MAP[scene.slug]} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
