import React from "react";
import { AbsoluteFill, Composition } from "remotion";
import { HowMoneyWorksVideo } from "./howMoneyWorksTest/HowMoneyWorksVideo";
import {
  VIDEO_DURATION_FRAMES,
  VIDEO_FPS,
  VIDEO_HEIGHT,
  VIDEO_WIDTH,
} from "./howMoneyWorksTest/constants";
import { DemocracyVsDictatorshipVideo } from "./democracyVsDictatorship/DemocracyVsDictatorshipVideo";
import {
  DVD_DURATION_FRAMES,
  DVD_FPS,
  DVD_HEIGHT,
  DVD_WIDTH,
} from "./democracyVsDictatorship/constants";

const PlaceholderPiece: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0a0a0c",
        color: "#f4f4f5",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "Inter, system-ui, sans-serif",
        fontSize: 48,
        fontWeight: 600,
        letterSpacing: "-0.02em",
      }}
    >
      anymyn4 — Ready
    </AbsoluteFill>
  );
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="piece"
        component={PlaceholderPiece}
        durationInFrames={90}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="HowMoneyWorksTest"
        component={HowMoneyWorksVideo}
        durationInFrames={VIDEO_DURATION_FRAMES}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />
      <Composition
        id="DemocracyVsDictatorship"
        component={DemocracyVsDictatorshipVideo}
        durationInFrames={DVD_DURATION_FRAMES}
        fps={DVD_FPS}
        width={DVD_WIDTH}
        height={DVD_HEIGHT}
      />
    </>
  );
};
