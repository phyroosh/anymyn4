import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { SCENES, SPACE_BRAND_THEME } from "./constants";
import {
  BackwardsSlowHero,
  BirthdayEarlyHero,
  LoopSealHero,
  OrbitClockHero,
  SoundsWeirdHero,
  SpinClockHero,
  TwoClocksHero,
  VenusHookHero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  venus_hook: <VenusHookHero />,
  sounds_weird: <SoundsWeirdHero />,
  two_clocks: <TwoClocksHero />,
  orbit_clock: <OrbitClockHero />,
  spin_clock: <SpinClockHero />,
  backwards_slow: <BackwardsSlowHero />,
  birthday_early: <BirthdayEarlyHero />,
  loop_seal: <LoopSealHero />,
};

export const TwentySecSpacePart1Video: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#080808" }}>
      <Audio src={staticFile("audio/20-sec-space-part-1/master_audio.mp3")} volume={1} />
      {SCENES.map((scene) => (
        <Sequence
          key={scene.id}
          from={scene.startFrame}
          durationInFrames={scene.durationFrames}
          name={`${scene.id}_${scene.slug}`}
        >
          <UnifiedSceneRenderer
            scene={scene}
            brandTheme={SPACE_BRAND_THEME}
            fallbackHero={HERO_MAP[scene.slug]}
          />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
