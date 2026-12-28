import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { FINANCE_BRAND_THEME, SCENES } from "./constants";
import {
  BoothSwapHero,
  CarnivalWorldHero,
  CheaperNopeHero,
  DemandEngineHero,
  PizzaCheckSealHero,
  SameSodaTestHero,
  SliceSizeRuleHero,
  TicketHookHero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  ticket_hook: <TicketHookHero />,
  carnival_world: <CarnivalWorldHero />,
  booth_swap: <BoothSwapHero />,
  cheaper_nope: <CheaperNopeHero />,
  same_soda_test: <SameSodaTestHero />,
  slice_size_rule: <SliceSizeRuleHero />,
  demand_engine: <DemandEngineHero />,
  pizza_check_seal: <PizzaCheckSealHero />,
};

export const LearnMoneyPart9Video: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#080808" }}>
    <Audio src={staticFile("audio/learn-money-part-9/master_audio.mp3")} volume={1} />
    {SCENES.map((scene) => (
      <Sequence
        key={scene.id}
        from={scene.startFrame}
        durationInFrames={scene.durationFrames}
        name={`${scene.id}_${scene.slug}`}
      >
        <UnifiedSceneRenderer
          scene={scene}
          brandTheme={FINANCE_BRAND_THEME}
          fallbackHero={HERO_MAP[scene.slug]}
        />
      </Sequence>
    ))}
  </AbsoluteFill>
);
