import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { FINANCE_ACCENT } from "./constants";

const easeOutCubic = Easing.out(Easing.cubic);
const easeInOutCubic = Easing.inOut(Easing.cubic);

export const WarrantyHookHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="640" height="360" viewBox="0 0 640 360">
      <rect x="110" y="54" width="420" height="252" rx="24" fill="#121A16" stroke={FINANCE_ACCENT.emerald} strokeWidth="6" />
      <rect x="148" y="88" width="344" height="52" rx="12" fill={FINANCE_ACCENT.emerald} />
      <text x="320" y="122" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">EXTENDED WARRANTY</text>
      <text x="320" y="218" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="66" fontWeight="900">+$150</text>
      <text x="320" y="268" textAnchor="middle" fill={FINANCE_ACCENT.mintSoft} fontFamily="Inter, sans-serif" fontSize="24" fontWeight="800">AT CHECKOUT</text>
    </svg>
  </div>
);

export const StoreProfitCardHero: React.FC = () => {
  const frame = useCurrentFrame();
  const stamp = interpolate(frame, [40, 56], [2.0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutCubic });
  const op = interpolate(frame, [38, 48], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="640" height="360" viewBox="0 0 640 360">
        <rect x="76" y="64" width="488" height="232" rx="26" fill="#FFFFFF" stroke="#262626" strokeWidth="6" />
        <text x="320" y="132" textAnchor="middle" fill="#525252" fontFamily="Inter, sans-serif" fontSize="24" fontWeight="800">PROTECTION CARD</text>
        <text x="320" y="206" textAnchor="middle" fill="#191919" fontFamily="Inter, sans-serif" fontSize="64" fontWeight="900">$150 PLAN</text>
        <g transform={`translate(320, 182) rotate(-9) scale(${stamp})`} opacity={op}>
          <rect x="-175" y="-54" width="350" height="108" rx="18" fill="rgba(255,255,255,0.95)" stroke={FINANCE_ACCENT.crimson} strokeWidth="10" />
          <text x="0" y="20" textAnchor="middle" fill={FINANCE_ACCENT.crimson} fontFamily="Inter, sans-serif" fontSize="50" fontWeight="900" letterSpacing="3">50%+ PROFIT</text>
        </g>
      </svg>
    </div>
  );
};

export const MarginSplitHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="680" height="360" viewBox="0 0 680 360">
      <text x="340" y="68" textAnchor="middle" fill={FINANCE_ACCENT.mintSoft} fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900">WHERE YOUR $150 GOES</text>
      <rect x="64" y="110" width="290" height="136" rx="20" fill="#FFFFFF" stroke="#042F1E" strokeWidth="5" />
      <text x="209" y="172" textAnchor="middle" fill={FINANCE_ACCENT.emeraldDeep} fontFamily="Inter, sans-serif" fontSize="52" fontWeight="900">$75+</text>
      <text x="209" y="216" textAnchor="middle" fill="#525252" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="800">STORE POCKET</text>
      <rect x="372" y="110" width="244" height="136" rx="20" fill="#042F1E" stroke={FINANCE_ACCENT.mintSoft} strokeWidth="5" />
      <text x="494" y="172" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="52" fontWeight="900">$75</text>
      <text x="494" y="216" textAnchor="middle" fill={FINANCE_ACCENT.mintSoft} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="800">REPAIRS + ADMIN</text>
    </svg>
  </div>
);

export const OverlapTrapHero: React.FC = () => {
  const frame = useCurrentFrame();
  const slide = interpolate(frame, [20, 75], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeInOutCubic });
  const extX = interpolate(slide, [0, 1], [310, 160]);
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="680" height="360" viewBox="0 0 680 360">
        <text x="340" y="72" textAnchor="middle" fill="#191919" fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900">YEAR 1 COVERAGE TIMELINE</text>
        {/* Free factory warranty */}
        <rect x="84" y="112" width="290" height="68" rx="16" fill={FINANCE_ACCENT.emeraldDeep} />
        <text x="229" y="155" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900">FREE FACTORY (YR 1)</text>
        {/* Overlapping paid warranty */}
        <rect x={extX} y="198" width="290" height="68" rx="16" fill={FINANCE_ACCENT.crimson} fillOpacity="0.92" />
        <text x={extX + 145} y="241" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900">PAID PLAN (OVERLAP)</text>
        <text x="340" y="314" textAnchor="middle" fill={FINANCE_ACCENT.crimson} fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900">PAYING TWICE</text>
      </svg>
    </div>
  );
};

export const RepairJarHero: React.FC = () => {
  const frame = useCurrentFrame();
  const fill = interpolate(frame, [15, 110], [0.22, 0.72], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutCubic });
  const fh = 190 * fill;
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="620" height="360" viewBox="0 0 620 360">
        <rect x="218" y="48" width="184" height="34" rx="10" fill={FINANCE_ACCENT.emerald} />
        <rect x="190" y="80" width="240" height="226" rx="34" fill="#121A16" stroke={FINANCE_ACCENT.mintSoft} strokeWidth="6" />
        <rect x="202" y={294 - fh} width="216" height={fh} rx="22" fill={FINANCE_ACCENT.emerald} fillOpacity="0.85" />
        <rect x="234" y="156" width="152" height="58" rx="12" fill="#FFFFFF" />
        <text x="310" y="194" textAnchor="middle" fill={FINANCE_ACCENT.emeraldDeep} fontFamily="Inter, sans-serif" fontSize="26" fontWeight="900">REPAIRS</text>
      </svg>
    </div>
  );
};

export const SelfInsureWinHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="680" height="360" viewBox="0 0 680 360">
      <rect x="48" y="64" width="276" height="232" rx="24" fill="#FFFFFF" stroke="#262626" strokeWidth="5" />
      <text x="186" y="114" textAnchor="middle" fill="#525252" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">10 PLANS SKIPPED</text>
      <text x="186" y="182" textAnchor="middle" fill="#191919" fontFamily="Inter, sans-serif" fontSize="50" fontWeight="900">$1,500</text>
      <text x="186" y="226" textAnchor="middle" fill="#525252" fontFamily="Inter, sans-serif" fontSize="24" fontWeight="800">2 REPAIRS: -$500</text>

      <rect x="356" y="64" width="276" height="232" rx="24" fill={FINANCE_ACCENT.emeraldDeep} />
      <text x="494" y="114" textAnchor="middle" fill={FINANCE_ACCENT.mintSoft} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">LEFT IN YOUR JAR</text>
      <text x="494" y="182" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="54" fontWeight="900">+$1,000</text>
      <rect x="418" y="224" width="152" height="38" rx="19" fill="#FFFFFF" />
      <text x="494" y="250" textAnchor="middle" fill={FINANCE_ACCENT.emeraldDeep} fontFamily="Inter, sans-serif" fontSize="18" fontWeight="900">YOU KEEP IT</text>
    </svg>
  </div>
);

export const KeepCashSealHero: React.FC = () => {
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
        <text x="280" y="172" textAnchor="middle" fill={FINANCE_ACCENT.emerald} fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900">SKIP IT</text>
        <text x="280" y="216" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="800">KEEP YOUR CASH</text>
      </svg>
    </div>
  );
};
