import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { COLORS } from "../kit/scene/types";

const easeOutQuint = Easing.out(Easing.poly(5));
const easeOutCubic = Easing.out(Easing.cubic);

/** Helper: crisp stylized US bill rectangle */
const UsdBill: React.FC<{
  x: number;
  y: number;
  w?: number;
  h?: number;
  label?: string;
  fill?: string;
  stroke?: string;
  textColor?: string;
  opacity?: number;
  dashed?: boolean;
}> = ({
  x,
  y,
  w = 180,
  h = 28,
  label = "$10",
  fill = "#1B5E42",
  stroke = "#59C996",
  textColor = "#E8FBF2",
  opacity = 1,
  dashed = false,
}) => (
  <g opacity={opacity}>
    <rect
      x={x}
      y={y}
      width={w}
      height={h}
      rx="6"
      fill={dashed ? "none" : fill}
      stroke={stroke}
      strokeWidth={dashed ? 2 : 2.2}
      strokeDasharray={dashed ? "6 5" : undefined}
    />
    <text
      x={x + w / 2}
      y={y + h / 2 + 6}
      textAnchor="middle"
      fill={textColor}
      fontFamily="Inter, sans-serif"
      fontSize="16"
      fontWeight="800"
      letterSpacing="0.8"
    >
      {label}
    </text>
  </g>
);

/** Scene 1: Hook — Glowing $100 lemonade jar tipping toward a bold crimson ? */
export const HookLemonadeJarHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 18], [0.92, 1], {
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const floatY = Math.sin(frame / 18) * 6;
  const qPop = interpolate(frame, [286, 316], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const levelDrop = interpolate(frame, [190, 260], [1, 0.14], {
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
        transform: `translateY(${floatY}px) scale(${enter})`,
      }}
    >
      <svg width="560" height="420" viewBox="0 0 560 420" style={{ overflow: "visible" }}>
        <defs>
          <radialGradient id="hookGlow" cx="50%" cy="55%" r="45%">
            <stop offset="0%" stopColor="#F5C842" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#080808" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="280" cy="220" r="190" fill="url(#hookGlow)" />

        {/* Jar lid */}
        <rect x="200" y="66" width="160" height="28" rx="8" fill="#1E1E1E" stroke="#F5C842" strokeWidth="2.5" />
        {/* Jar body */}
        <rect x="170" y="94" width="220" height="264" rx="34" fill="#111111" stroke="#F5F5F5" strokeOpacity="0.85" strokeWidth="4" />

        {/* Lemonade liquid draining on "nothing." */}
        <rect
          x="182"
          y={346 - 230 * levelDrop}
          width="196"
          height={230 * levelDrop}
          rx="20"
          fill="#E8B931"
          fillOpacity={0.85}
        />

        {/* Crisp $100 label pill */}
        <rect x="204" y="176" width="152" height="68" rx="34" fill="#080808" stroke="#F5C842" strokeWidth="3" />
        <text
          x="280"
          y="222"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="Georgia, serif"
          fontSize="44"
          fontWeight="700"
        >
          $100
        </text>

        {/* Lemon slice badge */}
        <g transform="translate(152, 134) rotate(-18)">
          <circle cx="0" cy="0" r="34" fill="#F5C842" stroke="#FFFFFF" strokeWidth="3" />
          <circle cx="0" cy="0" r="24" fill="#FFF2A8" />
          <line x1="-22" y1="0" x2="22" y2="0" stroke="#F5C842" strokeWidth="2.5" />
          <line x1="0" y1="-22" x2="0" y2="22" stroke="#F5C842" strokeWidth="2.5" />
        </g>

        {/* Crimson question mark popping in on "where did the money go?" */}
        <g opacity={qPop} transform={`translate(420, 128) scale(${0.65 + 0.35 * qPop})`}>
          <circle cx="0" cy="0" r="46" fill={COLORS.darkCrimson} />
          <text
            x="0"
            y="22"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="Georgia, serif"
            fontSize="66"
            fontWeight="700"
          >
            ?
          </text>
        </g>
      </svg>
    </div>
  );
};

/** Scene 2: Clear glass jar stacking 10 crisp $10 bills on Light Studio */
export const JarFillsBillsHero: React.FC = () => {
  const frame = useCurrentFrame();
  const visibleBills = Math.min(
    10,
    Math.max(1, Math.floor(interpolate(frame, [0, 340], [1, 10.9], { extrapolateRight: "clamp" }))),
  );
  const floatY = Math.sin(frame / 20) * 5;
  const totalUsd = visibleBills * 10;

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
      <svg width="620" height="440" viewBox="0 0 620 440" style={{ overflow: "visible" }}>
        {/* Jar rim & lid */}
        <rect x="195" y="42" width="170" height="26" rx="8" fill="#191919" />
        {/* Glass body */}
        <rect
          x="160"
          y="68"
          width="240"
          height="326"
          rx="36"
          fill="#FFFFFF"
          fillOpacity="0.92"
          stroke="#191919"
          strokeWidth="4"
        />

        {/* Stack of 10 bills inside jar */}
        {Array.from({ length: 10 }).map((_, idx) => {
          const active = idx < visibleBills;
          const y = 352 - idx * 27;
          if (!active) return null;
          return (
            <UsdBill
              key={idx}
              x={186}
              y={y}
              w={188}
              h={23}
              label="$10"
              fill={idx % 2 === 0 ? "#1C7C54" : "#22A06B"}
              stroke="#085B3A"
              textColor="#FFFFFF"
            />
          );
        })}

        {/* Floating counter pill */}
        <g transform="translate(468, 178)">
          <rect x="-78" y="-44" width="156" height="88" rx="22" fill={COLORS.lightMint} />
          <text
            x="0"
            y="10"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="Georgia, serif"
            fontSize="44"
            fontWeight="700"
          >
            ${totalUsd}
          </text>
          <text
            x="0"
            y="34"
            textAnchor="middle"
            fill="#E8FBF2"
            fontFamily="Inter, sans-serif"
            fontSize="14"
            fontWeight="800"
            letterSpacing="1.6"
          >
            {visibleBills}/10 BILLS
          </text>
        </g>
      </svg>
    </div>
  );
};

/** Scene 3: 5 itemized expense tags pulling $90 out of the jar */
export const CostsDrainHero: React.FC = () => {
  const frame = useCurrentFrame();
  const items = [
    { label: "LEMONS", amt: "-$22", start: 148, y: 58 },
    { label: "SUGAR & ICE", amt: "-$15", start: 238, y: 132 },
    { label: "CUPS", amt: "-$13", start: 344, y: 206 },
    { label: "SIGN & STAND", amt: "-$10", start: 446, y: 280 },
    { label: "HELPER PAY", amt: "-$30", start: 562, y: 354 },
  ];

  const remaining = items.reduce((acc, it) => {
    const p = frame >= it.start ? 1 : 0;
    return acc - p * Number(it.amt.replace("-$", ""));
  }, 100);

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="780" height="440" viewBox="0 0 780 440" style={{ overflow: "visible" }}>
        {/* Left mini jar showing shrinking balance */}
        <rect x="64" y="68" width="190" height="304" rx="28" fill="#141414" stroke="#F5F5F5" strokeWidth="3.5" />
        <rect
          x="78"
          y={358 - (272 * Math.max(10, remaining)) / 100}
          width="162"
          height={(272 * Math.max(10, remaining)) / 100}
          rx="16"
          fill={remaining <= 20 ? COLORS.darkCrimson : COLORS.darkMint}
        />
        <text
          x="159"
          y="232"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="Georgia, serif"
          fontSize="52"
          fontWeight="700"
        >
          ${remaining}
        </text>
        <text
          x="159"
          y="264"
          textAnchor="middle"
          fill="#EBEBEB"
          fontFamily="Inter, sans-serif"
          fontSize="16"
          fontWeight="700"
          letterSpacing="1.6"
        >
          LEFT IN JAR
        </text>

        {/* Five itemized US Dollar expense tags on the right */}
        {items.map((item) => {
          const prog = interpolate(frame, [item.start, item.start + 18], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: easeOutQuint,
          });
          const active = frame >= item.start;
          return (
            <g
              key={item.label}
              opacity={0.34 + 0.66 * prog}
              transform={`translate(${296 + (active ? 0 : 12)}, ${item.y - 24})`}
            >
              {/* Connector arrow */}
              <line
                x1="-34"
                y1="26"
                x2="-6"
                y2="26"
                stroke={active ? COLORS.darkCrimson : "#444444"}
                strokeWidth="3"
                strokeDasharray="5 4"
              />
              <rect
                x="0"
                y="0"
                width="412"
                height="52"
                rx="14"
                fill={active ? "#240B0B" : "#141414"}
                stroke={active ? COLORS.darkCrimson : "#333333"}
                strokeWidth="2.5"
              />
              <text
                x="24"
                y="33"
                fill={active ? "#FFFFFF" : "#888888"}
                fontFamily="Inter, sans-serif"
                fontSize="22"
                fontWeight="800"
                letterSpacing="1.2"
              >
                {item.label}
              </text>
              <text
                x="388"
                y="34"
                textAnchor="end"
                fill={active ? COLORS.darkCrimson : "#666666"}
                fontFamily="Georgia, serif"
                fontSize="28"
                fontWeight="700"
              >
                {item.amt}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};

/** Scene 4: Emerald meter draining from 100% to 10% showing 9 ghosted bills */
export const NinetyVanishedHero: React.FC = () => {
  const frame = useCurrentFrame();
  const vanishProg = interpolate(frame, [0, 175], [0, 1], {
    extrapolateRight: "clamp",
    easing: easeOutCubic,
  });
  const vanishedCount = Math.min(9, Math.floor(vanishProg * 9.5));

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="620" height="420" viewBox="0 0 620 420" style={{ overflow: "visible" }}>
        {/* 2 x 5 grid of ten $10 bills: 9 ghost away, 1 glows warm gold */}
        {Array.from({ length: 10 }).map((_, idx) => {
          const col = idx % 2;
          const row = Math.floor(idx / 2);
          const x = 104 + col * 218;
          const y = 60 + row * 64;
          const isSurvivor = idx === 9;
          const isGone = !isSurvivor && idx < vanishedCount;
          return (
            <UsdBill
              key={idx}
              x={x}
              y={y}
              w={194}
              h={46}
              label={isSurvivor ? "$10 KEPT" : isGone ? "GONE" : "$10"}
              fill={isSurvivor ? COLORS.darkMonitorGlow : "#0E3B29"}
              stroke={isSurvivor ? "#FFFFFF" : COLORS.accentSecondary}
              textColor={isSurvivor ? "#085B3A" : isGone ? "#C8E6D9" : "#FFFFFF"}
              opacity={isGone ? 0.35 : 1}
              dashed={isGone}
            />
          );
        })}
        <text
          x="310"
          y="404"
          textAnchor="middle"
          fill={COLORS.darkMonitorGlow}
          fontFamily="Inter, sans-serif"
          fontSize="24"
          fontWeight="800"
          letterSpacing="3"
        >
          9 OF 10 BILLS VANISHED
        </text>
      </svg>
    </div>
  );
};

/** Scene 5: Single lonely crisp $10 bill resting inside the bottom of the jar */
export const OneBillLeftHero: React.FC = () => {
  const frame = useCurrentFrame();
  const breath = 1 + Math.sin(frame / 18) * 0.03;
  const glowOpacity = interpolate(frame, [160, 260], [0.15, 0.45], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="400" viewBox="0 0 560 400" style={{ overflow: "visible" }}>
        {/* Clean empty jar outline */}
        <rect x="160" y="38" width="240" height="320" rx="36" fill="#FFFFFF" stroke="#191919" strokeWidth="4" />
        {/* Empty space label */}
        <text
          x="280"
          y="164"
          textAnchor="middle"
          fill="#9E9E9E"
          fontFamily="Inter, sans-serif"
          fontSize="22"
          fontWeight="700"
          letterSpacing="3"
        >
          90% GONE
        </text>
        <line x1="194" y1="212" x2="366" y2="212" stroke="#D4D4D4" strokeWidth="2" strokeDasharray="8 6" />

        {/* Single glowing emerald $10 bill */}
        <g transform={`translate(280, 302) scale(${breath})`}>
          <rect x="-102" y="-34" width="204" height="68" rx="14" fill={COLORS.lightMint} fillOpacity={glowOpacity} />
          <rect x="-92" y="-26" width="184" height="52" rx="10" fill={COLORS.lightMint} stroke="#085B3A" strokeWidth="3" />
          <text
            x="0"
            y="12"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="Georgia, serif"
            fontSize="36"
            fontWeight="700"
          >
            $10
          </text>
        </g>
      </svg>
    </div>
  );
};

/** Scene 6: Electric cyan inflow funnel labeled REVENUE ($100) */
export const RevenueFunnelHero: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 1 + Math.sin(frame / 14) * 0.04;

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="400" viewBox="0 0 560 400" style={{ overflow: "visible" }}>
        {/* Inflow funnel */}
        <polygon points="150,54 410,54 328,176 232,176" fill="#0B2229" stroke={COLORS.darkCyan} strokeWidth="4" />
        {/* Down arrow inside funnel */}
        <path d="M280 86 L280 144 M254 122 L280 148 L306 122" fill="none" stroke={COLORS.darkCyan} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />

        {/* Glowing $100 tank */}
        <g transform={`translate(280, 274) scale(${pulse})`}>
          <rect x="-142" y="-76" width="284" height="152" rx="28" fill="#0B2229" stroke={COLORS.darkCyan} strokeWidth="4" />
          <text
            x="0"
            y="6"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="Georgia, serif"
            fontSize="68"
            fontWeight="700"
          >
            $100
          </text>
          <text
            x="0"
            y="46"
            textAnchor="middle"
            fill={COLORS.darkCyan}
            fontFamily="Inter, sans-serif"
            fontSize="20"
            fontWeight="800"
            letterSpacing="4"
          >
            CASH IN
          </text>
        </g>
      </svg>
    </div>
  );
};

/** Scene 7: Crimson outflow arrow draining -$90 labeled EXPENSES */
export const ExpensesOutflowHero: React.FC = () => {
  const frame = useCurrentFrame();
  const shift = interpolate(frame, [0, 120], [0, 18], {
    extrapolateRight: "clamp",
    easing: easeOutCubic,
  });

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="620" height="400" viewBox="0 0 620 400" style={{ overflow: "visible" }}>
        {/* Main -$90 card */}
        <rect x="110" y="96" width="310" height="196" rx="28" fill="#FFFFFF" stroke={COLORS.lightCrimson} strokeWidth="5" />
        <text
          x="265"
          y="196"
          textAnchor="middle"
          fill={COLORS.lightCrimson}
          fontFamily="Georgia, serif"
          fontSize="74"
          fontWeight="700"
        >
          -$90
        </text>
        <text
          x="265"
          y="246"
          textAnchor="middle"
          fill="#525252"
          fontFamily="Inter, sans-serif"
          fontSize="22"
          fontWeight="800"
          letterSpacing="3"
        >
          CASH OUT
        </text>

        {/* Outflow arrow pushing right */}
        <g transform={`translate(${434 + shift}, 194)`}>
          <path d="M0 -34 L62 -34 L62 -64 L126 0 L62 64 L62 34 L0 34 Z" fill={COLORS.lightCrimson} />
        </g>
      </svg>
    </div>
  );
};

/** Scene 8: Emerald Profit Vault Seal highlighting +$10 */
export const ProfitVaultSealHero: React.FC = () => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, 28], [0.88, 1], {
    extrapolateRight: "clamp",
    easing: easeOutQuint,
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
        transform: `translateY(${floatY}px) scale(${scale})`,
      }}
    >
      <svg width="520" height="400" viewBox="0 0 520 400" style={{ overflow: "visible" }}>
        <circle cx="260" cy="200" r="144" fill="#F9F6EE" stroke={COLORS.darkMonitorGlow} strokeWidth="6" />
        <circle cx="260" cy="200" r="122" fill="none" stroke="#085B3A" strokeOpacity="0.24" strokeWidth="3" strokeDasharray="8 6" />
        <text
          x="260"
          y="206"
          textAnchor="middle"
          fill="#085B3A"
          fontFamily="Georgia, serif"
          fontSize="78"
          fontWeight="700"
        >
          +$10
        </text>
        <text
          x="260"
          y="256"
          textAnchor="middle"
          fill="#085B3A"
          fontFamily="Inter, sans-serif"
          fontSize="22"
          fontWeight="800"
          letterSpacing="3"
        >
          REAL KEEP
        </text>
      </svg>
    </div>
  );
};

/** Scene 9: Grocery store bar comparison — $1,000 sales vs tiny 2-3% kept sliver */
export const GroceryMirrorHero: React.FC = () => {
  const frame = useCurrentFrame();
  const barFill = interpolate(frame, [0, 68], [0.25, 1], {
    extrapolateRight: "clamp",
    easing: easeOutCubic,
  });

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="740" height="390" viewBox="0 0 740 390" style={{ overflow: "visible" }}>
        {/* Label top */}
        <text x="64" y="88" fill="#191919" fontFamily="Inter, sans-serif" fontSize="24" fontWeight="800" letterSpacing="2">
          TYPICAL GROCERY SALES
        </text>
        <text x="676" y="88" textAnchor="end" fill="#525252" fontFamily="Georgia, serif" fontSize="34" fontWeight="700">
          $1,000
        </text>
        {/* Full sales bar */}
        <rect x="64" y="110" width="612" height="72" rx="16" fill="#D9D9D9" />
        <rect x="64" y="110" width={612 * barFill} height="72" rx="16" fill="#191919" />

        {/* Kept profit sliver */}
        <text x="64" y="254" fill={COLORS.lightMint} fontFamily="Inter, sans-serif" fontSize="24" fontWeight="800" letterSpacing="2">
          ACTUALLY KEPT (2–3%)
        </text>
        <text x="676" y="254" textAnchor="end" fill={COLORS.lightMint} fontFamily="Georgia, serif" fontSize="34" fontWeight="700">
          $20–$30
        </text>
        <rect x="64" y="276" width="612" height="72" rx="16" fill="#D9D9D9" />
        {/* Tiny 3% emerald sliver */}
        <rect x="64" y="276" width={Math.max(20, 612 * 0.03 * barFill)} height="72" rx="10" fill={COLORS.lightMint} />
      </svg>
    </div>
  );
};

/** Scene 10: Final resolution — Ghosted full jar transforming into luminous Profit Shield */
export const FinalProfitSealHero: React.FC = () => {
  const frame = useCurrentFrame();
  const jarFade = interpolate(frame, [0, 140, 260], [1, 0.72, 0.16], {
    extrapolateRight: "clamp",
    easing: easeOutCubic,
  });
  const shieldOpacity = interpolate(frame, [220, 290], [0.1, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const shieldScale = interpolate(frame, [220, 290], [0.76, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const breath = 1 + Math.sin(frame / 20) * 0.035;

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="540" height="400" viewBox="0 0 540 400" style={{ overflow: "visible" }}>
        <defs>
          <radialGradient id="profitHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#38E1E5" stopOpacity="0.34" />
            <stop offset="68%" stopColor="#38E1E5" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#080808" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="270" cy="200" r={185 * breath} fill="url(#profitHalo)" opacity={0.45 + shieldOpacity * 0.55} />

        {/* Fading "Full Jar" outline */}
        <g opacity={jarFade}>
          <rect x="176" y="70" width="188" height="256" rx="30" fill="none" stroke="#B8B8B8" strokeWidth="3.5" strokeDasharray="10 8" />
          <text x="270" y="212" textAnchor="middle" fill="#B8B8B8" fontFamily="Georgia, serif" fontSize="54" fontWeight="700">
            $100
          </text>
          {frame >= 100 && (
            <line x1="158" y1="196" x2="382" y2="196" stroke={COLORS.darkCrimson} strokeWidth="9" strokeLinecap="round" />
          )}
        </g>

        {/* Luminous Profit Seal */}
        <g transform={`translate(270, 200) scale(${shieldScale * breath})`} opacity={shieldOpacity}>
          <circle cx="0" cy="0" r="118" fill="none" stroke={COLORS.darkResolutionCyan} strokeOpacity="0.35" strokeWidth="2.5" />
          <path
            d="M0 -88 L78 -54 L78 12 C78 60 40 90 0 104 C-40 90 -78 60 -78 12 L-78 -54 Z"
            fill="#0A282B"
            stroke={COLORS.darkResolutionCyan}
            strokeWidth="5"
          />
          <text
            x="0"
            y="14"
            textAnchor="middle"
            fill={COLORS.darkMonitorGlow}
            fontFamily="Georgia, serif"
            fontSize="48"
            fontWeight="700"
          >
            $10
          </text>
          <text
            x="0"
            y="48"
            textAnchor="middle"
            fill={COLORS.darkResolutionCyan}
            fontFamily="Inter, sans-serif"
            fontSize="16"
            fontWeight="800"
            letterSpacing="2.4"
          >
            PROFIT
          </text>
        </g>
      </svg>
    </div>
  );
};
