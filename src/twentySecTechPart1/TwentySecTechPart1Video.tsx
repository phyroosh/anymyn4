import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { BRAND_THEME, SCENES } from "./constants";
import {
  AirplaneToggleOnHero,
  DirectGreenFillHero,
  FlipLittlePlaneLoopHero,
  HonestMinutesBadgeHero,
  LockedScreenBusyHero,
  LowBatteryRushHero,
  TowerHuntWavesHero,
  WastedWallPowerHero,
  WeakSignalYellHero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  low_battery_rush: <LowBatteryRushHero />,
  locked_screen_busy: <LockedScreenBusyHero />,
  tower_hunt_waves: <TowerHuntWavesHero />,
  weak_signal_yell: <WeakSignalYellHero />,
  wasted_wall_power: <WastedWallPowerHero />,
  airplane_toggle_on: <AirplaneToggleOnHero />,
  direct_green_fill: <DirectGreenFillHero />,
  honest_minutes_badge: <HonestMinutesBadgeHero />,
  flip_little_plane_loop: <FlipLittlePlaneLoopHero />,
};

export const TwentySecTechPart1Video: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#080808" }}>
      <Audio src={staticFile("audio/20-sec-tech-part-1/master_audio.mp3")} volume={1} />
      {SCENES.map((scene) => (
        <Sequence
          key={scene.id}
          from={scene.startFrame}
          durationInFrames={scene.durationFrames}
          name={`${scene.id}_${scene.slug}`}
        >
          <UnifiedSceneRenderer
            scene={scene}
            brandTheme={BRAND_THEME}
            fallbackHero={HERO_MAP[scene.slug]}
          />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
