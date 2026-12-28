import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { SCENES, TECH_BRAND_THEME } from "./constants";
import {
  CameraBlindHero,
  FakePaymentHero,
  FeelEdgeHero,
  NormalSquareHero,
  PreviewSealHero,
  ReadsSquaresHero,
  StickerHookHero,
  StickerSwapHero,
  TwoSecCheckHero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  sticker_hook: <StickerHookHero />,
  sticker_swap: <StickerSwapHero />,
  normal_square: <NormalSquareHero />,
  camera_blind: <CameraBlindHero />,
  reads_squares: <ReadsSquaresHero />,
  fake_payment: <FakePaymentHero />,
  two_sec_check: <TwoSecCheckHero />,
  feel_edge: <FeelEdgeHero />,
  preview_seal: <PreviewSealHero />,
};

export const HiddenPrivacyTrapsPart4Video: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#080808" }}>
    <Audio src={staticFile("audio/hidden-privacy-traps-part-4/master_audio.mp3")} volume={1} />
    {SCENES.map((scene) => (
      <Sequence key={scene.id} from={scene.startFrame} durationInFrames={scene.durationFrames} name={`${scene.id}_${scene.slug}`}>
        <UnifiedSceneRenderer scene={scene} brandTheme={TECH_BRAND_THEME} fallbackHero={HERO_MAP[scene.slug]} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
