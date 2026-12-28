import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../kit/scene/types";

const PizzaSliceWedge: React.FC<{
  index: number;
  total: number;
  radius: number;
  offsetDist: number;
  showLabel?: boolean;
  label?: string;
  accent?: boolean;
}> = ({ index, total, radius, offsetDist, showLabel = false, label = "$10", accent = false }) => {
  const angleStep = (Math.PI * 2) / total;
  const startA = index * angleStep - Math.PI / 2;
  const endA = startA + angleStep - 0.035;
  const midA = (startA + endA) / 2;

  const ox = Math.cos(midA) * offsetDist;
  const oy = Math.sin(midA) * offsetDist;

  const x1 = Math.cos(startA) * radius;
  const y1 = Math.sin(startA) * radius;
  const x2 = Math.cos(endA) * radius;
  const y2 = Math.sin(endA) * radius;

  const cx1 = Math.cos(startA) * (radius - 26);
  const cy1 = Math.sin(startA) * (radius - 26);
  const cx2 = Math.cos(endA) * (radius - 26);
  const cy2 = Math.sin(endA) * (radius - 26);

  const px = Math.cos(midA) * (radius * 0.43);
  const py = Math.sin(midA) * (radius * 0.43);

  const lx = Math.cos(midA) * (radius * 0.72);
  const ly = Math.sin(midA) * (radius * 0.72);

  const crustColor = accent ? "#C97A2B" : "#D48436";
  const cheeseColor = index % 2 === 0 ? "#FFD15C" : "#FFC845";

  return (
    <g transform={`translate(${ox.toFixed(2)}, ${oy.toFixed(2)})`}>
      {/* Crust outer wedge */}
      <path
        d={`M 0 0 L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${radius} ${radius} 0 0 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z`}
        fill={crustColor}
        stroke="#4A2B12"
        strokeWidth={3}
        strokeLinejoin="round"
      />
      {/* Melted cheese inner wedge */}
      <path
        d={`M 0 0 L ${cx1.toFixed(2)} ${cy1.toFixed(2)} A ${radius - 26} ${radius - 26} 0 0 1 ${cx2.toFixed(2)} ${cy2.toFixed(2)} Z`}
        fill={cheeseColor}
      />
      {/* Pepperoni dot */}
      <circle cx={px} cy={py} r={12} fill="#C6362A" stroke="#8E2219" strokeWidth={2} />
      {showLabel && (
        <text
          x={lx}
          y={ly + 6}
          textAnchor="middle"
          fontSize={20}
          fontWeight={900}
          fill="#191919"
          fontFamily="Inter, sans-serif"
        >
          {label}
        </text>
      )}
    </g>
  );
};

// ── SCENE 1: 10× SHARE SURGE HOOK ──────────────────────────────────────────
export const TenTimesHookHero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });
  const count = Math.min(10, Math.max(1, Math.round(interpolate(frame, [0, 58], [1, 10], { extrapolateRight: "clamp" }))));
  const askPulse = frame >= 250 ? 1 + 0.08 * Math.sin((frame - 250) * 0.25) : 1;

  return (
    <div style={{ width: 820, height: 620, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg viewBox="0 0 820 620" width="100%" height="100%">
        {/* Subtle dark card frame */}
        <rect
          x={70}
          y={60}
          width={680}
          height={500}
          rx={38}
          fill="#111815"
          stroke={frame >= 260 ? COLORS.darkCrimson : COLORS.darkMint}
          strokeWidth={4}
          opacity={0.96}
        />
        {/* Rising green bars representing 10 shares multiplying */}
        {Array.from({ length: 10 }).map((_, i) => {
          const active = i < count;
          const barH = 110 + i * 22;
          const bx = 128 + i * 58;
          const by = 450 - barH;
          return (
            <rect
              key={i}
              x={bx}
              y={active ? by : 438}
              width={40}
              height={active ? barH : 12}
              rx={10}
              fill={active ? COLORS.darkMint : "#1E2B25"}
              opacity={active ? 0.92 : 0.4}
            />
          );
        })}
        {/* Live counter badge */}
        <g transform={`translate(410, 148) scale(${0.85 + 0.15 * pop})`}>
          <rect x={-165} y={-46} width={330} height={92} rx={46} fill="#085B3A" stroke="#22A06B" strokeWidth={3} />
          <text
            x={0}
            y={18}
            textAnchor="middle"
            fontSize={52}
            fontWeight={900}
            fill="#FFFFFF"
            fontFamily="Inter, sans-serif"
          >
            {count} {count === 1 ? "SHARE" : "SHARES"}
          </text>
        </g>
        {/* Question mark pulse when asking "richer overnight?" */}
        {frame >= 200 && (
          <g transform={`translate(660, 142) scale(${askPulse})`}>
            <circle cx={0} cy={0} r={46} fill={COLORS.darkCrimson} />
            <text x={0} y={19} textAnchor="middle" fontSize={58} fontWeight={900} fill="#FFFFFF">
              ?
            </text>
          </g>
        )}
        <text x={410} y={512} textAnchor="middle" fontSize={32} fontWeight={700} fill="#9FB6AC" fontFamily="Inter, sans-serif">
          SAME COMPANY · 10× MORE PIECES
        </text>
      </svg>
    </div>
  );
};

// ── SCENE 2: NOPE + WHOLE $100 PIZZA ──────────────────────────────────────
export const NopePizzaHero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const drop = spring({ frame: Math.max(0, frame - 34), fps, config: { damping: 13, stiffness: 120 } });
  const stampOp = interpolate(frame, [0, 34, 58], [1, 1, 0], { extrapolateRight: "clamp" });
  const pizzaOp = interpolate(frame, [32, 48], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <div style={{ width: 820, height: 640, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg viewBox="0 0 820 640" width="100%" height="100%">
        {/* Whole Pizza (1 Share = $100) */}
        <g transform={`translate(410, 325) scale(${0.7 + 0.3 * drop})`} opacity={pizzaOp}>
          {/* Plate shadow */}
          <circle cx={0} cy={14} r={228} fill="rgba(0,0,0,0.12)" />
          <circle cx={0} cy={0} r={224} fill="#FFFFFF" stroke="#D1D5DB" strokeWidth={6} />
          {/* Whole Pizza Base */}
          <circle cx={0} cy={0} r={198} fill="#D48436" stroke="#4A2B12" strokeWidth={5} />
          <circle cx={0} cy={0} r={168} fill="#FFD056" />
          {/* Pepperoni arrangement */}
          {[
            [0, -90],
            [86, -28],
            [54, 72],
            [-54, 72],
            [-86, -28],
            [0, 0],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r={24} fill="#C6362A" stroke="#8E2219" strokeWidth={3} />
          ))}
          {/* Price tag pill */}
          <rect x={-105} y={145} width={210} height={66} rx={33} fill="#085B3A" stroke="#FFFFFF" strokeWidth={4} />
          <text x={0} y={191} textAnchor="middle" fontSize={40} fontWeight={900} fill="#FFFFFF" fontFamily="Inter, sans-serif">
            $100
          </text>
        </g>

        {/* Quick NOPE stamp in opening frames */}
        {stampOp > 0.02 && (
          <g transform="translate(410, 320) rotate(-8)" opacity={stampOp}>
            <rect x={-190} y={-80} width={380} height={160} rx={22} fill="none" stroke="#D32F2F" strokeWidth={14} />
            <text x={0} y={28} textAnchor="middle" fontSize={88} fontWeight={900} fill="#D32F2F" fontFamily="Inter, sans-serif">
              NOPE!
            </text>
          </g>
        )}
      </svg>
    </div>
  );
};

// ── SCENE 3: EMERALD — SLICE INTO 10 × $10 WEDGES ─────────────────────────
export const SliceTenHero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const splitSpring = spring({
    frame: Math.max(0, frame - 32),
    fps,
    config: { damping: 14, stiffness: 110 },
  });
  const offsetDist = interpolate(splitSpring, [0, 1], [0, 32]);
  const showLabels = frame >= 155;

  return (
    <div style={{ width: 860, height: 660, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg viewBox="0 0 860 660" width="100%" height="100%">
        <g transform="translate(430, 330)">
          {Array.from({ length: 10 }).map((_, i) => (
            <PizzaSliceWedge
              key={i}
              index={i}
              total={10}
              radius={210}
              offsetDist={offsetDist}
              showLabel={showLabels}
              label="$10"
              accent
            />
          ))}
          {/* Center total pill */}
          <circle cx={0} cy={0} r={showLabels ? 56 : 0} fill="#FFFFFF" stroke="#085B3A" strokeWidth={5} />
          {showLabels && (
            <text x={0} y={13} textAnchor="middle" fontSize={34} fontWeight={900} fill="#085B3A" fontFamily="Inter, sans-serif">
              $100
            </text>
          )}
        </g>
      </svg>
    </div>
  );
};

// ── SCENE 4: SAME CHEESE / BALANCE SCALE ──────────────────────────────────
export const SameCheeseHero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const settle = spring({ frame, fps, config: { damping: 12, stiffness: 90 } });
  const tilt = interpolate(settle, [0, 0.5, 1], [-8, 3, 0]);

  return (
    <div style={{ width: 860, height: 640, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg viewBox="0 0 860 640" width="100%" height="100%">
        {/* Scale pedestal */}
        <path d="M 430 220 L 430 520 M 310 520 L 550 520" stroke="#191919" strokeWidth={16} strokeLinecap="round" />
        <circle cx={430} cy={220} r={22} fill="#085B3A" />

        {/* Rotating balance beam */}
        <g transform={`translate(430, 220) rotate(${tilt})`}>
          <line x1={-255} y1={0} x2={255} y2={0} stroke="#191919" strokeWidth={14} strokeLinecap="round" />

          {/* Left Tray: 1 Whole $100 Pizza */}
          <g transform="translate(-255, 0)">
            <line x1={0} y1={0} x2={0} y2={115} stroke="#525252" strokeWidth={6} />
            <rect x={-110} y={115} width={220} height={16} rx={8} fill="#191919" />
            <circle cx={0} cy={45} r={62} fill="#D48436" stroke="#4A2B12" strokeWidth={4} />
            <circle cx={0} cy={45} r={50} fill="#FFD056" />
            <text x={0} y={56} textAnchor="middle" fontSize={28} fontWeight={900} fill="#191919" fontFamily="Inter, sans-serif">
              $100
            </text>
            <text x={0} y={175} textAnchor="middle" fontSize={26} fontWeight={800} fill="#085B3A" fontFamily="Inter, sans-serif">
              1 WHOLE
            </text>
          </g>

          {/* Right Tray: 10 × $10 Slices */}
          <g transform="translate(255, 0)">
            <line x1={0} y1={0} x2={0} y2={115} stroke="#525252" strokeWidth={6} />
            <rect x={-110} y={115} width={220} height={16} rx={8} fill="#191919" />
            <g transform="translate(0, 45) scale(0.32)">
              {Array.from({ length: 10 }).map((_, i) => (
                <PizzaSliceWedge key={i} index={i} total={10} radius={185} offsetDist={18} />
              ))}
            </g>
            <text x={0} y={175} textAnchor="middle" fontSize={26} fontWeight={800} fill="#085B3A" fontFamily="Inter, sans-serif">
              10 × $10
            </text>
          </g>
        </g>

        {/* Equals stamp at bottom */}
        <g transform="translate(430, 560)">
          <rect x={-170} y={-32} width={340} height={64} rx={32} fill="#085B3A" />
          <text x={0} y={11} textAnchor="middle" fontSize={32} fontWeight={900} fill="#FFFFFF" fontFamily="Inter, sans-serif">
            CHANGE: $0.00
          </text>
        </g>
      </svg>
    </div>
  );
};

// ── SCENE 5: APPLE & NVIDIA / EVERYDAY BUYERS ─────────────────────────────
export const EverydayBuyersHero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const applePop = spring({ frame: Math.max(0, frame - 20), fps, config: { damping: 14, stiffness: 120 } });
  const nvdaPop = spring({ frame: Math.max(0, frame - 68), fps, config: { damping: 14, stiffness: 120 } });
  const buyPop = spring({ frame: Math.max(0, frame - 150), fps, config: { damping: 14, stiffness: 120 } });

  return (
    <div style={{ width: 860, height: 640, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg viewBox="0 0 860 640" width="100%" height="100%">
        {/* Brand Pills */}
        <g transform={`translate(275, 130) scale(${0.8 + 0.2 * applePop})`}>
          <rect x={-145} y={-44} width={290} height={88} rx={44} fill="#191919" stroke="#C8E6D9" strokeWidth={3} />
          <text x={0} y={15} textAnchor="middle" fontSize={40} fontWeight={800} fill="#FFFFFF" fontFamily="Inter, sans-serif">
            Apple
          </text>
        </g>
        <g transform={`translate(585, 130) scale(${0.8 + 0.2 * nvdaPop})`}>
          <rect x={-145} y={-44} width={290} height={88} rx={44} fill="#085B3A" stroke="#76B900" strokeWidth={3} />
          <text x={0} y={15} textAnchor="middle" fontSize={40} fontWeight={800} fill="#FFFFFF" fontFamily="Inter, sans-serif">
            Nvidia
          </text>
        </g>

        {/* Big vs Small price tag */}
        <g transform="translate(230, 330)" opacity={0.45}>
          <rect x={-120} y={-68} width={240} height={136} rx={26} fill="#262626" stroke="#666666" strokeWidth={3} />
          <text x={0} y={2} textAnchor="middle" fontSize={54} fontWeight={900} fill="#AAAAAA" fontFamily="Inter, sans-serif">
            $100
          </text>
          <text x={0} y={44} textAnchor="middle" fontSize={24} fontWeight={700} fill="#888888" fontFamily="Inter, sans-serif">
            WHOLE PIE
          </text>
        </g>

        <text x={430} y={348} textAnchor="middle" fontSize={52} fontWeight={900} fill={COLORS.darkCyan} fontFamily="Inter, sans-serif">
          →
        </text>

        <g transform={`translate(630, 330) scale(${0.82 + 0.18 * buyPop})`}>
          <rect x={-130} y={-76} width={260} height={152} rx={28} fill="#085B3A" stroke={COLORS.darkCyan} strokeWidth={5} />
          <text x={0} y={6} textAnchor="middle" fontSize={64} fontWeight={900} fill="#FFFFFF" fontFamily="Inter, sans-serif">
            $10
          </text>
          <text x={0} y={50} textAnchor="middle" fontSize={24} fontWeight={800} fill={COLORS.darkMonitorGlow} fontFamily="Inter, sans-serif">
            1 SLICE
          </text>
        </g>

        {/* Row of everyday buyer icons */}
        {Array.from({ length: 5 }).map((_, i) => {
          const cx = 230 + i * 100;
          const active = frame >= 155 + i * 12;
          return (
            <g key={i} transform={`translate(${cx}, 515)`} opacity={active ? 1 : 0.25}>
              <circle cx={0} cy={-26} r={18} fill={COLORS.darkMint} />
              <path d="M -26 24 C -26 -2 26 -2 26 24 Z" fill={COLORS.darkCyan} />
            </g>
          );
        })}
      </svg>
    </div>
  );
};

// ── SCENE 6: LABEL-LAST STOCK SPLIT REVEAL ────────────────────────────────
export const StockSplitRevealHero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 12, stiffness: 130 } });

  return (
    <div style={{ width: 820, height: 520, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg viewBox="0 0 820 520" width="100%" height="100%">
        <g transform={`translate(410, 260) scale(${0.8 + 0.2 * pop})`}>
          <rect x={-280} y={-110} width={560} height={220} rx={40} fill="#085B3A" />
          <text x={-145} y={24} textAnchor="middle" fontSize={84} fontWeight={900} fill="#FFFFFF" fontFamily="Inter, sans-serif">
            1
          </text>
          <text x={0} y={22} textAnchor="middle" fontSize={74} fontWeight={900} fill={COLORS.darkMonitorGlow} fontFamily="Inter, sans-serif">
            →
          </text>
          <text x={145} y={24} textAnchor="middle" fontSize={84} fontWeight={900} fill={COLORS.darkMonitorGlow} fontFamily="Inter, sans-serif">
            10
          </text>
          <text x={0} y={78} textAnchor="middle" fontSize={28} fontWeight={700} fill="#C8E6D9" fontFamily="Inter, sans-serif">
            FORWARD SPLIT RATIO
          </text>
        </g>
      </svg>
    </div>
  );
};

// ── SCENE 7: LOOP SEAL (10 × $10 = $100) ──────────────────────────────────
export const SamePieSealHero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const closeSpring = spring({ frame: Math.max(0, frame - 20), fps, config: { damping: 14, stiffness: 90 } });
  const offsetDist = interpolate(closeSpring, [0, 1], [34, 4]);

  return (
    <div style={{ width: 820, height: 580, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg viewBox="0 0 820 580" width="100%" height="100%">
        <g transform="translate(410, 290)">
          <circle cx={0} cy={0} r={222} fill="none" stroke={COLORS.darkResolutionCyan} strokeWidth={4} strokeDasharray="16 12" opacity={0.65} />
          {Array.from({ length: 10 }).map((_, i) => (
            <PizzaSliceWedge key={i} index={i} total={10} radius={185} offsetDist={offsetDist} accent />
          ))}
          <circle cx={0} cy={0} r={66} fill="#080808" stroke={COLORS.darkResolutionCyan} strokeWidth={5} />
          <text x={0} y={14} textAnchor="middle" fontSize={40} fontWeight={900} fill={COLORS.darkMonitorGlow} fontFamily="Inter, sans-serif">
            $100
          </text>
        </g>
      </svg>
    </div>
  );
};
