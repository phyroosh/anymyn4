import React from "react";
import { Composition, registerRoot } from "remotion";
import {
  VIDEO_DURATION_FRAMES,
  VIDEO_FPS,
  VIDEO_HEIGHT,
  VIDEO_WIDTH,
} from "./constants";
import { LearnMoneyPart5Video } from "./LearnMoneyPart5Video";

const LearnMoneyPart5Root: React.FC = () =>
  React.createElement(Composition, {
    id: "LearnMoneyPart5",
    component: LearnMoneyPart5Video,
    durationInFrames: VIDEO_DURATION_FRAMES,
    fps: VIDEO_FPS,
    width: VIDEO_WIDTH,
    height: VIDEO_HEIGHT,
  });

registerRoot(LearnMoneyPart5Root);
