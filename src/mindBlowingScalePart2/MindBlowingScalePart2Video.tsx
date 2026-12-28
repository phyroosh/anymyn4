import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { SCENES, SPACE_BRAND_THEME } from "./constants";
import {
  AddZerosHero,
  BabyRentHero,
  BillionYearsHero,
  CalendarTrickHero,
  CousinsHookHero,
  LoopSealHero,
  MillionDaysHero,
  ThousandBiggerHero,
  TrillionIceAgeHero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  cousins_hook: <CousinsHookHero />,
  calendar_trick: <CalendarTrickHero />,
  million_days: <MillionDaysHero />,
  add_zeros: <AddZerosHero />,
  billion_years: <BillionYearsHero />,
  baby_rent: <BabyRentHero />,
  thousand_bigger: <ThousandBiggerHero />,
  trillion_ice_age: <TrillionIceAgeHero />,
  loop_seal: <LoopSealHero />,
};

export const MindBlowingScalePart2Video: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#080808" }}>
      <Audio src={staticFile("audio/mind-blowing-scale-part-2/master_audio.mp3")} volume={1} />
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
