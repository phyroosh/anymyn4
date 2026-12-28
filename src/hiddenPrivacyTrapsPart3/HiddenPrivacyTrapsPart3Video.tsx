import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { SCENES, TECH_BRAND_THEME } from "./constants";
import {
  AutoJoinTrapHero,
  CafeGuestFreeHero,
  CellDataSealHero,
  CopycatHookHero,
  FakeMailboxHero,
  OutsideLabelHero,
  OwnDoorwayHero,
  SealedEnvelopeHero,
  SkipOpenWifiHero,
  TrickPopupHero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  copycat_hook: <CopycatHookHero />,
  fake_mailbox: <FakeMailboxHero />,
  cafe_guest_free: <CafeGuestFreeHero />,
  auto_join_trap: <AutoJoinTrapHero />,
  own_doorway: <OwnDoorwayHero />,
  sealed_envelope: <SealedEnvelopeHero />,
  outside_label: <OutsideLabelHero />,
  trick_popup: <TrickPopupHero />,
  skip_open_wifi: <SkipOpenWifiHero />,
  cell_data_seal: <CellDataSealHero />,
};

export const HiddenPrivacyTrapsPart3Video: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#080808" }}>
    <Audio src={staticFile("audio/hidden-privacy-traps-part-3/master_audio.mp3")} volume={1} />
    {SCENES.map((scene) => (
      <Sequence key={scene.id} from={scene.startFrame} durationInFrames={scene.durationFrames} name={`${scene.id}_${scene.slug}`}>
        <UnifiedSceneRenderer scene={scene} brandTheme={TECH_BRAND_THEME} fallbackHero={HERO_MAP[scene.slug]} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
