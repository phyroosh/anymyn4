import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { BUSINESS_BRAND_THEME, SCENES } from "./constants";
import {
  BrainClicksHero,
  CurvingPathHero,
  GruenTrapHero,
  LampToCartHero,
  NotMistakeHero,
  ShortcutSealHero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  lamp_to_cart: <LampToCartHero />,
  not_mistake: <NotMistakeHero />,
  gruen_trap: <GruenTrapHero />,
  curving_path: <CurvingPathHero />,
  brain_clicks: <BrainClicksHero />,
  shortcut_seal: <ShortcutSealHero />,
};

export const TwentySecBusinessPart2Video: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#080808" }}>
      <Audio
        src={staticFile("audio/20-sec-business-part-2/master_audio.mp3")}
        volume={1}
      />
      {SCENES.map((scene) => (
        <Sequence
          key={scene.id}
          from={scene.startFrame}
          durationInFrames={scene.durationFrames}
          name={`${scene.id}_${scene.slug}`}
        >
          <UnifiedSceneRenderer
            scene={scene}
            brandTheme={BUSINESS_BRAND_THEME}
            fallbackHero={HERO_MAP[scene.slug]}
          />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
