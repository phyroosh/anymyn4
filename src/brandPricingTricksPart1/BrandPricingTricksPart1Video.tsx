import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { BUSINESS_THINGS_THEME, SCENES } from "./constants";
import {
  DoorMagnetHero,
  FrozenTagHero,
  FullCartHero,
  InflationThermometerHero,
  ProfitSplitHero,
  RisingPricesHero,
  SpotterBadgeHero,
  StillBuckFiftyHero,
  TakeawayResolutionHero,
  TrustCardHero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  rising_prices: <RisingPricesHero />,
  still_buck_fifty: <StillBuckFiftyHero />,
  inflation_thermometer: <InflationThermometerHero />,
  frozen_tag: <FrozenTagHero />,
  door_magnet: <DoorMagnetHero />,
  trust_card: <TrustCardHero />,
  profit_split: <ProfitSplitHero />,
  full_cart: <FullCartHero />,
  spotter_badge: <SpotterBadgeHero />,
  takeaway_resolution: <TakeawayResolutionHero />,
};

export const BrandPricingTricksPart1Video: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#080808" }}>
      <Audio
        src={staticFile("audio/brand-pricing-tricks-part-1/master_audio.mp3")}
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
            brandTheme={BUSINESS_THINGS_THEME}
            fallbackHero={HERO_MAP[scene.slug]}
          />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
