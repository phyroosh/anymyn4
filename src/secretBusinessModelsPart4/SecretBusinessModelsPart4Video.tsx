import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { BIZ_BRAND_THEME, SCENES } from "./constants";
import {
  CashbackHookHero,
  CashShoppersPayHero,
  FundsRewardsHero,
  HundredTapHero,
  NeverFreeSealHero,
  SecondPiggyBankHero,
  SteepInterestHero,
  SwipeFeeSliceHero,
  WhereMoneyGoesHero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  cashback_hook: <CashbackHookHero />,
  hundred_tap: <HundredTapHero />,
  swipe_fee_slice: <SwipeFeeSliceHero />,
  where_money_goes: <WhereMoneyGoesHero />,
  cash_shoppers_pay: <CashShoppersPayHero />,
  second_piggy_bank: <SecondPiggyBankHero />,
  steep_interest: <SteepInterestHero />,
  funds_rewards: <FundsRewardsHero />,
  never_free_seal: <NeverFreeSealHero />,
};

export const SecretBusinessModelsPart4Video: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#080808" }}>
    <Audio src={staticFile("audio/secret-business-models-part-4/master_audio.mp3")} volume={1} />
    {SCENES.map((scene) => (
      <Sequence key={scene.id} from={scene.startFrame} durationInFrames={scene.durationFrames} name={`${scene.id}_${scene.slug}`}>
        <UnifiedSceneRenderer scene={scene} brandTheme={BIZ_BRAND_THEME} fallbackHero={HERO_MAP[scene.slug]} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
