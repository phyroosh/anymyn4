import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { LIFETHINGS_BRAND_THEME, SCENES } from "./constants";
import {
  AnchorDropHero,
  HookMagnetHero,
  JacketTagHero,
  TossAnchorHero,
  WheelHighHero,
  WheelLowHero,
  WorthEightyHero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  hook_magnet: <HookMagnetHero />,
  wheel_low: <WheelLowHero />,
  wheel_high: <WheelHighHero />,
  anchor_drop: <AnchorDropHero />,
  jacket_tag: <JacketTagHero />,
  worth_eighty: <WorthEightyHero />,
  toss_anchor: <TossAnchorHero />,
};

export const TwentySecLifePart5Video: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#080808" }}>
    <Audio src={staticFile("audio/20-sec-life-part-5/master_audio.mp3")} volume={1} />
    {SCENES.map((scene) => (
      <Sequence key={scene.id} from={scene.startFrame} durationInFrames={scene.durationFrames} name={`${scene.id}_${scene.slug}`}>
        <UnifiedSceneRenderer scene={scene} brandTheme={LIFETHINGS_BRAND_THEME} fallbackHero={HERO_MAP[scene.slug]} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
