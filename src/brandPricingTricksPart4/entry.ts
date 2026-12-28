import React from "react";
import { Composition, registerRoot } from "remotion";
import { BrandPricingTricksPart4Video } from "./BrandPricingTricksPart4Video";
import { VIDEO_DURATION_FRAMES, VIDEO_FPS, VIDEO_HEIGHT, VIDEO_WIDTH } from "./constants";

const RemotionRoot: React.FC = () =>
  React.createElement(Composition, {
    id: "BrandPricingTricksPart4",
    component: BrandPricingTricksPart4Video,
    durationInFrames: VIDEO_DURATION_FRAMES,
    fps: VIDEO_FPS,
    width: VIDEO_WIDTH,
    height: VIDEO_HEIGHT,
  });

registerRoot(RemotionRoot);
