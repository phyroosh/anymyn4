import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { FINANCE_BRAND_THEME, SCENES } from "./constants";
import {
  GdpRevealHero,
  GiantReceiptHookHero,
  ReceiptItemsHero,
  SkipIngredientsHero,
  SkipUsedBikeHero,
  TownTotalThousandHero,
  ToyTownSetupHero,
  UsaTrillionSealHero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  giant_receipt_hook: <GiantReceiptHookHero />,
  toy_town_setup: <ToyTownSetupHero />,
  receipt_items: <ReceiptItemsHero />,
  town_total_thousand: <TownTotalThousandHero />,
  skip_ingredients: <SkipIngredientsHero />,
  skip_used_bike: <SkipUsedBikeHero />,
  gdp_reveal: <GdpRevealHero />,
  usa_trillion_seal: <UsaTrillionSealHero />,
};

export const LearnMoneyPart11Video: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#080808" }}>
    <Audio src={staticFile("audio/learn-money-part-11/master_audio.mp3")} volume={1} />
    {SCENES.map((scene) => (
      <Sequence key={scene.id} from={scene.startFrame} durationInFrames={scene.durationFrames} name={`${scene.id}_${scene.slug}`}>
        <UnifiedSceneRenderer scene={scene} brandTheme={FINANCE_BRAND_THEME} fallbackHero={HERO_MAP[scene.slug]} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
