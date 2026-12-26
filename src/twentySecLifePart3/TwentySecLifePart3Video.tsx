import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { LIFETHINGS_BRAND_THEME, SCENES } from "./constants";
import {
  DirectAskMeterHero,
  FairTrustCompassHero,
  GiantDoorHookHero,
  ReciprocityBridgeHero,
  ShrinkTicketHero,
  ThreeXCompareHero,
  TwoYearsStampHero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  hook_huge: <GiantDoorHookHero />,
  giant_ask: <TwoYearsStampHero />,
  shrink_it: <ShrinkTicketHero />,
  direct_stat: <DirectAskMeterHero />,
  three_x_jump: <ThreeXCompareHero />,
  meet_halfway: <ReciprocityBridgeHero />,
  use_fairly: <FairTrustCompassHero />,
};

export const TwentySecLifePart3Video: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#080808" }}>
      <Audio
        src={staticFile("audio/20-sec-life-part-3/master_audio.mp3")}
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
            brandTheme={LIFETHINGS_BRAND_THEME}
            fallbackHero={HERO_MAP[scene.slug]}
          />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
