import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { SCENES } from "./constants";
import {
  CostsDrainHero,
  ExpensesOutflowHero,
  FinalProfitSealHero,
  GroceryMirrorHero,
  HookLemonadeJarHero,
  JarFillsBillsHero,
  NinetyVanishedHero,
  OneBillLeftHero,
  ProfitVaultSealHero,
  RevenueFunnelHero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  hook_lemonade: <HookLemonadeJarHero />,
  jar_fills: <JarFillsBillsHero />,
  costs_drain: <CostsDrainHero />,
  ninety_vanished: <NinetyVanishedHero />,
  one_bill_left: <OneBillLeftHero />,
  label_revenue: <RevenueFunnelHero />,
  label_expenses: <ExpensesOutflowHero />,
  label_profit: <ProfitVaultSealHero />,
  grocery_mirror: <GroceryMirrorHero />,
  final_takeaway: <FinalProfitSealHero />,
};

export const LearnMoneyPart5Video: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#080808" }}>
      <Audio src={staticFile("audio/learn-money-part-5/master_audio.mp3")} volume={1} />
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
