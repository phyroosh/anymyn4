import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { BIZ_BRAND_THEME, SCENES } from "./constants";
import {
  CrowdedRackHero,
  EmptyShelfHookHero,
  MuseumFrameHero,
  RareSpecialHero,
  SellingTheAirHero,
  SpotlightBagHero,
  SpotlightSealHero,
  TenFootWallHero,
  WallMathCompareHero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  empty_shelf_hook: <EmptyShelfHookHero />,
  ten_foot_wall: <TenFootWallHero />,
  crowded_rack: <CrowdedRackHero />,
  spotlight_bag: <SpotlightBagHero />,
  museum_frame: <MuseumFrameHero />,
  rare_special: <RareSpecialHero />,
  wall_math_compare: <WallMathCompareHero />,
  selling_the_air: <SellingTheAirHero />,
  spotlight_seal: <SpotlightSealHero />,
};

export const BrandPricingTricksPart4Video: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#080808" }}>
    <Audio src={staticFile("audio/brand-pricing-tricks-part-4/master_audio.mp3")} volume={1} />
    {SCENES.map((scene) => (
      <Sequence key={scene.id} from={scene.startFrame} durationInFrames={scene.durationFrames} name={`${scene.id}_${scene.slug}`}>
        <UnifiedSceneRenderer scene={scene} brandTheme={BIZ_BRAND_THEME} fallbackHero={HERO_MAP[scene.slug]} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
