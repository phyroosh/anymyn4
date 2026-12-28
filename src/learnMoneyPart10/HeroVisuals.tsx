import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { FINANCE_ACCENT } from "./constants";

const easeOutCubic = Easing.out(Easing.cubic);

export const PaycheckSliceHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="640" height="360" viewBox="0 0 640 360">
      <rect x="64" y="76" width="512" height="208" rx="26" fill="#121A16" stroke={FINANCE_ACCENT.emerald} strokeWidth="6" />
      <text x="235" y="152" textAnchor="middle" fill={FINANCE_ACCENT.mintSoft} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">PAYCHECK</text>
      <text x="235" y="218" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="60" fontWeight="900">$1,000</text>
      {/* Missing slice */}
      <rect x="412" y="112" width="128" height="136" rx="18" fill="none" stroke={FINANCE_ACCENT.crimson} strokeWidth="5" strokeDasharray="10 8" />
      <text x="476" y="176" textAnchor="middle" fill={FINANCE_ACCENT.crimson} fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900">-$200</text>
      <text x="476" y="212" textAnchor="middle" fill={FINANCE_ACCENT.mintSoft} fontFamily="Inter, sans-serif" fontSize="18" fontWeight="800">TAXES</text>
    </svg>
  </div>
);

export const NeighborhoodJarHero: React.FC = () => {
  const frame = useCurrentFrame();
  const fill = interpolate(frame, [10, 95], [0.25, 0.78], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutCubic });
  const fh = 190 * fill;
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="640" height="360" viewBox="0 0 640 360">
        <rect x="228" y="42" width="184" height="34" rx="10" fill={FINANCE_ACCENT.emeraldDeep} />
        <rect x="200" y="74" width="240" height="236" rx="34" fill="#FFFFFF" stroke="#262626" strokeWidth="6" />
        <rect x="212" y={298 - fh} width="216" height={fh} rx="22" fill={FINANCE_ACCENT.emerald} fillOpacity="0.88" />
        <rect x="242" y="158" width="156" height="58" rx="12" fill="#FFFFFF" stroke={FINANCE_ACCENT.emeraldDeep} strokeWidth="3" />
        <text x="320" y="196" textAnchor="middle" fill={FINANCE_ACCENT.emeraldDeep} fontFamily="Inter, sans-serif" fontSize="26" fontWeight="900">ROAD JAR</text>
        {/* Flying neighbor coins */}
        <circle cx="110" cy="145" r="24" fill={FINANCE_ACCENT.emeraldDeep} />
        <text x="110" y="153" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900">$</text>
        <circle cx="530" cy="145" r="24" fill={FINANCE_ACCENT.emeraldDeep} />
        <text x="530" y="153" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900">$</text>
      </svg>
    </div>
  );
};

export const SoloImpossibleHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="680" height="360" viewBox="0 0 680 360">
      <rect x="44" y="68" width="276" height="224" rx="24" fill="#042F1E" stroke={FINANCE_ACCENT.mintSoft} strokeWidth="5" />
      <text x="182" y="148" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="42" fontWeight="900">HIGHWAY</text>
      <text x="182" y="206" textAnchor="middle" fill={FINANCE_ACCENT.mintSoft} fontFamily="Inter, sans-serif" fontSize="26" fontWeight="800">1 PERSON = NO</text>
      <rect x="360" y="68" width="276" height="224" rx="24" fill="#FFFFFF" stroke="#042F1E" strokeWidth="5" />
      <text x="498" y="148" textAnchor="middle" fill={FINANCE_ACCENT.emeraldDeep} fontFamily="Inter, sans-serif" fontSize="38" fontWeight="900">FIRE TRUCK</text>
      <text x="498" y="206" textAnchor="middle" fill="#525252" fontFamily="Inter, sans-serif" fontSize="26" fontWeight="800">1 PERSON = NO</text>
    </svg>
  </div>
);

export const SharedBlockHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="680" height="360" viewBox="0 0 680 360">
      {[
        { x: 38, title: "ROADS", sub: "SMOOTH", bg: FINANCE_ACCENT.emeraldDeep, fg: "#FFFFFF" },
        { x: 248, title: "SCHOOLS", sub: "SAFE", bg: "#FFFFFF", fg: FINANCE_ACCENT.emeraldDeep },
        { x: 458, title: "FIRE", sub: "FAST HELP", bg: FINANCE_ACCENT.emerald, fg: "#FFFFFF" },
      ].map((c) => (
        <g key={c.title}>
          <rect x={c.x} y="82" width="184" height="196" rx="24" fill={c.bg} stroke="#262626" strokeWidth="4" />
          <text x={c.x + 92} y="168" textAnchor="middle" fill={c.fg} fontFamily="Inter, sans-serif" fontSize="30" fontWeight="900">{c.title}</text>
          <text x={c.x + 92} y="216" textAnchor="middle" fill={c.bg === "#FFFFFF" ? "#525252" : FINANCE_ACCENT.mintSoft} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="800">{c.sub}</text>
        </g>
      ))}
    </svg>
  </div>
);

export const GroupTabHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="640" height="360" viewBox="0 0 640 360">
      <rect x="74" y="64" width="492" height="232" rx="26" fill="#121A16" stroke={FINANCE_ACCENT.emerald} strokeWidth="6" />
      <text x="320" y="132" textAnchor="middle" fill={FINANCE_ACCENT.mintSoft} fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900">NOT A BLACK HOLE</text>
      <text x="320" y="206" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="54" fontWeight="900">GROUP TAB</text>
      <text x="320" y="256" textAnchor="middle" fill={FINANCE_ACCENT.emerald} fontFamily="Inter, sans-serif" fontSize="24" fontWeight="800">100 × $200 = $20,000</text>
    </svg>
  </div>
);

export const RoadJarSealHero: React.FC = () => {
  const frame = useCurrentFrame();
  const rot = frame * 0.35;
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="360" viewBox="0 0 560 360">
        <g transform={`translate(280, 180) rotate(${rot})`}>
          <circle cx="0" cy="0" r="134" fill="none" stroke={FINANCE_ACCENT.emerald} strokeOpacity="0.45" strokeWidth="4" strokeDasharray="12 10" />
          <circle cx="0" cy="-134" r="10" fill={FINANCE_ACCENT.mintSoft} />
        </g>
        <circle cx="280" cy="180" r="110" fill="#121A16" stroke={FINANCE_ACCENT.emerald} strokeWidth="6" />
        <text x="280" y="174" textAnchor="middle" fill={FINANCE_ACCENT.emerald} fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900">ROAD JAR</text>
        <text x="280" y="216" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="800">SHARED BY ALL</text>
      </svg>
    </div>
  );
};
