import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { SCENES } from "./constants";
import {
  GuiltFreeTreatsHero,
  HookRentEmptyHero,
  JarDrainBounceHero,
  LockedBillBoxHero,
  OneMessyPotHero,
  RentSafeShieldHero,
  SnackWalletAutoHero,
  TwoAccountSplitHero,
  ZeroHardStopHero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  hook_rent_empty: <HookRentEmptyHero />,
  one_messy_pot: <OneMessyPotHero />,
  jar_drain_bounce: <JarDrainBounceHero />,
  two_account_split: <TwoAccountSplitHero />,
  locked_bill_box: <LockedBillBoxHero />,
  snack_wallet_auto: <SnackWalletAutoHero />,
  guilt_free_treats: <GuiltFreeTreatsHero />,
  zero_hard_stop: <ZeroHardStopHero />,
  rent_safe_shield: <RentSafeShieldHero />,
};

export const MoneyManagementPart24Video: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#080808" }}>
      <Audio src={staticFile("audio/money-management-part-24/master_audio.mp3")} volume={1} />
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
