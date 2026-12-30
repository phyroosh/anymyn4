import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { BIZ_ACCENT } from "./constants";

const easeOutCubic = Easing.out(Easing.cubic);

export const CasinoClockHookHero: React.FC = () => {
  const frame = useCurrentFrame();
  const slash = interpolate(frame, [200, 245], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="340" viewBox="0 0 560 340">
        <circle cx="280" cy="158" r="98" fill="#1C1917" stroke={BIZ_ACCENT.gold} strokeWidth="9" />
        <line x1="280" y1="158" x2="280" y2="96" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" />
        <line x1="280" y1="158" x2="328" y2="178" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" />
        <circle cx="280" cy="158" r="10" fill={BIZ_ACCENT.gold} />
        <line x1="196" y1="74" x2={196 + 168 * slash} y2={74 + 168 * slash} stroke={BIZ_ACCENT.rose} strokeWidth="14" strokeLinecap="round" opacity={slash > 0.05 ? 1 : 0} />
        <text x="280" y="302" textAnchor="middle" fill={BIZ_ACCENT.rose} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900" letterSpacing="3">ZERO CLOCKS</text>
      </svg>
    </div>
  );
};

export const NoWindowsHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="560" height="340" viewBox="0 0 560 340">
      <rect x="148" y="64" width="264" height="184" rx="18" fill="#1F2937" stroke={BIZ_ACCENT.burgundy} strokeWidth="9" />
      <line x1="280" y1="64" x2="280" y2="248" stroke={BIZ_ACCENT.burgundy} strokeWidth="7" />
      <line x1="148" y1="156" x2="412" y2="156" stroke={BIZ_ACCENT.burgundy} strokeWidth="7" />
      <rect x="190" y="132" width="180" height="48" rx="24" fill={BIZ_ACCENT.gold} />
      <text x="280" y="164" textAnchor="middle" fill={BIZ_ACCENT.burgundy} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">BLACKED OUT</text>
      <text x="280" y="294" textAnchor="middle" fill={BIZ_ACCENT.burgundy} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="800" letterSpacing="3">ALWAYS WARM GLOW</text>
    </svg>
  </div>
);

export const CozyCaveHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="560" height="340" viewBox="0 0 560 340">
      <path d="M90 258 Q280 42 470 258 Z" fill="#1C1917" stroke={BIZ_ACCENT.gold} strokeWidth="6" />
      <circle cx="280" cy="182" r="46" fill={BIZ_ACCENT.gold} opacity="0.22" />
      <circle cx="280" cy="182" r="26" fill={BIZ_ACCENT.gold} />
      <text x="280" y="302" textAnchor="middle" fill={BIZ_ACCENT.gold} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900" letterSpacing="3">TIMELESS BUBBLE</text>
    </svg>
  </div>
);

export const NoonOrTwoHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="560" height="340" viewBox="0 0 560 340">
      <rect x="82" y="96" width="168" height="128" rx="22" fill="#4C0519" stroke={BIZ_ACCENT.gold} strokeWidth="5" />
      <text x="166" y="164" textAnchor="middle" fill={BIZ_ACCENT.gold} fontFamily="Inter, sans-serif" fontSize="38" fontWeight="900">12 PM</text>
      <text x="166" y="198" textAnchor="middle" fill={BIZ_ACCENT.blush} fontFamily="Inter, sans-serif" fontSize="16" fontWeight="700">NOON?</text>
      <text x="280" y="172" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="36" fontWeight="900">?</text>
      <rect x="310" y="96" width="168" height="128" rx="22" fill="#4C0519" stroke={BIZ_ACCENT.gold} strokeWidth="5" />
      <text x="394" y="164" textAnchor="middle" fill={BIZ_ACCENT.gold} fontFamily="Inter, sans-serif" fontSize="38" fontWeight="900">2 AM</text>
      <text x="394" y="198" textAnchor="middle" fill={BIZ_ACCENT.blush} fontFamily="Inter, sans-serif" fontSize="16" fontWeight="700">NIGHT?</text>
    </svg>
  </div>
);

export const TwoToFourHero: React.FC = () => {
  const frame = useCurrentFrame();
  const w = interpolate(frame, [20, 120], [120, 268], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="340" viewBox="0 0 560 340">
        <rect x="116" y="96" width="120" height="58" rx="14" fill="#E5E7EB" />
        <text x="176" y="134" textAnchor="middle" fill="#374151" fontFamily="Inter, sans-serif" fontSize="26" fontWeight="900">2 HRS</text>
        <rect x="116" y="182" width={w} height="68" rx="14" fill={BIZ_ACCENT.burgundy} />
        <text x={116 + w / 2} y="226" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="30" fontWeight="900">4 HRS</text>
        <text x="280" y="298" textAnchor="middle" fill={BIZ_ACCENT.burgundy} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900" letterSpacing="3">2× LONGER STAY</text>
      </svg>
    </div>
  );
};

export const MoreSpentHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="560" height="340" viewBox="0 0 560 340">
      <rect x="108" y="106" width="102" height="146" rx="16" fill="#292524" stroke={BIZ_ACCENT.gold} strokeWidth="4" />
      <text x="159" y="190" textAnchor="middle" fill={BIZ_ACCENT.gold} fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900">FOOD</text>
      <rect x="229" y="84" width="102" height="168" rx="16" fill="#292524" stroke={BIZ_ACCENT.mint} strokeWidth="4" />
      <text x="280" y="178" textAnchor="middle" fill={BIZ_ACCENT.mint} fontFamily="Inter, sans-serif" fontSize="26" fontWeight="900">DRINKS</text>
      <rect x="350" y="60" width="102" height="192" rx="16" fill="#4C0519" stroke={BIZ_ACCENT.rose} strokeWidth="5" />
      <text x="401" y="168" textAnchor="middle" fill={BIZ_ACCENT.rose} fontFamily="Inter, sans-serif" fontSize="32" fontWeight="900">$$$</text>
      <text x="280" y="296" textAnchor="middle" fill="#D6D3D1" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="800" letterSpacing="3">$80 → $160 / GUEST</text>
    </svg>
  </div>
);

export const CheckWatchHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="560" height="340" viewBox="0 0 560 340">
      <rect x="242" y="34" width="76" height="58" rx="12" fill={BIZ_ACCENT.gold} />
      <rect x="242" y="232" width="76" height="58" rx="12" fill={BIZ_ACCENT.gold} />
      <circle cx="280" cy="162" r="84" fill="#4C0519" stroke={BIZ_ACCENT.gold} strokeWidth="10" />
      <line x1="280" y1="162" x2="280" y2="112" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" />
      <line x1="280" y1="162" x2="318" y2="180" stroke={BIZ_ACCENT.gold} strokeWidth="7" strokeLinecap="round" />
      <circle cx="280" cy="162" r="9" fill={BIZ_ACCENT.gold} />
      <text x="280" y="324" textAnchor="middle" fill={BIZ_ACCENT.blush} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="800" letterSpacing="3">CHECK YOUR WATCH</text>
    </svg>
  </div>
);
