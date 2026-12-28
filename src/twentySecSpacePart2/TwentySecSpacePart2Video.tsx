import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { SCENES, SPACE_BRAND_THEME } from "./constants";
import {
  CosmicPostcardHero,
  EightMinutesHero,
  LightsOffHero,
  NinetyThreeMilesHero,
  ReplaySealHero,
  SunVanishHero,
  SunVideoHookHero,
  WarmSunshineHero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  sun_video_hook: <SunVideoHookHero />,
  cosmic_postcard: <CosmicPostcardHero />,
  ninety_three_miles: <NinetyThreeMilesHero />,
  eight_minutes: <EightMinutesHero />,
  sun_vanish: <SunVanishHero />,
  warm_sunshine: <WarmSunshineHero />,
  lights_off: <LightsOffHero />,
  replay_seal: <ReplaySealHero />,
};

export const TwentySecSpacePart2Video: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#080808" }}>
    <Audio src={staticFile("audio/20-sec-space-part-2/master_audio.mp3")} volume={1} />
    {SCENES.map((scene) => (
      <Sequence key={scene.id} from={scene.startFrame} durationInFrames={scene.durationFrames} name={`${scene.id}_${scene.slug}`}>
        <UnifiedSceneRenderer scene={scene} brandTheme={SPACE_BRAND_THEME} fallbackHero={HERO_MAP[scene.slug]} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
