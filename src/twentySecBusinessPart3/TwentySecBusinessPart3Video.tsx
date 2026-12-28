import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { BIZ_BRAND_THEME, SCENES } from "./constants";
import {
  BoxAndTruckHero,
  CandleAddOnHero,
  CheckTotalSealHero,
  NineExtraGoneHero,
  NotReallyFreeHero,
  ReceiptCompareHero,
  ShippingTrapHookHero,
  ThirtyFiveGoalHero,
  TwentyDollarMugHero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  shipping_trap_hook: <ShippingTrapHookHero />,
  twenty_dollar_mug: <TwentyDollarMugHero />,
  box_and_truck: <BoxAndTruckHero />,
  thirty_five_goal: <ThirtyFiveGoalHero />,
  candle_add_on: <CandleAddOnHero />,
  receipt_compare: <ReceiptCompareHero />,
  nine_extra_gone: <NineExtraGoneHero />,
  not_really_free: <NotReallyFreeHero />,
  check_total_seal: <CheckTotalSealHero />,
};

export const TwentySecBusinessPart3Video: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#080808" }}>
    <Audio src={staticFile("audio/20-sec-business-part-3/master_audio.mp3")} volume={1} />
    {SCENES.map((scene) => (
      <Sequence key={scene.id} from={scene.startFrame} durationInFrames={scene.durationFrames} name={`${scene.id}_${scene.slug}`}>
        <UnifiedSceneRenderer scene={scene} brandTheme={BIZ_BRAND_THEME} fallbackHero={HERO_MAP[scene.slug]} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
