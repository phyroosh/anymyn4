import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { LIFETHINGS_BRAND_THEME, SCENES } from "./constants";
import {
  BackgroundBinHero,
  EveryCornerHero,
  FilterSealHero,
  HookNewWordHero,
  MagicHighlighterHero,
  NamesSongsHero,
  OvernightQuestionHero,
  RedJeepHero,
  SpotlightTrickHero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  hook_new_word: <HookNewWordHero />,
  overnight_question: <OvernightQuestionHero />,
  magic_highlighter: <MagicHighlighterHero />,
  red_jeep: <RedJeepHero />,
  every_corner: <EveryCornerHero />,
  names_songs: <NamesSongsHero />,
  background_bin: <BackgroundBinHero />,
  spotlight_trick: <SpotlightTrickHero />,
  filter_seal: <FilterSealHero />,
};

export const LifethingsPart15Video: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#080808" }}>
    <Audio src={staticFile("audio/lifethings-part-15/master_audio.mp3")} volume={1} />
    {SCENES.map((scene) => (
      <Sequence key={scene.id} from={scene.startFrame} durationInFrames={scene.durationFrames} name={`${scene.id}_${scene.slug}`}>
        <UnifiedSceneRenderer scene={scene} brandTheme={LIFETHINGS_BRAND_THEME} fallbackHero={HERO_MAP[scene.slug]} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
