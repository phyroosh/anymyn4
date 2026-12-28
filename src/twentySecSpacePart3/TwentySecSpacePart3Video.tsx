import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { SCENES, SPACE_BRAND_THEME } from "./constants";
import {
  BallThrowHero,
  EarthCurvesHero,
  IssAltitudeHero,
  NinetyPctPullHero,
  OrbitSealHero,
  SeventeenKMphHero,
  ThrowHarderHero,
  ZeroGMythHero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  zero_g_myth: <ZeroGMythHero />,
  ball_throw: <BallThrowHero />,
  throw_harder: <ThrowHarderHero />,
  iss_altitude: <IssAltitudeHero />,
  ninety_pct_pull: <NinetyPctPullHero />,
  seventeen_k_mph: <SeventeenKMphHero />,
  earth_curves: <EarthCurvesHero />,
  orbit_seal: <OrbitSealHero />,
};

export const TwentySecSpacePart3Video: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#080808" }}>
    <Audio src={staticFile("audio/20-sec-space-part-3/master_audio.mp3")} volume={1} />
    {SCENES.map((scene) => (
      <Sequence key={scene.id} from={scene.startFrame} durationInFrames={scene.durationFrames} name={`${scene.id}_${scene.slug}`}>
        <UnifiedSceneRenderer scene={scene} brandTheme={SPACE_BRAND_THEME} fallbackHero={HERO_MAP[scene.slug]} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
