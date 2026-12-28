import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { FINANCE_ACCENT } from "./constants";

const easeOutCubic = Easing.out(Easing.cubic);
const easeInOutCubic = Easing.inOut(Easing.cubic);

export const BulkTrapHookHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="640" height="360" viewBox="0 0 640 360">
      {/* Giant family box */}
      <rect x="176" y="42" width="288" height="272" rx="22" fill="#121A16" stroke={FINANCE_ACCENT.emerald} strokeWidth="6" />
      <rect x="206" y="72" width="228" height="54" rx="12" fill={FINANCE_ACCENT.emerald} />
      <text x="320" y="108" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900">FAMILY SIZE</text>
      <text x="320" y="206" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="64" fontWeight="900">$6.30</text>
      <text x="320" y="264" textAnchor="middle" fill={FINANCE_ACCENT.mintSoft} fontFamily="Inter, sans-serif" fontSize="28" fontWeight="800">18 OZ</text>
    </svg>
  </div>
);

export const SneakyHabitHero: React.FC = () => {
  const frame = useCurrentFrame();
  const stamp = interpolate(frame, [52, 68], [2.1, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutCubic });
  const op = interpolate(frame, [50, 60], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="620" height="340" viewBox="0 0 620 340">
        <rect x="76" y="68" width="468" height="204" rx="28" fill="#FFFFFF" stroke="#262626" strokeWidth="6" />
        <text x="310" y="160" textAnchor="middle" fill="#191919" fontFamily="Inter, sans-serif" fontSize="42" fontWeight="900">BIGGER = CHEAPER</text>
        <text x="310" y="208" textAnchor="middle" fill="#666666" fontFamily="Inter, sans-serif" fontSize="24" fontWeight="700">OLD SHOPPER HABIT</text>
        <g transform={`translate(310, 170) rotate(-10) scale(${stamp})`} opacity={op}>
          <rect x="-152" y="-56" width="304" height="112" rx="18" fill="rgba(255,255,255,0.94)" stroke={FINANCE_ACCENT.crimson} strokeWidth="11" />
          <text x="0" y="22" textAnchor="middle" fill={FINANCE_ACCENT.crimson} fontFamily="Inter, sans-serif" fontSize="62" fontWeight="900" letterSpacing="4">TRAP</text>
        </g>
      </svg>
    </div>
  );
};

export const ShelfCompareHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="680" height="360" viewBox="0 0 680 360">
      {/* Shelf line */}
      <rect x="52" y="284" width="576" height="22" rx="11" fill={FINANCE_ACCENT.mintSoft} />
      {/* Small Box */}
      <rect x="118" y="144" width="144" height="140" rx="16" fill="#FFFFFF" stroke="#042F1E" strokeWidth="5" />
      <text x="190" y="204" textAnchor="middle" fill={FINANCE_ACCENT.emeraldDeep} fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900">$3.00</text>
      <text x="190" y="246" textAnchor="middle" fill="#525252" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="800">10 OZ</text>
      {/* Giant Box */}
      <rect x="366" y="54" width="204" height="230" rx="20" fill="#042F1E" stroke={FINANCE_ACCENT.mintSoft} strokeWidth="5" />
      <text x="468" y="150" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="42" fontWeight="900">$6.30</text>
      <text x="468" y="204" textAnchor="middle" fill={FINANCE_ACCENT.mintSoft} fontFamily="Inter, sans-serif" fontSize="26" fontWeight="800">18 OZ</text>
      <text x="468" y="246" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="18" fontWeight="800">FAMILY</text>
    </svg>
  </div>
);

export const TwoSmallWinHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="680" height="360" viewBox="0 0 680 360">
      {/* Winner card */}
      <rect x="44" y="64" width="284" height="232" rx="24" fill={FINANCE_ACCENT.emeraldDeep} />
      <text x="186" y="114" textAnchor="middle" fill={FINANCE_ACCENT.mintSoft} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">2 × SMALL BOXES</text>
      <text x="186" y="178" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="52" fontWeight="900">$6.00</text>
      <text x="186" y="224" textAnchor="middle" fill={FINANCE_ACCENT.mintSoft} fontFamily="Inter, sans-serif" fontSize="28" fontWeight="800">20 OZ FOOD</text>
      <rect x="114" y="244" width="144" height="34" rx="17" fill="#FFFFFF" />
      <text x="186" y="268" textAnchor="middle" fill={FINANCE_ACCENT.emeraldDeep} fontFamily="Inter, sans-serif" fontSize="18" fontWeight="900">WINNER</text>

      {/* Loser card */}
      <rect x="352" y="64" width="284" height="232" rx="24" fill="#FFFFFF" stroke="#262626" strokeWidth="5" />
      <text x="494" y="114" textAnchor="middle" fill="#525252" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">1 × GIANT BOX</text>
      <text x="494" y="178" textAnchor="middle" fill="#191919" fontFamily="Inter, sans-serif" fontSize="52" fontWeight="900">$6.30</text>
      <text x="494" y="224" textAnchor="middle" fill="#525252" fontFamily="Inter, sans-serif" fontSize="28" fontWeight="800">18 OZ FOOD</text>
      <text x="494" y="268" textAnchor="middle" fill="#666666" fontFamily="Inter, sans-serif" fontSize="18" fontWeight="800">-$0.30 WORSE</text>
    </svg>
  </div>
);

export const TinyCornerClueHero: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 1 + 0.08 * Math.sin(frame * 0.16);
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="640" height="360" viewBox="0 0 640 360">
        {/* Grocery Shelf Tag */}
        <rect x="64" y="66" width="512" height="228" rx="22" fill="#FFFFFF" stroke="#262626" strokeWidth="6" />
        {/* Big distracting retail price */}
        <text x="418" y="218" textAnchor="middle" fill="#191919" fontFamily="Inter, sans-serif" fontSize="92" fontWeight="900">$6.30</text>
        <text x="418" y="116" textAnchor="middle" fill="#666666" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="800">RETAIL PRICE</text>
        {/* Glowing tiny corner unit-price box */}
        <g transform={`translate(168, 152) scale(${pulse})`}>
          <rect x="-76" y="-66" width="152" height="132" rx="14" fill={FINANCE_ACCENT.emerald} stroke={FINANCE_ACCENT.emeraldDeep} strokeWidth="6" />
          <text x="0" y="-22" textAnchor="middle" fill="#E6F4EE" fontFamily="Inter, sans-serif" fontSize="18" fontWeight="900">UNIT PRICE</text>
          <text x="0" y="26" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="42" fontWeight="900">35¢</text>
          <text x="0" y="54" textAnchor="middle" fill="#E6F4EE" fontFamily="Inter, sans-serif" fontSize="18" fontWeight="800">PER OZ</text>
        </g>
      </svg>
    </div>
  );
};

export const PricePerOunceHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="660" height="360" viewBox="0 0 660 360">
      {/* Bar comparison */}
      <text x="64" y="96" fill="#191919" fontFamily="Inter, sans-serif" fontSize="28" fontWeight="900">SMALL BOX</text>
      <rect x="64" y="114" width="312" height="62" rx="14" fill={FINANCE_ACCENT.emerald} />
      <text x="396" y="156" fill={FINANCE_ACCENT.emeraldDeep} fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900">30¢ / oz</text>

      <text x="64" y="226" fill="#525252" fontFamily="Inter, sans-serif" fontSize="28" fontWeight="900">GIANT BOX</text>
      <rect x="64" y="244" width="364" height="62" rx="14" fill="#1F2937" />
      <text x="448" y="286" fill="#191919" fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900">35¢ / oz</text>
    </svg>
  </div>
);

export const ShrinkBoxCatchHero: React.FC = () => {
  const frame = useCurrentFrame();
  const shrink = interpolate(frame, [28, 175], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeInOutCubic });
  const boxH = interpolate(shrink, [0, 1], [204, 152]);
  const boxY = 278 - boxH;
  const ozText = shrink < 0.55 ? "20 OZ" : "18 OZ";
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="640" height="360" viewBox="0 0 640 360">
        {/* Dashed original outline */}
        <rect x="116" y="74" width="188" height="204" rx="18" fill="none" stroke={FINANCE_ACCENT.mintSoft} strokeWidth="4" strokeDasharray="10 8" />
        {/* Shrinking inner box */}
        <rect x="116" y={boxY} width="188" height={boxH} rx="18" fill="#FFFFFF" stroke="#042F1E" strokeWidth="5" />
        <text x="210" y={boxY + boxH / 2 + 12} textAnchor="middle" fill={FINANCE_ACCENT.emeraldDeep} fontFamily="Inter, sans-serif" fontSize="36" fontWeight="900">{ozText}</text>
        {/* Fixed sticker badge */}
        <rect x="364" y="106" width="184" height="140" rx="22" fill="#042F1E" stroke={FINANCE_ACCENT.mintSoft} strokeWidth="5" />
        <text x="456" y="154" textAnchor="middle" fill={FINANCE_ACCENT.mintSoft} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900">SAME PRICE</text>
        <text x="456" y="212" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="48" fontWeight="900">$6.30</text>
      </svg>
    </div>
  );
};

export const CornerFirstSealHero: React.FC = () => {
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
        <text x="280" y="174" textAnchor="middle" fill={FINANCE_ACCENT.emerald} fontFamily="Inter, sans-serif" fontSize="40" fontWeight="900">$/OZ</text>
        <text x="280" y="216" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="800">CHECK FIRST</text>
      </svg>
    </div>
  );
};
