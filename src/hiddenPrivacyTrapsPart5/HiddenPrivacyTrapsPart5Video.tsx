import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { SCENES, TECH_BRAND_THEME } from "./constants";
import {
  AppsBegDataHero,
  BorrowPenMetaphorHero,
  FlashlightHookHero,
  MonthlySettingsHero,
  OneKeySealHero,
  RealPriceFreeHero,
  TapDontAllowHero,
  TinyLightContrastHero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  flashlight_hook: <FlashlightHookHero />,
  tiny_light_contrast: <TinyLightContrastHero />,
  borrow_pen_metaphor: <BorrowPenMetaphorHero />,
  apps_beg_data: <AppsBegDataHero />,
  real_price_free: <RealPriceFreeHero />,
  tap_dont_allow: <TapDontAllowHero />,
  monthly_settings: <MonthlySettingsHero />,
  one_key_seal: <OneKeySealHero />,
};

export const HiddenPrivacyTrapsPart5Video: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#080808" }}>
    <Audio src={staticFile("audio/hidden-privacy-traps-part-5/master_audio.mp3")} volume={1} />
    {SCENES.map((scene) => (
      <Sequence key={scene.id} from={scene.startFrame} durationInFrames={scene.durationFrames} name={`${scene.id}_${scene.slug}`}>
        <UnifiedSceneRenderer scene={scene} brandTheme={TECH_BRAND_THEME} fallbackHero={HERO_MAP[scene.slug]} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
