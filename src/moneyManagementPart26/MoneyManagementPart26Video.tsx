import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { FINANCE_BRAND_THEME, SCENES } from "./constants";
import {
  KeepCashSealHero,
  MarginSplitHero,
  OverlapTrapHero,
  RepairJarHero,
  SelfInsureWinHero,
  StoreProfitCardHero,
  WarrantyHookHero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  warranty_hook: <WarrantyHookHero />,
  store_profit_card: <StoreProfitCardHero />,
  margin_split: <MarginSplitHero />,
  overlap_trap: <OverlapTrapHero />,
  repair_jar: <RepairJarHero />,
  self_insure_win: <SelfInsureWinHero />,
  keep_cash_seal: <KeepCashSealHero />,
};

export const MoneyManagementPart26Video: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#080808" }}>
    <Audio src={staticFile("audio/money-management-part-26/master_audio.mp3")} volume={1} />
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
