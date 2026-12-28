import React from "react";
import { Composition, registerRoot } from "remotion";
import {
  VIDEO_DURATION_FRAMES,
  VIDEO_FPS,
  VIDEO_HEIGHT,
  VIDEO_WIDTH,
} from "./constants";
import { LearnMoneyPart8Video } from "./LearnMoneyPart8Video";

const LearnMoneyPart8Root: React.FC = () =>
  React.createElement(Composition, {
    id: "LearnMoneyPart8",
    component: LearnMoneyPart8Video,
    durationInFrames: VIDEO_DURATION_FRAMES,
    fps: VIDEO_FPS,
    width: VIDEO_WIDTH,
    height: VIDEO_HEIGHT,
  });

registerRoot(LearnMoneyPart8Root);
