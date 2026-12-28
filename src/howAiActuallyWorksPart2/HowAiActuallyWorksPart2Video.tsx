import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { SCENES, TECHTHINGS_THEME } from "./constants";
import {
  AttentionTakeawayHero,
  FeedPauseHookHero,
  FinishAndLoopHero,
  FlickVsFreezeHero,
  MagneticFeedRefillHero,
  NoHeartNoFollowHero,
  ScrollResetShieldHero,
  SecretScoreboardHero,
  SilentStopwatchHero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  feed_pause_hook: <FeedPauseHookHero />,
  no_heart_no_follow: <NoHeartNoFollowHero />,
  silent_stopwatch: <SilentStopwatchHero />,
  flick_vs_freeze: <FlickVsFreezeHero />,
  finish_and_loop: <FinishAndLoopHero />,
  secret_scoreboard: <SecretScoreboardHero />,
  magnetic_feed_refill: <MagneticFeedRefillHero />,
  scroll_reset_shield: <ScrollResetShieldHero />,
  attention_takeaway: <AttentionTakeawayHero />,
};

export const HowAiActuallyWorksPart2Video: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#080808" }}>
      <Audio
        src={staticFile("audio/how-ai-actually-works-part-2/master_audio.mp3")}
        volume={1}
      />
      {SCENES.map((scene) => (
        <Sequence
          key={scene.id}
          from={scene.startFrame}
          durationInFrames={scene.durationFrames}
          name={`${scene.id}_${scene.slug}`}
        >
          <UnifiedSceneRenderer
            scene={scene}
            brandTheme={TECHTHINGS_THEME}
            fallbackHero={HERO_MAP[scene.slug]}
          />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
