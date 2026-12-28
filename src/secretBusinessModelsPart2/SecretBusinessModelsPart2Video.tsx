import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { BUSINESS_BRAND_THEME, SCENES } from "./constants";
import {
  BurgerHookHero,
  CornerLeaseHero,
  EmpireSealHero,
  LandlordStampHero,
  MarginGapHero,
  RentVsBurgersHero,
  RevenueVaultHero,
  StoresSplitHero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  burger_hook: <BurgerHookHero />,
  stores_split: <StoresSplitHero />,
  how_26b: <RevenueVaultHero />,
  landlord_stamp: <LandlordStampHero />,
  corner_lease: <CornerLeaseHero />,
  rent_vs_burgers: <RentVsBurgersHero />,
  margin_gap: <MarginGapHero />,
  empire_seal: <EmpireSealHero />,
};

export const SecretBusinessModelsPart2Video: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#080808" }}>
      <Audio
        src={staticFile("audio/secret-business-models-part-2/master_audio.mp3")}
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
