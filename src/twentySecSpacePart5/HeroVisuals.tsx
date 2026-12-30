import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { SPACE_ACCENT } from "./constants";

const easeOutCubic = Easing.out(Easing.cubic);

export const BirthdayHookHero: React.FC = () => {
  const frame = useCurrentFrame();
  const ang = frame * 0.018;
  const nx = 290 + Math.cos(ang) * 116;
  const ny = 152 + Math.sin(ang) * 116;
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="580" height="320" viewBox="0 0 580 320">
        <circle cx="290" cy="152" r="116" fill="none" stroke={SPACE_ACCENT.softViolet} strokeOpacity="0.45" strokeWidth="5" strokeDasharray="10 8" />
        <circle cx="290" cy="152" r="24" fill={SPACE_ACCENT.warmGold} />
        <circle cx={nx} cy={ny} r="15" fill="#60A5FA" stroke="#FFFFFF" strokeWidth="3" />
        <text x="290" y="306" textAnchor="middle" fill={SPACE_ACCENT.paleLavender} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900" letterSpacing="2">ONE COSMIC BIRTHDAY</text>
      </svg>
    </div>
  );
};

export const Found1846Hero: React.FC = () => {
  const frame = useCurrentFrame();
  const dashOffset = interpolate(frame, [0, 320], [560, 0], { extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="600" height="320" viewBox="0 0 600 320">
        <circle cx="300" cy="150" r="96" fill="none" stroke="#EDE9FE" strokeWidth="14" />
        <circle cx="300" cy="150" r="96" fill="none" stroke={SPACE_ACCENT.deepViolet} strokeWidth="14" strokeDasharray="603" strokeDashoffset={dashOffset} transform="rotate(-90 300 150)" strokeLinecap="round" />
        <text x="115" y="158" textAnchor="middle" fill={SPACE_ACCENT.deepViolet} fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900">1846</text>
        <text x="485" y="158" textAnchor="middle" fill={SPACE_ACCENT.deepViolet} fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900">2011</text>
        <text x="300" y="294" textAnchor="middle" fill={SPACE_ACCENT.deepViolet} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900" letterSpacing="2">SEP 23 → JUL 12 (1 LAP)</text>
      </svg>
    </div>
  );
};

export const Year165Hero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="580" height="320" viewBox="0 0 580 320">
      <rect x="85" y="78" width="410" height="164" rx="28" fill="#18122B" stroke={SPACE_ACCENT.warmGold} strokeWidth="6" />
      <text x="290" y="168" textAnchor="middle" fill={SPACE_ACCENT.warmGold} fontFamily="Inter, sans-serif" fontSize="72" fontWeight="900">165 YRS</text>
      <text x="290" y="210" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="18" fontWeight="800" letterSpacing="3">ONE NEPTUNE ORBIT</text>
    </svg>
  </div>
);

export const WhySoSlowHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="560" height="320" viewBox="0 0 560 320">
      <circle cx="280" cy="148" r="96" fill="none" stroke={SPACE_ACCENT.warmGold} strokeWidth="10" strokeDasharray="16 12" />
      <text x="280" y="176" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="96" fontWeight="900">?</text>
      <text x="280" y="294" textAnchor="middle" fill={SPACE_ACCENT.paleLavender} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900" letterSpacing="2">DISTANCE + SPEED</text>
    </svg>
  </div>
);

export const HugeRacetrackHero: React.FC = () => {
  const frame = useCurrentFrame();
  const earthA = frame * 0.14;
  const nepA = frame * 0.012;
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="600" height="320" viewBox="0 0 600 320">
        <circle cx="300" cy="152" r="122" fill="none" stroke={SPACE_ACCENT.deepViolet} strokeWidth="5" strokeDasharray="10 8" />
        <circle cx="300" cy="152" r="34" fill={SPACE_ACCENT.softViolet} fillOpacity="0.3" stroke={SPACE_ACCENT.deepViolet} strokeWidth="4" />
        <circle cx="300" cy="152" r="14" fill="#F59E0B" />
        <circle cx={300 + Math.cos(earthA) * 34} cy={152 + Math.sin(earthA) * 34} r="7" fill="#2563EB" />
        <circle cx={300 + Math.cos(nepA) * 122} cy={152 + Math.sin(nepA) * 122} r="13" fill={SPACE_ACCENT.deepViolet} />
        <text x="300" y="306" textAnchor="middle" fill={SPACE_ACCENT.deepViolet} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900" letterSpacing="2">30× BIGGER ORBIT</text>
      </svg>
    </div>
  );
};

export const EarthVsNeptuneHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="600" height="320" viewBox="0 0 600 320">
      <text x="80" y="106" fill={SPACE_ACCENT.warmGold} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">EARTH</text>
      <rect x="80" y="120" width="440" height="34" rx="17" fill={SPACE_ACCENT.warmGold} />
      <text x="510" y="145" textAnchor="end" fill="#18122B" fontFamily="Inter, sans-serif" fontSize="18" fontWeight="900">66,600 MPH</text>
      <text x="80" y="206" fill={SPACE_ACCENT.softViolet} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">NEPTUNE</text>
      <rect x="80" y="220" width="82" height="34" rx="17" fill={SPACE_ACCENT.softViolet} />
      <text x="178" y="245" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900">12,150 MPH</text>
      <text x="300" y="298" textAnchor="middle" fill={SPACE_ACCENT.paleLavender} fontFamily="Inter, sans-serif" fontSize="18" fontWeight="800" letterSpacing="2">5.5× SLOWER</text>
    </svg>
  </div>
);

export const HalfHumanLifeHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="600" height="320" viewBox="0 0 600 320">
      <rect x="80" y="114" width="440" height="54" rx="27" fill="#EDE9FE" stroke={SPACE_ACCENT.deepViolet} strokeWidth="4" />
      <rect x="80" y="114" width="209" height="54" rx="27" fill={SPACE_ACCENT.deepViolet} />
      <text x="184" y="149" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">~78 YRS</text>
      <text x="415" y="149" textAnchor="middle" fill={SPACE_ACCENT.deepViolet} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900">165 YRS</text>
      <text x="300" y="232" textAnchor="middle" fill={SPACE_ACCENT.deepViolet} fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900">47.6% OF ONE LAP</text>
    </svg>
  </div>
);

export const NextBirthdaySealHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="580" height="320" viewBox="0 0 580 320">
      <rect x="90" y="82" width="400" height="156" rx="78" fill="#18122B" stroke={SPACE_ACCENT.softViolet} strokeWidth="6" />
      <text x="290" y="168" textAnchor="middle" fill={SPACE_ACCENT.softViolet} fontFamily="Inter, sans-serif" fontSize="64" fontWeight="900">2175</text>
      <text x="290" y="206" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="18" fontWeight="800" letterSpacing="3">SECOND NEPTUNE YEAR</text>
    </svg>
  </div>
);
