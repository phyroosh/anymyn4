import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { SPACE_ACCENT } from "./constants";

const easeOutCubic = Easing.out(Easing.cubic);

export const SunVanishHookHero: React.FC = () => {
  const frame = useCurrentFrame();
  const op = interpolate(frame, [0, 90], [0.95, 0.25], { extrapolateRight: "clamp" });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="360" viewBox="0 0 560 360">
        <circle cx="280" cy="175" r="102" fill={SPACE_ACCENT.warmGold} fillOpacity={op} stroke={SPACE_ACCENT.warmGold} strokeWidth="6" strokeDasharray="14 10" />
        <rect x="172" y="294" width="216" height="42" rx="21" fill={SPACE_ACCENT.deepViolet} />
        <text x="280" y="322" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">8+ MIN DELAY</text>
      </svg>
    </div>
  );
};

export const InstantBlackMythHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="560" height="320" viewBox="0 0 560 320">
      <circle cx="280" cy="150" r="88" fill="#1F1147" stroke={SPACE_ACCENT.deepViolet} strokeWidth="6" />
      <text x="280" y="160" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="30" fontWeight="900">INSTANT?</text>
      <line x1="214" y1="216" x2="346" y2="84" stroke="#EF4444" strokeWidth="10" strokeLinecap="round" />
      <rect x="196" y="256" width="168" height="42" rx="21" fill={SPACE_ACCENT.deepViolet} />
      <text x="280" y="284" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">NOPE!</text>
    </svg>
  </div>
);

export const NinetyThreeMHero: React.FC = () => {
  const frame = useCurrentFrame();
  const beam = interpolate(frame, [0, 120], [120, 440], { extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="600" height="320" viewBox="0 0 600 320">
        <circle cx="96" cy="160" r="46" fill={SPACE_ACCENT.warmGold} />
        <line x1="142" y1="160" x2={beam} y2="160" stroke={SPACE_ACCENT.warmGold} strokeWidth="6" strokeDasharray="12 8" />
        <circle cx="494" cy="160" r="24" fill={SPACE_ACCENT.softViolet} stroke="#FFFFFF" strokeWidth="4" />
        <rect x="180" y="228" width="240" height="46" rx="23" fill="#18122B" stroke={SPACE_ACCENT.warmGold} strokeWidth="4" />
        <text x="300" y="259" textAnchor="middle" fill={SPACE_ACCENT.warmGold} fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900">93M MILES</text>
      </svg>
    </div>
  );
};

export const EightMinTwentyHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="560" height="320" viewBox="0 0 560 320">
      <rect x="112" y="84" width="336" height="152" rx="76" fill={SPACE_ACCENT.warmGold} />
      <text x="280" y="176" textAnchor="middle" fill={SPACE_ACCENT.deepViolet} fontFamily="Inter, sans-serif" fontSize="82" fontWeight="900">8:20</text>
      <text x="280" y="214" textAnchor="middle" fill={SPACE_ACCENT.deepViolet} fontFamily="Inter, sans-serif" fontSize="18" fontWeight="900" letterSpacing="3">MINUTES TO EARTH</text>
    </svg>
  </div>
);

export const GravitySameLimitHero: React.FC = () => {
  const frame = useCurrentFrame();
  const x = interpolate(frame, [0, 120], [110, 460], { extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="600" height="320" viewBox="0 0 600 320">
        <rect x="80" y="96" width="440" height="44" rx="22" fill="#EDE9FE" stroke={SPACE_ACCENT.deepViolet} strokeWidth="4" />
        <circle cx={x} cy="118" r="14" fill={SPACE_ACCENT.deepViolet} />
        <text x="150" y="78" fill={SPACE_ACCENT.deepViolet} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900">LIGHT</text>
        <rect x="80" y="196" width="440" height="44" rx="22" fill="#EDE9FE" stroke={SPACE_ACCENT.deepViolet} strokeWidth="4" />
        <circle cx={x} cy="218" r="14" fill={SPACE_ACCENT.softViolet} />
        <text x="150" y="178" fill={SPACE_ACCENT.deepViolet} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900">GRAVITY</text>
        <line x1="490" y1="80" x2="490" y2="260" stroke={SPACE_ACCENT.deepViolet} strokeWidth="5" strokeDasharray="8 8" />
        <text x="300" y="294" textAnchor="middle" fill={SPACE_ACCENT.deepViolet} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">EXACT TIE</text>
      </svg>
    </div>
  );
};

export const BallStringAnalogyHero: React.FC = () => {
  const frame = useCurrentFrame();
  const a = frame * 0.06;
  const bx = 280 + Math.cos(a) * 110;
  const by = 165 + Math.sin(a) * 110;
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="340" viewBox="0 0 560 340">
        <circle cx="280" cy="165" r="110" fill="none" stroke={SPACE_ACCENT.paleLavender} strokeOpacity="0.28" strokeWidth="3" strokeDasharray="10 10" />
        <line x1="280" y1="165" x2={bx} y2={by} stroke={SPACE_ACCENT.warmGold} strokeWidth="5" />
        <circle cx="280" cy="165" r="12" fill="#FFFFFF" />
        <circle cx={bx} cy={by} r="22" fill={SPACE_ACCENT.softViolet} stroke="#FFFFFF" strokeWidth="4" />
        <text x="280" y="318" textAnchor="middle" fill={SPACE_ACCENT.paleLavender} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="800" letterSpacing="2">SNIP → STRAIGHT LINE</text>
      </svg>
    </div>
  );
};

export const GhostSunOrbitHero: React.FC = () => {
  const frame = useCurrentFrame();
  const a = frame * 0.045;
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="340" viewBox="0 0 560 340">
        <circle cx="280" cy="170" r="112" fill="none" stroke={SPACE_ACCENT.deepViolet} strokeWidth="4" strokeDasharray="12 10" />
        <circle cx="280" cy="170" r="40" fill="none" stroke={SPACE_ACCENT.softViolet} strokeWidth="5" strokeDasharray="8 8" />
        <text x="280" y="177" textAnchor="middle" fill={SPACE_ACCENT.deepViolet} fontFamily="Inter, sans-serif" fontSize="18" fontWeight="900">GHOST</text>
        <circle cx={280 + Math.cos(a) * 112} cy={170 + Math.sin(a) * 112} r="16" fill={SPACE_ACCENT.deepViolet} />
      </svg>
    </div>
  );
};

export const LightsOutSnapHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="560" height="320" viewBox="0 0 560 320">
      <circle cx="280" cy="160" r="96" fill="#0B0A14" stroke={SPACE_ACCENT.warmGold} strokeWidth="6" />
      <path d="M 280 64 A 96 96 0 0 0 280 256 Z" fill="#18122B" />
      <text x="280" y="172" textAnchor="middle" fill={SPACE_ACCENT.warmGold} fontFamily="Inter, sans-serif" fontSize="36" fontWeight="900">OFF</text>
      <text x="280" y="294" textAnchor="middle" fill={SPACE_ACCENT.paleLavender} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="800" letterSpacing="2">AT 8:20 EXACTLY</text>
    </svg>
  </div>
);

export const StraightLineLaunchHero: React.FC = () => {
  const frame = useCurrentFrame();
  const dx = interpolate(frame, [0, 120], [280, 480], { extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="600" height="320" viewBox="0 0 600 320">
        <path d="M 110 250 A 170 170 0 0 1 280 120" fill="none" stroke={SPACE_ACCENT.softViolet} strokeWidth="5" strokeDasharray="10 8" />
        <line x1="280" y1="120" x2={dx} y2="120" stroke={SPACE_ACCENT.deepViolet} strokeWidth="8" strokeLinecap="round" />
        <circle cx={dx} cy="120" r="18" fill={SPACE_ACCENT.deepViolet} />
        <text x="300" y="286" textAnchor="middle" fill={SPACE_ACCENT.deepViolet} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900" letterSpacing="2">STRAIGHT INTO SPACE</text>
      </svg>
    </div>
  );
};

export const SixtySevenKSealHero: React.FC = () => {
  const frame = useCurrentFrame();
  const dashOffset = -frame * 6;
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="640" height="320" viewBox="0 0 640 320">
        <line x1="60" y1="160" x2="580" y2="160" stroke={SPACE_ACCENT.warmGold} strokeOpacity="0.4" strokeWidth="8" strokeDasharray="24 18" strokeDashoffset={dashOffset} strokeLinecap="round" />
        <rect x="112" y="92" width="416" height="136" rx="68" fill="#18122B" stroke={SPACE_ACCENT.warmGold} strokeWidth="6" />
        <text x="320" y="168" textAnchor="middle" fill={SPACE_ACCENT.warmGold} fontFamily="Inter, sans-serif" fontSize="60" fontWeight="900">67,000 MPH</text>
        <text x="320" y="204" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="18" fontWeight="800" letterSpacing="3">INTO DEEP SPACE</text>
      </svg>
    </div>
  );
};
