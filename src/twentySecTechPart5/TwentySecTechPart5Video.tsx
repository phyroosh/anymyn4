import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { SCENES, TECH_BRAND_THEME } from "./constants";
import {
  BigBookTocHero,
  DeleteHookHero,
  HidesPathSealHero,
  MarkedFreeHero,
  OlderDrivesHero,
  PagesStayHero,
  RipsOneLineHero,
  SsdTrimHero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  delete_hook: <DeleteHookHero />,
  big_book_toc: <BigBookTocHero />,
  rips_one_line: <RipsOneLineHero />,
  pages_stay: <PagesStayHero />,
  marked_free: <MarkedFreeHero />,
  older_drives: <OlderDrivesHero />,
  ssd_trim: <SsdTrimHero />,
  hides_path_seal: <HidesPathSealHero />,
};

export const TwentySecTechPart5Video: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#080808" }}>
    <Audio src={staticFile("audio/20-sec-tech-part-5/master_audio.mp3")} volume={1} />
    {SCENES.map((scene) => (
      <Sequence key={scene.id} from={scene.startFrame} durationInFrames={scene.durationFrames} name={`${scene.id}_${scene.slug}`}>
        <UnifiedSceneRenderer scene={scene} brandTheme={TECH_BRAND_THEME} fallbackHero={HERO_MAP[scene.slug]} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
