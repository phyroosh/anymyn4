import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { TSL_ACCENT } from "./constants";

const easeOutCubic = Easing.out(Easing.cubic);

export const HugeFavorHookHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="560" height="360" viewBox="0 0 560 360">
      <rect x="86" y="136" width="128" height="118" rx="18" fill="#132638" stroke={TSL_ACCENT.amber} strokeWidth="6" />
      <text x="150" y="204" textAnchor="middle" fill={TSL_ACCENT.amber} fontFamily="Inter, sans-serif" fontSize="26" fontWeight="900">TINY</text>
      <path d="M 224 195 H 272" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" />
      <polygon points="266,180 294,195 266,210" fill="#FFFFFF" />
      <rect x="302" y="84" width="182" height="182" rx="26" fill={TSL_ACCENT.amber} />
      <text x="393" y="186" textAnchor="middle" fill="#0F2B46" fontFamily="Inter, sans-serif" fontSize="42" fontWeight="900">HUGE</text>
      <text x="280" y="318" textAnchor="middle" fill={TSL_ACCENT.amber} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="800" letterSpacing="2">START SMALL, NOT BIG</text>
    </svg>
  </div>
);

export const GiantLawnSignHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="560" height="360" viewBox="0 0 560 360">
      <rect x="198" y="220" width="18" height="72" fill={TSL_ACCENT.brandBlue} />
      <rect x="344" y="220" width="18" height="72" fill={TSL_ACCENT.brandBlue} />
      <rect x="128" y="78" width="304" height="150" rx="16" fill="#EFF6FF" stroke={TSL_ACCENT.coral} strokeWidth="9" />
      <text x="280" y="146" textAnchor="middle" fill={TSL_ACCENT.coral} fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900">DRIVE</text>
      <text x="280" y="188" textAnchor="middle" fill={TSL_ACCENT.coral} fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900">CAREFULLY</text>
      <line x1="88" y1="292" x2="472" y2="292" stroke={TSL_ACCENT.brandBlue} strokeWidth="8" strokeLinecap="round" />
    </svg>
  </div>
);

export const SeventeenPctHero: React.FC = () => {
  const frame = useCurrentFrame();
  const h = interpolate(frame, [0, 60], [18, 44], { extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="360" viewBox="0 0 560 360">
        <rect x="190" y="76" width="180" height="196" rx="18" fill="#132638" stroke="#475569" strokeWidth="5" />
        <rect x="190" y={272 - h} width="180" height={h} rx="12" fill={TSL_ACCENT.coral} />
        <text x="280" y="190" textAnchor="middle" fill={TSL_ACCENT.coral} fontFamily="Inter, sans-serif" fontSize="64" fontWeight="900">17%</text>
        <text x="280" y="320" textAnchor="middle" fill="#CBD5E1" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="800" letterSpacing="2">ASKED DIRECTLY</text>
      </svg>
    </div>
  );
};

export const TinyWindowCardHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="560" height="360" viewBox="0 0 560 360">
      <rect x="130" y="70" width="300" height="206" rx="18" fill="#0F2B46" stroke={TSL_ACCENT.paleBlue} strokeWidth="7" />
      <line x1="280" y1="70" x2="280" y2="276" stroke={TSL_ACCENT.paleBlue} strokeOpacity="0.4" strokeWidth="5" />
      <line x1="130" y1="173" x2="430" y2="173" stroke={TSL_ACCENT.paleBlue} strokeOpacity="0.4" strokeWidth="5" />
      <rect x="300" y="192" width="108" height="62" rx="10" fill={TSL_ACCENT.amber} />
      <text x="354" y="230" textAnchor="middle" fill="#0F2B46" fontFamily="Inter, sans-serif" fontSize="18" fontWeight="900">3 IN CARD</text>
      <text x="280" y="324" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900" letterSpacing="2">SUPER EASY YES</text>
    </svg>
  </div>
);

export const TwoWeeksLaterHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="560" height="360" viewBox="0 0 560 360">
      <rect x="130" y="88" width="300" height="176" rx="22" fill="#EFF6FF" stroke={TSL_ACCENT.brandBlue} strokeWidth="7" />
      <rect x="130" y="88" width="300" height="52" rx="16" fill={TSL_ACCENT.brandBlue} />
      <text x="280" y="122" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">2 WEEKS LATER</text>
      <text x="280" y="218" textAnchor="middle" fill={TSL_ACCENT.brandBlue} fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900">BIG LAWN SIGN</text>
    </svg>
  </div>
);

export const SeventySixPctHero: React.FC = () => {
  const frame = useCurrentFrame();
  const h = interpolate(frame, [0, 65], [44, 152], { extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="360" viewBox="0 0 560 360">
        <rect x="116" y="76" width="130" height="196" rx="16" fill="#132638" stroke="#475569" strokeWidth="4" />
        <rect x="116" y="230" width="130" height="42" rx="10" fill={TSL_ACCENT.coral} />
        <text x="181" y="214" textAnchor="middle" fill={TSL_ACCENT.coral} fontFamily="Inter, sans-serif" fontSize="28" fontWeight="900">17%</text>
        <rect x="294" y="76" width="150" height="196" rx="16" fill="#132638" stroke={TSL_ACCENT.emerald} strokeWidth="5" />
        <rect x="294" y={272 - h} width="150" height={h} rx="12" fill={TSL_ACCENT.emerald} />
        <text x="369" y="198" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="48" fontWeight="900">76%</text>
        <text x="280" y="320" textAnchor="middle" fill={TSL_ACCENT.emerald} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900" letterSpacing="2">4.5× MORE YESES</text>
      </svg>
    </div>
  );
};

export const ChangedStoryHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="560" height="360" viewBox="0 0 560 360">
      <rect x="116" y="88" width="328" height="178" rx="28" fill="#EFF6FF" stroke={TSL_ACCENT.brandBlue} strokeWidth="7" />
      <text x="280" y="160" textAnchor="middle" fill={TSL_ACCENT.brandBlue} fontFamily="Inter, sans-serif" fontSize="26" fontWeight="800">OLD: &ldquo;Not my thing.&rdquo;</text>
      <line x1="162" y1="152" x2="398" y2="152" stroke={TSL_ACCENT.coral} strokeWidth="5" />
      <text x="280" y="218" textAnchor="middle" fill={TSL_ACCENT.brandBlue} fontFamily="Inter, sans-serif" fontSize="28" fontWeight="900">NEW: &ldquo;I help out.&rdquo;</text>
    </svg>
  </div>
);

export const HelpfulTypeHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="560" height="360" viewBox="0 0 560 360">
      <circle cx="280" cy="158" r="96" fill="#132638" stroke={TSL_ACCENT.sky} strokeWidth="8" />
      <path d="M 236 160 L 268 192 L 328 124" fill="none" stroke={TSL_ACCENT.sky} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
      <text x="280" y="308" textAnchor="middle" fill={TSL_ACCENT.sky} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900" letterSpacing="2">IDENTITY SHIFT</text>
    </svg>
  </div>
);

export const WearTheBadgeHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="560" height="360" viewBox="0 0 560 360">
      <rect x="92" y="88" width="376" height="172" rx="86" fill="#0F2B46" stroke={TSL_ACCENT.amber} strokeWidth="8" />
      <text x="280" y="168" textAnchor="middle" fill={TSL_ACCENT.amber} fontFamily="Inter, sans-serif" fontSize="48" fontWeight="900">BIG YES</text>
      <text x="280" y="214" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="19" fontWeight="800" letterSpacing="3">FEELS NATURAL</text>
    </svg>
  </div>
);
