import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { SCENES, TECH_BRAND_THEME } from "./constants";
import {
  CallBackSealHero,
  MathFingerprintHero,
  NoChopHero,
  NumberListHero,
  SheetMusicHero,
  ThousandsHoursHero,
  ThreeSecHookHero,
  ThreeTraitsHero,
  VoicemailRiskHero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  three_sec_hook: <ThreeSecHookHero />,
  no_chop: <NoChopHero />,
  math_fingerprint: <MathFingerprintHero />,
  three_traits: <ThreeTraitsHero />,
  number_list: <NumberListHero />,
  thousands_hours: <ThousandsHoursHero />,
  sheet_music: <SheetMusicHero />,
  voicemail_risk: <VoicemailRiskHero />,
  call_back_seal: <CallBackSealHero />,
};

export const HowAiActuallyWorksPart4Video: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#080808" }}>
    <Audio src={staticFile("audio/how-ai-actually-works-part-4/master_audio.mp3")} volume={1} />
    {SCENES.map((scene) => (
      <Sequence key={scene.id} from={scene.startFrame} durationInFrames={scene.durationFrames} name={`${scene.id}_${scene.slug}`}>
        <UnifiedSceneRenderer scene={scene} brandTheme={TECH_BRAND_THEME} fallbackHero={HERO_MAP[scene.slug]} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
