import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { SCENES, SPACE_BRAND_THEME } from "./constants";
import {
  Explode3dSealHero,
  FlatFloor100Hero,
  MarbleLineHero,
  MillionEarthsPourHero,
  SoundsBrokenHero,
  StackBox1000Hero,
  SunSneakyGameHero,
  SunWideHookHero,
  ThreeDirectionsHero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  sun_wide_hook: <SunWideHookHero />,
  sounds_broken: <SoundsBrokenHero />,
  marble_line: <MarbleLineHero />,
  flat_floor_100: <FlatFloor100Hero />,
  stack_box_1000: <StackBox1000Hero />,
  sun_sneaky_game: <SunSneakyGameHero />,
  three_directions: <ThreeDirectionsHero />,
  million_earths_pour: <MillionEarthsPourHero />,
  explode_3d_seal: <Explode3dSealHero />,
};

export const MindBlowingScalePart3Video: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#080808" }}>
    <Audio src={staticFile("audio/mind-blowing-scale-part-3/master_audio.mp3")} volume={1} />
    {SCENES.map((scene) => (
      <Sequence key={scene.id} from={scene.startFrame} durationInFrames={scene.durationFrames} name={`${scene.id}_${scene.slug}`}>
        <UnifiedSceneRenderer scene={scene} brandTheme={SPACE_BRAND_THEME} fallbackHero={HERO_MAP[scene.slug]} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
