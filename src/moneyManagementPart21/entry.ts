import React from "react";
import { Composition, registerRoot } from "remotion";
import {
  VIDEO_DURATION_FRAMES,
  VIDEO_FPS,
  VIDEO_HEIGHT,
  VIDEO_WIDTH,
} from "./constants";
import { MoneyManagementPart21Video } from "./MoneyManagementPart21Video";

const Root: React.FC = () =>
  React.createElement(Composition, {
    id: "MoneyManagementPart21",
    component: MoneyManagementPart21Video,
    durationInFrames: VIDEO_DURATION_FRAMES,
    fps: VIDEO_FPS,
    width: VIDEO_WIDTH,
    height: VIDEO_HEIGHT,
  });

registerRoot(Root);
