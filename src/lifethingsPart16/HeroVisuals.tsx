import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { LT_ACCENT } from "./constants";

const easeOutCubic = Easing.out(Easing.cubic);

export const GuitarDayOneHero: React.FC = () => {
  const frame = useCurrentFrame();
  const strum = Math.sin(frame * 0.25) * 3;
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="360" viewBox="0 0 560 360">
        <circle cx="235" cy="185" r="88" fill="#132638" stroke={LT_ACCENT.amber} strokeWidth="7" />
        <circle cx="235" cy="185" r="30" fill="#08111A" stroke={LT_ACCENT.amber} strokeWidth="4" />
        <rect x="305" y="167" width="190" height="36" rx="10" fill={LT_ACCENT.amber} />
        <line x1="160" y1={174 + strum} x2="490" y2="174" stroke="#FFFFFF" strokeWidth="3" strokeOpacity="0.85" />
        <line x1="160" y1={185 - strum} x2="490" y2="185" stroke="#FFFFFF" strokeWidth="3" strokeOpacity="0.85" />
        <line x1="160" y1={196 + strum} x2="490" y2="196" stroke="#FFFFFF" strokeWidth="3" strokeOpacity="0.85" />
        <rect x="170" y="294" width="220" height="44" rx="22" fill={LT_ACCENT.amber} />
        <text x="280" y="324" textAnchor="middle" fill="#0F2B46" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">DAY 1: 3 CHORDS</text>
      </svg>
    </div>
  );
};

export const DayTenBuzzHero: React.FC = () => {
  const frame = useCurrentFrame();
  const pts = Array.from({ length: 18 }, (_, i) => {
    const x = 95 + i * 22;
    const y = 175 + Math.sin(i * 1.4 + frame * 0.22) * (i > 6 ? 48 : 14);
    return `${x},${y.toFixed(1)}`;
  }).join(" ");
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="360" viewBox="0 0 560 360">
        <rect x="75" y="88" width="410" height="176" rx="24" fill="#EFF6FF" stroke={LT_ACCENT.brandBlue} strokeWidth="6" />
        <polyline points={pts} fill="none" stroke={LT_ACCENT.coral} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        <text x="280" y="314" textAnchor="middle" fill={LT_ACCENT.brandBlue} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900" letterSpacing="2">DAY 10: EVERY BUZZ</text>
      </svg>
    </div>
  );
};

export const GotSmarterHero: React.FC = () => {
  const frame = useCurrentFrame();
  const barH = interpolate(frame, [0, 90], [60, 178], { extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="360" viewBox="0 0 560 360">
        <rect x="130" y="198" width="90" height="66" rx="14" fill="#334155" />
        <text x="175" y="294" textAnchor="middle" fill="#CBD5E1" fontFamily="Inter, sans-serif" fontSize="18" fontWeight="800">DAY 1</text>
        <rect x="310" y={264 - barH} width="110" height={barH} rx="16" fill={LT_ACCENT.emerald} />
        <text x="365" y="294" textAnchor="middle" fill={LT_ACCENT.emerald} fontFamily="Inter, sans-serif" fontSize="18" fontWeight="900">DAY 10</text>
        <text x="280" y="334" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="800" letterSpacing="2">SKILL-CHECK VISION</text>
      </svg>
    </div>
  );
};

export const DoorVsHouseHero: React.FC = () => {
  const frame = useCurrentFrame();
  const reveal = interpolate(frame, [100, 260], [0.22, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="360" viewBox="0 0 560 360">
        <g opacity={reveal}>
          <polygon points="280,46 92,158 468,158" fill={LT_ACCENT.amber} fillOpacity="0.22" stroke={LT_ACCENT.amber} strokeWidth="6" strokeLinejoin="round" />
          <rect x="122" y="158" width="316" height="140" rx="8" fill="#0F2B46" stroke={LT_ACCENT.amber} strokeWidth="6" />
          <rect x="156" y="188" width="54" height="50" rx="6" fill={LT_ACCENT.paleBlue} fillOpacity="0.4" />
          <rect x="350" y="188" width="54" height="50" rx="6" fill={LT_ACCENT.paleBlue} fillOpacity="0.4" />
        </g>
        <rect x="252" y="218" width="56" height="80" rx="6" fill={LT_ACCENT.amber} />
        <circle cx="296" cy="260" r="5" fill="#0F2B46" />
        <text x="280" y="336" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900" letterSpacing="2">FRONT DOOR VS. FULL HOUSE</text>
      </svg>
    </div>
  );
};

export const MessyDipHero: React.FC = () => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [0, 220], [0.15, 1], { extrapolateRight: "clamp", easing: easeOutCubic });
  const dotX = 95 + progress * 370;
  const dotY = progress < 0.3 ? 190 - progress * 250 : progress < 0.65 ? 115 + (progress - 0.3) * 350 : 237 - (progress - 0.65) * 300;
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="360" viewBox="0 0 560 360">
        <line x1="78" y1="278" x2="482" y2="278" stroke="#94A3B8" strokeWidth="4" />
        <path d="M 95 190 Q 170 72 225 142 Q 285 274 360 220 T 465 112" fill="none" stroke={LT_ACCENT.brandBlue} strokeWidth="9" strokeLinecap="round" />
        <circle cx={dotX} cy={dotY} r="16" fill={LT_ACCENT.coral} stroke="#FFFFFF" strokeWidth="5" />
        <text x="165" y="96" textAnchor="middle" fill={LT_ACCENT.brandBlue} fontFamily="Inter, sans-serif" fontSize="16" fontWeight="900">DAY 1</text>
        <text x="292" y="264" textAnchor="middle" fill={LT_ACCENT.coral} fontFamily="Inter, sans-serif" fontSize="16" fontWeight="900">THE DIP</text>
        <text x="442" y="96" textAnchor="middle" fill={LT_ACCENT.brandBlue} fontFamily="Inter, sans-serif" fontSize="16" fontWeight="900">REAL SKILL</text>
      </svg>
    </div>
  );
};

export const FlipItAroundHero: React.FC = () => {
  const frame = useCurrentFrame();
  const rot = interpolate(frame, [0, 80], [0, 180], { extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="360" viewBox="0 0 560 360">
        <g transform={`translate(280,165) rotate(${rot})`}>
          <circle cx="0" cy="0" r="96" fill="none" stroke={LT_ACCENT.sky} strokeWidth="10" strokeDasharray="135 55" strokeLinecap="round" />
          <polygon points="96,-14 114,22 76,18" fill={LT_ACCENT.emerald} />
        </g>
        <circle cx="280" cy="165" r="28" fill={LT_ACCENT.emerald} />
        <text x="280" y="314" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900" letterSpacing="2">SHARPER EYES & EARS</text>
      </svg>
    </div>
  );
};

export const DipIsProofHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="560" height="360" viewBox="0 0 560 360">
      <rect x="82" y="92" width="396" height="164" rx="82" fill="#0F2B46" stroke={LT_ACCENT.amber} strokeWidth="7" />
      <text x="280" y="168" textAnchor="middle" fill={LT_ACCENT.amber} fontFamily="Inter, sans-serif" fontSize="54" fontWeight="900">LEVEL UP</text>
      <text x="280" y="212" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="19" fontWeight="800" letterSpacing="3">THE DIP IS PROOF</text>
    </svg>
  </div>
);
