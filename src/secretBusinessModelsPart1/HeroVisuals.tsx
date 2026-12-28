import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { COLORS } from "../kit/scene/types";

const easeOutQuint = Easing.out(Easing.poly(5));
const easeOutCubic = Easing.out(Easing.cubic);

const BURGUNDY = "#881337";
const BURGUNDY_DEEP = "#4C0519";
const ROSE = "#FB7185";
const ROSE_LIGHT = "#FECDD3";
const ROSE_DARK = "#BE123C";
const GOLD = "#F59E0B";

/** S1: Sleek airplane silhouette morphing into a Burgundy bank vault dial */
export const PlaneToVaultHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 14], [0.94, 1], {
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const morph = interpolate(frame, [52, 92], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutCubic,
  });
  const dialSpin = frame * 0.9;
  const floatY = Math.sin(frame / 18) * 6;

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: `translateY(${floatY}px) scale(${enter})`,
      }}
    >
      <svg width="640" height="360" viewBox="0 0 640 360" style={{ overflow: "visible" }}>
        <defs>
          <filter id="sbmGlow1" x="-25%" y="-25%" width="150%" height="150%">
            <feDropShadow dx="0" dy="20" stdDeviation="24" floodColor={BURGUNDY} floodOpacity="0.45" />
          </filter>
        </defs>
        <g filter="url(#sbmGlow1)">
          {/* Subtle radar ring */}
          <circle cx="320" cy="180" r="142" fill="none" stroke="#2D161E" strokeWidth="2.5" strokeDasharray="8 10" />
          {/* Airplane layer */}
          <g opacity={1 - morph * 0.72} transform={`translate(320, 180) scale(${1 - morph * 0.14})`}>
            <path
              d="M -170 6 L -40 -14 L 55 -108 L 92 -108 L 42 -14 L 146 -10 L 182 -52 L 204 -52 L 184 0 L 204 52 L 182 52 L 146 10 L 42 14 L 92 108 L 55 108 L -40 14 L -170 -6 Z"
              fill="#FFFFFF"
              stroke={ROSE}
              strokeWidth="3"
              opacity={0.95}
            />
          </g>
          {/* Emerging bank vault */}
          <g opacity={0.18 + morph * 0.82} transform={`translate(320, 180) scale(${0.78 + morph * 0.22})`}>
            <rect x="-112" y="-112" width="224" height="224" rx="34" fill="#18090E" stroke={ROSE} strokeWidth="4" />
            <rect x="-90" y="-90" width="180" height="180" rx="22" fill={BURGUNDY} stroke="#FECDD3" strokeWidth="2" />
            <g transform={`rotate(${dialSpin})`}>
              <circle cx="0" cy="0" r="54" fill="#2A0812" stroke="#FFFFFF" strokeWidth="4" />
              {[0, 60, 120, 180, 240, 300].map((deg) => (
                <line
                  key={deg}
                  x1="0"
                  y1="-54"
                  x2="0"
                  y2="-38"
                  stroke={ROSE_LIGHT}
                  strokeWidth="4"
                  strokeLinecap="round"
                  transform={`rotate(${deg})`}
                />
              ))}
              <line x1="-28" y1="0" x2="28" y2="0" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />
              <line x1="0" y1="-28" x2="0" y2="28" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />
            </g>
            <circle cx="0" cy="0" r="10" fill={ROSE} />
          </g>
        </g>
      </svg>
    </div>
  );
};

/** S2: Light Studio — Armored Points Bank with sleek wings bolted on both sides */
export const PointsBankWingsHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 14], [0.93, 1], {
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const wingFlap = Math.sin(frame / 14) * 3.5;
  const floatY = Math.sin(frame / 18) * 6;

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: `translateY(${floatY}px) scale(${enter})`,
      }}
    >
      <svg width="680" height="360" viewBox="0 0 680 360" style={{ overflow: "visible" }}>
        <defs>
          <filter id="sbmShadow2" x="-20%" y="-20%" width="140%" height="150%">
            <feDropShadow dx="0" dy="18" stdDeviation="18" floodColor="#191919" floodOpacity="0.18" />
          </filter>
        </defs>
        <g filter="url(#sbmShadow2)">
          {/* Left wing */}
          <g transform={`translate(245, 182) rotate(${-wingFlap})`}>
            <path d="M 0 -22 L -190 -56 L -222 -24 L -150 28 L 0 28 Z" fill={BURGUNDY_DEEP} stroke={BURGUNDY} strokeWidth="3" />
            <line x1="-40" y1="-10" x2="-175" y2="-32" stroke={ROSE_LIGHT} strokeWidth="3" strokeLinecap="round" opacity="0.7" />
            <line x1="-30" y1="10" x2="-135" y2="10" stroke={ROSE_LIGHT} strokeWidth="3" strokeLinecap="round" opacity="0.5" />
          </g>
          {/* Right wing */}
          <g transform={`translate(435, 182) rotate(${wingFlap})`}>
            <path d="M 0 -22 L 190 -56 L 222 -24 L 150 28 L 0 28 Z" fill={BURGUNDY_DEEP} stroke={BURGUNDY} strokeWidth="3" />
            <line x1="40" y1="-10" x2="175" y2="-32" stroke={ROSE_LIGHT} strokeWidth="3" strokeLinecap="round" opacity="0.7" />
            <line x1="30" y1="10" x2="135" y2="10" stroke={ROSE_LIGHT} strokeWidth="3" strokeLinecap="round" opacity="0.5" />
          </g>
          {/* Central bank vault */}
          <rect x="234" y="72" width="212" height="216" rx="30" fill={BURGUNDY} stroke="#191919" strokeWidth="5" />
          <rect x="256" y="94" width="168" height="172" rx="18" fill="#FFFFFF" stroke={ROSE} strokeWidth="3" />
          {/* Bank pediment */}
          <polygon points="340,114 282,150 398,150" fill={BURGUNDY} />
          <rect x="288" y="158" width="18" height="58" rx="4" fill={BURGUNDY_DEEP} />
          <rect x="331" y="158" width="18" height="58" rx="4" fill={BURGUNDY_DEEP} />
          <rect x="374" y="158" width="18" height="58" rx="4" fill={BURGUNDY_DEEP} />
          <rect x="278" y="220" width="124" height="16" rx="4" fill={BURGUNDY} />
          {/* Points pill */}
          <rect x="278" y="34" width="124" height="40" rx="20" fill="#191919" />
          <text x="340" y="61" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900" letterSpacing="2">
            POINTS
          </text>
        </g>
      </svg>
    </div>
  );
};

/** S3: Dark Void — $100 airline ticket drained by fuel & crew cost bars */
export const ThinTicketDrainHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 14], [0.94, 1], {
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const drain = interpolate(frame, [18, 120], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutCubic,
  });
  const floatY = Math.sin(frame / 19) * 5;

  const costRows = [
    { label: "FUEL", pct: 0.42, color: COLORS.darkCrimson },
    { label: "CREW", pct: 0.34, color: ROSE },
    { label: "PLANES", pct: 0.18, color: "#9CA3AF" },
  ];

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: `translateY(${floatY}px) scale(${enter})`,
      }}
    >
      <svg width="640" height="360" viewBox="0 0 640 360" style={{ overflow: "visible" }}>
        {/* Boarding pass card */}
        <rect x="48" y="42" width="544" height="276" rx="28" fill="#141414" stroke="#332026" strokeWidth="3" />
        {/* Perforation line */}
        <line x1="226" y1="54" x2="226" y2="306" stroke="#333" strokeWidth="2.5" strokeDasharray="8 8" />
        {/* Left stub */}
        <text x="137" y="106" textAnchor="middle" fill="#B8B8B8" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="700" letterSpacing="2">
          TICKET
        </text>
        <text x="137" y="182" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="64" fontWeight="900">
          $100
        </text>
        <rect x="82" y="218" width="110" height="36" rx="18" fill={BURGUNDY} />
        <text x="137" y="242" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="18" fontWeight="800" letterSpacing="1.5">
          SEAT 14A
        </text>

        {/* Right cost drain meters */}
        {costRows.map((row, idx) => {
          const y = 92 + idx * 68;
          const barW = 280 * row.pct * (0.25 + 0.75 * drain) * 2.1;
          return (
            <g key={row.label}>
              <text x="264" y={y} fill="#E5E7EB" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="800" letterSpacing="1.5">
                {row.label}
              </text>
              <rect x="264" y={y + 12} width="286" height="24" rx="12" fill="#262626" />
              <rect x="264" y={y + 12} width={Math.min(286, barW)} height="24" rx="12" fill={row.color} />
            </g>
          );
        })}
      </svg>
    </div>
  );
};

/** S4: Burgundy Accent — $100 coin ring shrinking down to a thin $6 profit slice */
export const SixBuckMarginHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 14], [0.92, 1], {
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const reveal = interpolate(frame, [10, 75], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutCubic,
  });
  const floatY = Math.sin(frame / 17) * 5;
  const radius = 122;
  const circ = 2 * Math.PI * radius;
  const profitArc = circ * 0.056 * (0.35 + 0.65 * reveal);

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: `translateY(${floatY}px) scale(${enter})`,
      }}
    >
      <svg width="640" height="360" viewBox="0 0 640 360" style={{ overflow: "visible" }}>
        <g transform="translate(320, 180)">
          {/* Full $100 ring */}
          <circle cx="0" cy="0" r={radius} fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.2)" strokeWidth="36" />
          {/* Tiny 5.6% (~$6) profit arc */}
          <circle
            cx="0"
            cy="0"
            r={radius}
            fill="none"
            stroke={GOLD}
            strokeWidth="36"
            strokeLinecap="round"
            strokeDasharray={`${profitArc} ${circ}`}
            transform="rotate(-90)"
          />
          <text x="0" y="-12" textAnchor="middle" fill="#FECDD3" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="800" letterSpacing="2">
            OUT OF $100
          </text>
          <text x="0" y="54" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="86" fontWeight="900">
            ~$6
          </text>
        </g>
        {/* Callout badge */}
        <g transform="translate(490, 68)">
          <rect x="-66" y="-22" width="132" height="44" rx="22" fill={GOLD} />
          <text x="0" y="7" textAnchor="middle" fill="#191919" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">
            5.6% KEPT
          </text>
        </g>
      </svg>
    </div>
  );
};

/** S5: Light Studio — Digital mile coins sliding toward a credit card bank */
export const SellPretendPointsHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 14], [0.94, 1], {
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const travel = (frame * 1.4) % 90;
  const floatY = Math.sin(frame / 19) * 5;

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: `translateY(${floatY}px) scale(${enter})`,
      }}
    >
      <svg width="660" height="360" viewBox="0 0 660 360" style={{ overflow: "visible" }}>
        {/* Left airline pill */}
        <rect x="44" y="102" width="166" height="156" rx="26" fill={BURGUNDY} stroke="#191919" strokeWidth="4" />
        <text x="127" y="172" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="26" fontWeight="900">
          AIRLINE
        </text>
        <text x="127" y="206" textAnchor="middle" fill={ROSE_LIGHT} fontFamily="Inter, sans-serif" fontSize="18" fontWeight="700" letterSpacing="1.5">
          MILES
        </text>

        {/* Flowing digital mile coins */}
        {[0, 1, 2].map((i) => {
          const x = 236 + ((travel + i * 32) % 156);
          return (
            <g key={i} transform={`translate(${x}, ${180 + Math.sin((frame + i * 15) / 10) * 10})`}>
              <circle cx="0" cy="0" r="24" fill={GOLD} stroke="#191919" strokeWidth="3" />
              <text x="0" y="7" textAnchor="middle" fill="#191919" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900">
                ★
              </text>
            </g>
          );
        })}

        {/* Right credit card bank */}
        <g transform="translate(422, 92)">
          <rect x="0" y="0" width="194" height="176" rx="26" fill="#191919" stroke={BURGUNDY} strokeWidth="4" />
          <rect x="22" y="34" width="150" height="24" rx="6" fill={ROSE} />
          <rect x="22" y="84" width="46" height="32" rx="6" fill={GOLD} />
          <text x="97" y="148" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900" letterSpacing="2">
            CARD BANK
          </text>
        </g>
      </svg>
    </div>
  );
};

/** S6: Dark Void — Card swipe sending real cash arc straight into airline vault */
export const SwipeCashUpfrontHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 14], [0.94, 1], {
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const dashOffset = -frame * 3.2;
  const floatY = Math.sin(frame / 18) * 5;

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: `translateY(${floatY}px) scale(${enter})`,
      }}
    >
      <svg width="660" height="360" viewBox="0 0 660 360" style={{ overflow: "visible" }}>
        {/* Curved cash arrow from card to vault */}
        <path
          d="M 160 156 Q 330 22 500 156"
          fill="none"
          stroke={GOLD}
          strokeWidth="6"
          strokeDasharray="16 12"
          strokeDashoffset={dashOffset}
          strokeLinecap="round"
        />
        <rect x="240" y="54" width="180" height="44" rx="22" fill={BURGUNDY} stroke={GOLD} strokeWidth="2.5" />
        <text x="330" y="83" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900" letterSpacing="1.5">
          CASH UP FRONT
        </text>

        {/* Left credit card */}
        <g transform="translate(46, 154) rotate(-6)">
          <rect x="0" y="0" width="218" height="138" rx="20" fill="#1F1016" stroke={ROSE} strokeWidth="3.5" />
          <rect x="22" y="28" width="44" height="30" rx="6" fill={GOLD} />
          <text x="24" y="108" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="800" letterSpacing="2">
            SWIPE ● ● ●
          </text>
        </g>

        {/* Right vault */}
        <g transform="translate(412, 146)">
          <rect x="0" y="0" width="194" height="156" rx="24" fill={BURGUNDY} stroke="#FFFFFF" strokeWidth="3.5" />
          <circle cx="97" cy="78" r="42" fill="#2A0812" stroke={ROSE_LIGHT} strokeWidth="4" />
          <text x="97" y="89" textAnchor="middle" fill={GOLD} fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900">
            $
          </text>
        </g>
      </svg>
    </div>
  );
};

/** S7: Burgundy Accent — Monumental $7.4B Amex cash meter towering upward */
export const AmexSevenBillionHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 14], [0.94, 1], {
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const count = interpolate(frame, [8, 72], [1.2, 7.4], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutCubic,
  });
  const pulse = 1 + Math.sin(frame / 14) * 0.018;
  const floatY = Math.sin(frame / 18) * 5;

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: `translateY(${floatY}px) scale(${enter * pulse})`,
      }}
    >
      <svg width="640" height="360" viewBox="0 0 640 360" style={{ overflow: "visible" }}>
        <rect x="56" y="42" width="528" height="276" rx="34" fill="#3B0718" stroke="#FECDD3" strokeWidth="4" />
        <text x="320" y="106" textAnchor="middle" fill={ROSE_LIGHT} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="800" letterSpacing="3">
          AMEX → DELTA (2024)
        </text>
        <text x="320" y="218" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="112" fontWeight="900" letterSpacing="-3">
          ${count.toFixed(1)}B
        </text>
        <rect x="190" y="248" width="260" height="40" rx="20" fill={GOLD} />
        <text x="320" y="275" textAnchor="middle" fill="#191919" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900" letterSpacing="1.5">
          IN ONE YEAR ALONE
        </text>
      </svg>
    </div>
  );
};

/** S8: Light Studio — Side-by-side profit bar comparison ($7.4B points cash vs $3.5B total profit) */
export const ProfitBarCompareHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 14], [0.94, 1], {
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const grow = interpolate(frame, [8, 60], [0.22, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutCubic,
  });
  const floatY = Math.sin(frame / 19) * 4;

  const hAmex = 220 * grow;
  const hProfit = 104 * grow;

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: `translateY(${floatY}px) scale(${enter})`,
      }}
    >
      <svg width="640" height="360" viewBox="0 0 640 360" style={{ overflow: "visible" }}>
        {/* Baseline */}
        <line x1="86" y1="292" x2="554" y2="292" stroke="#191919" strokeWidth="4" strokeLinecap="round" />

        {/* Bar 1: Amex Points Cash */}
        <rect x="136" y={292 - hAmex} width="144" height={hAmex} rx="18" fill={BURGUNDY} stroke="#191919" strokeWidth="3.5" />
        <text x="208" y={278 - hAmex} textAnchor="middle" fill={BURGUNDY} fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900">
          $7.4B
        </text>
        <text x="208" y="328" textAnchor="middle" fill="#191919" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="800" letterSpacing="1.2">
          POINTS CASH
        </text>

        {/* Bar 2: Total Net Profit */}
        <rect x="360" y={292 - hProfit} width="144" height={hProfit} rx="18" fill="#9CA3AF" stroke="#191919" strokeWidth="3.5" />
        <text x="432" y={278 - hProfit} textAnchor="middle" fill="#525252" fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900">
          $3.5B
        </text>
        <text x="432" y="328" textAnchor="middle" fill="#525252" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="800" letterSpacing="1.2">
          TOTAL PROFIT
        </text>

        {/* 2.1× badge centered cleanly above the shorter $3.5B bar */}
        <g transform="translate(432, 92)">
          <rect x="-82" y="-22" width="164" height="44" rx="22" fill={ROSE_DARK} />
          <text x="0" y="7" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900">
            2.1× BIGGER
          </text>
        </g>
      </svg>
    </div>
  );
};

/** S9: Dark Void — Grounded 2020 airplane silhouette with flipping appraisal price tag */
export const Grounded2020TagHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 14], [0.94, 1], {
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const sway = Math.sin(frame / 16) * 4;
  const floatY = Math.sin(frame / 19) * 5;

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: `translateY(${floatY}px) scale(${enter})`,
      }}
    >
      <svg width="640" height="360" viewBox="0 0 640 360" style={{ overflow: "visible" }}>
        <circle cx="320" cy="180" r="144" fill="#13090C" stroke="#4C1D2D" strokeWidth="3" strokeDasharray="10 10" />
        {/* Grounded jet icon */}
        <g transform="translate(220, 178) scale(0.76)" opacity="0.55">
          <path
            d="M -140 6 L -30 -12 L 45 -96 L 78 -96 L 36 -12 L 122 -8 L 152 -42 L 170 -42 L 152 0 L 170 42 L 152 42 L 122 8 L 36 12 L 78 96 L 45 96 L -30 12 L -140 -6 Z"
            fill="#9CA3AF"
          />
        </g>
        {/* Hanging price tag */}
        <g transform={`translate(405, 86) rotate(${sway})`}>
          <line x1="0" y1="-26" x2="0" y2="12" stroke={ROSE_LIGHT} strokeWidth="4" />
          <path d="M -86 12 L 86 12 L 110 46 L 110 164 L -86 164 Z" fill={BURGUNDY} stroke="#FFFFFF" strokeWidth="4" />
          <circle cx="0" cy="36" r="9" fill="#080808" stroke="#FFFFFF" strokeWidth="3" />
          <text x="12" y="84" textAnchor="middle" fill={ROSE_LIGHT} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="800" letterSpacing="2">
            2020
          </text>
          <text x="12" y="138" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="42" fontWeight="900">
            TAGGED
          </text>
        </g>
      </svg>
    </div>
  );
};

/** S10: Light Studio — Balance scale tipping $26B Points Club over $20B Airline */
export const ScaleTwentySixBHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 14], [0.94, 1], {
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const tilt = interpolate(frame, [10, 68], [0, -11], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutCubic,
  });
  const floatY = Math.sin(frame / 19) * 4;

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: `translateY(${floatY}px) scale(${enter})`,
      }}
    >
      <svg width="660" height="360" viewBox="0 0 660 360" style={{ overflow: "visible" }}>
        {/* Pedestal */}
        <polygon points="330,178 272,312 388,312" fill="#191919" />
        <rect x="236" y="304" width="188" height="22" rx="11" fill="#191919" />

        {/* Tilting beam */}
        <g transform={`translate(330, 178) rotate(${tilt})`}>
          <rect x="-236" y="-8" width="472" height="16" rx="8" fill={BURGUNDY} stroke="#191919" strokeWidth="3" />
          {/* Left heavy pan: $26B Points Club */}
          <g transform="translate(-174, -18)">
            <rect x="-86" y="-114" width="172" height="114" rx="22" fill={BURGUNDY} stroke="#191919" strokeWidth="4" />
            <text x="0" y="-66" textAnchor="middle" fill={ROSE_LIGHT} fontFamily="Inter, sans-serif" fontSize="18" fontWeight="800" letterSpacing="1.5">
              POINTS CLUB
            </text>
            <text x="0" y="-22" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="48" fontWeight="900">
              $26B
            </text>
          </g>
          {/* Right lighter pan: $20B Airline */}
          <g transform="translate(174, -18)">
            <rect x="-78" y="-92" width="156" height="92" rx="20" fill="#E5E7EB" stroke="#191919" strokeWidth="4" />
            <text x="0" y="-54" textAnchor="middle" fill="#525252" fontFamily="Inter, sans-serif" fontSize="17" fontWeight="800" letterSpacing="1.5">
              AIRLINE
            </text>
            <text x="0" y="-18" textAnchor="middle" fill="#191919" fontFamily="Inter, sans-serif" fontSize="40" fontWeight="900">
              $20B
            </text>
          </g>
        </g>
        <circle cx="330" cy="178" r="16" fill={GOLD} stroke="#191919" strokeWidth="4" />
      </svg>
    </div>
  );
};

/** S11: Dark Void — Closing editorial Points Engine Seal with wings & orbiting coin ring */
export const PointsEngineSealHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 14], [0.94, 1], {
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const orbit = frame * 0.8;
  const floatY = Math.sin(frame / 20) * 5;

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: `translateY(${floatY}px) scale(${enter})`,
      }}
    >
      <svg width="640" height="360" viewBox="0 0 640 360" style={{ overflow: "visible" }}>
        <defs>
          <filter id="sbmGlow11" x="-25%" y="-25%" width="150%" height="150%">
            <feDropShadow dx="0" dy="18" stdDeviation="24" floodColor={BURGUNDY} floodOpacity="0.55" />
          </filter>
        </defs>
        <g filter="url(#sbmGlow11)" transform="translate(320, 180)">
          {/* Orbiting ring */}
          <g transform={`rotate(${orbit})`}>
            <circle cx="0" cy="0" r="134" fill="none" stroke={ROSE} strokeWidth="2.5" strokeDasharray="10 12" opacity="0.65" />
            <circle cx="0" cy="-134" r="9" fill={GOLD} />
            <circle cx="0" cy="134" r="9" fill={ROSE} />
          </g>
          {/* Minimal wings */}
          <path d="M -98 -18 L -206 -38 L -186 20 L -98 20 Z" fill={BURGUNDY} stroke={ROSE_LIGHT} strokeWidth="2.5" />
          <path d="M 98 -18 L 206 -38 L 186 20 L 98 20 Z" fill={BURGUNDY} stroke={ROSE_LIGHT} strokeWidth="2.5" />
          {/* Seal medallion */}
          <circle cx="0" cy="0" r="98" fill={BURGUNDY} stroke="#FFFFFF" strokeWidth="5" />
          <circle cx="0" cy="0" r="78" fill="#2A0812" stroke={ROSE} strokeWidth="2.5" />
          <text x="0" y="-12" textAnchor="middle" fill={ROSE_LIGHT} fontFamily="Inter, sans-serif" fontSize="18" fontWeight="800" letterSpacing="3">
            POINTS
          </text>
          <text x="0" y="26" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="32" fontWeight="900" letterSpacing="2">
            ENGINE
          </text>
        </g>
      </svg>
    </div>
  );
};
