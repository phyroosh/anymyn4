import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { LIFETHINGS_THEME, SCENES } from "./constants";
import {
  BrainShortcutHero,
  FamiliarGoodHero,
  FiveTimesCheckHero,
  GoldStickersHero,
  HowFlipHero,
  NotJustSongsHero,
  ShowerSongHero,
  SkipSongHero,
  SlappingFasterHero,
  TripleStickerHero,
  ZeroWarningHero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  skip_song: <SkipSongHero />,
  shower_song: <ShowerSongHero />,
  how_flip: <HowFlipHero />,
  brain_shortcut: <BrainShortcutHero />,
  gold_stickers: <GoldStickersHero />,
  zero_warning: <ZeroWarningHero />,
  triple_sticker: <TripleStickerHero />,
  slapping_faster: <SlappingFasterHero />,
  familiar_good: <FamiliarGoodHero />,
  not_just_songs: <NotJustSongsHero />,
  five_times_check: <FiveTimesCheckHero />,
};

export const LifethingsPart11Video: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#080808" }}>
      <Audio src={staticFile("audio/lifethings-part-11/master_audio.mp3")} volume={1} />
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
