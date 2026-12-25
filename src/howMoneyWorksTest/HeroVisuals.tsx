import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { COLORS } from "../kit/scene/types";

const easeOutQuint = Easing.out(Easing.poly(5));
const easeOutCubic = Easing.out(Easing.cubic);

/** Scene 1: Sculptural US $20 Bill floating in Dark Void */
export const DollarBillHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 18], [0.92, 1], {
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const floatY = Math.sin(frame / 18) * 7;
  const rot = Math.sin(frame / 26) * 2.1 - 3.5;
  const stampProgress = interpolate(frame, [82, 102], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutCubic,
  });

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: `translateY(${floatY}px) rotate(${rot}deg) scale(${enter})`,
      }}
    >
      <svg width="640" height="330" viewBox="0 0 640 330" style={{ overflow: "visible" }}>
        <defs>
          <linearGradient id="billGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1B4D38" />
            <stop offset="50%" stopColor="#0E3324" />
            <stop offset="100%" stopColor="#092117" />
          </linearGradient>
          <filter id="billShadow" x="-20%" y="-20%" width="140%" height="150%">
            <feDropShadow dx="0" dy="26" stdDeviation="24" floodColor="#22A06B" floodOpacity="0.28" />
          </filter>
        </defs>

        {/* Grounded backing card giving paper thickness */}
        <rect
          x="32"
          y="34"
          width="584"
          height="268"
          rx="18"
          fill="#071912"
          stroke="#22A06B"
          strokeOpacity="0.25"
          strokeWidth="2"
        />

        {/* Main $20 Bill */}
        <g filter="url(#billShadow)">
          <rect
            x="22"
            y="22"
            width="584"
            height="268"
            rx="18"
            fill="url(#billGrad)"
            stroke="#59C996"
            strokeWidth="3"
          />
          <rect
            x="40"
            y="40"
            width="548"
            height="232"
            rx="10"
            fill="none"
            stroke="#C8E6D9"
            strokeOpacity="0.45"
            strokeWidth="2"
            strokeDasharray="10 6"
          />

          {/* Center medallion */}
          <ellipse
            cx="314"
            cy="156"
            rx="94"
            ry="88"
            fill="#0A281C"
            stroke="#74D9AA"
            strokeOpacity="0.65"
            strokeWidth="2.5"
          />
          <text
            x="314"
            y="182"
            textAnchor="middle"
            fill="#E8FBF2"
            fontFamily="Georgia, serif"
            fontSize="82"
            fontWeight="700"
            letterSpacing="-2"
          >
            $20
          </text>

          {/* Corner denominations */}
          <text x="64" y="86" fill="#C8E6D9" fontFamily="Inter, sans-serif" fontSize="34" fontWeight="800">
            20
          </text>
          <text x="530" y="86" fill="#C8E6D9" fontFamily="Inter, sans-serif" fontSize="34" fontWeight="800">
            20
          </text>
          <text x="64" y="252" fill="#C8E6D9" fontFamily="Inter, sans-serif" fontSize="34" fontWeight="800">
            20
          </text>
          <text x="530" y="252" fill="#C8E6D9" fontFamily="Inter, sans-serif" fontSize="34" fontWeight="800">
            20
          </text>

          {/* Subtle engraved horizontal lines */}
          <line x1="126" y1="156" x2="202" y2="156" stroke="#74D9AA" strokeOpacity="0.35" strokeWidth="2" />
          <line x1="426" y1="156" x2="502" y2="156" stroke="#74D9AA" strokeOpacity="0.35" strokeWidth="2" />
          <text
            x="314"
            y="264"
            textAnchor="middle"
            fill="#74D9AA"
            fillOpacity="0.7"
            fontFamily="Inter, sans-serif"
            fontSize="16"
            fontWeight="700"
            letterSpacing="4"
          >
            UNITED STATES
          </text>

          {/* Subtle crease fold appearing on "paper." */}
          <line
            x1="220"
            y1="22"
            x2="412"
            y2="290"
            stroke="#FFFFFF"
            strokeOpacity={0.18 * stampProgress}
            strokeWidth="3"
          />
        </g>

        {/* Minimalist tag chip */}
        <g opacity={stampProgress} transform={`translate(342, ${-18 - stampProgress * 12}) rotate(4)`}>
          <rect width="176" height="46" rx="23" fill="#22A06B" />
          <text
            x="88"
            y="30"
            textAnchor="middle"
            fill="#080808"
            fontFamily="Inter, sans-serif"
            fontSize="20"
            fontWeight="800"
            letterSpacing="1.6"
          >
            JUST PAPER
          </text>
        </g>
      </svg>
    </div>
  );
};

/** Scene 2: Can't eat it (Pizza) / Can't build a house (House) with Crimson X stamps */
export const CantEatOrBuildHero: React.FC = () => {
  const frame = useCurrentFrame();
  const pizzaX = interpolate(frame, [26, 42], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutCubic,
  });
  const houseX = interpolate(frame, [88, 104], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutCubic,
  });
  const floatLeft = Math.sin(frame / 19) * 5;
  const floatRight = Math.cos(frame / 21) * 5;
  const dash = 210;

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 44,
      }}
    >
      {/* Pizza card */}
      <div
        style={{
          width: 310,
          height: 310,
          borderRadius: 36,
          backgroundColor: "#FFFFFF",
          boxShadow: "0 20px 50px rgba(0,0,0,0.08)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          transform: `translateY(${floatLeft}px)`,
        }}
      >
        <svg width="210" height="210" viewBox="0 0 210 210">
          {/* Crust */}
          <path d="M28 62 Q105 18 182 62 L170 86 Q105 50 40 86 Z" fill="#D98B44" />
          {/* Cheese slice */}
          <path d="M40 86 Q105 50 170 86 L105 186 Z" fill="#F6C84C" />
          {/* Pepperoni */}
          <circle cx="96" cy="108" r="14" fill="#C94132" />
          <circle cx="128" cy="118" r="12" fill="#C94132" />
          <circle cx="105" cy="144" r="11" fill="#C94132" />
          {/* Crimson X */}
          <line
            x1="36"
            y1="36"
            x2="174"
            y2="174"
            stroke={COLORS.lightCrimson}
            strokeWidth="16"
            strokeLinecap="round"
            strokeDasharray={dash}
            strokeDashoffset={dash * (1 - pizzaX)}
          />
          <line
            x1="174"
            y1="36"
            x2="36"
            y2="174"
            stroke={COLORS.lightCrimson}
            strokeWidth="16"
            strokeLinecap="round"
            strokeDasharray={dash}
            strokeDashoffset={dash * (1 - pizzaX)}
          />
        </svg>
      </div>

      {/* House card */}
      <div
        style={{
          width: 310,
          height: 310,
          borderRadius: 36,
          backgroundColor: "#FFFFFF",
          boxShadow: "0 20px 50px rgba(0,0,0,0.08)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          opacity: interpolate(frame, [0, 12], [0.85, 1], { extrapolateRight: "clamp" }),
          transform: `translateY(${floatRight}px)`,
        }}
      >
        <svg width="210" height="210" viewBox="0 0 210 210">
          {/* Roof */}
          <polygon points="24,104 105,36 186,104" fill="#191919" />
          {/* Body */}
          <rect x="46" y="102" width="118" height="82" rx="6" fill="#E3E3E3" stroke="#191919" strokeWidth="4" />
          {/* Door */}
          <rect x="88" y="132" width="34" height="52" rx="4" fill="#525252" />
          {/* Crimson X */}
          <line
            x1="36"
            y1="36"
            x2="174"
            y2="174"
            stroke={COLORS.lightCrimson}
            strokeWidth="16"
            strokeLinecap="round"
            strokeDasharray={dash}
            strokeDashoffset={dash * (1 - houseX)}
          />
          <line
            x1="174"
            y1="36"
            x2="36"
            y2="174"
            stroke={COLORS.lightCrimson}
            strokeWidth="16"
            strokeLinecap="round"
            strokeDasharray={dash}
            strokeDashoffset={dash * (1 - houseX)}
          />
        </svg>
      </div>
    </div>
  );
};

/** Scene 3: Everyone orbiting a magnetic $20 core with cyan radar rings */
export const WhyWorkHero: React.FC = () => {
  const frame = useCurrentFrame();
  const spin = frame * 0.8;
  const pulse = 1 + Math.sin(frame / 10) * 0.06;

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="460" height="420" viewBox="0 0 460 420" style={{ overflow: "visible" }}>
        {/* Radar rings */}
        <circle cx="230" cy="210" r={168} fill="none" stroke={COLORS.darkCyan} strokeOpacity="0.16" strokeWidth="2" strokeDasharray="8 10" />
        <circle cx="230" cy="210" r={116 * pulse} fill="none" stroke={COLORS.darkCyan} strokeOpacity="0.34" strokeWidth="2.5" />

        {/* Orbiting stylized worker dots */}
        <g transform={`rotate(${spin} 230 210)`}>
          {[0, 72, 144, 216, 288].map((deg, idx) => {
            const rad = (deg * Math.PI) / 180;
            const cx = 230 + Math.cos(rad) * 168;
            const cy = 210 + Math.sin(rad) * 168;
            return (
              <g key={idx} transform={`translate(${cx}, ${cy}) rotate(${-spin})`}>
                <circle cx="0" cy="-10" r="11" fill="#FFFFFF" />
                <path d="M-16 18 Q0 4 16 18" fill="none" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />
              </g>
            );
          })}
        </g>

        {/* Central glowing $ badge */}
        <circle cx="230" cy="210" r="64" fill="#0B2229" stroke={COLORS.darkCyan} strokeWidth="4" />
        <text
          x="230"
          y="233"
          textAnchor="middle"
          fill={COLORS.darkCyan}
          fontFamily="Georgia, serif"
          fontSize="74"
          fontWeight="700"
        >
          $
        </text>
      </svg>
    </div>
  );
};

/** Scene 4: Golden Wax Seal / Promise IOU Certificate on Emerald canvas */
export const PromiseSealHero: React.FC = () => {
  const frame = useCurrentFrame();
  const sealScale = interpolate(frame, [52, 68], [0.78, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const floatY = Math.sin(frame / 18) * 6;
  const checkDraw = interpolate(frame, [62, 82], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutCubic,
  });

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
        <defs>
          <filter id="goldGlow" x="-25%" y="-25%" width="150%" height="150%">
            <feDropShadow dx="0" dy="18" stdDeviation="24" floodColor="#FFF0BD" floodOpacity="0.28" />
          </filter>
        </defs>

        {/* Clean parchment certificate */}
        <rect
          x="50"
          y="36"
          width="460"
          height="284"
          rx="26"
          fill="#F9F6EE"
          stroke="#FFF0BD"
          strokeWidth="4"
        />
        <rect
          x="72"
          y="58"
          width="416"
          height="240"
          rx="16"
          fill="none"
          stroke="#085B3A"
          strokeOpacity="0.22"
          strokeWidth="2"
        />
        <text
          x="280"
          y="108"
          textAnchor="middle"
          fill="#085B3A"
          fontFamily="Inter, sans-serif"
          fontSize="24"
          fontWeight="800"
          letterSpacing="5"
        >
          SHARED IOU
        </text>

        {/* Decorative ruled lines */}
        <line x1="120" y1="142" x2="440" y2="142" stroke="#085B3A" strokeOpacity="0.18" strokeWidth="3" />
        <line x1="150" y1="170" x2="410" y2="170" stroke="#085B3A" strokeOpacity="0.14" strokeWidth="3" />

        {/* Glowing promise seal */}
        <g filter="url(#goldGlow)" transform={`translate(280, 232) scale(${sealScale})`}>
          <circle cx="0" cy="0" r="56" fill="#085B3A" stroke="#FFF0BD" strokeWidth="5" />
          <circle cx="0" cy="0" r="44" fill="none" stroke="#FFF0BD" strokeOpacity="0.6" strokeWidth="2" strokeDasharray="6 5" />
          <path
            d="M-20 2 L-5 18 L24 -14"
            fill="none"
            stroke="#FFF0BD"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray={90}
            strokeDashoffset={90 * (1 - checkDraw)}
          />
        </g>
      </svg>
    </div>
  );
};

/** Scene 5: Animated Circular Trade Loop (TIME -> $20 -> PIZZA / SHOES / RENT) */
export const TradeLoopHero: React.FC = () => {
  const frame = useCurrentFrame();
  const arcProgress = interpolate(frame, [0, 120], [0.28, 1], {
    extrapolateRight: "clamp",
    easing: easeOutCubic,
  });
  const pizzaPop = interpolate(frame, [242, 258], [0.92, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const shoePop = interpolate(frame, [278, 294], [0.92, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const rentPop = interpolate(frame, [300, 316], [0.92, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const ringRotate = frame * 0.35;

  const circleLen = 2 * Math.PI * 144;

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="420" viewBox="0 0 560 420" style={{ overflow: "visible" }}>
        {/* Background circular track */}
        <circle cx="280" cy="210" r="144" fill="none" stroke="#191919" strokeOpacity="0.1" strokeWidth="10" />
        {/* Animated emerald flow arc */}
        <circle
          cx="280"
          cy="210"
          r="144"
          fill="none"
          stroke={COLORS.lightMint}
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={`${circleLen * arcProgress} ${circleLen}`}
          transform={`rotate(${-90 + ringRotate} 280 210)`}
        />

        {/* Center $20 hub */}
        <circle cx="280" cy="210" r="66" fill="#085B3A" />
        <text x="280" y="226" textAnchor="middle" fill="#FFFFFF" fontFamily="Georgia, serif" fontSize="48" fontWeight="700">
          $20
        </text>

        {/* Top Node: TIME */}
        <g transform="translate(280, 66)">
          <rect x="-74" y="-30" width="148" height="60" rx="30" fill="#191919" />
          <text x="0" y="9" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="24" fontWeight="800" letterSpacing="2">
            TIME
          </text>
        </g>

        {/* Bottom-Left Node: PIZZA */}
        <g transform={`translate(132, 290) scale(${pizzaPop})`} opacity={interpolate(frame, [0, 12, 240, 255], [0.78, 0.78, 0.78, 1], { extrapolateRight: "clamp" })}>
          <rect x="-70" y="-30" width="140" height="60" rx="30" fill={frame >= 242 ? COLORS.lightMint : "#FFFFFF"} stroke="#191919" strokeOpacity="0.18" strokeWidth="2" />
          <text x="0" y="9" textAnchor="middle" fill={frame >= 242 ? "#FFFFFF" : "#191919"} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="800" letterSpacing="1.6">
            PIZZA
          </text>
        </g>

        {/* Bottom-Center Node: SHOES */}
        <g transform={`translate(280, 356) scale(${shoePop})`} opacity={interpolate(frame, [0, 12, 276, 292], [0.78, 0.78, 0.78, 1], { extrapolateRight: "clamp" })}>
          <rect x="-70" y="-30" width="140" height="60" rx="30" fill={frame >= 278 ? COLORS.lightMint : "#FFFFFF"} stroke="#191919" strokeOpacity="0.18" strokeWidth="2" />
          <text x="0" y="9" textAnchor="middle" fill={frame >= 278 ? "#FFFFFF" : "#191919"} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="800" letterSpacing="1.6">
            SHOES
          </text>
        </g>

        {/* Bottom-Right Node: RENT */}
        <g transform={`translate(428, 290) scale(${rentPop})`} opacity={interpolate(frame, [0, 12, 298, 314], [0.78, 0.78, 0.78, 1], { extrapolateRight: "clamp" })}>
          <rect x="-70" y="-30" width="140" height="60" rx="30" fill={frame >= 300 ? COLORS.lightMint : "#FFFFFF"} stroke="#191919" strokeOpacity="0.18" strokeWidth="2" />
          <text x="0" y="9" textAnchor="middle" fill={frame >= 300 ? "#FFFFFF" : "#191919"} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="800" letterSpacing="1.6">
            RENT
          </text>
        </g>
      </svg>
    </div>
  );
};

/** Scene 6: Paper bill dissolving into a luminous Trust Shield & glowing network ring */
export const TrustShieldHero: React.FC = () => {
  const frame = useCurrentFrame();
  const billOpacity = interpolate(frame, [0, 86, 118], [1, 0.9, 0.14], {
    extrapolateRight: "clamp",
    easing: easeOutCubic,
  });
  const shieldScale = interpolate(frame, [88, 124], [0.68, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const shieldOpacity = interpolate(frame, [78, 108], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const breath = 1 + Math.sin(frame / 20) * 0.035;

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="520" height="400" viewBox="0 0 520 400" style={{ overflow: "visible" }}>
        <defs>
          <radialGradient id="trustGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#38E1E5" stopOpacity="0.34" />
            <stop offset="70%" stopColor="#38E1E5" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#080808" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Warm ambient halo */}
        <circle cx="260" cy="200" r={185 * breath} fill="url(#trustGlow)" opacity={0.45 + shieldOpacity * 0.55} />

        {/* Fading paper bill outline */}
        <g opacity={billOpacity}>
          <rect x="92" y="114" width="336" height="172" rx="14" fill="none" stroke="#B8B8B8" strokeWidth="3" strokeDasharray="10 8" />
          <text x="260" y="218" textAnchor="middle" fill="#B8B8B8" fontFamily="Georgia, serif" fontSize="64" fontWeight="700">
            $20
          </text>
          {frame >= 48 && (
            <line
              x1="82"
              y1="200"
              x2="438"
              y2="200"
              stroke={COLORS.darkCrimson}
              strokeWidth="8"
              strokeLinecap="round"
            />
          )}
        </g>

        {/* Luminous Trust Shield & Connected Nodes */}
        <g transform={`translate(260, 200) scale(${shieldScale * breath})`} opacity={shieldOpacity}>
          <circle cx="0" cy="0" r="118" fill="none" stroke={COLORS.darkResolutionCyan} strokeOpacity="0.35" strokeWidth="2.5" />
          {[0, 90, 180, 270].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            return (
              <circle
                key={deg}
                cx={Math.cos(rad) * 118}
                cy={Math.sin(rad) * 118}
                r="7"
                fill={COLORS.darkMonitorGlow}
              />
            );
          })}
          <path
            d="M0 -84 L74 -52 L74 10 C74 56 38 86 0 100 C-38 86 -74 56 -74 10 L-74 -52 Z"
            fill="#0A282B"
            stroke={COLORS.darkResolutionCyan}
            strokeWidth="5"
          />
          <path
            d="M-26 2 L-7 22 L30 -18"
            fill="none"
            stroke={COLORS.darkMonitorGlow}
            strokeWidth="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </svg>
    </div>
  );
};
