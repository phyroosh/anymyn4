import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { FINANCE_BRAND_THEME, SCENES } from "./constants";
import {
  CashPriceSealHero,
  DealerStickerHero,
  HiddenAprMathHero,
  LostRebateHero,
  RealCashPriceHero,
  SmartComparisonHero,
  ZeroLoanHookHero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  zero_loan_hook: <ZeroLoanHookHero />,
  dealer_sticker: <DealerStickerHero />,
  lost_rebate: <LostRebateHero />,
  real_cash_price: <RealCashPriceHero />,
  hidden_apr_math: <HiddenAprMathHero />,
  smart_comparison: <SmartComparisonHero />,
  cash_price_seal: <CashPriceSealHero />,
};

export const MoneyManagementPart27Video: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#080808" }}>
    <Audio src={staticFile("audio/money-management-part-27/master_audio.mp3")} volume={1} />
    {SCENES.map((scene) => (
      <Sequence key={scene.id} from={scene.startFrame} durationInFrames={scene.durationFrames} name={`${scene.id}_${scene.slug}`}>
        <UnifiedSceneRenderer scene={scene} brandTheme={FINANCE_BRAND_THEME} fallbackHero={HERO_MAP[scene.slug]} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
