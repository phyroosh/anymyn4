import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { BIZ_ACCENT } from "./constants";

const easeOutCubic = Easing.out(Easing.cubic);

export const MenuHookHero: React.FC = () => {
  const frame = useCurrentFrame();
  const fade = interpolate(frame, [215, 255], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="340" viewBox="0 0 560 340">
        <rect x="130" y="28" width="300" height="284" rx="18" fill="#1C1917" stroke={BIZ_ACCENT.gold} strokeWidth="5" />
        <line x1="172" y1="86" x2="388" y2="86" stroke={BIZ_ACCENT.gold} strokeOpacity="0.5" strokeWidth="3" />
        <text x="280" y="68" textAnchor="middle" fill={BIZ_ACCENT.gold} fontFamily="Georgia, serif" fontSize="22" fontWeight="700" letterSpacing="4">DINNER MENU</text>
        <text x="172" y="142" fill="#F5F5F4" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="600">Steak Frites</text>
        <text x="342" y="142" fill={BIZ_ACCENT.rose} opacity={fade} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">$</text>
        <text x="386" y="142" textAnchor="end" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="800">42</text>
        <text x="172" y="196" fill="#F5F5F4" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="600">Truffle Pasta</text>
        <text x="342" y="196" fill={BIZ_ACCENT.rose} opacity={fade} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">$</text>
        <text x="386" y="196" textAnchor="end" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="800">36</text>
        <text x="172" y="250" fill="#F5F5F4" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="600">House Dessert</text>
        <text x="342" y="250" fill={BIZ_ACCENT.rose} opacity={fade} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">$</text>
        <text x="386" y="250" textAnchor="end" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="800">18</text>
      </svg>
    </div>
  );
};

export const BrainAlarmHero: React.FC = () => {
  const frame = useCurrentFrame();
  const shake = Math.sin(frame * 0.55) * 6;
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="340" viewBox="0 0 560 340">
        <g transform={`translate(${shake}, 0)`}>
          <path d="M210 198 C210 128, 350 128, 350 198 L368 228 L192 228 Z" fill={BIZ_ACCENT.burgundy} />
          <circle cx="280" cy="118" r="14" fill={BIZ_ACCENT.burgundy} />
          <circle cx="280" cy="238" r="18" fill={BIZ_ACCENT.gold} stroke={BIZ_ACCENT.burgundy} strokeWidth="5" />
          <path d="M168 156 A120 120 0 0 1 192 106" fill="none" stroke={BIZ_ACCENT.rose} strokeWidth="7" strokeLinecap="round" />
          <path d="M392 156 A120 120 0 0 0 368 106" fill="none" stroke={BIZ_ACCENT.rose} strokeWidth="7" strokeLinecap="round" />
        </g>
        <text x="280" y="302" textAnchor="middle" fill={BIZ_ACCENT.burgundy} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900" letterSpacing="3">PRICE ALARM</text>
      </svg>
    </div>
  );
};

export const CashStingHero: React.FC = () => {
  const frame = useCurrentFrame();
  const lift = interpolate(frame, [0, 120], [0, -28], { extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="340" viewBox="0 0 560 340">
        <rect x="170" y="160" width="220" height="126" rx="22" fill="#292524" stroke={BIZ_ACCENT.gold} strokeWidth="5" />
        <rect x="202" y={102 + lift} width="156" height="80" rx="10" fill={BIZ_ACCENT.mint} stroke="#065F46" strokeWidth="4" />
        <text x="280" y={154 + lift} textAnchor="middle" fill="#064E3B" fontFamily="Inter, sans-serif" fontSize="40" fontWeight="900">$</text>
        <rect x="170" y="196" width="220" height="90" rx="18" fill="#1C1917" stroke={BIZ_ACCENT.gold} strokeWidth="5" />
        <circle cx="348" cy="240" r="10" fill={BIZ_ACCENT.gold} />
        <text x="280" y="320" textAnchor="middle" fill={BIZ_ACCENT.rose} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900" letterSpacing="3">CASH LEAVING!</text>
      </svg>
    </div>
  );
};

export const EraseSymbolHero: React.FC = () => {
  const frame = useCurrentFrame();
  const swipe = interpolate(frame, [40, 110], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="340" viewBox="0 0 560 340">
        <rect x="110" y="90" width="340" height="156" rx="24" fill="#4C0519" stroke={BIZ_ACCENT.gold} strokeWidth="5" />
        <text x="214" y="194" textAnchor="middle" fill={BIZ_ACCENT.rose} opacity={1 - swipe * 0.85} fontFamily="Inter, sans-serif" fontSize="78" fontWeight="900">$</text>
        <line x1="176" y1="126" x2={176 + 76 * swipe} y2={126 + 86 * swipe} stroke={BIZ_ACCENT.gold} strokeWidth="10" strokeLinecap="round" opacity={swipe > 0.05 ? 1 : 0} />
        <text x="330" y="194" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="78" fontWeight="900">42</text>
        <text x="280" y="294" textAnchor="middle" fill={BIZ_ACCENT.blush} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="800" letterSpacing="3">ERASE THE SYMBOL</text>
      </svg>
    </div>
  );
};

export const BrainQuietHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="560" height="340" viewBox="0 0 560 340">
      <rect x="115" y="76" width="330" height="168" rx="28" fill="#FFF1F2" stroke={BIZ_ACCENT.burgundy} strokeWidth="5" />
      <text x="280" y="160" textAnchor="middle" fill={BIZ_ACCENT.burgundy} fontFamily="Inter, sans-serif" fontSize="58" fontWeight="900">42</text>
      <text x="280" y="206" textAnchor="middle" fill="#9F1239" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="800" letterSpacing="3">FEELS LIKE POINTS</text>
      <rect x="210" y="268" width="140" height="40" rx="20" fill={BIZ_ACCENT.burgundy} />
      <text x="280" y="295" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="18" fontWeight="800" letterSpacing="2">ALARM OFF</text>
    </svg>
  </div>
);

export const ExtraSnackHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="560" height="340" viewBox="0 0 560 340">
      <ellipse cx="280" cy="224" rx="146" ry="34" fill="#292524" stroke={BIZ_ACCENT.gold} strokeWidth="5" />
      <path d="M210 214 Q280 120 350 214 Z" fill={BIZ_ACCENT.gold} />
      <circle cx="280" cy="144" r="14" fill={BIZ_ACCENT.rose} />
      <rect x="190" y="52" width="180" height="48" rx="24" fill={BIZ_ACCENT.mint} />
      <text x="280" y="84" textAnchor="middle" fill="#064E3B" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">+ ADD ONE</text>
    </svg>
  </div>
);

export const BillJumpHero: React.FC = () => {
  const frame = useCurrentFrame();
  const h2 = interpolate(frame, [40, 140], [110, 168], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="340" viewBox="0 0 560 340">
        <rect x="148" y={258 - 110} width="104" height="110" rx="14" fill="#FFE4E6" opacity="0.7" />
        <text x="200" y="136" textAnchor="middle" fill="#FFE4E6" fontFamily="Inter, sans-serif" fontSize="30" fontWeight="800">$100</text>
        <text x="200" y="290" textAnchor="middle" fill="#FFE4E6" fontFamily="Inter, sans-serif" fontSize="18" fontWeight="700">WITH $</text>
        <rect x="308" y={258 - h2} width="104" height={h2} rx="14" fill={BIZ_ACCENT.gold} />
        <text x="360" y={244 - h2} textAnchor="middle" fill={BIZ_ACCENT.gold} fontFamily="Inter, sans-serif" fontSize="36" fontWeight="900">$108</text>
        <text x="360" y="290" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="18" fontWeight="800">NO $</text>
      </svg>
    </div>
  );
};

export const WatchNumbersHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="560" height="340" viewBox="0 0 560 340">
      <circle cx="262" cy="158" r="78" fill="#FFF1F2" stroke={BIZ_ACCENT.burgundy} strokeWidth="10" />
      <line x1="318" y1="214" x2="378" y2="274" stroke={BIZ_ACCENT.burgundy} strokeWidth="14" strokeLinecap="round" />
      <text x="262" y="178" textAnchor="middle" fill={BIZ_ACCENT.burgundy} fontFamily="Inter, sans-serif" fontSize="64" fontWeight="900">$</text>
      <text x="280" y="318" textAnchor="middle" fill={BIZ_ACCENT.burgundy} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900" letterSpacing="3">SPOT THE TRICK</text>
    </svg>
  </div>
);
