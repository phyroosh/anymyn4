import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { SCENES } from "./constants";
import {
  EverydayBuyersHero,
  NopePizzaHero,
  SameCheeseHero,
  SamePieSealHero,
  SliceTenHero,
  StockSplitRevealHero,
  TenTimesHookHero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  ten_times_hook: <TenTimesHookHero />,
  nope_pizza: <NopePizzaHero />,
  slice_ten: <SliceTenHero />,
  same_cheese: <SameCheeseHero />,
  everyday_buyers: <EverydayBuyersHero />,
  stock_split_reveal: <StockSplitRevealHero />,
  same_pie_seal: <SamePieSealHero />,
};

export const TwentySecMoneyPart3Video: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#080808" }}>
      <Audio src={staticFile("audio/20-sec-money-part-3/master_audio.mp3")} volume={1} />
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
