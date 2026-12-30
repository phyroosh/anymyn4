import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { SCENES, SPACE_BRAND_THEME } from "./constants";
import {
  EmptySpaceSealHero,
  Gap238kHero,
  JupiterSaturnHero,
  LineEmUpHero,
  MoonNextDoorHero,
  OrbitWobbleHero,
  RestSqueezeInHero,
  Spare2700Hero,
  Sum236kHero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  moon_next_door: <MoonNextDoorHero />,
  line_em_up: <LineEmUpHero />,
  jupiter_saturn: <JupiterSaturnHero />,
  rest_squeeze_in: <RestSqueezeInHero />,
  sum_236k: <Sum236kHero />,
  gap_238k: <Gap238kHero />,
  spare_2700: <Spare2700Hero />,
  orbit_wobble: <OrbitWobbleHero />,
  empty_space_seal: <EmptySpaceSealHero />,
};

export const MindBlowingScalePart5Video: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#080808" }}>
    <Audio src={staticFile("audio/mind-blowing-scale-part-5/master_audio.mp3")} volume={1} />
    {SCENES.map((scene) => (
      <Sequence key={scene.id} from={scene.startFrame} durationInFrames={scene.durationFrames} name={`${scene.id}_${scene.slug}`}>
        <UnifiedSceneRenderer scene={scene} brandTheme={SPACE_BRAND_THEME} fallbackHero={HERO_MAP[scene.slug]} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
