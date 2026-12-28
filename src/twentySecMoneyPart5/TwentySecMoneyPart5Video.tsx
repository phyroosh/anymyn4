import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { FINANCE_BRAND_THEME, SCENES } from "./constants";
import {
  DoubleBackSealHero,
  DropToFiftyHero,
  LossHookHero,
  NopeEvenHero,
  SeventyFiveTrapHero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  loss_hook: <LossHookHero />,
  nope_even: <NopeEvenHero />,
  drop_to_fifty: <DropToFiftyHero />,
  seventy_five_trap: <SeventyFiveTrapHero />,
  double_back_seal: <DoubleBackSealHero />,
};

export const TwentySecMoneyPart5Video: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#080808" }}>
    <Audio src={staticFile("audio/20-sec-money-part-5/master_audio.mp3")} volume={1} />
    {SCENES.map((scene) => (
      <Sequence
        key={scene.id}
        from={scene.startFrame}
        durationInFrames={scene.durationFrames}
        name={`${scene.id}_${scene.slug}`}
      >
        <UnifiedSceneRenderer
          scene={scene}
          brandTheme={FINANCE_BRAND_THEME}
          fallbackHero={HERO_MAP[scene.slug]}
        />
      </Sequence>
    ))}
  </AbsoluteFill>
);
