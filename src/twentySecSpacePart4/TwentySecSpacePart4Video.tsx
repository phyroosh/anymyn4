import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { SCENES, SPACE_BRAND_THEME } from "./constants";
import {
  AtomEmptyRoomHero,
  EmptySpaceGoneHero,
  MillionCarsSealHero,
  SmallSpoonWhyHero,
  StarCollapseHero,
  SunMassBallHero,
  TeaspoonHookHero,
  TwelveMilesCityHero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  teaspoon_hook: <TeaspoonHookHero />,
  small_spoon_why: <SmallSpoonWhyHero />,
  atom_empty_room: <AtomEmptyRoomHero />,
  star_collapse: <StarCollapseHero />,
  empty_space_gone: <EmptySpaceGoneHero />,
  sun_mass_ball: <SunMassBallHero />,
  twelve_miles_city: <TwelveMilesCityHero />,
  million_cars_seal: <MillionCarsSealHero />,
};

export const TwentySecSpacePart4Video: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#080808" }}>
    <Audio src={staticFile("audio/20-sec-space-part-4/master_audio.mp3")} volume={1} />
    {SCENES.map((scene) => (
      <Sequence key={scene.id} from={scene.startFrame} durationInFrames={scene.durationFrames} name={`${scene.id}_${scene.slug}`}>
        <UnifiedSceneRenderer scene={scene} brandTheme={SPACE_BRAND_THEME} fallbackHero={HERO_MAP[scene.slug]} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
