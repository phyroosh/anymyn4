import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { SCENES, TECH_BRAND_THEME } from "./constants";
import {
  NothingLoadsHero,
  RoadJammedSealHero,
  RoomLoudnessHero,
  TrafficJamHero,
  TwentyFivePhonesHero,
  UnpluggedRouterHero,
  WalkieHighwayHero,
  WifiBarsHookHero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  wifi_bars_hook: <WifiBarsHookHero />,
  unplugged_router: <UnpluggedRouterHero />,
  walkie_highway: <WalkieHighwayHero />,
  room_loudness: <RoomLoudnessHero />,
  traffic_jam: <TrafficJamHero />,
  twenty_five_phones: <TwentyFivePhonesHero />,
  nothing_loads: <NothingLoadsHero />,
  road_jammed_seal: <RoadJammedSealHero />,
};

export const TwentySecTechPart3Video: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#080808" }}>
    <Audio src={staticFile("audio/20-sec-tech-part-3/master_audio.mp3")} volume={1} />
    {SCENES.map((scene) => (
      <Sequence key={scene.id} from={scene.startFrame} durationInFrames={scene.durationFrames} name={`${scene.id}_${scene.slug}`}>
        <UnifiedSceneRenderer scene={scene} brandTheme={TECH_BRAND_THEME} fallbackHero={HERO_MAP[scene.slug]} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
