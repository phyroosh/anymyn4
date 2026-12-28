import React from "react";
import { Composition, registerRoot } from "remotion";
import { SecretBusinessModelsPart4Video } from "./SecretBusinessModelsPart4Video";
import { VIDEO_DURATION_FRAMES, VIDEO_FPS, VIDEO_HEIGHT, VIDEO_WIDTH } from "./constants";

const RemotionRoot: React.FC = () =>
  React.createElement(Composition, {
    id: "SecretBusinessModelsPart4",
    component: SecretBusinessModelsPart4Video,
    durationInFrames: VIDEO_DURATION_FRAMES,
    fps: VIDEO_FPS,
    width: VIDEO_WIDTH,
    height: VIDEO_HEIGHT,
  });

registerRoot(RemotionRoot);
