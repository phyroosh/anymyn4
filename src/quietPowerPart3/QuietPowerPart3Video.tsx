import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { LIFETHINGS_BRAND_THEME, SCENES } from "./constants";
import {
  AdviceShutsDoorHero,
  CalmBeatHero,
  EchoQuestionHero,
  FriendMessyHero,
  HookThreeWordsHero,
  KindNotSneakyHero,
  OneVsTenHero,
  SafeAndHeardHero,
  TryThreeSealHero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  hook_three_words: <HookThreeWordsHero />,
  friend_messy: <FriendMessyHero />,
  advice_shuts_door: <AdviceShutsDoorHero />,
  calm_beat: <CalmBeatHero />,
  echo_question: <EchoQuestionHero />,
  safe_and_heard: <SafeAndHeardHero />,
  kind_not_sneaky: <KindNotSneakyHero />,
  one_vs_ten: <OneVsTenHero />,
  try_three_seal: <TryThreeSealHero />,
};

export const QuietPowerPart3Video: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#080808" }}>
    <Audio src={staticFile("audio/quiet-power-part-3/master_audio.mp3")} volume={1} />
    {SCENES.map((scene) => (
      <Sequence key={scene.id} from={scene.startFrame} durationInFrames={scene.durationFrames} name={`${scene.id}_${scene.slug}`}>
        <UnifiedSceneRenderer scene={scene} brandTheme={LIFETHINGS_BRAND_THEME} fallbackHero={HERO_MAP[scene.slug]} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
