import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { BIZ_BRAND_THEME, SCENES } from "./constants";
import {
  CasinoClockHookHero,
  CheckWatchHero,
  CozyCaveHero,
  MoreSpentHero,
  NoonOrTwoHero,
  NoWindowsHero,
  TwoToFourHero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  casino_clock_hook: <CasinoClockHookHero />,
  no_windows: <NoWindowsHero />,
  cozy_cave: <CozyCaveHero />,
  noon_or_two: <NoonOrTwoHero />,
  two_to_four: <TwoToFourHero />,
  more_spent: <MoreSpentHero />,
  check_watch: <CheckWatchHero />,
};

export const TwentySecBusinessPart5Video: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#080808" }}>
    <Audio src={staticFile("audio/20-sec-business-part-5/master_audio.mp3")} volume={1} />
    {SCENES.map((scene) => (
      <Sequence key={scene.id} from={scene.startFrame} durationInFrames={scene.durationFrames} name={`${scene.id}_${scene.slug}`}>
        <UnifiedSceneRenderer scene={scene} brandTheme={BIZ_BRAND_THEME} fallbackHero={HERO_MAP[scene.slug]} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
