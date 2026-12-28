import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { BIZ_BRAND_THEME, SCENES } from "./constants";
import {
  BackWallPlanHero,
  ImpulseGrabHero,
  MilkDoorHookHero,
  NotBadDesignHero,
  ProfitPathSealHero,
  ReceiptJumpHero,
  SnackGauntletHero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  milk_door_hook: <MilkDoorHookHero />,
  back_wall_plan: <BackWallPlanHero />,
  snack_gauntlet: <SnackGauntletHero />,
  impulse_grab: <ImpulseGrabHero />,
  receipt_jump: <ReceiptJumpHero />,
  not_bad_design: <NotBadDesignHero />,
  profit_path_seal: <ProfitPathSealHero />,
};

export const TwentySecBusinessPart4Video: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#080808" }}>
    <Audio src={staticFile("audio/20-sec-business-part-4/master_audio.mp3")} volume={1} />
    {SCENES.map((scene) => (
      <Sequence key={scene.id} from={scene.startFrame} durationInFrames={scene.durationFrames} name={`${scene.id}_${scene.slug}`}>
        <UnifiedSceneRenderer scene={scene} brandTheme={BIZ_BRAND_THEME} fallbackHero={HERO_MAP[scene.slug]} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
