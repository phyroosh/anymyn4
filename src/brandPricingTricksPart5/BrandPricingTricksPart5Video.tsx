import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { BIZ_BRAND_THEME, SCENES } from "./constants";
import {
  BillJumpHero,
  BrainAlarmHero,
  BrainQuietHero,
  CashStingHero,
  EraseSymbolHero,
  ExtraSnackHero,
  MenuHookHero,
  WatchNumbersHero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  menu_hook: <MenuHookHero />,
  brain_alarm: <BrainAlarmHero />,
  cash_sting: <CashStingHero />,
  erase_symbol: <EraseSymbolHero />,
  brain_quiet: <BrainQuietHero />,
  extra_snack: <ExtraSnackHero />,
  bill_jump: <BillJumpHero />,
  watch_numbers: <WatchNumbersHero />,
};

export const BrandPricingTricksPart5Video: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#080808" }}>
    <Audio src={staticFile("audio/brand-pricing-tricks-part-5/master_audio.mp3")} volume={1} />
    {SCENES.map((scene) => (
      <Sequence key={scene.id} from={scene.startFrame} durationInFrames={scene.durationFrames} name={`${scene.id}_${scene.slug}`}>
        <UnifiedSceneRenderer scene={scene} brandTheme={BIZ_BRAND_THEME} fallbackHero={HERO_MAP[scene.slug]} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
