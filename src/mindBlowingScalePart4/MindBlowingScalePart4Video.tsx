import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { SCENES, SPACE_BRAND_THEME } from "./constants";
import {
  BleachersElectronsHero,
  ElectricBumpersHero,
  EmptySpaceHookHero,
  EmptyVoidGapHero,
  ForceFieldCloseHero,
  HandDeskQuestionHero,
  NeverTouchSealHero,
  NucleusCoreHero,
  StadiumMarbleHero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  empty_space_hook: <EmptySpaceHookHero />,
  hand_desk_question: <HandDeskQuestionHero />,
  stadium_marble: <StadiumMarbleHero />,
  nucleus_core: <NucleusCoreHero />,
  bleachers_electrons: <BleachersElectronsHero />,
  empty_void_gap: <EmptyVoidGapHero />,
  electric_bumpers: <ElectricBumpersHero />,
  never_touch_seal: <NeverTouchSealHero />,
  force_field_close: <ForceFieldCloseHero />,
};

export const MindBlowingScalePart4Video: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#080808" }}>
    <Audio src={staticFile("audio/mind-blowing-scale-part-4/master_audio.mp3")} volume={1} />
    {SCENES.map((scene) => (
      <Sequence key={scene.id} from={scene.startFrame} durationInFrames={scene.durationFrames} name={`${scene.id}_${scene.slug}`}>
        <UnifiedSceneRenderer scene={scene} brandTheme={SPACE_BRAND_THEME} fallbackHero={HERO_MAP[scene.slug]} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
