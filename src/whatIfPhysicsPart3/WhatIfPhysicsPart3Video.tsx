import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { SCENES, SPACE_BRAND_THEME } from "./constants";
import {
  ClapChainHero,
  DominoRowHero,
  EarthPackedAirHero,
  EmptySpaceGapHero,
  MovieBoomsHero,
  MoviesFakeBoomHero,
  NoMagicSignalHero,
  SoundSpeed767Hero,
  StarSilenceHookHero,
  ZeroPopsHero,
  ZeroSoundSealHero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  star_silence_hook: <StarSilenceHookHero />,
  movie_booms: <MovieBoomsHero />,
  zero_pops: <ZeroPopsHero />,
  no_magic_signal: <NoMagicSignalHero />,
  domino_row: <DominoRowHero />,
  clap_chain: <ClapChainHero />,
  earth_packed_air: <EarthPackedAirHero />,
  sound_speed_767: <SoundSpeed767Hero />,
  empty_space_gap: <EmptySpaceGapHero />,
  zero_sound_seal: <ZeroSoundSealHero />,
  movies_fake_boom: <MoviesFakeBoomHero />,
};

export const WhatIfPhysicsPart3Video: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#080808" }}>
    <Audio src={staticFile("audio/what-if-physics-part-3/master_audio.mp3")} volume={1} />
    {SCENES.map((scene) => (
      <Sequence key={scene.id} from={scene.startFrame} durationInFrames={scene.durationFrames} name={`${scene.id}_${scene.slug}`}>
        <UnifiedSceneRenderer scene={scene} brandTheme={SPACE_BRAND_THEME} fallbackHero={HERO_MAP[scene.slug]} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
