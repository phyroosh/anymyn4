import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { BUSINESSTHINGS_THEME, SCENES } from "./constants";
import {
  AmexSevenBillionHero,
  Grounded2020TagHero,
  PlaneToVaultHero,
  PointsBankWingsHero,
  PointsEngineSealHero,
  ProfitBarCompareHero,
  ScaleTwentySixBHero,
  SellPretendPointsHero,
  SixBuckMarginHero,
  SwipeCashUpfrontHero,
  ThinTicketDrainHero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  plane_to_vault: <PlaneToVaultHero />,
  points_bank_wings: <PointsBankWingsHero />,
  thin_ticket_drain: <ThinTicketDrainHero />,
  six_buck_margin: <SixBuckMarginHero />,
  sell_pretend_points: <SellPretendPointsHero />,
  swipe_cash_upfront: <SwipeCashUpfrontHero />,
  amex_seven_billion: <AmexSevenBillionHero />,
  profit_bar_compare: <ProfitBarCompareHero />,
  grounded_2020_tag: <Grounded2020TagHero />,
  scale_twenty_six_b: <ScaleTwentySixBHero />,
  points_engine_seal: <PointsEngineSealHero />,
};

export const SecretBusinessModelsPart1Video: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#080808" }}>
      <Audio src={staticFile("audio/secret-business-models-part-1/master_audio.mp3")} volume={1} />
      {SCENES.map((scene) => (
        <Sequence
          key={scene.id}
          from={scene.startFrame}
          durationInFrames={scene.durationFrames}
          name={`${scene.id}_${scene.slug}`}
        >
          <UnifiedSceneRenderer
            scene={scene}
            brandTheme={BUSINESSTHINGS_THEME}
            fallbackHero={HERO_MAP[scene.slug]}
          />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
