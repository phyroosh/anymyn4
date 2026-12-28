import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { LT_ACCENT } from "./constants";

const easeOutCubic = Easing.out(Easing.cubic);

export const HookNewWordHero: React.FC = () => {
  const frame = useCurrentFrame();
  const s = interpolate(frame, [0, 90], [0.92, 1.05], { extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="580" height="340" viewBox="0 0 580 340" style={{ transform: `scale(${s})` }}>
        <rect x="90" y="90" width="400" height="160" rx="28" fill="#0E263D" stroke={LT_ACCENT.sky} strokeWidth="7" />
        <rect x="130" y="138" width="320" height="64" rx="14" fill={LT_ACCENT.sky} fillOpacity="0.22" />
        <text x="290" y="182" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="42" fontWeight="900" letterSpacing="4">NEW WORD</text>
      </svg>
    </div>
  );
};

export const OvernightQuestionHero: React.FC = () => {
  const frame = useCurrentFrame();
  const rot = interpolate(frame, [0, 140], [-14, 14], { extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="340" viewBox="0 0 560 340">
        <g transform={`translate(280,170) rotate(${rot})`}>
          <circle cx="0" cy="0" r="112" fill="#E0F2FE" stroke={LT_ACCENT.sapphire} strokeWidth="8" />
          <ellipse cx="0" cy="0" rx="52" ry="112" fill="none" stroke={LT_ACCENT.sapphire} strokeWidth="5" />
          <line x1="-112" y1="0" x2="112" y2="0" stroke={LT_ACCENT.sapphire} strokeWidth="5" />
        </g>
        <text x="415" y="110" fill={LT_ACCENT.sapphire} fontFamily="Inter, sans-serif" fontSize="72" fontWeight="900">?</text>
      </svg>
    </div>
  );
};

export const MagicHighlighterHero: React.FC = () => {
  const frame = useCurrentFrame();
  const sweep = interpolate(frame, [20, 130], [0, 320], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="600" height="330" viewBox="0 0 600 330">
        <rect x="120" y="110" width="360" height="110" rx="24" fill={LT_ACCENT.deepNavy} stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="5" />
        <rect x="140" y="138" width={sweep} height="54" rx="12" fill={LT_ACCENT.sky} />
        <text x="300" y="177" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900" letterSpacing="2">FOCUS ON</text>
      </svg>
    </div>
  );
};

export const RedJeepHero: React.FC = () => {
  const frame = useCurrentFrame();
  const x = interpolate(frame, [0, 180], [-36, 18], { extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="620" height="340" viewBox="0 0 620 340">
        <g transform={`translate(${x}, 0)`}>
          <rect x="170" y="128" width="240" height="90" rx="18" fill={LT_ACCENT.sky} />
          <rect x="200" y="88" width="142" height="58" rx="14" fill="#0E263D" stroke={LT_ACCENT.sky} strokeWidth="7" />
          <circle cx="222" cy="224" r="34" fill="#0E263D" stroke="#FFFFFF" strokeWidth="7" />
          <circle cx="360" cy="224" r="34" fill="#0E263D" stroke="#FFFFFF" strokeWidth="7" />
          <rect x="382" y="156" width="22" height="18" rx="6" fill="#FFFFFF" />
        </g>
        <line x1="90" y1="262" x2="530" y2="262" stroke={LT_ACCENT.paleSky} strokeOpacity="0.4" strokeWidth="6" strokeDasharray="16 14" />
      </svg>
    </div>
  );
};

export const EveryCornerHero: React.FC = () => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [0, 140], [0.5, 1], { extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="600" height="330" viewBox="0 0 600 330">
        {[160, 300, 440].map((cx, idx) => (
          <g key={cx} transform={`translate(${cx}, 165) scale(${idx === 0 ? 1 : p})`}>
            <circle cx="0" cy="0" r="56" fill="#E0F2FE" stroke={LT_ACCENT.sapphire} strokeWidth="7" />
            <text x="0" y="12" textAnchor="middle" fill={LT_ACCENT.sapphire} fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900">#{idx + 1}</text>
          </g>
        ))}
      </svg>
    </div>
  );
};

export const NamesSongsHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="620" height="330" viewBox="0 0 620 330">
      <rect x="96" y="88" width="190" height="148" rx="26" fill={LT_ACCENT.deepNavy} stroke="#FFFFFF" strokeWidth="5" />
      <text x="191" y="176" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900">NAME</text>
      <rect x="334" y="88" width="190" height="148" rx="26" fill={LT_ACCENT.deepNavy} stroke={LT_ACCENT.paleSky} strokeWidth="5" />
      <text x="429" y="176" textAnchor="middle" fill={LT_ACCENT.paleSky} fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900">SONG</text>
    </svg>
  </div>
);

export const BackgroundBinHero: React.FC = () => {
  const frame = useCurrentFrame();
  const lift = interpolate(frame, [180, 320], [0, -76], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="600" height="350" viewBox="0 0 600 350">
        <rect x="190" y="160" width="220" height="130" rx="20" fill="#0E263D" stroke={LT_ACCENT.paleSky} strokeOpacity="0.45" strokeWidth="5" strokeDasharray="10 8" />
        <text x="300" y="236" textAnchor="middle" fill={LT_ACCENT.paleSky} fillOpacity="0.6" fontFamily="Inter, sans-serif" fontSize="24" fontWeight="800">BIN</text>
        <g transform={`translate(0, ${lift})`}>
          <rect x="218" y="138" width="164" height="58" rx="14" fill={LT_ACCENT.sky} />
          <text x="300" y="176" textAnchor="middle" fill={LT_ACCENT.deepNavy} fontFamily="Inter, sans-serif" fontSize="26" fontWeight="900">PINNED</text>
        </g>
      </svg>
    </div>
  );
};

export const SpotlightTrickHero: React.FC = () => {
  const frame = useCurrentFrame();
  const w = interpolate(frame, [0, 180], [90, 260], { extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="600" height="340" viewBox="0 0 600 340">
        <polygon points={`300,56 ${300 - w / 2},270 ${300 + w / 2},270`} fill={LT_ACCENT.sapphire} fillOpacity="0.16" />
        <circle cx="300" cy="56" r="24" fill={LT_ACCENT.sapphire} />
        <circle cx="300" cy="240" r="40" fill="#E0F2FE" stroke={LT_ACCENT.sapphire} strokeWidth="7" />
        <text x="300" y="250" textAnchor="middle" fill={LT_ACCENT.sapphire} fontFamily="Inter, sans-serif" fontSize="26" fontWeight="900">1</text>
      </svg>
    </div>
  );
};

export const FilterSealHero: React.FC = () => {
  const frame = useCurrentFrame();
  const r = interpolate(frame, [0, 100], [64, 114], { extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="340" viewBox="0 0 560 340">
        <circle cx="280" cy="170" r={r} fill="none" stroke={LT_ACCENT.sky} strokeWidth="8" strokeOpacity="0.45" />
        <circle cx="280" cy="170" r="76" fill="#0E263D" stroke={LT_ACCENT.sky} strokeWidth="8" />
        <text x="280" y="180" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="28" fontWeight="900" letterSpacing="2">FILTER</text>
      </svg>
    </div>
  );
};
