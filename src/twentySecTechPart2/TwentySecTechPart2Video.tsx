import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { BRAND_THEME, SCENES } from "./constants";
import {
  BatteryStuck100Hero,
  BottomSafetyFloorHero,
  BumpyVoltsCurveHero,
  GuardLithiumCellHero,
  HangsAt100RelaxHero,
  HealthyShieldLoopHero,
  NotARealTankHero,
  SoftTopCushionHero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  battery_stuck_100: <BatteryStuck100Hero />,
  not_a_real_tank: <NotARealTankHero />,
  bumpy_volts_curve: <BumpyVoltsCurveHero />,
  soft_top_cushion: <SoftTopCushionHero />,
  guard_lithium_cell: <GuardLithiumCellHero />,
  bottom_safety_floor: <BottomSafetyFloorHero />,
  hangs_at_100_relax: <HangsAt100RelaxHero />,
  healthy_shield_loop: <HealthyShieldLoopHero />,
};

export const TwentySecTechPart2Video: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#080808" }}>
      <Audio src={staticFile("audio/20-sec-tech-part-2/master_audio.mp3")} volume={1} />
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
