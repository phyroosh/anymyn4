import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { LIFETHINGS_BRAND_THEME, SCENES } from "./constants";
import {
  ChaseMomentsSealHero,
  HookThermostatHero,
  JoyDialNeutralHero,
  NewShoesWinHero,
  SeventyDegreesHero,
  ShinyShelfHero,
  SmallMomentsHero,
  SurprisesBeatHero,
  TuesdayNormalHero,
  TwentyMinutesHero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  hook_thermostat: <HookThermostatHero />,
  new_shoes_win: <NewShoesWinHero />,
  twenty_minutes: <TwentyMinutesHero />,
  tuesday_normal: <TuesdayNormalHero />,
  seventy_degrees: <SeventyDegreesHero />,
  joy_dial_neutral: <JoyDialNeutralHero />,
  shiny_shelf: <ShinyShelfHero />,
  small_moments: <SmallMomentsHero />,
  surprises_beat: <SurprisesBeatHero />,
  chase_moments_seal: <ChaseMomentsSealHero />,
};

export const LifethingsPart14Video: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#080808" }}>
    <Audio src={staticFile("audio/lifethings-part-14/master_audio.mp3")} volume={1} />
    {SCENES.map((scene) => (
      <Sequence key={scene.id} from={scene.startFrame} durationInFrames={scene.durationFrames} name={`${scene.id}_${scene.slug}`}>
        <UnifiedSceneRenderer scene={scene} brandTheme={LIFETHINGS_BRAND_THEME} fallbackHero={HERO_MAP[scene.slug]} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
