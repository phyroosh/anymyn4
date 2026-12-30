import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { BIZ_ACCENT } from "./constants";

const easeOutCubic = Easing.out(Easing.cubic);

export const DealerHookHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="560" height="340" viewBox="0 0 560 340">
      <path d="M120 198 L160 128 L330 128 L380 184 L430 192 L438 228 L112 228 Z" fill="#1C1917" stroke={BIZ_ACCENT.gold} strokeWidth="6" />
      <path d="M174 140 L318 140 L352 178 L158 178 Z" fill="#292524" />
      <circle cx="186" cy="230" r="28" fill="#0C0A09" stroke={BIZ_ACCENT.gold} strokeWidth="6" />
      <circle cx="370" cy="230" r="28" fill="#0C0A09" stroke={BIZ_ACCENT.gold} strokeWidth="6" />
      <rect x="290" y="54" width="166" height="58" rx="14" fill={BIZ_ACCENT.rose} />
      <text x="373" y="92" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900">LOAN %</text>
    </svg>
  </div>
);

export const LemonadeStrawHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="560" height="340" viewBox="0 0 560 340">
      <polygon points="212,138 308,138 292,262 228,262" fill="#FEF08A" stroke={BIZ_ACCENT.burgundy} strokeWidth="6" />
      <line x1="276" y1="184" x2="328" y2="54" stroke={BIZ_ACCENT.rose} strokeWidth="16" strokeLinecap="round" />
      <rect x="130" y="218" width="110" height="44" rx="22" fill="#E5E7EB" />
      <text x="185" y="248" textAnchor="middle" fill="#1F2937" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900">¢ CUP</text>
      <rect x="314" y="88" width="166" height="50" rx="25" fill={BIZ_ACCENT.burgundy} />
      <text x="397" y="121" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900">$$$ STRAW</text>
    </svg>
  </div>
);

export const WindshieldBaitHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="560" height="340" viewBox="0 0 560 340">
      <rect x="130" y="72" width="300" height="176" rx="24" fill="#1C1917" stroke={BIZ_ACCENT.mint} strokeWidth="6" />
      <text x="280" y="144" textAnchor="middle" fill="#A7F3D0" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="800" letterSpacing="3">STICKER PRICE</text>
      <text x="280" y="210" textAnchor="middle" fill={BIZ_ACCENT.mint} fontFamily="Inter, sans-serif" fontSize="54" fontWeight="900">$30,000</text>
      <text x="280" y="294" textAnchor="middle" fill="#D6D3D1" fontFamily="Inter, sans-serif" fontSize="18" fontWeight="700" letterSpacing="2">THIN MARGIN</text>
    </svg>
  </div>
);

export const BackOfficeHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="560" height="340" viewBox="0 0 560 340">
      <rect x="166" y="44" width="228" height="236" rx="16" fill="#4C0519" stroke={BIZ_ACCENT.gold} strokeWidth="6" />
      <rect x="196" y="76" width="168" height="44" rx="8" fill={BIZ_ACCENT.gold} />
      <text x="280" y="106" textAnchor="middle" fill={BIZ_ACCENT.burgundy} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900" letterSpacing="2">F&amp;I OFFICE</text>
      <line x1="202" y1="158" x2="358" y2="158" stroke="#FFE4E6" strokeOpacity="0.6" strokeWidth="5" strokeLinecap="round" />
      <line x1="202" y1="194" x2="328" y2="194" stroke="#FFE4E6" strokeOpacity="0.6" strokeWidth="5" strokeLinecap="round" />
      <line x1="202" y1="230" x2="344" y2="230" stroke={BIZ_ACCENT.gold} strokeWidth="5" strokeLinecap="round" />
      <text x="280" y="314" textAnchor="middle" fill={BIZ_ACCENT.blush} fontFamily="Inter, sans-serif" fontSize="18" fontWeight="800" letterSpacing="3">WHERE PROFIT HIDES</text>
    </svg>
  </div>
);

export const BankRateHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="560" height="340" viewBox="0 0 560 340">
      <polygon points="280,44 132,108 428,108" fill={BIZ_ACCENT.burgundy} />
      <rect x="154" y="122" width="38" height="106" fill="#E5E7EB" stroke={BIZ_ACCENT.burgundy} strokeWidth="4" />
      <rect x="261" y="122" width="38" height="106" fill="#E5E7EB" stroke={BIZ_ACCENT.burgundy} strokeWidth="4" />
      <rect x="368" y="122" width="38" height="106" fill="#E5E7EB" stroke={BIZ_ACCENT.burgundy} strokeWidth="4" />
      <rect x="132" y="232" width="296" height="22" rx="6" fill={BIZ_ACCENT.burgundy} />
      <rect x="192" y="268" width="176" height="48" rx="24" fill={BIZ_ACCENT.mint} />
      <text x="280" y="300" textAnchor="middle" fill="#064E3B" fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900">BANK: 6%</text>
    </svg>
  </div>
);

export const DealerMarkupHero: React.FC = () => {
  const frame = useCurrentFrame();
  const arrow = interpolate(frame, [20, 100], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="340" viewBox="0 0 560 340">
        <rect x="86" y="106" width="144" height="120" rx="20" fill="#1C1917" stroke={BIZ_ACCENT.mint} strokeWidth="5" />
        <text x="158" y="182" textAnchor="middle" fill={BIZ_ACCENT.mint} fontFamily="Inter, sans-serif" fontSize="56" fontWeight="900">6%</text>
        <text x="158" y="256" textAnchor="middle" fill="#D6D3D1" fontFamily="Inter, sans-serif" fontSize="18" fontWeight="800">BANK RATE</text>
        <line x1="242" y1="166" x2={242 + 72 * arrow} y2="166" stroke={BIZ_ACCENT.gold} strokeWidth="10" strokeLinecap="round" />
        <rect x="330" y="92" width="144" height="148" rx="20" fill="#4C0519" stroke={BIZ_ACCENT.rose} strokeWidth="6" />
        <text x="402" y="182" textAnchor="middle" fill={BIZ_ACCENT.rose} fontFamily="Inter, sans-serif" fontSize="62" fontWeight="900">8%</text>
        <text x="402" y="270" textAnchor="middle" fill={BIZ_ACCENT.rose} fontFamily="Inter, sans-serif" fontSize="18" fontWeight="800">DESK QUOTE</text>
      </svg>
    </div>
  );
};

export const TinyBumpHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="560" height="340" viewBox="0 0 560 340">
      <rect x="112" y="88" width="336" height="164" rx="24" fill="#4C0519" stroke={BIZ_ACCENT.gold} strokeWidth="5" />
      <text x="280" y="156" textAnchor="middle" fill={BIZ_ACCENT.blush} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="800" letterSpacing="3">ONLY +$28 / MONTH</text>
      <text x="280" y="218" textAnchor="middle" fill={BIZ_ACCENT.gold} fontFamily="Inter, sans-serif" fontSize="46" fontWeight="900">$580 → $608</text>
    </svg>
  </div>
);

export const SeventeenHundredHero: React.FC = () => {
  const frame = useCurrentFrame();
  const h = interpolate(frame, [20, 120], [56, 178], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="340" viewBox="0 0 560 340">
        <rect x="166" y={252 - 96} width="96" height="96" rx="14" fill="#E5E7EB" />
        <text x="214" y="144" textAnchor="middle" fill="#374151" fontFamily="Inter, sans-serif" fontSize="24" fontWeight="800">6% / YR</text>
        <text x="214" y="284" textAnchor="middle" fill="#4B5563" fontFamily="Inter, sans-serif" fontSize="18" fontWeight="700">$4,799</text>
        <rect x="298" y={252 - h} width="96" height={h} rx="14" fill={BIZ_ACCENT.burgundy} />
        <text x="346" y={238 - h} textAnchor="middle" fill={BIZ_ACCENT.burgundy} fontFamily="Inter, sans-serif" fontSize="32" fontWeight="900">+$1,699</text>
        <text x="346" y="284" textAnchor="middle" fill={BIZ_ACCENT.burgundy} fontFamily="Inter, sans-serif" fontSize="18" fontWeight="800">$6,497</text>
      </svg>
    </div>
  );
};

export const BringOwnLoanHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="580" height="320" viewBox="0 0 580 320">
      <rect x="86" y="78" width="408" height="164" rx="82" fill="#1C1917" stroke={BIZ_ACCENT.mint} strokeWidth="6" />
      <text x="290" y="156" textAnchor="middle" fill={BIZ_ACCENT.mint} fontFamily="Inter, sans-serif" fontSize="42" fontWeight="900">PRE-APPROVED</text>
      <text x="290" y="198" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="18" fontWeight="800" letterSpacing="3">BRING YOUR OWN LOAN</text>
    </svg>
  </div>
);
