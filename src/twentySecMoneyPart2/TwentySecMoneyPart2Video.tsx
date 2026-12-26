import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { SCENES } from "./constants";
import {
  MoreBuyersHero,
  NopeStampHero,
  PizzaSliceHero,
  SamePizzaSealHero,
  SameTotalHero,
  StockSplitHero,
  TickerDropHero,
  WholePizzaHero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  ticker_drop: <TickerDropHero />,
  nope_stamp: <NopeStampHero />,
  whole_pizza: <WholePizzaHero />,
  pizza_slice: <PizzaSliceHero />,
  same_total: <SameTotalHero />,
  more_buyers: <MoreBuyersHero />,
  stock_split_reveal: <StockSplitHero />,
  same_pizza_seal: <SamePizzaSealHero />,
};

export const TwentySecMoneyPart2Video: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#080808" }}>
      <Audio src={staticFile("audio/20-sec-money-part-2/master_audio.mp3")} volume={1} />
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
