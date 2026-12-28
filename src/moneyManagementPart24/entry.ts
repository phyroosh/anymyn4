import React from "react";
import { Composition, registerRoot } from "remotion";
import {
  VIDEO_DURATION_FRAMES,
  VIDEO_FPS,
  VIDEO_HEIGHT,
  VIDEO_WIDTH,
} from "./constants";
import { MoneyManagementPart24Video } from "./MoneyManagementPart24Video";

const MoneyManagementPart24Root: React.FC = () =>
  React.createElement(Composition, {
    id: "MoneyManagementPart24",
    component: MoneyManagementPart24Video,
    durationInFrames: VIDEO_DURATION_FRAMES,
    fps: VIDEO_FPS,
    width: VIDEO_WIDTH,
    height: VIDEO_HEIGHT,
  });

registerRoot(MoneyManagementPart24Root);
