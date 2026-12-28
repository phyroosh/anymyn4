import React from "react";
import { Composition, registerRoot } from "remotion";
import { SecretBusinessModelsPart2Video } from "./SecretBusinessModelsPart2Video";
import {
  VIDEO_DURATION_FRAMES,
  VIDEO_FPS,
  VIDEO_HEIGHT,
  VIDEO_WIDTH,
} from "./constants";

const RemotionRoot: React.FC = () =>
  React.createElement(Composition, {
    id: "SecretBusinessModelsPart2",
    component: SecretBusinessModelsPart2Video,
    durationInFrames: VIDEO_DURATION_FRAMES,
    fps: VIDEO_FPS,
    width: VIDEO_WIDTH,
    height: VIDEO_HEIGHT,
  });

registerRoot(RemotionRoot);
