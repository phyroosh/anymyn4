import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { SCENES } from "./constants";
import {
  CantEatOrBuildHero,
  DollarBillHero,
  PromiseSealHero,
  TradeLoopHero,
  TrustShieldHero,
  WhyWorkHero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  hook_bill: <DollarBillHero />,
  cant_eat: <CantEatOrBuildHero />,
  why_work: <WhyWorkHero />,
  its_promise: <PromiseSealHero />,
  trade_loop: <TradeLoopHero />,
  its_trust: <TrustShieldHero />,
};

export const HowMoneyWorksVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#080808" }}>
      <Audio src={staticFile("audio/how-money-works-test/master_audio.mp3")} volume={1} />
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
