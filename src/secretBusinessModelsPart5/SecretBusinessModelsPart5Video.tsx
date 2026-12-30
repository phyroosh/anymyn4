import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { BIZ_BRAND_THEME, SCENES } from "./constants";
import {
  BackOfficeHero,
  BankRateHero,
  BringOwnLoanHero,
  DealerHookHero,
  DealerMarkupHero,
  LemonadeStrawHero,
  SeventeenHundredHero,
  TinyBumpHero,
  WindshieldBaitHero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  dealer_hook: <DealerHookHero />,
  lemonade_straw: <LemonadeStrawHero />,
  windshield_bait: <WindshieldBaitHero />,
  back_office: <BackOfficeHero />,
  bank_rate: <BankRateHero />,
  dealer_markup: <DealerMarkupHero />,
  tiny_bump: <TinyBumpHero />,
  seventeen_hundred: <SeventeenHundredHero />,
  bring_own_loan: <BringOwnLoanHero />,
};

export const SecretBusinessModelsPart5Video: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#080808" }}>
    <Audio src={staticFile("audio/secret-business-models-part-5/master_audio.mp3")} volume={1} />
    {SCENES.map((scene) => (
      <Sequence key={scene.id} from={scene.startFrame} durationInFrames={scene.durationFrames} name={`${scene.id}_${scene.slug}`}>
        <UnifiedSceneRenderer scene={scene} brandTheme={BIZ_BRAND_THEME} fallbackHero={HERO_MAP[scene.slug]} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
