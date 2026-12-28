import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { BUSINESS_BRAND_THEME, SCENES } from "./constants";
import {
  CornMarkupHero,
  EightyCentsHero,
  MarqueeSealHero,
  NotSnackShopsHero,
  OpeningWeekendHero,
  PaysTheLightsHero,
  PopcornVsTicketHero,
  RegisterHollywoodHero,
  RegisterSnacksHero,
  TwoRegistersHero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  popcorn_vs_ticket: <PopcornVsTicketHero />,
  corn_markup: <CornMarkupHero />,
  two_registers: <TwoRegistersHero />,
  register_hollywood: <RegisterHollywoodHero />,
  opening_weekend: <OpeningWeekendHero />,
  register_snacks: <RegisterSnacksHero />,
  eighty_cents: <EightyCentsHero />,
  pays_the_lights: <PaysTheLightsHero />,
  not_snack_shops: <NotSnackShopsHero />,
  marquee_seal: <MarqueeSealHero />,
};

export const BrandPricingTricksPart2Video: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#080808" }}>
      <Audio
        src={staticFile("audio/brand-pricing-tricks-part-2/master_audio.mp3")}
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
