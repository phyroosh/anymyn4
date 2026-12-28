import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { SCENES, TECHTHINGS_THEME } from "./constants";
import {
  CatPromptHero,
  DoubleCheckTakeawayHero,
  FakeConfidenceHero,
  GlueLoopHero,
  GuessingGameHero,
  PhoneAutocompleteHero,
  ProbabilityBarsHero,
  TheTrapHero,
  TokenSplitterHero,
  TypingHookHero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  typing_hook: <TypingHookHero />,
  guessing_game: <GuessingGameHero />,
  phone_autocomplete: <PhoneAutocompleteHero />,
  token_splitter: <TokenSplitterHero />,
  cat_prompt: <CatPromptHero />,
  probability_bars: <ProbabilityBarsHero />,
  glue_loop: <GlueLoopHero />,
  the_trap: <TheTrapHero />,
  fake_confidence: <FakeConfidenceHero />,
  double_check_takeaway: <DoubleCheckTakeawayHero />,
};

export const HowAiActuallyWorksPart1Video: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#080808" }}>
      <Audio
        src={staticFile("audio/how-ai-actually-works-part-1/master_audio.mp3")}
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
            brandTheme={TECHTHINGS_THEME}
            fallbackHero={HERO_MAP[scene.slug]}
          />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
