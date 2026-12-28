import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { SCENES, TECHTHINGS_THEME } from "./constants";
import {
  BedroomFootprintsHero,
  HonestChecklistHero,
  HookPrivateWindowHero,
  IncognitoLabelHero,
  LocalCleanupHero,
  OutsideVisibleHero,
  WatcherIspHero,
  WatcherWebsitesHero,
  WatcherWifiHero,
  WindowLoopCloseHero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  hook_private_window: <HookPrivateWindowHero />,
  bedroom_footprints: <BedroomFootprintsHero />,
  incognito_label: <IncognitoLabelHero />,
  local_cleanup: <LocalCleanupHero />,
  outside_visible: <OutsideVisibleHero />,
  watcher_websites: <WatcherWebsitesHero />,
  watcher_wifi: <WatcherWifiHero />,
  watcher_isp: <WatcherIspHero />,
  honest_checklist: <HonestChecklistHero />,
  window_loop_close: <WindowLoopCloseHero />,
};

export const HiddenPrivacyTrapsPart2Video: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#080808" }}>
      <Audio src={staticFile("audio/hidden-privacy-traps-part-2/master_audio.mp3")} volume={1} />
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
