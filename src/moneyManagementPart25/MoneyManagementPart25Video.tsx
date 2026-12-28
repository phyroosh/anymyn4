import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { UnifiedSceneRenderer } from "../kit/scene/UnifiedSceneRenderer";
import { FINANCE_BRAND_THEME, SCENES } from "./constants";
import {
  BulkTrapHookHero,
  CornerFirstSealHero,
  PricePerOunceHero,
  ShelfCompareHero,
  ShrinkBoxCatchHero,
  SneakyHabitHero,
  TinyCornerClueHero,
  TwoSmallWinHero,
} from "./HeroVisuals";

const HERO_MAP: Record<string, React.ReactNode> = {
  bulk_trap_hook: <BulkTrapHookHero />,
  sneaky_habit: <SneakyHabitHero />,
  shelf_compare: <ShelfCompareHero />,
  two_small_win: <TwoSmallWinHero />,
  tiny_corner_clue: <TinyCornerClueHero />,
  price_per_ounce: <PricePerOunceHero />,
  shrink_box_catch: <ShrinkBoxCatchHero />,
  corner_first_seal: <CornerFirstSealHero />,
};

export const MoneyManagementPart25Video: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#080808" }}>
    <Audio src={staticFile("audio/money-management-part-25/master_audio.mp3")} volume={1} />
    {SCENES.map((scene) => (
      <Sequence
        key={scene.id}
        from={scene.startFrame}
        durationInFrames={scene.durationFrames}
        name={`${scene.id}_${scene.slug}`}
      >
        <UnifiedSceneRenderer
          scene={scene}
          brandTheme={FINANCE_BRAND_THEME}
          fallbackHero={HERO_MAP[scene.slug]}
        />
      </Sequence>
    ))}
  </AbsoluteFill>
);
