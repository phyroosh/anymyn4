import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";

export const MM27_ACCENT = {
  emeraldDeep: "#085B3A",
  emeraldDark: "#043824",
  emerald: "#22A06B",
  mint: "#6EE7B7",
  mintSoft: "#C8E6D9",
  gold: "#FDE68A",
  crimson: "#EF4444",
} as const;

const easeOutCubic = Easing.out(Easing.cubic);

export const ZeroLoanHookHero: React.FC = () => {
  const frame = useCurrentFrame();
  const slideOut = interpolate(frame, [10, 75], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutCubic,
  });
  const tagX = interpolate(slideOut, [0, 1], [95, 166]);

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="640" height="360" viewBox="0 0 640 360">
        {/* Hidden cost tag sliding cleanly out from behind without clipping text */}
        <g transform={`translate(${tagX}, 10)`}>
          <rect x="200" y="96" width="218" height="156" rx="22" fill={MM27_ACCENT.crimson} />
          <text x="309" y="160" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="800" letterSpacing="2">
            HIDDEN COST
          </text>
          <text x="309" y="210" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="42" fontWeight="900">
            +$3,000
          </text>
        </g>
        {/* Front 0% APR badge */}
        <rect x="58" y="76" width="276" height="196" rx="28" fill="#111916" stroke={MM27_ACCENT.emerald} strokeWidth="6" />
        <text x="196" y="176" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="82" fontWeight="900">
          0%
        </text>
        <text x="196" y="226" textAnchor="middle" fill={MM27_ACCENT.mint} fontFamily="Inter, sans-serif" fontSize="28" fontWeight="800" letterSpacing="4">
          APR LOAN
        </text>
      </svg>
    </div>
  );
};

export const DealerStickerHero: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 1 + Math.sin(frame * 0.1) * 0.025;

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="620" height="360" viewBox="0 0 620 360">
        {/* Stylized car silhouette */}
        <g transform="translate(0, 12)">
          <path
            d="M110 218 L142 152 Q160 128 195 128 L380 128 Q418 128 438 158 L496 168 Q522 174 522 200 L522 228 L100 228 Z"
            fill="#E8EFEA"
            stroke={MM27_ACCENT.emeraldDeep}
            strokeWidth="7"
            strokeLinejoin="round"
          />
          <path d="M180 144 L366 144 L394 176 L156 176 Z" fill={MM27_ACCENT.emeraldDeep} opacity="0.14" />
          <circle cx="190" cy="232" r="34" fill="#111916" />
          <circle cx="190" cy="232" r="14" fill="#FFFFFF" />
          <circle cx="430" cy="232" r="34" fill="#111916" />
          <circle cx="430" cy="232" r="14" fill="#FFFFFF" />
        </g>
        {/* Windshield price sticker */}
        <g transform={`translate(310, 80) scale(${pulse}) translate(-310, -80)`}>
          <rect x="195" y="34" width="230" height="74" rx="16" fill={MM27_ACCENT.emeraldDeep} />
          <text x="310" y="83" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="40" fontWeight="900">
            $30,000
          </text>
        </g>
        <text x="310" y="324" textAnchor="middle" fill={MM27_ACCENT.emeraldDeep} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900" letterSpacing="3">
          STICKER PRICE • 60 MONTHS
        </text>
      </svg>
    </div>
  );
};

export const LostRebateHero: React.FC = () => {
  const frame = useCurrentFrame();
  const strike = interpolate(frame, [20, 70], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutCubic,
  });

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="620" height="360" viewBox="0 0 620 360">
        {/* Cash rebate coupon */}
        <rect x="86" y="74" width="448" height="196" rx="24" fill="#FFFFFF" stroke={MM27_ACCENT.mintSoft} strokeWidth="6" strokeDasharray="16 10" />
        <text x="310" y="138" textAnchor="middle" fill={MM27_ACCENT.emeraldDeep} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="800" letterSpacing="4">
          CASH REBATE DISCOUNT
        </text>
        <text x="310" y="218" textAnchor="middle" fill={MM27_ACCENT.emeraldDeep} fontFamily="Inter, sans-serif" fontSize="72" fontWeight="900">
          -$3,000
        </text>
        {/* Cross-out slash */}
        <line
          x1="126"
          y1="238"
          x2={126 + 368 * strike}
          y2={238 - 132 * strike}
          stroke={MM27_ACCENT.crimson}
          strokeWidth="16"
          strokeLinecap="round"
        />
        <rect x="190" y="294" width="240" height="44" rx="22" fill={MM27_ACCENT.gold} />
        <text x="310" y="323" textAnchor="middle" fill={MM27_ACCENT.emeraldDark} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900" letterSpacing="2">
          GIVEN UP FOR 0%
        </text>
      </svg>
    </div>
  );
};

export const RealCashPriceHero: React.FC = () => {
  const frame = useCurrentFrame();
  const barGrow = interpolate(frame, [0, 50], [0.4, 1], {
    extrapolateRight: "clamp",
    easing: easeOutCubic,
  });

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="620" height="360" viewBox="0 0 620 360">
        {/* Bar 1: Real Cash Price */}
        <text x="64" y="102" fill={MM27_ACCENT.emeraldDeep} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="800" letterSpacing="2">
          REAL CASH PRICE
        </text>
        <rect x="64" y="118" width={360 * barGrow} height="62" rx="14" fill={MM27_ACCENT.emerald} />
        <text x={82 + 360 * barGrow} y="159" fill={MM27_ACCENT.emeraldDeep} fontFamily="Inter, sans-serif" fontSize="30" fontWeight="900">
          $27,000
        </text>

        {/* Bar 2: 0% Sticker Price */}
        <text x="64" y="232" fill="#334155" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="800" letterSpacing="2">
          0% LOAN STICKER
        </text>
        <rect x="64" y="248" width={360 * barGrow} height="62" rx="14" fill="#1E293B" />
        <rect x={64 + 360 * barGrow} y="248" width={64 * barGrow} height="62" rx="12" fill={MM27_ACCENT.crimson} />
        <text x={82 + 424 * barGrow} y="289" fill="#0F172A" fontFamily="Inter, sans-serif" fontSize="30" fontWeight="900">
          $30,000
        </text>

        {/* Gap callout */}
        <text x={64 + 392 * barGrow} y="234" textAnchor="middle" fill={MM27_ACCENT.crimson} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900">
          +$3K
        </text>
      </svg>
    </div>
  );
};

export const HiddenAprMathHero: React.FC = () => {
  const frame = useCurrentFrame();
  const apr = interpolate(frame, [0, 80], [0, 4.23], {
    extrapolateRight: "clamp",
    easing: easeOutCubic,
  });
  const angle = interpolate(apr, [0, 6], [-125, 42]);

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="620" height="360" viewBox="0 0 620 360">
        {/* Semicircle meter track */}
        <path d="M150 248 A160 160 0 0 1 470 248" fill="none" stroke="#1E2B25" strokeWidth="30" strokeLinecap="round" />
        <path d="M150 248 A160 160 0 0 1 428 140" fill="none" stroke={MM27_ACCENT.crimson} strokeWidth="30" strokeLinecap="round" strokeDasharray={`${(apr / 6) * 440} 500`} />
        {/* Needle */}
        <g transform={`translate(310, 248) rotate(${angle})`}>
          <line x1="0" y1="0" x2="0" y2="-116" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" />
          <circle cx="0" cy="0" r="16" fill={MM27_ACCENT.gold} />
        </g>
        <text x="310" y="308" textAnchor="middle" fill={MM27_ACCENT.crimson} fontFamily="Inter, sans-serif" fontSize="52" fontWeight="900">
          {apr.toFixed(2)}% APR
        </text>
        <text x="310" y="342" textAnchor="middle" fill={MM27_ACCENT.mintSoft} fontFamily="Inter, sans-serif" fontSize="18" fontWeight="800" letterSpacing="3">
          EFFECTIVE RATE ON $27,000
        </text>
      </svg>
    </div>
  );
};

export const SmartComparisonHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="620" height="360" viewBox="0 0 620 360">
      {/* Left card: 0% deal */}
      <rect x="44" y="64" width="246" height="224" rx="22" fill="#F1F5F9" stroke="#94A3B8" strokeWidth="4" />
      <text x="167" y="114" textAnchor="middle" fill="#475569" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="800" letterSpacing="2">
        0% DEAL
      </text>
      <text x="167" y="176" textAnchor="middle" fill="#0F172A" fontFamily="Inter, sans-serif" fontSize="42" fontWeight="900">
        $30,000
      </text>
      <text x="167" y="218" textAnchor="middle" fill="#64748B" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="700">
        $500 / mo
      </text>
      <text x="167" y="256" textAnchor="middle" fill={MM27_ACCENT.crimson} fontFamily="Inter, sans-serif" fontSize="18" fontWeight="900">
        NO REBATE
      </text>

      {/* Right card: Rebate + 3% bank loan */}
      <rect x="330" y="54" width="246" height="244" rx="22" fill={MM27_ACCENT.emeraldDeep} />
      <text x="453" y="106" textAnchor="middle" fill={MM27_ACCENT.mint} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="800" letterSpacing="2">
        REBATE + 3%
      </text>
      <text x="453" y="170" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="42" fontWeight="900">
        $29,109
      </text>
      <text x="453" y="212" textAnchor="middle" fill={MM27_ACCENT.mintSoft} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="700">
        $485 / mo
      </text>
      <rect x="366" y="236" width="174" height="40" rx="20" fill={MM27_ACCENT.gold} />
      <text x="453" y="263" textAnchor="middle" fill={MM27_ACCENT.emeraldDark} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900">
        SAVE $891
      </text>
    </svg>
  </div>
);

export const CashPriceSealHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="620" height="360" viewBox="0 0 620 360">
      <rect x="64" y="76" width="492" height="204" rx="34" fill="#111916" stroke={MM27_ACCENT.emerald} strokeWidth="6" />
      <circle cx="136" cy="178" r="34" fill={MM27_ACCENT.emerald} />
      <path d="M120 178 L132 190 L154 166" fill="none" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <text x="348" y="160" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900" letterSpacing="1">
        “CASH PRICE?”
      </text>
      <text x="348" y="206" textAnchor="middle" fill={MM27_ACCENT.mint} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="800" letterSpacing="2">
        COMPARE TOTALS FIRST
      </text>
    </svg>
  </div>
);
