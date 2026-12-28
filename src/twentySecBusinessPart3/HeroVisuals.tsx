import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { BIZ_ACCENT } from "./constants";

const easeOutCubic = Easing.out(Easing.cubic);

export const ShippingTrapHookHero: React.FC = () => {
  const frame = useCurrentFrame();
  const pop = interpolate(frame, [20, 48], [0.92, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="640" height="360" viewBox="0 0 640 360">
        <g transform={`translate(175,180) scale(${pop}) translate(-175,-180)`}>
          <rect x="44" y="68" width="248" height="224" rx="28" fill="#1C1917" stroke={BIZ_ACCENT.amber} strokeWidth="6" />
          <text x="168" y="132" textAnchor="middle" fill="#D6D3D1" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="800" letterSpacing="2">EXTRA ITEM</text>
          <text x="168" y="214" textAnchor="middle" fill={BIZ_ACCENT.amber} fontFamily="Inter, sans-serif" fontSize="68" fontWeight="900">+$15</text>
          <rect x="92" y="236" width="152" height="30" rx="15" fill={BIZ_ACCENT.burntOrange} />
          <text x="168" y="257" textAnchor="middle" fill={BIZ_ACCENT.gold} fontFamily="Inter, sans-serif" fontSize="16" fontWeight="900">UNPLANNED</text>
        </g>
        <text x="320" y="192" textAnchor="middle" fill="#A8A29E" fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900">VS</text>
        <rect x="348" y="88" width="248" height="184" rx="28" fill="#1C1917" stroke="#57534E" strokeWidth="4" />
        <text x="472" y="146" textAnchor="middle" fill="#A8A29E" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="800" letterSpacing="2">SHIPPING</text>
        <text x="472" y="218" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="64" fontWeight="900">$6</text>
        <line x1="398" y1="202" x2="546" y2="188" stroke={BIZ_ACCENT.amber} strokeWidth="7" strokeLinecap="round" opacity={interpolate(frame, [145, 165], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />
      </svg>
    </div>
  );
};

export const TwentyDollarMugHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="560" height="360" viewBox="0 0 560 360">
      <rect x="112" y="34" width="336" height="292" rx="34" fill="#FFFFFF" stroke={BIZ_ACCENT.burntOrange} strokeWidth="6" />
      {/* Mug body + handle */}
      <path d="M318 148 H350 C376 148 376 226 350 226 H318" fill="none" stroke={BIZ_ACCENT.burntOrange} strokeWidth="18" strokeLinecap="round" />
      <rect x="192" y="122" width="132" height="134" rx="18" fill={BIZ_ACCENT.amber} stroke={BIZ_ACCENT.burntOrange} strokeWidth="6" />
      <rect x="206" y="138" width="104" height="16" rx="8" fill={BIZ_ACCENT.gold} fillOpacity="0.65" />
      {/* Steam wisps */}
      <path d="M232 96 Q222 80 234 66" fill="none" stroke="#9CA3AF" strokeWidth="6" strokeLinecap="round" />
      <path d="M266 96 Q256 76 270 60" fill="none" stroke="#9CA3AF" strokeWidth="6" strokeLinecap="round" />
      {/* Price tag */}
      <rect x="204" y="270" width="152" height="40" rx="20" fill={BIZ_ACCENT.burntOrange} />
      <text x="280" y="298" textAnchor="middle" fill={BIZ_ACCENT.gold} fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900">$20.00</text>
    </svg>
  </div>
);

export const BoxAndTruckHero: React.FC = () => {
  const frame = useCurrentFrame();
  const drive = interpolate(frame, [0, 150], [-20, 26], { extrapolateRight: "clamp" });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="640" height="340" viewBox="0 0 640 340">
        {/* Cardboard box */}
        <rect x="76" y="118" width="156" height="132" rx="16" fill={BIZ_ACCENT.amber} stroke={BIZ_ACCENT.gold} strokeWidth="4" />
        <line x1="154" y1="118" x2="154" y2="176" stroke={BIZ_ACCENT.burntOrange} strokeWidth="14" />
        <rect x="96" y="206" width="116" height="24" rx="6" fill="#1C1917" />
        <text x="154" y="224" textAnchor="middle" fill={BIZ_ACCENT.gold} fontFamily="Inter, sans-serif" fontSize="14" fontWeight="900">BOX COST</text>
        <text x="278" y="198" textAnchor="middle" fill={BIZ_ACCENT.gold} fontFamily="Inter, sans-serif" fontSize="54" fontWeight="900">+</text>
        {/* Delivery truck */}
        <g transform={`translate(${drive}, 0)`}>
          <rect x="320" y="112" width="166" height="118" rx="14" fill="#FFFFFF" />
          <path d="M486 146 H542 L566 184 V230 H486 Z" fill={BIZ_ACCENT.amber} />
          <rect x="502" y="158" width="38" height="28" rx="4" fill="#1C1917" />
          <circle cx="372" cy="238" r="26" fill="#1C1917" stroke={BIZ_ACCENT.gold} strokeWidth="6" />
          <circle cx="518" cy="238" r="26" fill="#1C1917" stroke={BIZ_ACCENT.gold} strokeWidth="6" />
          <text x="403" y="182" textAnchor="middle" fill={BIZ_ACCENT.burntOrange} fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900">USPS</text>
        </g>
        <line x1="60" y1="268" x2="580" y2="268" stroke="#57534E" strokeWidth="5" strokeLinecap="round" strokeDasharray="16 14" />
      </svg>
    </div>
  );
};

export const ThirtyFiveGoalHero: React.FC = () => {
  const frame = useCurrentFrame();
  const fill = interpolate(frame, [10, 95], [0.22, 20 / 35], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="660" height="340" viewBox="0 0 660 340">
        <rect x="64" y="64" width="532" height="212" rx="30" fill={BIZ_ACCENT.espresso} stroke={BIZ_ACCENT.gold} strokeWidth="5" />
        <text x="108" y="128" fill={BIZ_ACCENT.gold} fontFamily="Inter, sans-serif" fontSize="26" fontWeight="800" letterSpacing="2">FREE SHIPPING BAR</text>
        <rect x="108" y="154" width="444" height="44" rx="22" fill="#291408" />
        <rect x="108" y="154" width={444 * fill} height="44" rx="22" fill={BIZ_ACCENT.amber} />
        <text x="108" y="242" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="28" fontWeight="900">$20 NOW</text>
        <text x="552" y="242" textAnchor="end" fill={BIZ_ACCENT.gold} fontFamily="Inter, sans-serif" fontSize="30" fontWeight="900">GOAL: $35</text>
      </svg>
    </div>
  );
};

export const CandleAddOnHero: React.FC = () => {
  const frame = useCurrentFrame();
  const fill = interpolate(frame, [105, 165], [20 / 35, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="640" height="360" viewBox="0 0 640 360">
        {/* Candle jar */}
        <path d="M320 46 C300 76 300 98 320 108 C340 98 340 76 320 46 Z" fill={BIZ_ACCENT.amber} />
        <rect x="252" y="114" width="136" height="128" rx="20" fill="#FFFFFF" stroke={BIZ_ACCENT.burntOrange} strokeWidth="6" />
        <rect x="272" y="150" width="96" height="58" rx="10" fill={BIZ_ACCENT.cream} />
        <text x="320" y="188" textAnchor="middle" fill={BIZ_ACCENT.burntOrange} fontFamily="Inter, sans-serif" fontSize="30" fontWeight="900">+$15</text>
        {/* Meter hitting 100% */}
        <rect x="104" y="270" width="432" height="36" rx="18" fill="#D1D5DB" />
        <rect x="104" y="270" width={432 * fill} height="36" rx="18" fill={BIZ_ACCENT.burntOrange} />
        <text
          x="320"
          y={fill > 0.95 ? 295 : 334}
          textAnchor="middle"
          fill={fill > 0.95 ? "#FFFFFF" : BIZ_ACCENT.burntOrange}
          fontFamily="Inter, sans-serif"
          fontSize="22"
          fontWeight="900"
          letterSpacing="1"
        >
          {fill > 0.95 ? "FREE SHIPPING UNLOCKED!" : "$15 AWAY FROM FREE SHIPPING"}
        </text>
      </svg>
    </div>
  );
};

export const ReceiptCompareHero: React.FC = () => {
  const frame = useCurrentFrame();
  const h1 = interpolate(frame, [10, 50], [0, 148], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutCubic });
  const h2 = interpolate(frame, [25, 70], [0, 200], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="620" height="360" viewBox="0 0 620 360">
        <line x1="90" y1="292" x2="530" y2="292" stroke="#57534E" strokeWidth="5" strokeLinecap="round" />
        {/* Pay shipping bar */}
        <rect x="138" y={292 - h1} width="144" height={h1} rx="18" fill="#57534E" />
        <text x="210" y={292 - h1 - 18} textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="40" fontWeight="900">$26</text>
        <text x="210" y="328" textAnchor="middle" fill="#D6D3D1" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="800">PAID $6 FEE</text>
        {/* Free shipping bar */}
        <rect x="338" y={292 - h2} width="144" height={h2} rx="18" fill={BIZ_ACCENT.amber} />
        <text x="410" y={292 - h2 - 18} textAnchor="middle" fill={BIZ_ACCENT.gold} fontFamily="Inter, sans-serif" fontSize="44" fontWeight="900">$35</text>
        <text x="410" y="328" textAnchor="middle" fill={BIZ_ACCENT.amber} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="800">"FREE" SHIP</text>
      </svg>
    </div>
  );
};

export const NineExtraGoneHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="560" height="320" viewBox="0 0 560 320">
      <rect x="76" y="64" width="408" height="192" rx="96" fill={BIZ_ACCENT.gold} stroke={BIZ_ACCENT.espresso} strokeWidth="8" />
      <text x="280" y="188" textAnchor="middle" fill={BIZ_ACCENT.espresso} fontFamily="Inter, sans-serif" fontSize="96" fontWeight="900">-$9</text>
    </svg>
  </div>
);

export const NotReallyFreeHero: React.FC = () => {
  const frame = useCurrentFrame();
  const slash = interpolate(frame, [28, 52], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="600" height="320" viewBox="0 0 600 320">
        <rect x="92" y="72" width="416" height="176" rx="28" fill="#FFFFFF" stroke={BIZ_ACCENT.burntOrange} strokeWidth="7" />
        <text x="300" y="184" textAnchor="middle" fill="#1C1917" fontFamily="Inter, sans-serif" fontSize="78" fontWeight="900" letterSpacing="4">FREE</text>
        <line
          x1="132"
          y1="226"
          x2={132 + 336 * slash}
          y2={226 - 132 * slash}
          stroke={BIZ_ACCENT.burntOrange}
          strokeWidth="16"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
};

export const CheckTotalSealHero: React.FC = () => {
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
        <text x="280" y="168" textAnchor="middle" fill={BIZ_ACCENT.gold} fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900" letterSpacing="2">CHECK</text>
        <text x="280" y="210" textAnchor="middle" fill={BIZ_ACCENT.amber} fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900">TOTAL</text>
      </svg>
    </div>
  );
};
