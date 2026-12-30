import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { SPACE_ACCENT } from "./constants";

const easeOutCubic = Easing.out(Easing.cubic);

export const CableSnapsHookHero: React.FC = () => {
  const frame = useCurrentFrame();
  const dropY = interpolate(frame, [40, 260], [0, 36], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="340" viewBox="0 0 560 340">
        <line x1="280" y1="20" x2="280" y2="70" stroke={SPACE_ACCENT.warmGold} strokeWidth="6" strokeDasharray="8 6" />
        <g transform={`translate(0, ${dropY})`}>
          <rect x="195" y="100" width="170" height="170" rx="18" fill="#18122B" stroke={SPACE_ACCENT.warmGold} strokeWidth="6" />
          <line x1="280" y1="100" x2="280" y2="270" stroke={SPACE_ACCENT.warmGold} strokeOpacity="0.4" strokeWidth="3" />
          <circle cx="280" cy="176" r="14" fill="#FFFFFF" />
          <rect x="266" y="194" width="28" height="46" rx="10" fill="#FFFFFF" />
        </g>
        <text x="280" y="324" textAnchor="middle" fill={SPACE_ACCENT.warmGold} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900" letterSpacing="2">FREE FALL</text>
      </svg>
    </div>
  );
};

export const NopeMathHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="560" height="320" viewBox="0 0 560 320">
      <circle cx="280" cy="148" r="96" fill="#EDE9FE" stroke={SPACE_ACCENT.deepViolet} strokeWidth="10" />
      <line x1="230" y1="98" x2="330" y2="198" stroke={SPACE_ACCENT.deepViolet} strokeWidth="18" strokeLinecap="round" />
      <line x1="330" y1="98" x2="230" y2="198" stroke={SPACE_ACCENT.deepViolet} strokeWidth="18" strokeLinecap="round" />
      <text x="280" y="294" textAnchor="middle" fill={SPACE_ACCENT.deepViolet} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900" letterSpacing="2">PHYSICS SAYS NO</text>
    </svg>
  </div>
);

export const Fall50MphHero: React.FC = () => {
  const frame = useCurrentFrame();
  const spd = Math.round(interpolate(frame, [0, 90], [0, 50], { extrapolateRight: "clamp", easing: easeOutCubic }));
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="580" height="320" viewBox="0 0 580 320">
        <rect x="115" y="74" width="350" height="172" rx="30" fill="#18122B" stroke={SPACE_ACCENT.warmGold} strokeWidth="6" />
        <text x="290" y="176" textAnchor="middle" fill={SPACE_ACCENT.warmGold} fontFamily="Inter, sans-serif" fontSize="82" fontWeight="900">{spd} MPH</text>
        <text x="290" y="218" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="18" fontWeight="800" letterSpacing="3">DOWNWARD (~8 STORIES)</text>
      </svg>
    </div>
  );
};

export const Jump5MphHero: React.FC = () => {
  const frame = useCurrentFrame();
  const lift = interpolate(frame, [0, 110], [0, -34], { extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="580" height="320" viewBox="0 0 580 320">
        <line x1="120" y1="248" x2="460" y2="248" stroke={SPACE_ACCENT.paleLavender} strokeWidth="5" />
        <g transform={`translate(0, ${lift})`}>
          <line x1="290" y1="204" x2="290" y2="86" stroke={SPACE_ACCENT.warmGold} strokeWidth="14" strokeLinecap="round" />
          <polygon points="290,56 264,102 316,102" fill={SPACE_ACCENT.warmGold} />
        </g>
        <text x="290" y="294" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900" letterSpacing="2">UPWARD JUMP: ~5 MPH</text>
      </svg>
    </div>
  );
};

export const MinusMathHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="620" height="320" viewBox="0 0 620 320">
      <rect x="60" y="106" width="500" height="44" rx="22" fill="#EDE9FE" />
      <rect x="60" y="106" width="450" height="44" rx="22" fill={SPACE_ACCENT.deepViolet} />
      <rect x="510" y="106" width="50" height="44" rx="14" fill={SPACE_ACCENT.warmGold} />
      <text x="285" y="136" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900">45 MPH STILL LEFT</text>
      <text x="535" y="182" textAnchor="middle" fill={SPACE_ACCENT.deepViolet} fontFamily="Inter, sans-serif" fontSize="18" fontWeight="900">−5</text>
      <text x="310" y="262" textAnchor="middle" fill={SPACE_ACCENT.deepViolet} fontFamily="Inter, sans-serif" fontSize="42" fontWeight="900">50 − 5 = 45 MPH</text>
    </svg>
  </div>
);

export const PickupTruckHero: React.FC = () => {
  const frame = useCurrentFrame();
  const tx = interpolate(frame, [0, 180], [-20, 42], { extrapolateRight: "clamp" });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="600" height="320" viewBox="0 0 600 320">
        <line x1="60" y1="240" x2="540" y2="240" stroke={SPACE_ACCENT.softViolet} strokeWidth="5" />
        <g transform={`translate(${tx}, 0)`}>
          <rect x="130" y="142" width="180" height="68" rx="12" fill={SPACE_ACCENT.softViolet} />
          <rect x="302" y="114" width="102" height="96" rx="12" fill="#FFFFFF" />
          <circle cx="190" cy="216" r="24" fill="#18122B" stroke="#FFFFFF" strokeWidth="6" />
          <circle cx="358" cy="216" r="24" fill="#18122B" stroke="#FFFFFF" strokeWidth="6" />
          <circle cx="205" cy="96" r="11" fill={SPACE_ACCENT.warmGold} />
          <rect x="197" y="110" width="16" height="28" rx="6" fill={SPACE_ACCENT.warmGold} />
        </g>
        <text x="300" y="294" textAnchor="middle" fill={SPACE_ACCENT.paleLavender} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900" letterSpacing="2">STILL MOVING AT TRUCK SPEED</text>
      </svg>
    </div>
  );
};

export const ProAthlete43Hero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="600" height="320" viewBox="0 0 600 320">
      <rect x="80" y="76" width="440" height="68" rx="18" fill="#EDE9FE" stroke={SPACE_ACCENT.deepViolet} strokeWidth="4" />
      <text x="300" y="120" textAnchor="middle" fill={SPACE_ACCENT.deepViolet} fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900">PRO JUMP: −7 MPH</text>
      <rect x="80" y="176" width="440" height="74" rx="18" fill={SPACE_ACCENT.deepViolet} />
      <text x="300" y="224" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="36" fontWeight="900">IMPACT: 43 MPH</text>
      <text x="300" y="292" textAnchor="middle" fill={SPACE_ACCENT.deepViolet} fontFamily="Inter, sans-serif" fontSize="18" fontWeight="800" letterSpacing="2">74% OF CRASH ENERGY LEFT</text>
    </svg>
  </div>
);

export const DoorsShutBlindHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="560" height="320" viewBox="0 0 560 320">
      <rect x="130" y="54" width="144" height="206" rx="10" fill="#2E1065" stroke={SPACE_ACCENT.paleLavender} strokeWidth="6" />
      <rect x="286" y="54" width="144" height="206" rx="10" fill="#2E1065" stroke={SPACE_ACCENT.paleLavender} strokeWidth="6" />
      <line x1="280" y1="54" x2="280" y2="260" stroke={SPACE_ACCENT.warmGold} strokeWidth="5" />
      <text x="280" y="168" textAnchor="middle" fill={SPACE_ACCENT.warmGold} fontFamily="Inter, sans-serif" fontSize="64" fontWeight="900">?</text>
      <text x="280" y="302" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900" letterSpacing="2">ZERO WAY TO TIME IT</text>
    </svg>
  </div>
);

export const LieFlatSealHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="600" height="320" viewBox="0 0 600 320">
      <rect x="90" y="198" width="420" height="18" rx="9" fill={SPACE_ACCENT.softViolet} />
      <circle cx="195" cy="170" r="22" fill={SPACE_ACCENT.warmGold} />
      <rect x="224" y="160" width="180" height="28" rx="14" fill="#FFFFFF" />
      <text x="300" y="106" textAnchor="middle" fill={SPACE_ACCENT.softViolet} fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900">LIE FLAT + COVER HEAD</text>
      <text x="300" y="268" textAnchor="middle" fill={SPACE_ACCENT.paleLavender} fontFamily="Inter, sans-serif" fontSize="18" fontWeight="800" letterSpacing="2">SPREADS OUT IMPACT FORCE</text>
    </svg>
  </div>
);
