import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { LIFETHINGS_THEME, SCENES } from "./constants";
import {
  CalmPostureHero,
  ClosingShieldHero,
  Countdown321Hero,
  HandsAwayPowerHero,
  HeavyBallHero,
  HookRushHero,
  RushVsPauseHero,
  ScriptCardHero,
  ThreePressuresHero,
  WatchShiftHero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  hook_rush: <HookRushHero />,
  three_pressures: <ThreePressuresHero />,
  rush_vs_pause: <RushVsPauseHero />,
  hands_away_power: <HandsAwayPowerHero />,
  heavy_ball: <HeavyBallHero />,
  countdown_321: <Countdown321Hero />,
  calm_posture: <CalmPostureHero />,
  watch_shift: <WatchShiftHero />,
  script_card: <ScriptCardHero />,
  closing_shield: <ClosingShieldHero />,
};

export const QuietPowerPart1Video: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#080808" }}>
      <Audio src={staticFile("audio/quiet-power-part-1/master_audio.mp3")} volume={1} />
      {SCENES.map((scene) => (
        <Sequence
          key={scene.id}
          from={scene.startFrame}
          durationInFrames={scene.durationFrames}
          name={`${scene.id}_${scene.slug}`}
        >
          <UnifiedSceneRenderer
            scene={scene}
            brandTheme={LIFETHINGS_THEME}
            fallbackHero={HERO_MAP[scene.slug]}
          />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
