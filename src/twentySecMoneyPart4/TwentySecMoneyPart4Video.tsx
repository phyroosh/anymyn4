import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { FINANCE_BRAND_THEME, SCENES } from "./constants";
import {
  CompanyVaultHero,
  DividendHookHero,
  FreeCashNopeHero,
  PayoutSlideHero,
  PocketSwapSealHero,
  PriceDropsHero,
  StillHundredHero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  dividend_hook: <DividendHookHero />,
  free_cash_nope: <FreeCashNopeHero />,
  company_vault: <CompanyVaultHero />,
  payout_slide: <PayoutSlideHero />,
  price_drops: <PriceDropsHero />,
  still_hundred: <StillHundredHero />,
  pocket_swap_seal: <PocketSwapSealHero />,
};

export const TwentySecMoneyPart4Video: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#080808" }}>
    <Audio src={staticFile("audio/20-sec-money-part-4/master_audio.mp3")} volume={1} />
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
