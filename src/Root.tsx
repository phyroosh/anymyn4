import React from "react";
import { AbsoluteFill, Composition } from "remotion";
import { MoneyManagementPart26Video } from "./moneyManagementPart26/MoneyManagementPart26Video";
import { VIDEO_DURATION_FRAMES as MM26_DURATION_FRAMES } from "./moneyManagementPart26/constants";
import { MoneyManagementPart27Video } from "./moneyManagementPart27/MoneyManagementPart27Video";
import { VIDEO_DURATION_FRAMES as MM27_DURATION_FRAMES } from "./moneyManagementPart27/constants";
import { LearnMoneyPart11Video } from "./learnMoneyPart11/LearnMoneyPart11Video";
import { VIDEO_DURATION_FRAMES as LM11_DURATION_FRAMES } from "./learnMoneyPart11/constants";
import { TwentySecMoneyPart6Video } from "./twentySecMoneyPart6/TwentySecMoneyPart6Video";
import { VIDEO_DURATION_FRAMES as TSM6_DURATION_FRAMES } from "./twentySecMoneyPart6/constants";
import { LifethingsPart16Video } from "./lifethingsPart16/LifethingsPart16Video";
import { VIDEO_DURATION_FRAMES as LT16_DURATION_FRAMES } from "./lifethingsPart16/constants";
import { QuietPowerPart5Video } from "./quietPowerPart5/QuietPowerPart5Video";
import { VIDEO_DURATION_FRAMES as QP5_DURATION_FRAMES } from "./quietPowerPart5/constants";
import { TwentySecLifePart7Video } from "./twentySecLifePart7/TwentySecLifePart7Video";
import { VIDEO_DURATION_FRAMES as TSL7_DURATION_FRAMES } from "./twentySecLifePart7/constants";
import { LearnMoneyPart10Video } from "./learnMoneyPart10/LearnMoneyPart10Video";
import { VIDEO_DURATION_FRAMES as LM10_DURATION_FRAMES } from "./learnMoneyPart10/constants";
import { TwentySecMoneyPart5Video } from "./twentySecMoneyPart5/TwentySecMoneyPart5Video";
import { VIDEO_DURATION_FRAMES as TSM5_DURATION_FRAMES } from "./twentySecMoneyPart5/constants";
import { LifethingsPart15Video } from "./lifethingsPart15/LifethingsPart15Video";
import { VIDEO_DURATION_FRAMES as LT15_DURATION_FRAMES } from "./lifethingsPart15/constants";
import { QuietPowerPart4Video } from "./quietPowerPart4/QuietPowerPart4Video";
import { VIDEO_DURATION_FRAMES as QP4_DURATION_FRAMES } from "./quietPowerPart4/constants";
import { TwentySecLifePart6Video } from "./twentySecLifePart6/TwentySecLifePart6Video";
import { VIDEO_DURATION_FRAMES as TSL6_DURATION_FRAMES } from "./twentySecLifePart6/constants";
import { HiddenPrivacyTrapsPart5Video } from "./hiddenPrivacyTrapsPart5/HiddenPrivacyTrapsPart5Video";
import { VIDEO_DURATION_FRAMES as HPT5_DURATION_FRAMES } from "./hiddenPrivacyTrapsPart5/constants";
import { HowAiActuallyWorksPart5Video } from "./howAiActuallyWorksPart5/HowAiActuallyWorksPart5Video";
import { VIDEO_DURATION_FRAMES as HAAW5_DURATION_FRAMES } from "./howAiActuallyWorksPart5/constants";
import { TwentySecTechPart5Video } from "./twentySecTechPart5/TwentySecTechPart5Video";
import { VIDEO_DURATION_FRAMES as TST5_DURATION_FRAMES } from "./twentySecTechPart5/constants";
import { HiddenPrivacyTrapsPart4Video } from "./hiddenPrivacyTrapsPart4/HiddenPrivacyTrapsPart4Video";
import { VIDEO_DURATION_FRAMES as HPT4_DURATION_FRAMES } from "./hiddenPrivacyTrapsPart4/constants";
import { HowAiActuallyWorksPart4Video } from "./howAiActuallyWorksPart4/HowAiActuallyWorksPart4Video";
import { VIDEO_DURATION_FRAMES as HAAW4_DURATION_FRAMES } from "./howAiActuallyWorksPart4/constants";
import { TwentySecTechPart4Video } from "./twentySecTechPart4/TwentySecTechPart4Video";
import { VIDEO_DURATION_FRAMES as TST4_DURATION_FRAMES } from "./twentySecTechPart4/constants";
import { BrandPricingTricksPart4Video } from "./brandPricingTricksPart4/BrandPricingTricksPart4Video";
import { VIDEO_DURATION_FRAMES as BPT4_DURATION_FRAMES } from "./brandPricingTricksPart4/constants";
import { SecretBusinessModelsPart4Video } from "./secretBusinessModelsPart4/SecretBusinessModelsPart4Video";
import { VIDEO_DURATION_FRAMES as SBM4_DURATION_FRAMES } from "./secretBusinessModelsPart4/constants";
import { TwentySecBusinessPart4Video } from "./twentySecBusinessPart4/TwentySecBusinessPart4Video";
import { VIDEO_DURATION_FRAMES as TSB4_DURATION_FRAMES } from "./twentySecBusinessPart4/constants";
import { BrandPricingTricksPart5Video } from "./brandPricingTricksPart5/BrandPricingTricksPart5Video";
import { VIDEO_DURATION_FRAMES as BPT5_DURATION_FRAMES } from "./brandPricingTricksPart5/constants";
import { SecretBusinessModelsPart5Video } from "./secretBusinessModelsPart5/SecretBusinessModelsPart5Video";
import { VIDEO_DURATION_FRAMES as SBM5_DURATION_FRAMES } from "./secretBusinessModelsPart5/constants";
import { TwentySecBusinessPart5Video } from "./twentySecBusinessPart5/TwentySecBusinessPart5Video";
import { VIDEO_DURATION_FRAMES as TSB5_DURATION_FRAMES } from "./twentySecBusinessPart5/constants";
import { MindBlowingScalePart5Video } from "./mindBlowingScalePart5/MindBlowingScalePart5Video";
import { VIDEO_DURATION_FRAMES as MBS5_DURATION_FRAMES } from "./mindBlowingScalePart5/constants";
import { WhatIfPhysicsPart5Video } from "./whatIfPhysicsPart5/WhatIfPhysicsPart5Video";
import { VIDEO_DURATION_FRAMES as WIP5_DURATION_FRAMES } from "./whatIfPhysicsPart5/constants";
import { TwentySecSpacePart5Video } from "./twentySecSpacePart5/TwentySecSpacePart5Video";
import { VIDEO_DURATION_FRAMES as TSS5_DURATION_FRAMES } from "./twentySecSpacePart5/constants";
import { MindBlowingScalePart4Video } from "./mindBlowingScalePart4/MindBlowingScalePart4Video";
import { VIDEO_DURATION_FRAMES as MBS4_DURATION_FRAMES } from "./mindBlowingScalePart4/constants";
import { WhatIfPhysicsPart4Video } from "./whatIfPhysicsPart4/WhatIfPhysicsPart4Video";
import { VIDEO_DURATION_FRAMES as WIP4_DURATION_FRAMES } from "./whatIfPhysicsPart4/constants";
import { TwentySecSpacePart4Video } from "./twentySecSpacePart4/TwentySecSpacePart4Video";
import { VIDEO_DURATION_FRAMES as TSS4_DURATION_FRAMES } from "./twentySecSpacePart4/constants";
import { HowMoneyWorksVideo } from "./howMoneyWorksTest/HowMoneyWorksVideo";
import { SecretBusinessModelsPart2Video } from "./secretBusinessModelsPart2/SecretBusinessModelsPart2Video";
import {
  VIDEO_DURATION_FRAMES as SBM2_DURATION_FRAMES,
  VIDEO_FPS as SBM2_FPS,
  VIDEO_HEIGHT as SBM2_HEIGHT,
  VIDEO_WIDTH as SBM2_WIDTH,
} from "./secretBusinessModelsPart2/constants";
import { BrandPricingTricksPart2Video } from "./brandPricingTricksPart2/BrandPricingTricksPart2Video";
import {
  VIDEO_DURATION_FRAMES as BPT2_DURATION_FRAMES,
  VIDEO_FPS as BPT2_FPS,
  VIDEO_HEIGHT as BPT2_HEIGHT,
  VIDEO_WIDTH as BPT2_WIDTH,
} from "./brandPricingTricksPart2/constants";
import { TwentySecBusinessPart2Video } from "./twentySecBusinessPart2/TwentySecBusinessPart2Video";
import {
  VIDEO_DURATION_FRAMES as TSB2_DURATION_FRAMES,
  VIDEO_FPS as TSB2_FPS,
  VIDEO_HEIGHT as TSB2_HEIGHT,
  VIDEO_WIDTH as TSB2_WIDTH,
} from "./twentySecBusinessPart2/constants";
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
import { LifethingsPart13Video } from "./lifethingsPart13/LifethingsPart13Video";
import {
  VIDEO_DURATION_FRAMES as LT13_DURATION_FRAMES,
  VIDEO_FPS as LT13_FPS,
  VIDEO_HEIGHT as LT13_HEIGHT,
  VIDEO_WIDTH as LT13_WIDTH,
} from "./lifethingsPart13/constants";
import { TwentySecMoneyPart2Video } from "./twentySecMoneyPart2/TwentySecMoneyPart2Video";
import {
  VIDEO_DURATION_FRAMES as TSM2_DURATION_FRAMES,
  VIDEO_FPS as TSM2_FPS,
  VIDEO_HEIGHT as TSM2_HEIGHT,
  VIDEO_WIDTH as TSM2_WIDTH,
} from "./twentySecMoneyPart2/constants";
import { TwentySecMoneyPart3Video } from "./twentySecMoneyPart3/TwentySecMoneyPart3Video";
import {
  VIDEO_DURATION_FRAMES as TSM3_DURATION_FRAMES,
  VIDEO_FPS as TSM3_FPS,
  VIDEO_HEIGHT as TSM3_HEIGHT,
  VIDEO_WIDTH as TSM3_WIDTH,
} from "./twentySecMoneyPart3/constants";
import { TwentySecLifePart3Video } from "./twentySecLifePart3/TwentySecLifePart3Video";
import {
  VIDEO_DURATION_FRAMES as TSL3_DURATION_FRAMES,
  VIDEO_FPS as TSL3_FPS,
  VIDEO_HEIGHT as TSL3_HEIGHT,
  VIDEO_WIDTH as TSL3_WIDTH,
} from "./twentySecLifePart3/constants";
import { TwentySecLifePart4Video } from "./twentySecLifePart4/TwentySecLifePart4Video";
import {
  VIDEO_DURATION_FRAMES as TSL4_DURATION_FRAMES,
  VIDEO_FPS as TSL4_FPS,
  VIDEO_HEIGHT as TSL4_HEIGHT,
  VIDEO_WIDTH as TSL4_WIDTH,
} from "./twentySecLifePart4/constants";
import { QuietPowerPart1Video } from "./quietPowerPart1/QuietPowerPart1Video";
import {
  VIDEO_DURATION_FRAMES as QP1_DURATION_FRAMES,
  VIDEO_FPS as QP1_FPS,
  VIDEO_HEIGHT as QP1_HEIGHT,
  VIDEO_WIDTH as QP1_WIDTH,
} from "./quietPowerPart1/constants";
import { QuietPowerPart2Video } from "./quietPowerPart2/QuietPowerPart2Video";
import {
  VIDEO_DURATION_FRAMES as QP2_DURATION_FRAMES,
  VIDEO_FPS as QP2_FPS,
  VIDEO_HEIGHT as QP2_HEIGHT,
  VIDEO_WIDTH as QP2_WIDTH,
} from "./quietPowerPart2/constants";
import { HiddenPrivacyTrapsPart1Video } from "./hiddenPrivacyTrapsPart1/HiddenPrivacyTrapsPart1Video";
import {
  VIDEO_DURATION_FRAMES as HPT1_DURATION_FRAMES,
  VIDEO_FPS as HPT1_FPS,
  VIDEO_HEIGHT as HPT1_HEIGHT,
  VIDEO_WIDTH as HPT1_WIDTH,
} from "./hiddenPrivacyTrapsPart1/constants";
import { HiddenPrivacyTrapsPart2Video } from "./hiddenPrivacyTrapsPart2/HiddenPrivacyTrapsPart2Video";
import {
  VIDEO_DURATION_FRAMES as HPT2_DURATION_FRAMES,
  VIDEO_FPS as HPT2_FPS,
  VIDEO_HEIGHT as HPT2_HEIGHT,
  VIDEO_WIDTH as HPT2_WIDTH,
} from "./hiddenPrivacyTrapsPart2/constants";
import { HowAiActuallyWorksPart1Video } from "./howAiActuallyWorksPart1/HowAiActuallyWorksPart1Video";
import {
  VIDEO_DURATION_FRAMES as HAI1_DURATION_FRAMES,
  VIDEO_FPS as HAI1_FPS,
  VIDEO_HEIGHT as HAI1_HEIGHT,
  VIDEO_WIDTH as HAI1_WIDTH,
} from "./howAiActuallyWorksPart1/constants";
import { HowAiActuallyWorksPart2Video } from "./howAiActuallyWorksPart2/HowAiActuallyWorksPart2Video";
import {
  VIDEO_DURATION_FRAMES as HAI2_DURATION_FRAMES,
  VIDEO_FPS as HAI2_FPS,
  VIDEO_HEIGHT as HAI2_HEIGHT,
  VIDEO_WIDTH as HAI2_WIDTH,
} from "./howAiActuallyWorksPart2/constants";
import { TwentySecTechPart1Video } from "./twentySecTechPart1/TwentySecTechPart1Video";
import {
  VIDEO_DURATION_FRAMES as TST1_DURATION_FRAMES,
  VIDEO_FPS as TST1_FPS,
  VIDEO_HEIGHT as TST1_HEIGHT,
  VIDEO_WIDTH as TST1_WIDTH,
} from "./twentySecTechPart1/constants";
import { TwentySecTechPart2Video } from "./twentySecTechPart2/TwentySecTechPart2Video";
import {
  VIDEO_DURATION_FRAMES as TST2_DURATION_FRAMES,
  VIDEO_FPS as TST2_FPS,
  VIDEO_HEIGHT as TST2_HEIGHT,
  VIDEO_WIDTH as TST2_WIDTH,
} from "./twentySecTechPart2/constants";
import { SecretBusinessModelsPart1Video } from "./secretBusinessModelsPart1/SecretBusinessModelsPart1Video";
import {
  VIDEO_DURATION_FRAMES as SBM1_DURATION_FRAMES,
  VIDEO_FPS as SBM1_FPS,
  VIDEO_HEIGHT as SBM1_HEIGHT,
  VIDEO_WIDTH as SBM1_WIDTH,
} from "./secretBusinessModelsPart1/constants";
import { BrandPricingTricksPart1Video } from "./brandPricingTricksPart1/BrandPricingTricksPart1Video";
import {
  VIDEO_DURATION_FRAMES as BPT1_DURATION_FRAMES,
  VIDEO_FPS as BPT1_FPS,
  VIDEO_HEIGHT as BPT1_HEIGHT,
  VIDEO_WIDTH as BPT1_WIDTH,
} from "./brandPricingTricksPart1/constants";
import { TwentySecBusinessPart1Video } from "./twentySecBusinessPart1/TwentySecBusinessPart1Video";
import {
  VIDEO_DURATION_FRAMES as TSB1_DURATION_FRAMES,
  VIDEO_FPS as TSB1_FPS,
  VIDEO_HEIGHT as TSB1_HEIGHT,
  VIDEO_WIDTH as TSB1_WIDTH,
} from "./twentySecBusinessPart1/constants";
import { MindBlowingScalePart1Video } from "./mindBlowingScalePart1/MindBlowingScalePart1Video";
import {
  VIDEO_DURATION_FRAMES as MBS1_DURATION_FRAMES,
  VIDEO_FPS as MBS1_FPS,
  VIDEO_HEIGHT as MBS1_HEIGHT,
  VIDEO_WIDTH as MBS1_WIDTH,
} from "./mindBlowingScalePart1/constants";
import { WhatIfPhysicsPart1Video } from "./whatIfPhysicsPart1/WhatIfPhysicsPart1Video";
import {
  VIDEO_DURATION_FRAMES as WIP1_DURATION_FRAMES,
  VIDEO_FPS as WIP1_FPS,
  VIDEO_HEIGHT as WIP1_HEIGHT,
  VIDEO_WIDTH as WIP1_WIDTH,
} from "./whatIfPhysicsPart1/constants";
import { TwentySecSpacePart1Video } from "./twentySecSpacePart1/TwentySecSpacePart1Video";
import {
  VIDEO_DURATION_FRAMES as TSS1_DURATION_FRAMES,
  VIDEO_FPS as TSS1_FPS,
  VIDEO_HEIGHT as TSS1_HEIGHT,
  VIDEO_WIDTH as TSS1_WIDTH,
} from "./twentySecSpacePart1/constants";
import { LearnMoneyPart8Video } from "./learnMoneyPart8/LearnMoneyPart8Video";
import {
  VIDEO_DURATION_FRAMES as LM8_DURATION_FRAMES,
  VIDEO_FPS as LM8_FPS,
  VIDEO_HEIGHT as LM8_HEIGHT,
  VIDEO_WIDTH as LM8_WIDTH,
} from "./learnMoneyPart8/constants";
import { MoneyManagementPart24Video } from "./moneyManagementPart24/MoneyManagementPart24Video";
import {
  VIDEO_DURATION_FRAMES as MM24_DURATION_FRAMES,
  VIDEO_FPS as MM24_FPS,
  VIDEO_HEIGHT as MM24_HEIGHT,
  VIDEO_WIDTH as MM24_WIDTH,
} from "./moneyManagementPart24/constants";
import { MindBlowingScalePart2Video } from "./mindBlowingScalePart2/MindBlowingScalePart2Video";
import {
  VIDEO_DURATION_FRAMES as MBS2_DURATION_FRAMES,
  VIDEO_FPS as MBS2_FPS,
  VIDEO_HEIGHT as MBS2_HEIGHT,
  VIDEO_WIDTH as MBS2_WIDTH,
} from "./mindBlowingScalePart2/constants";
import { WhatIfPhysicsPart2Video } from "./whatIfPhysicsPart2/WhatIfPhysicsPart2Video";
import {
  VIDEO_DURATION_FRAMES as WIP2_DURATION_FRAMES,
  VIDEO_FPS as WIP2_FPS,
  VIDEO_HEIGHT as WIP2_HEIGHT,
  VIDEO_WIDTH as WIP2_WIDTH,
} from "./whatIfPhysicsPart2/constants";
import { TwentySecSpacePart2Video } from "./twentySecSpacePart2/TwentySecSpacePart2Video";
import {
  VIDEO_DURATION_FRAMES as TSS2_DURATION_FRAMES,
  VIDEO_FPS as TSS2_FPS,
  VIDEO_HEIGHT as TSS2_HEIGHT,
  VIDEO_WIDTH as TSS2_WIDTH,
} from "./twentySecSpacePart2/constants";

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
        id="TwentySecMoneyPart3"
        component={TwentySecMoneyPart3Video}
        durationInFrames={TSM3_DURATION_FRAMES}
        fps={TSM3_FPS}
        width={TSM3_WIDTH}
        height={TSM3_HEIGHT}
      />
      <Composition
        id="TwentySecLifePart3"
        component={TwentySecLifePart3Video}
        durationInFrames={TSL3_DURATION_FRAMES}
        fps={TSL3_FPS}
        width={TSL3_WIDTH}
        height={TSL3_HEIGHT}
      />
      <Composition
        id="TwentySecLifePart4"
        component={TwentySecLifePart4Video}
        durationInFrames={TSL4_DURATION_FRAMES}
        fps={TSL4_FPS}
        width={TSL4_WIDTH}
        height={TSL4_HEIGHT}
      />
      <Composition
        id="QuietPowerPart1"
        component={QuietPowerPart1Video}
        durationInFrames={QP1_DURATION_FRAMES}
        fps={QP1_FPS}
        width={QP1_WIDTH}
        height={QP1_HEIGHT}
      />
      <Composition
        id="QuietPowerPart2"
        component={QuietPowerPart2Video}
        durationInFrames={QP2_DURATION_FRAMES}
        fps={QP2_FPS}
        width={QP2_WIDTH}
        height={QP2_HEIGHT}
      />
      <Composition
        id="HiddenPrivacyTrapsPart1"
        component={HiddenPrivacyTrapsPart1Video}
        durationInFrames={HPT1_DURATION_FRAMES}
        fps={HPT1_FPS}
        width={HPT1_WIDTH}
        height={HPT1_HEIGHT}
      />
      <Composition
        id="HiddenPrivacyTrapsPart2"
        component={HiddenPrivacyTrapsPart2Video}
        durationInFrames={HPT2_DURATION_FRAMES}
        fps={HPT2_FPS}
        width={HPT2_WIDTH}
        height={HPT2_HEIGHT}
      />
      <Composition
        id="HowAiActuallyWorksPart1"
        component={HowAiActuallyWorksPart1Video}
        durationInFrames={HAI1_DURATION_FRAMES}
        fps={HAI1_FPS}
        width={HAI1_WIDTH}
        height={HAI1_HEIGHT}
      />
      <Composition
        id="HowAiActuallyWorksPart2"
        component={HowAiActuallyWorksPart2Video}
        durationInFrames={HAI2_DURATION_FRAMES}
        fps={HAI2_FPS}
        width={HAI2_WIDTH}
        height={HAI2_HEIGHT}
      />
      <Composition
        id="TwentySecTechPart1"
        component={TwentySecTechPart1Video}
        durationInFrames={TST1_DURATION_FRAMES}
        fps={TST1_FPS}
        width={TST1_WIDTH}
        height={TST1_HEIGHT}
      />
      <Composition
        id="TwentySecTechPart2"
        component={TwentySecTechPart2Video}
        durationInFrames={TST2_DURATION_FRAMES}
        fps={TST2_FPS}
        width={TST2_WIDTH}
        height={TST2_HEIGHT}
      />
      <Composition
        id="SecretBusinessModelsPart1"
        component={SecretBusinessModelsPart1Video}
        durationInFrames={SBM1_DURATION_FRAMES}
        fps={SBM1_FPS}
        width={SBM1_WIDTH}
        height={SBM1_HEIGHT}
      />
      <Composition
        id="BrandPricingTricksPart1"
        component={BrandPricingTricksPart1Video}
        durationInFrames={BPT1_DURATION_FRAMES}
        fps={BPT1_FPS}
        width={BPT1_WIDTH}
        height={BPT1_HEIGHT}
      />
      <Composition
        id="TwentySecBusinessPart1"
        component={TwentySecBusinessPart1Video}
        durationInFrames={TSB1_DURATION_FRAMES}
        fps={TSB1_FPS}
        width={TSB1_WIDTH}
        height={TSB1_HEIGHT}
      />
      <Composition
        id="MindBlowingScalePart1"
        component={MindBlowingScalePart1Video}
        durationInFrames={MBS1_DURATION_FRAMES}
        fps={MBS1_FPS}
        width={MBS1_WIDTH}
        height={MBS1_HEIGHT}
      />
      <Composition
        id="WhatIfPhysicsPart1"
        component={WhatIfPhysicsPart1Video}
        durationInFrames={WIP1_DURATION_FRAMES}
        fps={WIP1_FPS}
        width={WIP1_WIDTH}
        height={WIP1_HEIGHT}
      />
      <Composition
        id="TwentySecSpacePart1"
        component={TwentySecSpacePart1Video}
        durationInFrames={TSS1_DURATION_FRAMES}
        fps={TSS1_FPS}
        width={TSS1_WIDTH}
        height={TSS1_HEIGHT}
      />
      <Composition
        id="LearnMoneyPart8"
        component={LearnMoneyPart8Video}
        durationInFrames={LM8_DURATION_FRAMES}
        fps={LM8_FPS}
        width={LM8_WIDTH}
        height={LM8_HEIGHT}
      />
      <Composition
        id="MoneyManagementPart24"
        component={MoneyManagementPart24Video}
        durationInFrames={MM24_DURATION_FRAMES}
        fps={MM24_FPS}
        width={MM24_WIDTH}
        height={MM24_HEIGHT}
      />
      <Composition
        id="LifethingsPart13"
        component={LifethingsPart13Video}
        durationInFrames={LT13_DURATION_FRAMES}
        fps={LT13_FPS}
        width={LT13_WIDTH}
        height={LT13_HEIGHT}
      />
      <Composition
        id="SecretBusinessModelsPart2"
        component={SecretBusinessModelsPart2Video}
        durationInFrames={SBM2_DURATION_FRAMES}
        fps={SBM2_FPS}
        width={SBM2_WIDTH}
        height={SBM2_HEIGHT}
      />
      <Composition
        id="BrandPricingTricksPart2"
        component={BrandPricingTricksPart2Video}
        durationInFrames={BPT2_DURATION_FRAMES}
        fps={BPT2_FPS}
        width={BPT2_WIDTH}
        height={BPT2_HEIGHT}
      />
      <Composition
        id="TwentySecBusinessPart2"
        component={TwentySecBusinessPart2Video}
        durationInFrames={TSB2_DURATION_FRAMES}
        fps={TSB2_FPS}
        width={TSB2_WIDTH}
        height={TSB2_HEIGHT}
      />
      <Composition
        id="MindBlowingScalePart2"
        component={MindBlowingScalePart2Video}
        durationInFrames={MBS2_DURATION_FRAMES}
        fps={MBS2_FPS}
        width={MBS2_WIDTH}
        height={MBS2_HEIGHT}
      />
      <Composition
        id="WhatIfPhysicsPart2"
        component={WhatIfPhysicsPart2Video}
        durationInFrames={WIP2_DURATION_FRAMES}
        fps={WIP2_FPS}
        width={WIP2_WIDTH}
        height={WIP2_HEIGHT}
      />
      <Composition
        id="TwentySecSpacePart2"
        component={TwentySecSpacePart2Video}
        durationInFrames={TSS2_DURATION_FRAMES}
        fps={TSS2_FPS}
        width={TSS2_WIDTH}
        height={TSS2_HEIGHT}
      />
      <Composition
        id="MoneyManagementPart26"
        component={MoneyManagementPart26Video}
        durationInFrames={MM26_DURATION_FRAMES}
        fps={60}
        width={1080}
        height={1920}
      />
      <Composition
        id="LearnMoneyPart10"
        component={LearnMoneyPart10Video}
        durationInFrames={LM10_DURATION_FRAMES}
        fps={60}
        width={1080}
        height={1920}
      />
      <Composition
        id="TwentySecMoneyPart5"
        component={TwentySecMoneyPart5Video}
        durationInFrames={TSM5_DURATION_FRAMES}
        fps={60}
        width={1080}
        height={1920}
      />
      <Composition
        id="LifethingsPart15"
        component={LifethingsPart15Video}
        durationInFrames={LT15_DURATION_FRAMES}
        fps={60}
        width={1080}
        height={1920}
      />
      <Composition
        id="QuietPowerPart4"
        component={QuietPowerPart4Video}
        durationInFrames={QP4_DURATION_FRAMES}
        fps={60}
        width={1080}
        height={1920}
      />
      <Composition
        id="TwentySecLifePart6"
        component={TwentySecLifePart6Video}
        durationInFrames={TSL6_DURATION_FRAMES}
        fps={60}
        width={1080}
        height={1920}
      />
      <Composition
        id="HiddenPrivacyTrapsPart4"
        component={HiddenPrivacyTrapsPart4Video}
        durationInFrames={HPT4_DURATION_FRAMES}
        fps={60}
        width={1080}
        height={1920}
      />
      <Composition
        id="HowAiActuallyWorksPart4"
        component={HowAiActuallyWorksPart4Video}
        durationInFrames={HAAW4_DURATION_FRAMES}
        fps={60}
        width={1080}
        height={1920}
      />
      <Composition
        id="TwentySecTechPart4"
        component={TwentySecTechPart4Video}
        durationInFrames={TST4_DURATION_FRAMES}
        fps={60}
        width={1080}
        height={1920}
      />
      <Composition
        id="BrandPricingTricksPart4"
        component={BrandPricingTricksPart4Video}
        durationInFrames={BPT4_DURATION_FRAMES}
        fps={60}
        width={1080}
        height={1920}
      />
      <Composition
        id="SecretBusinessModelsPart4"
        component={SecretBusinessModelsPart4Video}
        durationInFrames={SBM4_DURATION_FRAMES}
        fps={60}
        width={1080}
        height={1920}
      />
      <Composition
        id="TwentySecBusinessPart4"
        component={TwentySecBusinessPart4Video}
        durationInFrames={TSB4_DURATION_FRAMES}
        fps={60}
        width={1080}
        height={1920}
      />
      <Composition
        id="MindBlowingScalePart4"
        component={MindBlowingScalePart4Video}
        durationInFrames={MBS4_DURATION_FRAMES}
        fps={60}
        width={1080}
        height={1920}
      />
      <Composition
        id="WhatIfPhysicsPart4"
        component={WhatIfPhysicsPart4Video}
        durationInFrames={WIP4_DURATION_FRAMES}
        fps={60}
        width={1080}
        height={1920}
      />
      <Composition
        id="TwentySecSpacePart4"
        component={TwentySecSpacePart4Video}
        durationInFrames={TSS4_DURATION_FRAMES}
        fps={60}
        width={1080}
        height={1920}
      />
      <Composition
        id="MoneyManagementPart27"
        component={MoneyManagementPart27Video}
        durationInFrames={MM27_DURATION_FRAMES}
        fps={60}
        width={1080}
        height={1920}
      />
      <Composition
        id="LearnMoneyPart11"
        component={LearnMoneyPart11Video}
        durationInFrames={LM11_DURATION_FRAMES}
        fps={60}
        width={1080}
        height={1920}
      />
      <Composition
        id="TwentySecMoneyPart6"
        component={TwentySecMoneyPart6Video}
        durationInFrames={TSM6_DURATION_FRAMES}
        fps={60}
        width={1080}
        height={1920}
      />
      <Composition
        id="LifethingsPart16"
        component={LifethingsPart16Video}
        durationInFrames={LT16_DURATION_FRAMES}
        fps={60}
        width={1080}
        height={1920}
      />
      <Composition
        id="QuietPowerPart5"
        component={QuietPowerPart5Video}
        durationInFrames={QP5_DURATION_FRAMES}
        fps={60}
        width={1080}
        height={1920}
      />
      <Composition
        id="TwentySecLifePart7"
        component={TwentySecLifePart7Video}
        durationInFrames={TSL7_DURATION_FRAMES}
        fps={60}
        width={1080}
        height={1920}
      />
      <Composition
        id="HiddenPrivacyTrapsPart5"
        component={HiddenPrivacyTrapsPart5Video}
        durationInFrames={HPT5_DURATION_FRAMES}
        fps={60}
        width={1080}
        height={1920}
      />
      <Composition
        id="HowAiActuallyWorksPart5"
        component={HowAiActuallyWorksPart5Video}
        durationInFrames={HAAW5_DURATION_FRAMES}
        fps={60}
        width={1080}
        height={1920}
      />
      <Composition
        id="TwentySecTechPart5"
        component={TwentySecTechPart5Video}
        durationInFrames={TST5_DURATION_FRAMES}
        fps={60}
        width={1080}
        height={1920}
      />
      <Composition
        id="BrandPricingTricksPart5"
        component={BrandPricingTricksPart5Video}
        durationInFrames={BPT5_DURATION_FRAMES}
        fps={60}
        width={1080}
        height={1920}
      />
      <Composition
        id="SecretBusinessModelsPart5"
        component={SecretBusinessModelsPart5Video}
        durationInFrames={SBM5_DURATION_FRAMES}
        fps={60}
        width={1080}
        height={1920}
      />
      <Composition
        id="TwentySecBusinessPart5"
        component={TwentySecBusinessPart5Video}
        durationInFrames={TSB5_DURATION_FRAMES}
        fps={60}
        width={1080}
        height={1920}
      />
      <Composition
        id="MindBlowingScalePart5"
        component={MindBlowingScalePart5Video}
        durationInFrames={MBS5_DURATION_FRAMES}
        fps={60}
        width={1080}
        height={1920}
      />
      <Composition
        id="WhatIfPhysicsPart5"
        component={WhatIfPhysicsPart5Video}
        durationInFrames={WIP5_DURATION_FRAMES}
        fps={60}
        width={1080}
        height={1920}
      />
      <Composition
        id="TwentySecSpacePart5"
        component={TwentySecSpacePart5Video}
        durationInFrames={TSS5_DURATION_FRAMES}
        fps={60}
        width={1080}
        height={1920}
      />
    </>
  );
};
