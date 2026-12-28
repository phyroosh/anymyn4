import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { FINANCE_ACCENT } from "./constants";

const easeOutCubic = Easing.out(Easing.cubic);

export const LossHookHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="640" height="360" viewBox="0 0 640 360">
      <rect x="64" y="74" width="236" height="212" rx="24" fill="#121A16" stroke={FINANCE_ACCENT.crimson} strokeWidth="6" />
      <text x="182" y="182" textAnchor="middle" fill={FINANCE_ACCENT.crimson} fontFamily="Inter, sans-serif" fontSize="64" fontWeight="900">-50%</text>
      <text x="182" y="232" textAnchor="middle" fill={FINANCE_ACCENT.mintSoft} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="800">DROP</text>

      <rect x="340" y="74" width="236" height="212" rx="24" fill="#121A16" stroke={FINANCE_ACCENT.emerald} strokeWidth="6" />
      <text x="458" y="182" textAnchor="middle" fill={FINANCE_ACCENT.emerald} fontFamily="Inter, sans-serif" fontSize="64" fontWeight="900">+50%</text>
      <text x="458" y="232" textAnchor="middle" fill={FINANCE_ACCENT.mintSoft} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="800">GAIN ≠ 0</text>
    </svg>
  </div>
);

export const NopeEvenHero: React.FC = () => {
  const frame = useCurrentFrame();
  const stamp = interpolate(frame, [16, 30], [2.1, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutCubic });
  const op = interpolate(frame, [14, 24], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="640" height="340" viewBox="0 0 640 340">
        <rect x="76" y="64" width="488" height="212" rx="28" fill="#FFFFFF" stroke="#262626" strokeWidth="6" />
        <text x="320" y="170" textAnchor="middle" fill="#191919" fontFamily="Inter, sans-serif" fontSize="54" fontWeight="900">-50% + 50% = 0</text>
        <text x="320" y="220" textAnchor="middle" fill="#666666" fontFamily="Inter, sans-serif" fontSize="24" fontWeight="700">COMMON MYTH</text>
        <g transform={`translate(320, 170) rotate(-10) scale(${stamp})`} opacity={op}>
          <rect x="-152" y="-56" width="304" height="112" rx="18" fill="rgba(255,255,255,0.95)" stroke={FINANCE_ACCENT.crimson} strokeWidth="11" />
          <text x="0" y="22" textAnchor="middle" fill={FINANCE_ACCENT.crimson} fontFamily="Inter, sans-serif" fontSize="64" fontWeight="900" letterSpacing="4">NOPE</text>
        </g>
      </svg>
    </div>
  );
};

export const DropToFiftyHero: React.FC = () => {
  const frame = useCurrentFrame();
  const h = interpolate(frame, [16, 75], [210, 105], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="660" height="360" viewBox="0 0 660 360">
        <rect x="112" y="70" width="160" height="210" rx="20" fill="#FFFFFF" />
        <text x="192" y="182" textAnchor="middle" fill={FINANCE_ACCENT.emeraldDeep} fontFamily="Inter, sans-serif" fontSize="48" fontWeight="900">$100</text>
        <text x="192" y="316" textAnchor="middle" fill={FINANCE_ACCENT.mintSoft} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="800">START</text>

        <rect x="388" y={280 - h} width="160" height={h} rx="20" fill="#042F1E" stroke={FINANCE_ACCENT.mintSoft} strokeWidth="5" />
        <text x="468" y={280 - h / 2 + 16} textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="48" fontWeight="900">$50</text>
        <text x="468" y="316" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="800">AFTER -50%</text>
      </svg>
    </div>
  );
};

export const SeventyFiveTrapHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="660" height="360" viewBox="0 0 660 360">
      <line x1="64" y1="74" x2="596" y2="74" stroke="#262626" strokeWidth="4" strokeDasharray="10 8" />
      <text x="596" y="60" textAnchor="end" fill="#525252" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="800">GOAL: $100</text>

      <rect x="96" y="179" width="136" height="105" rx="18" fill="#525252" />
      <text x="164" y="242" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="38" fontWeight="900">$50</text>

      <rect x="284" y="126" width="136" height="158" rx="18" fill={FINANCE_ACCENT.crimson} />
      <text x="352" y="216" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="42" fontWeight="900">$75</text>

      <rect x="448" y="74" width="128" height="52" rx="12" fill="none" stroke={FINANCE_ACCENT.crimson} strokeWidth="4" strokeDasharray="6 6" />
      <text x="512" y="108" textAnchor="middle" fill={FINANCE_ACCENT.crimson} fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900">-$25</text>
    </svg>
  </div>
);

export const DoubleBackSealHero: React.FC = () => {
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
        <text x="280" y="176" textAnchor="middle" fill={FINANCE_ACCENT.emerald} fontFamily="Inter, sans-serif" fontSize="48" fontWeight="900">+100%</text>
        <text x="280" y="218" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="800">$50 → $100</text>
      </svg>
    </div>
  );
};
