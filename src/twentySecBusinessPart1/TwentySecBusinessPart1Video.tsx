import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { BUSINESS_BRAND_THEME, SCENES } from "./constants";
import {
  GallonShockHero,
  HowMathHero,
  LockedTankHero,
  PriceRefillSealHero,
  PriceShockHero,
  RazorBladeHero,
  TicketBoothHero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  price_shock: <PriceShockHero />,
  how_math: <HowMathHero />,
  ticket_booth: <TicketBoothHero />,
  locked_tank: <LockedTankHero />,
  gallon_shock: <GallonShockHero />,
  razor_blade: <RazorBladeHero />,
  price_refill_seal: <PriceRefillSealHero />,
};

export const TwentySecBusinessPart1Video: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#080808" }}>
      <Audio
        src={staticFile("audio/20-sec-business-part-1/master_audio.mp3")}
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
