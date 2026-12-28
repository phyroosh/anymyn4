import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { SCENES, TECHTHINGS_THEME } from "./constants";
import {
  AdBuyersHero,
  BackWindowHero,
  BurnsGasHero,
  CheckTheBillHero,
  FreeTaxiHero,
  HiddenTrackersHero,
  HookVpnHero,
  OneTapFixHero,
  ServerBillsHero,
  SevenOfTenHero,
  ShareSpeedHero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  hook_vpn: <HookVpnHero />,
  free_taxi: <FreeTaxiHero />,
  burns_gas: <BurnsGasHero />,
  back_window: <BackWindowHero />,
  server_bills: <ServerBillsHero />,
  hidden_trackers: <HiddenTrackersHero />,
  seven_of_ten: <SevenOfTenHero />,
  ad_buyers: <AdBuyersHero />,
  share_speed: <ShareSpeedHero />,
  one_tap_fix: <OneTapFixHero />,
  check_the_bill: <CheckTheBillHero />,
};

export const HiddenPrivacyTrapsPart1Video: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#080808" }}>
      <Audio src={staticFile("audio/hidden-privacy-traps-part-1/master_audio.mp3")} volume={1} />
      {SCENES.map((scene) => (
        <Sequence
          key={scene.id}
          from={scene.startFrame}
          durationInFrames={scene.durationFrames}
          name={`${scene.id}_${scene.slug}`}
        >
          <UnifiedSceneRenderer
            scene={scene}
            brandTheme={TECHTHINGS_THEME}
            fallbackHero={HERO_MAP[scene.slug]}
          />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
