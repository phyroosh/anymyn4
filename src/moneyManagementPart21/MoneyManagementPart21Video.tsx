import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { SCENES } from "./constants";
import {
  BrainSparkHero,
  CardboardBoxHero,
  DontFightHero,
  GrowthClimbHero,
  HookTapHero,
  MagicCheckoutHero,
  ParkCashHero,
  PorchDeliveryHero,
  ResolutionRuleHero,
  TimerZeroHero,
  TuesdayCrashHero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  hook_tap: <HookTapHero />,
  magic_checkout: <MagicCheckoutHero />,
  brain_spark: <BrainSparkHero />,
  porch_delivery: <PorchDeliveryHero />,
  tuesday_crash: <TuesdayCrashHero />,
  dont_fight: <DontFightHero />,
  cardboard_box: <CardboardBoxHero />,
  timer_zero: <TimerZeroHero />,
  park_cash: <ParkCashHero />,
  growth_climb: <GrowthClimbHero />,
  resolution_rule: <ResolutionRuleHero />,
};

export const MoneyManagementPart21Video: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#080808" }}>
      <Audio src={staticFile("audio/money-management-part-21/master_audio.mp3")} volume={1} />
      {SCENES.map((scene) => (
        <Sequence
          key={scene.id}
          from={scene.startFrame}
          durationInFrames={scene.durationFrames}
          name={`${scene.id}_${scene.slug}`}
        >
          <UnifiedSceneRenderer
            scene={scene}
            fallbackHero={HERO_MAP[scene.slug]}
          />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
