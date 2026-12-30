import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { FINANCE_BRAND_THEME, SCENES } from "./constants";
import {
  DoubleHookHero,
  EightPercentProofHero,
  Rule72FormulaHero,
  Rule72SealHero,
  SixPercentProofHero,
  TwelvePercentProofHero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  double_hook: <DoubleHookHero />,
  rule_72_formula: <Rule72FormulaHero />,
  eight_percent_proof: <EightPercentProofHero />,
  six_percent_proof: <SixPercentProofHero />,
  twelve_percent_proof: <TwelvePercentProofHero />,
  rule_72_seal: <Rule72SealHero />,
};

export const TwentySecMoneyPart6Video: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#080808" }}>
    <Audio src={staticFile("audio/20-sec-money-part-6/master_audio.mp3")} volume={1} />
    {SCENES.map((scene) => (
      <Sequence key={scene.id} from={scene.startFrame} durationInFrames={scene.durationFrames} name={`${scene.id}_${scene.slug}`}>
        <UnifiedSceneRenderer scene={scene} brandTheme={FINANCE_BRAND_THEME} fallbackHero={HERO_MAP[scene.slug]} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
