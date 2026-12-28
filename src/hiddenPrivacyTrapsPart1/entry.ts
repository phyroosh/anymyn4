import React from "react";
import { Composition, registerRoot } from "remotion";
import {
  VIDEO_DURATION_FRAMES,
  VIDEO_FPS,
  VIDEO_HEIGHT,
  VIDEO_WIDTH,
} from "./constants";
import { HiddenPrivacyTrapsPart1Video } from "./HiddenPrivacyTrapsPart1Video";

export const HiddenPrivacyTrapsPart1Root: React.FC = () =>
  React.createElement(Composition, {
    id: "HiddenPrivacyTrapsPart1",
    component: HiddenPrivacyTrapsPart1Video,
    durationInFrames: VIDEO_DURATION_FRAMES,
    fps: VIDEO_FPS,
    width: VIDEO_WIDTH,
    height: VIDEO_HEIGHT,
  });

registerRoot(HiddenPrivacyTrapsPart1Root);
