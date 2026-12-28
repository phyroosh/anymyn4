import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { SPACE_ACCENT } from "./constants";

const easeOutCubic = Easing.out(Easing.cubic);

export const TunnelHookHero: React.FC = () => {
  const frame = useCurrentFrame();
  const y = 78 + (Math.sin(frame / 36 - Math.PI / 2) * 0.5 + 0.5) * 204;
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="370" viewBox="0 0 560 370">
        <circle cx="280" cy="185" r="142" fill="#0C4A6E" stroke={SPACE_ACCENT.earthBlue} strokeWidth="6" />
        <circle cx="280" cy="185" r="68" fill="#9A3412" fillOpacity="0.65" />
        <rect x="262" y="42" width="36" height="286" rx="18" fill="#080808" stroke={SPACE_ACCENT.softViolet} strokeWidth="3" />
        <circle cx="280" cy={y} r="13" fill={SPACE_ACCENT.warmGold} />
      </svg>
    </div>
  );
};

export const GravitySwingHero: React.FC = () => {
  const frame = useCurrentFrame();
  const angle = Math.sin(frame / 28) * 38;
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="360" viewBox="0 0 560 360">
        <rect x="52" y="34" width="456" height="292" rx="34" fill="#FFFFFF" stroke={SPACE_ACCENT.deepViolet} strokeOpacity="0.18" strokeWidth="3" />
        <circle cx="280" cy="70" r="10" fill={SPACE_ACCENT.deepViolet} />
        <g transform={`translate(280,70) rotate(${angle})`}>
          <line x1="0" y1="0" x2="0" y2="178" stroke={SPACE_ACCENT.deepViolet} strokeWidth="6" />
          <circle cx="0" cy="178" r="28" fill={SPACE_ACCENT.deepViolet} />
          <circle cx="0" cy="178" r="12" fill={SPACE_ACCENT.warmGold} />
        </g>
      </svg>
    </div>
  );
};

export const FasterFallHero: React.FC = () => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [10, 220], [0.1, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutCubic });
  const mph = Math.round(p * 17694).toLocaleString("en-US");
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="640" height="340" viewBox="0 0 640 340">
        <rect x="44" y="48" width="552" height="244" rx="34" fill="#141024" stroke={SPACE_ACCENT.warmGold} strokeOpacity="0.45" strokeWidth="4" />
        <text x="320" y="114" textAnchor="middle" fill={SPACE_ACCENT.paleLavender} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="800" letterSpacing="3">FALL SPEED</text>
        <text x="320" y="198" textAnchor="middle" fill={SPACE_ACCENT.warmGold} fontFamily="Inter, sans-serif" fontSize="68" fontWeight="900">{mph}</text>
        <text x="320" y="246" textAnchor="middle" fill={SPACE_ACCENT.softViolet} fontFamily="Inter, sans-serif" fontSize="26" fontWeight="900" letterSpacing="4">MPH</text>
      </svg>
    </div>
  );
};

export const CenterFlipHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="560" height="360" viewBox="0 0 560 360">
      <circle cx="280" cy="180" r="128" fill="#3B0764" stroke={SPACE_ACCENT.warmGold} strokeWidth="6" />
      <circle cx="280" cy="180" r="52" fill={SPACE_ACCENT.coreOrange} />
      <path d="M280 56 L280 112" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" />
      <path d="M280 304 L280 248" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" />
      <text x="280" y="188" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">CENTER</text>
    </svg>
  </div>
);

export const ZeroGHero: React.FC = () => {
  const frame = useCurrentFrame();
  const dy = Math.sin(frame / 14) * 14;
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", transform: `translateY(${dy}px)` }}>
      <svg width="520" height="320" viewBox="0 0 520 320">
        <circle cx="260" cy="160" r="112" fill="#EDE9FE" stroke={SPACE_ACCENT.deepViolet} strokeWidth="8" />
        <text x="260" y="190" textAnchor="middle" fill={SPACE_ACCENT.deepViolet} fontFamily="Inter, sans-serif" fontSize="86" fontWeight="900">0 G</text>
      </svg>
    </div>
  );
};

export const CoastUpHero: React.FC = () => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [10, 240], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutCubic });
  const y = 266 - p * 188;
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="360" viewBox="0 0 560 360">
        <circle cx="280" cy="180" r="136" fill="#0C4A6E" stroke={SPACE_ACCENT.softViolet} strokeWidth="6" />
        <rect x="262" y="46" width="36" height="268" rx="18" fill="#080808" />
        <circle cx="280" cy={y} r="15" fill={SPACE_ACCENT.warmGold} />
      </svg>
    </div>
  );
};

export const FortyMinHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="560" height="320" viewBox="0 0 560 320">
      <rect x="64" y="68" width="432" height="184" rx="92" fill={SPACE_ACCENT.warmGold} />
      <text x="280" y="184" textAnchor="middle" fill={SPACE_ACCENT.deepViolet} fontFamily="Inter, sans-serif" fontSize="72" fontWeight="900">42.2 MIN</text>
    </svg>
  </div>
);

export const DenseCoreHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="660" height="340" viewBox="0 0 660 340">
      <rect x="34" y="40" width="592" height="260" rx="34" fill="#FFFFFF" stroke={SPACE_ACCENT.deepViolet} strokeOpacity="0.18" strokeWidth="3" />
      <text x="68" y="132" fill="#191919" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">UNIFORM</text>
      <rect x="200" y="102" width="380" height="44" rx="22" fill="#A78BFA" />
      <text x="562" y="132" textAnchor="end" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">42.2m</text>
      <text x="68" y="226" fill="#191919" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">REAL CORE</text>
      <rect x="200" y="196" width="344" height="44" rx="22" fill={SPACE_ACCENT.deepViolet} />
      <text x="526" y="226" textAnchor="end" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">38.2m</text>
    </svg>
  </div>
);

export const LoopSealHero: React.FC = () => {
  const frame = useCurrentFrame();
  const rot = -frame * 0.45;
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="360" viewBox="0 0 560 360">
        <g transform={`translate(280,180) rotate(${rot})`}>
          <circle cx="0" cy="0" r="130" fill="none" stroke={SPACE_ACCENT.softViolet} strokeOpacity="0.45" strokeWidth="4" strokeDasharray="12 10" />
          <circle cx="0" cy="-130" r="10" fill={SPACE_ACCENT.warmGold} />
        </g>
        <circle cx="280" cy="180" r="98" fill="#141024" stroke={SPACE_ACCENT.softViolet} strokeWidth="5" />
        <text x="280" y="176" textAnchor="middle" fill={SPACE_ACCENT.warmGold} fontFamily="Inter, sans-serif" fontSize="28" fontWeight="900">38–42 MIN</text>
        <text x="280" y="214" textAnchor="middle" fill={SPACE_ACCENT.paleLavender} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="800" letterSpacing="2">ONE WAY</text>
      </svg>
    </div>
  );
};
