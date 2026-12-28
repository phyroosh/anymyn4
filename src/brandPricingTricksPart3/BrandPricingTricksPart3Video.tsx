import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { BIZ_BRAND_THEME, SCENES } from "./constants";
import {
  BoldNineFocusHero,
  CandyBarShelfHero,
  LeftToRightEyesHero,
  MagicDecimalDotHero,
  NineSomethingStampHero,
  PennyDropHookHero,
  RoundUpSealHero,
  StoresEverywhereHero,
  TwinsOneCentHero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  penny_drop_hook: <PennyDropHookHero />,
  twins_one_cent: <TwinsOneCentHero />,
  left_to_right_eyes: <LeftToRightEyesHero />,
  bold_nine_focus: <BoldNineFocusHero />,
  nine_something_stamp: <NineSomethingStampHero />,
  candy_bar_shelf: <CandyBarShelfHero />,
  magic_decimal_dot: <MagicDecimalDotHero />,
  stores_everywhere: <StoresEverywhereHero />,
  round_up_seal: <RoundUpSealHero />,
};

export const BrandPricingTricksPart3Video: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#080808" }}>
    <Audio src={staticFile("audio/brand-pricing-tricks-part-3/master_audio.mp3")} volume={1} />
    {SCENES.map((scene) => (
      <Sequence key={scene.id} from={scene.startFrame} durationInFrames={scene.durationFrames} name={`${scene.id}_${scene.slug}`}>
        <UnifiedSceneRenderer scene={scene} brandTheme={BIZ_BRAND_THEME} fallbackHero={HERO_MAP[scene.slug]} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
