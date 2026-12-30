import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { SCENES, SPACE_BRAND_THEME } from "./constants";
import {
  BirthdayHookHero,
  EarthVsNeptuneHero,
  Found1846Hero,
  HalfHumanLifeHero,
  HugeRacetrackHero,
  NextBirthdaySealHero,
  WhySoSlowHero,
  Year165Hero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  birthday_hook: <BirthdayHookHero />,
  found_1846_2011: <Found1846Hero />,
  year_165: <Year165Hero />,
  why_so_slow: <WhySoSlowHero />,
  huge_racetrack: <HugeRacetrackHero />,
  earth_vs_neptune: <EarthVsNeptuneHero />,
  half_human_life: <HalfHumanLifeHero />,
  next_birthday_seal: <NextBirthdaySealHero />,
};

export const TwentySecSpacePart5Video: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#080808" }}>
    <Audio src={staticFile("audio/20-sec-space-part-5/master_audio.mp3")} volume={1} />
    {SCENES.map((scene) => (
      <Sequence key={scene.id} from={scene.startFrame} durationInFrames={scene.durationFrames} name={`${scene.id}_${scene.slug}`}>
        <UnifiedSceneRenderer scene={scene} brandTheme={SPACE_BRAND_THEME} fallbackHero={HERO_MAP[scene.slug]} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
