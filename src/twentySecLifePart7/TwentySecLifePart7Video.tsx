import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { SCENES, TSL_BRAND_THEME } from "./constants";
import {
  ChangedStoryHero,
  GiantLawnSignHero,
  HelpfulTypeHero,
  HugeFavorHookHero,
  SeventeenPctHero,
  SeventySixPctHero,
  TinyWindowCardHero,
  TwoWeeksLaterHero,
  WearTheBadgeHero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  huge_favor_hook: <HugeFavorHookHero />,
  giant_lawn_sign: <GiantLawnSignHero />,
  seventeen_pct: <SeventeenPctHero />,
  tiny_window_card: <TinyWindowCardHero />,
  two_weeks_later: <TwoWeeksLaterHero />,
  seventy_six_pct: <SeventySixPctHero />,
  changed_story: <ChangedStoryHero />,
  helpful_type: <HelpfulTypeHero />,
  wear_the_badge: <WearTheBadgeHero />,
};

export const TwentySecLifePart7Video: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#080808" }}>
    <Audio src={staticFile("audio/20-sec-life-part-7/master_audio.mp3")} volume={1} />
    {SCENES.map((scene) => (
      <Sequence key={scene.id} from={scene.startFrame} durationInFrames={scene.durationFrames} name={`${scene.id}_${scene.slug}`}>
        <UnifiedSceneRenderer scene={scene} brandTheme={TSL_BRAND_THEME} fallbackHero={HERO_MAP[scene.slug]} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
