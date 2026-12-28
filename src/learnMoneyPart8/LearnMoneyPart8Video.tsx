import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { SCENES } from "./constants";
import {
  FinalLoopSealHero,
  InflationSealHero,
  NoThiefClosetHero,
  OpenLidTodayHero,
  PriceTagFlipHero,
  ShoeboxDollarHero,
  ShrinkingBasketHero,
  SnackBasketThenHero,
  TwentyFiveStepsHero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  hook_shoebox: <ShoeboxDollarHero />,
  snack_basket_then: <SnackBasketThenHero />,
  open_lid_today: <OpenLidTodayHero />,
  price_tag_flip: <PriceTagFlipHero />,
  fifty_three_cents: <ShrinkingBasketHero />,
  no_thief_closet: <NoThiefClosetHero />,
  twenty_five_steps: <TwentyFiveStepsHero />,
  inflation_stamp: <InflationSealHero />,
  final_loop_seal: <FinalLoopSealHero />,
};

export const LearnMoneyPart8Video: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#080808" }}>
      <Audio src={staticFile("audio/learn-money-part-8/master_audio.mp3")} volume={1} />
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
