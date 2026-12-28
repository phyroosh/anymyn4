import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { LIFETHINGS_BRAND_THEME, SCENES } from "./constants";
import {
  BetBigSealHero,
  ExpectShineHero,
  HookSlowPlayerHero,
  RisingStarsHero,
  TeachersHopeHero,
  TinyMirrorHero,
  WarmSmilesHero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  hook_slow_player: <HookSlowPlayerHero />,
  expect_shine: <ExpectShineHero />,
  rising_stars: <RisingStarsHero />,
  teachers_hope: <TeachersHopeHero />,
  warm_smiles: <WarmSmilesHero />,
  tiny_mirror: <TinyMirrorHero />,
  bet_big_seal: <BetBigSealHero />,
};

export const TwentySecLifePart6Video: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#080808" }}>
    <Audio src={staticFile("audio/20-sec-life-part-6/master_audio.mp3")} volume={1} />
    {SCENES.map((scene) => (
      <Sequence key={scene.id} from={scene.startFrame} durationInFrames={scene.durationFrames} name={`${scene.id}_${scene.slug}`}>
        <UnifiedSceneRenderer scene={scene} brandTheme={LIFETHINGS_BRAND_THEME} fallbackHero={HERO_MAP[scene.slug]} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
