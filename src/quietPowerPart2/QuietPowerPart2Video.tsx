import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { LIFETHINGS_THEME, SCENES } from "./constants";
import {
  FlawSpotlightHero,
  HookSorryHero,
  LoopSealHero,
  SwapBotherHero,
  SwapLateHero,
  SwapPatienceHero,
  TheCatchHero,
  TinyReflexHero,
  TrialVsPedestalHero,
  TwoWordSwapHero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  hook_sorry: <HookSorryHero />,
  tiny_reflex: <TinyReflexHero />,
  the_catch: <TheCatchHero />,
  flaw_spotlight: <FlawSpotlightHero />,
  two_word_swap: <TwoWordSwapHero />,
  swap_late: <SwapLateHero />,
  swap_bother: <SwapBotherHero />,
  swap_patience: <SwapPatienceHero />,
  trial_vs_pedestal: <TrialVsPedestalHero />,
  loop_seal: <LoopSealHero />,
};

export const QuietPowerPart2Video: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#080808" }}>
      <Audio src={staticFile("audio/quiet-power-part-2/master_audio.mp3")} volume={1} />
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
