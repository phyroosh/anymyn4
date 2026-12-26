import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { COLORS } from "../kit/scene/types";

const easeOutQuint = Easing.out(Easing.poly(5));
const easeOutCubic = Easing.out(Easing.cubic);

/** Helper to draw a sculpted golden pizza wedge centered at (cx, cy) */
function wedgePath(cx: number, cy: number, r: number, startDeg: number, endDeg: number): string {
  const s = ((startDeg - 90) * Math.PI) / 180;
  const e = ((endDeg - 90) * Math.PI) / 180;
  const x1 = cx + Math.cos(s) * r;
  const y1 = cy + Math.sin(s) * r;
  const x2 = cx + Math.cos(e) * r;
  const y2 = cy + Math.sin(e) * r;
  const large = endDeg - startDeg > 180 ? 1 : 0;
  return `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2} Z`;
}

/** Scene 1: Dramatic $1,000 -> $100 stock ticker drop card (dark, crimson) */
export const TickerDropHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 16], [0.94, 1], {
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const dropP = interpolate(frame, [105, 145], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutCubic,
  });
  const lineDraw = interpolate(frame, [20, 140], [0.18, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutCubic,
  });
  const alertPulse = 0.75 + Math.sin(frame / 6) * 0.25;
  const floatY = Math.sin(frame / 20) * 6;
  const displayedPrice = Math.round(1000 - dropP * 900);
  const priceText = `$${displayedPrice.toLocaleString("en-US")}`;
  const pathLen = 580;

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
          <filter id="crimsonGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="20" stdDeviation="24" floodColor="#D32F2F" floodOpacity="0.28" />
          </filter>
        </defs>

        {/* Card container */}
        <g filter="url(#crimsonGlow)">
          <rect
            x="24"
            y="24"
            width="632"
            height="312"
            rx="28"
            fill="#141414"
            stroke={dropP > 0.2 ? "#D32F2F" : "#3A3A3A"}
            strokeWidth="3"
          />
        </g>

        {/* Subtle grid lines */}
        {[120, 190, 260].map((y) => (
          <line key={y} x1="56" y1={y} x2="624" y2={y} stroke="#FFFFFF" strokeOpacity="0.07" strokeWidth="2" />
        ))}

        {/* Header */}
        <text x="64" y="78" fill="#B8B8B8" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="800" letterSpacing="3">
          1 SHARE
        </text>
        <text
          x="64"
          y="148"
          fill={dropP > 0.3 ? COLORS.darkCrimson : "#FFFFFF"}
          fontFamily="Inter, sans-serif"
          fontSize="68"
          fontWeight="900"
          letterSpacing="-2"
        >
          {priceText}
        </text>

        {/* Alert badge */}
        <g opacity={interpolate(frame, [118, 138], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}>
          <rect x="468" y="48" width="152" height="48" rx="24" fill="#D32F2F" />
          <text x="544" y="80" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900">
            -90%?
          </text>
        </g>

        {/* Plunging chart line */}
        <path
          d="M 64 198 L 210 192 L 320 196 L 385 184 L 445 278 L 616 286"
          fill="none"
          stroke={dropP > 0.1 ? COLORS.darkCrimson : "#22A06B"}
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={pathLen}
          strokeDashoffset={pathLen * (1 - lineDraw)}
        />

        {/* Pulsing terminal dot */}
        <circle
          cx={dropP > 0.5 ? 616 : 320}
          cy={dropP > 0.5 ? 286 : 196}
          r={12 + (1 - alertPulse) * 8}
          fill={dropP > 0.1 ? COLORS.darkCrimson : "#22A06B"}
          fillOpacity={0.3}
        />
        <circle
          cx={dropP > 0.5 ? 616 : 320}
          cy={dropP > 0.5 ? 286 : 196}
          r="9"
          fill="#FFFFFF"
        />
      </svg>
    </div>
  );
};

/** Scene 2: Emerald $0 LOST stamp slamming cleanly onto white studio card (light, mint) */
export const NopeStampHero: React.FC = () => {
  const frame = useCurrentFrame();
  const slam = interpolate(frame, [10, 26], [1.28, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const checkDraw = interpolate(frame, [24, 46], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutCubic,
  });
  const floatY = Math.sin(frame / 18) * 5;

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: `translateY(${floatY}px)`,
      }}
    >
      <svg width="560" height="360" viewBox="0 0 560 360" style={{ overflow: "visible" }}>
        <rect
          x="50"
          y="34"
          width="460"
          height="292"
          rx="34"
          fill="#FFFFFF"
          stroke="#191919"
          strokeOpacity="0.1"
          strokeWidth="3"
        />
        <g transform={`translate(280, 180) scale(${slam})`}>
          <circle cx="0" cy="0" r="108" fill="#E8FBF2" stroke={COLORS.lightMint} strokeWidth="9" />
          <circle cx="0" cy="0" r="88" fill="none" stroke={COLORS.lightMint} strokeOpacity="0.4" strokeWidth="3" strokeDasharray="8 6" />
          <path
            d="M -38 -10 L -10 18 L 42 -36"
            fill="none"
            stroke={COLORS.lightMint}
            strokeWidth="12"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray={130}
            strokeDashoffset={130 * (1 - checkDraw)}
          />
          <text
            x="0"
            y="62"
            textAnchor="middle"
            fill="#085B3A"
            fontFamily="Inter, sans-serif"
            fontSize="26"
            fontWeight="900"
            letterSpacing="2"
          >
            $0 LOST
          </text>
        </g>
      </svg>
    </div>
  );
};

/** Scene 3: Sculpted golden $1,000 whole pizza rotating gently (dark, mint) */
export const WholePizzaHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 18], [0.9, 1], {
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const rot = frame * 0.25;
  const floatY = Math.sin(frame / 19) * 6;
  const pepperonis = [
    [-58, -42, 16], [42, -62, 15], [76, 12, 17], [14, 72, 16],
    [-68, 44, 15], [-4, -12, 16], [30, 26, 13], [-28, 72, 12],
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
      <svg width="560" height="400" viewBox="0 0 560 400" style={{ overflow: "visible" }}>
        <defs>
          <radialGradient id="pizzaWarmGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF0BD" stopOpacity="0.28" />
            <stop offset="65%" stopColor="#D98B44" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#080808" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="280" cy="200" r="192" fill="url(#pizzaWarmGlow)" />
        <circle cx="280" cy="200" r="176" fill="none" stroke={COLORS.darkMint} strokeOpacity="0.28" strokeWidth="2.5" strokeDasharray="8 10" />

        {/* Whole Pizza */}
        <g transform={`translate(280, 200) rotate(${rot})`}>
          <circle cx="0" cy="0" r="144" fill="#C97C32" stroke="#8C4E18" strokeWidth="5" />
          <circle cx="0" cy="0" r="122" fill="#F7CB4D" />
          <circle cx="0" cy="0" r="116" fill="none" stroke="#FFE38A" strokeOpacity="0.65" strokeWidth="4" />
          {pepperonis.map(([cx, cy, r], i) => (
            <g key={i}>
              <circle cx={cx} cy={cy} r={r} fill="#C63A2B" />
              <circle cx={cx - 4} cy={cy - 4} r={r * 0.25} fill="#E77063" fillOpacity="0.6" />
            </g>
          ))}
        </g>

        {/* Crisp floating price pill */}
        <g transform="translate(362, 42)">
          <rect width="154" height="52" rx="26" fill={COLORS.darkMint} />
          <text x="77" y="34" textAnchor="middle" fill="#080808" fontFamily="Inter, sans-serif" fontSize="26" fontWeight="900">
            $1,000
          </text>
        </g>
      </svg>
    </div>
  );
};

/** Scene 4: Signature 10-slice laser cut on Emerald accent canvas */
export const PizzaSliceHero: React.FC = () => {
  const frame = useCurrentFrame();
  // Cut lines sweep in smoothly when narrator says "slices it into 10 equal pieces" (~local 58–120)
  const cutP = interpolate(frame, [52, 118], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutCubic,
  });
  // Wedges subtly separate outward after cut
  const splitOut = interpolate(frame, [105, 165], [0, 12], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const badgeP = interpolate(frame, [185, 225], [0.85, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });

  const slices = Array.from({ length: 10 }, (_, i) => i);

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="400" viewBox="0 0 560 400" style={{ overflow: "visible" }}>
        {/* 10 Individual Wedges */}
        <g transform="translate(280, 200)">
          {slices.map((i) => {
            const start = i * 36;
            const end = (i + 1) * 36;
            const mid = ((start + end) / 2 - 90) * (Math.PI / 180);
            const dx = Math.cos(mid) * splitOut;
            const dy = Math.sin(mid) * splitOut;
            const pepX = Math.cos(mid) * 76;
            const pepY = Math.sin(mid) * 76;
            const isHighlighted = i === 1;
            return (
              <g key={i} transform={`translate(${dx}, ${dy})`}>
                {/* Crust rim */}
                <path d={wedgePath(0, 0, 144, start + 0.5, end - 0.5)} fill="#C97C32" />
                {/* Cheese interior */}
                <path
                  d={wedgePath(0, 0, 122, start + 0.8, end - 0.8)}
                  fill={isHighlighted && frame > 195 ? "#FFF0BD" : "#F7CB4D"}
                />
                {/* Pepperoni per slice */}
                <circle cx={pepX} cy={pepY} r="10" fill="#C63A2B" />
              </g>
            );
          })}

          {/* 5 golden laser cut lines */}
          {[0, 36, 72, 108, 144].map((deg, idx) => {
            const rad = ((deg - 90) * Math.PI) / 180;
            const len = 158 * Math.min(1, Math.max(0, cutP * 1.3 - idx * 0.08));
            return (
              <line
                key={deg}
                x1={-Math.cos(rad) * len}
                y1={-Math.sin(rad) * len}
                x2={Math.cos(rad) * len}
                y2={Math.sin(rad) * len}
                stroke="#FFF0BD"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeOpacity={0.9}
              />
            );
          })}
        </g>

        {/* $100 Slice callout pill */}
        <g
          transform={`translate(390, 56) scale(${badgeP})`}
          opacity={interpolate(frame, [105, 135], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
        >
          <rect width="136" height="54" rx="27" fill="#FFF0BD" />
          <text x="68" y="36" textAnchor="middle" fill="#085B3A" fontFamily="Inter, sans-serif" fontSize="27" fontWeight="900">
            $100
          </text>
        </g>
      </svg>
    </div>
  );
};

/** Scene 5: Crisp level balance scale proving 1 x $1,000 == 10 x $100 (light, mint) */
export const SameTotalHero: React.FC = () => {
  const frame = useCurrentFrame();
  const wobble = Math.sin(frame / 10) * Math.max(0, 1 - frame / 95) * 4.5;
  const checkP = interpolate(frame, [120, 155], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutCubic,
  });

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="620" height="380" viewBox="0 0 620 380" style={{ overflow: "visible" }}>
        {/* Center pedestal */}
        <rect x="298" y="130" width="24" height="190" rx="12" fill="#191919" />
        <rect x="210" y="308" width="200" height="24" rx="12" fill="#191919" />

        {/* Balance beam */}
        <g transform={`translate(310, 136) rotate(${wobble})`}>
          <rect x="-215" y="-10" width="430" height="20" rx="10" fill={COLORS.lightMint} />

          {/* Left side: 1 x $1,000 */}
          <line x1="-180" y1="10" x2="-180" y2="86" stroke="#191919" strokeWidth="5" />
          <rect x="-260" y="84" width="160" height="84" rx="22" fill="#FFFFFF" stroke="#191919" strokeWidth="4" />
          <text x="-180" y="119" textAnchor="middle" fill="#525252" fontFamily="Inter, sans-serif" fontSize="18" fontWeight="800">
            1 SHARE
          </text>
          <text x="-180" y="152" textAnchor="middle" fill="#191919" fontFamily="Inter, sans-serif" fontSize="30" fontWeight="900">
            $1,000
          </text>

          {/* Right side: 10 x $100 */}
          <line x1="180" y1="10" x2="180" y2="86" stroke="#191919" strokeWidth="5" />
          <rect x="100" y="84" width="160" height="84" rx="22" fill="#085B3A" stroke="#22A06B" strokeWidth="4" />
          <text x="180" y="119" textAnchor="middle" fill="#C8E6D9" fontFamily="Inter, sans-serif" fontSize="18" fontWeight="800">
            10 × $100
          </text>
          <text x="180" y="152" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="30" fontWeight="900">
            $1,000
          </text>
        </g>

        {/* Equals hub */}
        <circle cx="310" cy="136" r={34 + checkP * 4} fill="#191919" stroke={COLORS.lightMint} strokeWidth="6" />
        <text x="310" y="148" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="38" fontWeight="900">
          =
        </text>
      </svg>
    </div>
  );
};

/** Scene 6: Affordable $100 slice pulling in more mini wallet buyers (dark, cyan) */
export const MoreBuyersHero: React.FC = () => {
  const frame = useCurrentFrame();
  const pullIn = interpolate(frame, [40, 180], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutCubic,
  });
  const pulse = 1 + Math.sin(frame / 10) * 0.04;
  const angles = [0, 60, 120, 180, 240, 300];

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="540" height="400" viewBox="0 0 540 400" style={{ overflow: "visible" }}>
        {/* Radar rings */}
        <circle cx="270" cy="200" r="172" fill="none" stroke={COLORS.darkCyan} strokeOpacity="0.16" strokeWidth="2.5" strokeDasharray="8 10" />
        <circle cx="270" cy="200" r={118 * pulse} fill="none" stroke={COLORS.darkCyan} strokeOpacity="0.34" strokeWidth="3" />

        {/* Sliding mini buyers */}
        {angles.map((deg, idx) => {
          const rad = (deg * Math.PI) / 180;
          const dist = 176 - pullIn * 36;
          const cx = 270 + Math.cos(rad) * dist;
          const cy = 200 + Math.sin(rad) * dist;
          return (
            <g key={idx} transform={`translate(${cx}, ${cy})`}>
              <circle cx="0" cy="-10" r="11" fill="#FFFFFF" />
              <path d="M-15 16 Q0 2 15 16" fill="none" stroke={COLORS.darkCyan} strokeWidth="6" strokeLinecap="round" />
            </g>
          );
        })}

        {/* Central glowing $100 slice hub */}
        <g transform={`translate(270, 200) scale(${pulse})`}>
          <circle cx="0" cy="0" r="72" fill="#0B2229" stroke={COLORS.darkCyan} strokeWidth="5" />
          <text x="0" y="6" textAnchor="middle" fill={COLORS.darkCyan} fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900">
            $100
          </text>
          <text x="0" y="30" textAnchor="middle" fill="#B8B8B8" fontFamily="Inter, sans-serif" fontSize="14" fontWeight="800" letterSpacing="2">
            1 SLICE
          </text>
        </g>
      </svg>
    </div>
  );
};

/** Scene 7: Clean Stock Split transformation card (light, mint) */
export const StockSplitHero: React.FC = () => {
  const frame = useCurrentFrame();
  const splitP = interpolate(frame, [20, 90], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="680" height="340" viewBox="0 0 680 340" style={{ overflow: "visible" }}>
        {/* Left: 1 Big Share */}
        <g transform="translate(46, 56)">
          <rect width="196" height="228" rx="28" fill="#191919" />
          <text x="98" y="96" textAnchor="middle" fill="#C8E6D9" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="800" letterSpacing="2">
            1 SHARE
          </text>
          <text x="98" y="154" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="48" fontWeight="900">
            $1,000
          </text>
        </g>

        {/* Arrow */}
        <g opacity={0.35 + splitP * 0.65}>
          <line x1="264" y1="170" x2="322" y2="170" stroke={COLORS.lightMint} strokeWidth="9" strokeLinecap="round" />
          <polyline points="304,148 326,170 304,192" fill="none" stroke={COLORS.lightMint} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        {/* Right: 2 x 5 grid of 10 shares */}
        <g transform="translate(348, 56)">
          <rect width="286" height="228" rx="28" fill="#FFFFFF" stroke={COLORS.lightMint} strokeWidth="4" />
          {Array.from({ length: 10 }, (_, idx) => {
            const col = idx % 5;
            const row = Math.floor(idx / 5);
            const x = 18 + col * 52;
            const y = 34 + row * 86;
            const sc = 0.8 + splitP * 0.2;
            return (
              <g key={idx} transform={`translate(${x + 22}, ${y + 34}) scale(${sc})`}>
                <rect x="-21" y="-34" width="42" height="68" rx="10" fill={COLORS.lightMint} />
                <text x="0" y="6" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="13" fontWeight="900">
                  $100
                </text>
              </g>
            );
          })}
        </g>
      </svg>
    </div>
  );
};

/** Scene 8: Resolution "SAME PIZZA" luminous seal (dark, cyan #38E1E5 + warm glow #FFF0BD) */
export const SamePizzaSealHero: React.FC = () => {
  const frame = useCurrentFrame();
  const breath = 1 + Math.sin(frame / 18) * 0.03;
  const ringRot = frame * 0.3;

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="540" height="390" viewBox="0 0 540 390" style={{ overflow: "visible" }}>
        <defs>
          <radialGradient id="samePizzaGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#38E1E5" stopOpacity="0.34" />
            <stop offset="65%" stopColor="#FFF0BD" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#080808" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="270" cy="195" r={185 * breath} fill="url(#samePizzaGlow)" />

        {/* 10 orbiting slice dots representing 10 shares */}
        <g transform={`translate(270, 195) rotate(${ringRot})`}>
          <circle cx="0" cy="0" r="136" fill="none" stroke={COLORS.darkResolutionCyan} strokeOpacity="0.32" strokeWidth="2.5" />
          {Array.from({ length: 10 }, (_, i) => {
            const rad = ((i * 36 - 90) * Math.PI) / 180;
            return (
              <circle
                key={i}
                cx={Math.cos(rad) * 136}
                cy={Math.sin(rad) * 136}
                r="7.5"
                fill={i % 2 === 0 ? COLORS.darkMonitorGlow : COLORS.darkResolutionCyan}
              />
            );
          })}
        </g>

        {/* Central emblem */}
        <g transform={`translate(270, 195) scale(${breath})`}>
          <circle cx="0" cy="0" r="102" fill="#0A282B" stroke={COLORS.darkResolutionCyan} strokeWidth="5" />
          <text
            x="0"
            y="-10"
            textAnchor="middle"
            fill={COLORS.darkMonitorGlow}
            fontFamily="Inter, sans-serif"
            fontSize="24"
            fontWeight="900"
            letterSpacing="4"
          >
            SAME
          </text>
          <text
            x="0"
            y="36"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="Inter, sans-serif"
            fontSize="44"
            fontWeight="900"
            letterSpacing="2"
          >
            PIZZA
          </text>
        </g>
      </svg>
    </div>
  );
};
