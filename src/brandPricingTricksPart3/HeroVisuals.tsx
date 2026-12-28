import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { BIZ_ACCENT } from "./constants";

const easeOutCubic = Easing.out(Easing.cubic);

export const PennyDropHookHero: React.FC = () => {
  const frame = useCurrentFrame();
  const drop = interpolate(frame, [20, 100], [0, 34], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="620" height="360" viewBox="0 0 620 360">
        {/* Price tag */}
        <rect x="86" y="76" width="320" height="196" rx="28" fill="#1C1917" stroke={BIZ_ACCENT.gold} strokeWidth="6" />
        <text x="246" y="196" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="82" fontWeight="900">$10.00</text>
        <line x1="126" y1="168" x2="366" y2="168" stroke={BIZ_ACCENT.amber} strokeWidth="7" opacity={interpolate(frame, [130, 155], [0, 0.9], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />
        {/* Shaved-off copper penny */}
        <g transform={`translate(0, ${drop})`}>
          <circle cx="486" cy="148" r="64" fill="#B45309" stroke={BIZ_ACCENT.gold} strokeWidth="6" />
          <text x="486" y="168" textAnchor="middle" fill={BIZ_ACCENT.gold} fontFamily="Inter, sans-serif" fontSize="52" fontWeight="900">1¢</text>
        </g>
        <text x="486" y="294" textAnchor="middle" fill={BIZ_ACCENT.amber} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">JUST 1¢ OFF</text>
      </svg>
    </div>
  );
};

export const TwinsOneCentHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="640" height="340" viewBox="0 0 640 340">
      <rect x="44" y="64" width="248" height="212" rx="28" fill="#FFFFFF" stroke={BIZ_ACCENT.burntOrange} strokeWidth="7" />
      <text x="168" y="130" textAnchor="middle" fill={BIZ_ACCENT.burntOrange} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">CHARM TAG</text>
      <text x="168" y="210" textAnchor="middle" fill={BIZ_ACCENT.burntOrange} fontFamily="Inter, sans-serif" fontSize="74" fontWeight="900">$9.99</text>
      <text x="320" y="184" textAnchor="middle" fill="#6B7280" fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900">≈</text>
      <rect x="348" y="64" width="248" height="212" rx="28" fill="#FFFFFF" stroke="#9CA3AF" strokeWidth="5" />
      <text x="472" y="130" textAnchor="middle" fill="#6B7280" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">ROUND TAG</text>
      <text x="472" y="210" textAnchor="middle" fill="#1F2937" fontFamily="Inter, sans-serif" fontSize="72" fontWeight="900">$10</text>
    </svg>
  </div>
);

export const LeftToRightEyesHero: React.FC = () => {
  const frame = useCurrentFrame();
  const scanX = interpolate(frame, [20, 220], [116, 480], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="640" height="350" viewBox="0 0 640 350">
        <rect x="84" y="64" width="472" height="176" rx="28" fill="#1C1917" stroke="#57534E" strokeWidth="4" />
        <text x="320" y="188" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="118" fontWeight="900" letterSpacing="4">$9.99</text>
        {/* Scan beam */}
        <line x1="116" y1="278" x2={scanX} y2="278" stroke={BIZ_ACCENT.amber} strokeWidth="12" strokeLinecap="round" />
        <polygon points={`${scanX - 2},260 ${scanX + 26},278 ${scanX - 2},296`} fill={BIZ_ACCENT.gold} />
        <text x="320" y="328" textAnchor="middle" fill={BIZ_ACCENT.gold} fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900" letterSpacing="3">EYE SCAN DIRECTION</text>
      </svg>
    </div>
  );
};

export const BoldNineFocusHero: React.FC = () => {
  const frame = useCurrentFrame();
  const dim = interpolate(frame, [80, 140], [1, 0.28], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="640" height="350" viewBox="0 0 640 350">
        <circle cx="238" cy="175" r="126" fill={BIZ_ACCENT.gold} />
        <text x="238" y="226" textAnchor="middle" fill={BIZ_ACCENT.espresso} fontFamily="Inter, sans-serif" fontSize="164" fontWeight="900">$9</text>
        <text x="458" y="206" textAnchor="middle" fill="#FFFFFF" fillOpacity={dim} fontFamily="Inter, sans-serif" fontSize="92" fontWeight="800">.99</text>
        <text x="238" y="330" textAnchor="middle" fill={BIZ_ACCENT.gold} fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900">BRAIN ANCHOR</text>
      </svg>
    </div>
  );
};

export const NineSomethingStampHero: React.FC = () => {
  const frame = useCurrentFrame();
  const s = interpolate(frame, [10, 42], [1.18, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="640" height="340" viewBox="0 0 640 340">
        <g transform={`translate(320,170) rotate(-7) scale(${s}) translate(-320,-170)`}>
          <rect x="64" y="84" width="512" height="172" rx="22" fill="#FFFFFF" stroke={BIZ_ACCENT.burntOrange} strokeWidth="10" strokeDasharray="24 10" />
          <text x="320" y="188" textAnchor="middle" fill={BIZ_ACCENT.burntOrange} fontFamily="Inter, sans-serif" fontSize="62" fontWeight="900" letterSpacing="3">9-SOMETHING</text>
        </g>
      </svg>
    </div>
  );
};

export const CandyBarShelfHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="640" height="350" viewBox="0 0 640 350">
      {/* Left candy bar ($10.00) */}
      <rect x="76" y="76" width="212" height="132" rx="20" fill="#57534E" stroke="#A8A29E" strokeWidth="4" />
      <rect x="96" y="96" width="172" height="92" rx="12" fill="#44403C" />
      <text x="182" y="152" textAnchor="middle" fill="#D6D3D1" fontFamily="Inter, sans-serif" fontSize="28" fontWeight="900">CHOCO</text>
      <rect x="114" y="232" width="136" height="52" rx="26" fill="#292524" stroke="#78716C" strokeWidth="4" />
      <text x="182" y="267" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="30" fontWeight="900">$10.00</text>
      {/* Right candy bar ($9.99) */}
      <rect x="352" y="76" width="212" height="132" rx="20" fill={BIZ_ACCENT.amber} stroke={BIZ_ACCENT.gold} strokeWidth="6" />
      <rect x="372" y="96" width="172" height="92" rx="12" fill={BIZ_ACCENT.burntOrange} />
      <text x="458" y="152" textAnchor="middle" fill={BIZ_ACCENT.gold} fontFamily="Inter, sans-serif" fontSize="28" fontWeight="900">CHOCO</text>
      <rect x="390" y="232" width="136" height="52" rx="26" fill={BIZ_ACCENT.gold} />
      <text x="458" y="267" textAnchor="middle" fill={BIZ_ACCENT.espresso} fontFamily="Inter, sans-serif" fontSize="32" fontWeight="900">$9.99</text>
      <line x1="48" y1="216" x2="592" y2="216" stroke="#78716C" strokeWidth="6" strokeLinecap="round" />
    </svg>
  </div>
);

export const MagicDecimalDotHero: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 1 + 0.08 * Math.sin(frame * 0.14);
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="520" height="320" viewBox="0 0 520 320">
        <circle cx="260" cy="160" r={108 * pulse} fill={BIZ_ACCENT.gold} fillOpacity="0.22" />
        <circle cx="260" cy="160" r="68" fill={BIZ_ACCENT.gold} stroke={BIZ_ACCENT.espresso} strokeWidth="8" />
        <text x="260" y="190" textAnchor="middle" fill={BIZ_ACCENT.espresso} fontFamily="Inter, sans-serif" fontSize="110" fontWeight="900">.</text>
      </svg>
    </div>
  );
};

export const StoresEverywhereHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="660" height="320" viewBox="0 0 660 320">
      {[
        { x: 34, label: "SNACKS", price: "$4.99" },
        { x: 242, label: "SNEAKERS", price: "$89.99" },
        { x: 450, label: "PHONES", price: "$999" },
      ].map((it) => (
        <g key={it.label}>
          <rect x={it.x} y="66" width="176" height="188" rx="24" fill="#FFFFFF" stroke={BIZ_ACCENT.burntOrange} strokeWidth="6" />
          <text x={it.x + 88} y="130" textAnchor="middle" fill="#6B7280" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">{it.label}</text>
          <text x={it.x + 88} y="198" textAnchor="middle" fill={BIZ_ACCENT.burntOrange} fontFamily="Inter, sans-serif" fontSize="42" fontWeight="900">{it.price}</text>
        </g>
      ))}
    </svg>
  </div>
);

export const RoundUpSealHero: React.FC = () => {
  const frame = useCurrentFrame();
  const rot = frame * 0.4;
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="360" viewBox="0 0 560 360">
        <g transform={`translate(280,180) rotate(${rot})`}>
          <circle cx="0" cy="0" r="134" fill="none" stroke={BIZ_ACCENT.amber} strokeOpacity="0.45" strokeWidth="4" strokeDasharray="12 10" />
          <circle cx="0" cy="-134" r="10" fill={BIZ_ACCENT.gold} />
        </g>
        <circle cx="280" cy="180" r="108" fill="#1C1917" stroke={BIZ_ACCENT.amber} strokeWidth="6" />
        <text x="280" y="164" textAnchor="middle" fill="#D6D3D1" fontFamily="Inter, sans-serif" fontSize="26" fontWeight="900">$9.99 ↓</text>
        <text x="280" y="216" textAnchor="middle" fill={BIZ_ACCENT.gold} fontFamily="Inter, sans-serif" fontSize="40" fontWeight="900">$10.00</text>
      </svg>
    </div>
  );
};
