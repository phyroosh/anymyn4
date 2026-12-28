import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { TECH_ACCENT } from "./constants";

const easeOut = Easing.out(Easing.cubic);

export const SwipeHookHero: React.FC = () => {
  const frame = useCurrentFrame();
  const swipeY = interpolate(frame, [10, 56], [0, -78], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOut });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="350" viewBox="0 0 560 350">
        <rect x="160" y="34" width="240" height="282" rx="34" fill="#101827" stroke="#334155" strokeWidth="5" />
        <g transform={`translate(0, ${swipeY})`}>
          <rect x="194" y="96" width="172" height="156" rx="22" fill={TECH_ACCENT.crimson} />
          <text x="280" y="184" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="26" fontWeight="900">SWIPE ↑</text>
        </g>
      </svg>
    </div>
  );
};

export const NotRunningHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="620" height="320" viewBox="0 0 620 320">
      {[84, 240, 396].map((x) => (
        <rect key={x} x={x} y="82" width="136" height="156" rx="22" fill="#FFFFFF" stroke={TECH_ACCENT.navy} strokeWidth="6" />
      ))}
      <text x="310" y="286" textAnchor="middle" fill={TECH_ACCENT.navy} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">IDLE IN MEMORY</text>
    </svg>
  </div>
);

export const PausedMovieHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="560" height="320" viewBox="0 0 560 320">
      <circle cx="280" cy="160" r="110" fill="#101827" stroke={TECH_ACCENT.cyan} strokeWidth="8" />
      <rect x="242" y="110" width="26" height="100" rx="8" fill={TECH_ACCENT.cyan} />
      <rect x="292" y="110" width="26" height="100" rx="8" fill={TECH_ACCENT.cyan} />
    </svg>
  </div>
);

export const DumpMemoryHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="580" height="320" viewBox="0 0 580 320">
      <rect x="112" y="88" width="356" height="144" rx="28" fill={TECH_ACCENT.deepNavy} stroke={TECH_ACCENT.cyan} strokeWidth="6" strokeDasharray="16 10" />
      <text x="290" y="172" textAnchor="middle" fill={TECH_ACCENT.ice} fontFamily="Inter, sans-serif" fontSize="32" fontWeight="900">RAM CLEARED</text>
    </svg>
  </div>
);

export const RebuildScratchHero: React.FC = () => {
  const frame = useCurrentFrame();
  const bar = interpolate(frame, [0, 75], [0, 320], { extrapolateRight: "clamp" });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="600" height="320" viewBox="0 0 600 320">
        <rect x="110" y="96" width="380" height="128" rx="26" fill="#FFFFFF" stroke={TECH_ACCENT.crimson} strokeWidth="6" />
        <rect x="140" y="162" width="320" height="28" rx="14" fill="#FEE2E2" />
        <rect x="140" y="162" width={bar} height="28" rx="14" fill={TECH_ACCENT.crimson} />
        <text x="300" y="140" textAnchor="middle" fill={TECH_ACCENT.crimson} fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900">FULL CPU RELOAD</text>
      </svg>
    </div>
  );
};

export const ReloadCostHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="580" height="320" viewBox="0 0 580 320">
      <rect x="110" y="96" width="340" height="128" rx="24" fill="#1F0B0E" stroke={TECH_ACCENT.crimson} strokeWidth="7" />
      <rect x="454" y="132" width="22" height="56" rx="6" fill={TECH_ACCENT.crimson} />
      <rect x="134" y="120" width="90" height="80" rx="12" fill={TECH_ACCENT.crimson} />
      <text x="315" y="170" textAnchor="middle" fill="#FCA5A5" fontFamily="Inter, sans-serif" fontSize="26" fontWeight="900">POWER SPIKE</text>
    </svg>
  </div>
);

export const GlitchRuleSealHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="580" height="320" viewBox="0 0 580 320">
      <rect x="108" y="64" width="364" height="192" rx="34" fill={TECH_ACCENT.deepNavy} stroke={TECH_ACCENT.cyan} strokeWidth="7" />
      <text x="290" y="148" textAnchor="middle" fill={TECH_ACCENT.cyan} fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900">GLITCHED? CLOSE</text>
      <text x="290" y="206" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="30" fontWeight="800">NORMAL? LEAVE IT</text>
    </svg>
  </div>
);
