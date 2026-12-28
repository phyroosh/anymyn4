import React from "react";
import { Composition, registerRoot } from "remotion";
import {
  VIDEO_DURATION_FRAMES,
  VIDEO_FPS,
  VIDEO_HEIGHT,
  VIDEO_WIDTH,
} from "./constants";
import { TwentySecLifePart4Video } from "./TwentySecLifePart4Video";

const RemotionRoot: React.FC = () =>
  React.createElement(Composition, {
    id: "TwentySecLifePart4",
    component: TwentySecLifePart4Video,
    durationInFrames: VIDEO_DURATION_FRAMES,
    fps: VIDEO_FPS,
    width: VIDEO_WIDTH,
    height: VIDEO_HEIGHT,
  });

registerRoot(RemotionRoot);
