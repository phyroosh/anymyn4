import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { LIFETHINGS_BRAND_THEME, SCENES } from "./constants";
import {
  CalmLineSealHero,
  CalmLineSetupHero,
  ExactScriptHero,
  FriendlyBookmarkHero,
  HandOverPowerHero,
  HookCutoffHero,
  PalmStopSignHero,
  QuietClearZeroHero,
  ShrinkOrSnapHero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  hook_cutoff: <HookCutoffHero />,
  shrink_or_snap: <ShrinkOrSnapHero />,
  hand_over_power: <HandOverPowerHero />,
  calm_line_setup: <CalmLineSetupHero />,
  palm_stop_sign: <PalmStopSignHero />,
  exact_script: <ExactScriptHero />,
  friendly_bookmark: <FriendlyBookmarkHero />,
  quiet_clear_zero: <QuietClearZeroHero />,
  calm_line_seal: <CalmLineSealHero />,
};

export const QuietPowerPart4Video: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#080808" }}>
    <Audio src={staticFile("audio/quiet-power-part-4/master_audio.mp3")} volume={1} />
    {SCENES.map((scene) => (
      <Sequence key={scene.id} from={scene.startFrame} durationInFrames={scene.durationFrames} name={`${scene.id}_${scene.slug}`}>
        <UnifiedSceneRenderer scene={scene} brandTheme={LIFETHINGS_BRAND_THEME} fallbackHero={HERO_MAP[scene.slug]} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
