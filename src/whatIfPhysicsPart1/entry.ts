import React from "react";
import { Composition, registerRoot } from "remotion";
import {
  VIDEO_DURATION_FRAMES,
  VIDEO_FPS,
  VIDEO_HEIGHT,
  VIDEO_WIDTH,
} from "./constants";
import { WhatIfPhysicsPart1Video } from "./WhatIfPhysicsPart1Video";

const Root: React.FC = () => {
  return React.createElement(Composition, {
    id: "WhatIfPhysicsPart1",
    component: WhatIfPhysicsPart1Video,
    durationInFrames: VIDEO_DURATION_FRAMES,
    fps: VIDEO_FPS,
    width: VIDEO_WIDTH,
    height: VIDEO_HEIGHT,
  });
};

registerRoot(Root);
