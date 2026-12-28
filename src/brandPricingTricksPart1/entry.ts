import React from "react";
import { Composition, registerRoot } from "remotion";
import { BrandPricingTricksPart1Video } from "./BrandPricingTricksPart1Video";
import {
  VIDEO_DURATION_FRAMES,
  VIDEO_FPS,
  VIDEO_HEIGHT,
  VIDEO_WIDTH,
} from "./constants";

const Root: React.FC = () => {
  return React.createElement(Composition, {
    id: "BrandPricingTricksPart1",
    component: BrandPricingTricksPart1Video,
    durationInFrames: VIDEO_DURATION_FRAMES,
    fps: VIDEO_FPS,
    width: VIDEO_WIDTH,
    height: VIDEO_HEIGHT,
  });
};

registerRoot(Root);
