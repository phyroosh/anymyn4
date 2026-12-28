import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { SCENES, TECH_BRAND_THEME } from "./constants";
import {
  BrokenFactHero,
  CalmLieHookHero,
  CheckReceiptsHero,
  ConfidentMaskHero,
  FakeDetailsHero,
  ImprovStorytellerHero,
  LibrarianCompareHero,
  NoBookCheckHero,
  SmoothGrammarHero,
  VerifySealHero,
  WordGameHero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  calm_lie_hook: <CalmLieHookHero />,
  improv_storyteller: <ImprovStorytellerHero />,
  no_book_check: <NoBookCheckHero />,
  librarian_compare: <LibrarianCompareHero />,
  word_game: <WordGameHero />,
  smooth_grammar: <SmoothGrammarHero />,
  confident_mask: <ConfidentMaskHero />,
  fake_details: <FakeDetailsHero />,
  broken_fact: <BrokenFactHero />,
  check_receipts: <CheckReceiptsHero />,
  verify_seal: <VerifySealHero />,
};

export const HowAiActuallyWorksPart3Video: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#080808" }}>
    <Audio src={staticFile("audio/how-ai-actually-works-part-3/master_audio.mp3")} volume={1} />
    {SCENES.map((scene) => (
      <Sequence key={scene.id} from={scene.startFrame} durationInFrames={scene.durationFrames} name={`${scene.id}_${scene.slug}`}>
        <UnifiedSceneRenderer scene={scene} brandTheme={TECH_BRAND_THEME} fallbackHero={HERO_MAP[scene.slug]} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
