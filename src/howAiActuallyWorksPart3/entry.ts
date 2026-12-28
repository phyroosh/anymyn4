import React from "react";
import { Composition, registerRoot } from "remotion";
import { HowAiActuallyWorksPart3Video } from "./HowAiActuallyWorksPart3Video";
import { VIDEO_DURATION_FRAMES, VIDEO_FPS, VIDEO_HEIGHT, VIDEO_WIDTH } from "./constants";

const RemotionRoot: React.FC = () =>
  React.createElement(Composition, {
    id: "HowAiActuallyWorksPart3",
    component: HowAiActuallyWorksPart3Video,
    durationInFrames: VIDEO_DURATION_FRAMES,
    fps: VIDEO_FPS,
    width: VIDEO_WIDTH,
    height: VIDEO_HEIGHT,
  });

registerRoot(RemotionRoot);
