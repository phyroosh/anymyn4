import React from "react";
import { Composition, registerRoot } from "remotion";
import {
  VIDEO_DURATION_FRAMES,
  VIDEO_FPS,
  VIDEO_HEIGHT,
  VIDEO_WIDTH,
} from "./constants";
import { HiddenPrivacyTrapsPart2Video } from "./HiddenPrivacyTrapsPart2Video";

export const HiddenPrivacyTrapsPart2Root: React.FC = () =>
  React.createElement(Composition, {
    id: "HiddenPrivacyTrapsPart2",
    component: HiddenPrivacyTrapsPart2Video,
    durationInFrames: VIDEO_DURATION_FRAMES,
    fps: VIDEO_FPS,
    width: VIDEO_WIDTH,
    height: VIDEO_HEIGHT,
  });

registerRoot(HiddenPrivacyTrapsPart2Root);
