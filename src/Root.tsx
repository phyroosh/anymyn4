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
import { LearnMoneyPart5Video } from "./learnMoneyPart5/LearnMoneyPart5Video";
import {
  VIDEO_DURATION_FRAMES as LM5_DURATION_FRAMES,
  VIDEO_FPS as LM5_FPS,
  VIDEO_HEIGHT as LM5_HEIGHT,
  VIDEO_WIDTH as LM5_WIDTH,
} from "./learnMoneyPart5/constants";
import { MoneyManagementPart21Video } from "./moneyManagementPart21/MoneyManagementPart21Video";
import {
  VIDEO_DURATION_FRAMES as MM21_DURATION_FRAMES,
  VIDEO_FPS as MM21_FPS,
  VIDEO_HEIGHT as MM21_HEIGHT,
  VIDEO_WIDTH as MM21_WIDTH,
} from "./moneyManagementPart21/constants";
import { LifethingsPart11Video } from "./lifethingsPart11/LifethingsPart11Video";
import {
  VIDEO_DURATION_FRAMES as LT11_DURATION_FRAMES,
  VIDEO_FPS as LT11_FPS,
  VIDEO_HEIGHT as LT11_HEIGHT,
  VIDEO_WIDTH as LT11_WIDTH,
} from "./lifethingsPart11/constants";
import { TwentySecMoneyPart2Video } from "./twentySecMoneyPart2/TwentySecMoneyPart2Video";
import {
  VIDEO_DURATION_FRAMES as TSM2_DURATION_FRAMES,
  VIDEO_FPS as TSM2_FPS,
  VIDEO_HEIGHT as TSM2_HEIGHT,
  VIDEO_WIDTH as TSM2_WIDTH,
} from "./twentySecMoneyPart2/constants";
import { TwentySecLifePart3Video } from "./twentySecLifePart3/TwentySecLifePart3Video";
import {
  VIDEO_DURATION_FRAMES as TSL3_DURATION_FRAMES,
  VIDEO_FPS as TSL3_FPS,
  VIDEO_HEIGHT as TSL3_HEIGHT,
  VIDEO_WIDTH as TSL3_WIDTH,
} from "./twentySecLifePart3/constants";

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
      <Composition
        id="LearnMoneyPart5"
        component={LearnMoneyPart5Video}
        durationInFrames={LM5_DURATION_FRAMES}
        fps={LM5_FPS}
        width={LM5_WIDTH}
        height={LM5_HEIGHT}
      />
      <Composition
        id="MoneyManagementPart21"
        component={MoneyManagementPart21Video}
        durationInFrames={MM21_DURATION_FRAMES}
        fps={MM21_FPS}
        width={MM21_WIDTH}
        height={MM21_HEIGHT}
      />
      <Composition
        id="LifethingsPart11"
        component={LifethingsPart11Video}
        durationInFrames={LT11_DURATION_FRAMES}
        fps={LT11_FPS}
        width={LT11_WIDTH}
        height={LT11_HEIGHT}
      />
      <Composition
        id="TwentySecMoneyPart2"
        component={TwentySecMoneyPart2Video}
        durationInFrames={TSM2_DURATION_FRAMES}
        fps={TSM2_FPS}
        width={TSM2_WIDTH}
        height={TSM2_HEIGHT}
      />
      <Composition
        id="TwentySecLifePart3"
        component={TwentySecLifePart3Video}
        durationInFrames={TSL3_DURATION_FRAMES}
        fps={TSL3_FPS}
        width={TSL3_WIDTH}
        height={TSL3_HEIGHT}
      />
    </>
  );
};
