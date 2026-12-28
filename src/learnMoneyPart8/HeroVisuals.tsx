import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

const SPRING_SNAP = { damping: 14, stiffness: 160, mass: 0.85 };
const SPRING_SOFT = { damping: 18, stiffness: 110, mass: 1.0 };

const BillSVG: React.FC<{
  x: number;
  y: number;
  w?: number;
  h?: number;
  rotate?: number;
  label?: string;
  ghostRight?: number; // 0..1 opacity fade on right half
}> = ({ x, y, w = 280, h = 132, rotate = 0, label = "$1", ghostRight = 0 }) => {
  const half = w / 2;
  const uid = `bill-${Math.round(x)}-${Math.round(y)}`;
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate})`}>
      <defs>
        <clipPath id={`${uid}-left`}>
          <rect x={0} y={-20} width={half} height={h + 40} />
        </clipPath>
        <clipPath id={`${uid}-right`}>
          <rect x={half} y={-20} width={half} height={h + 40} />
        </clipPath>
      </defs>
      {/* Left intact half */}
      <g clipPath={`url(#${uid}-left)`}>
        <rect x={0} y={0} width={w} height={h} rx={12} fill="#1E7F53" stroke="#C8E6D9" strokeWidth={5} />
        <rect x={12} y={12} width={w - 24} height={h - 24} rx={7} fill="#156340" stroke="#7AD1A8" strokeWidth={2.5} />
        <circle cx={w / 2} cy={h / 2} r={40} fill="#0D472E" stroke="#C8E6D9" strokeWidth={2.5} />
        <text x={32} y={40} fill="#E6F7EF" fontSize={26} fontWeight={800} fontFamily="Inter, sans-serif">
          1
        </text>
        <text x={32} y={h - 20} fill="#E6F7EF" fontSize={26} fontWeight={800} fontFamily="Inter, sans-serif">
          1
        </text>
        <text
          x={w / 2}
          y={h / 2 + 16}
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize={44}
          fontWeight={900}
          fontFamily="Inter, sans-serif"
        >
          {label}
        </text>
      </g>
      {/* Right half (optionally ghosts away) */}
      <g clipPath={`url(#${uid}-right)`} opacity={Math.max(0.18, 1 - ghostRight * 0.82)}>
        <rect
          x={0}
          y={0}
          width={w}
          height={h}
          rx={12}
          fill={ghostRight > 0.3 ? "#D32F2F" : "#1E7F53"}
          fillOpacity={ghostRight > 0.3 ? 0.35 : 1}
          stroke={ghostRight > 0.3 ? "#EF5350" : "#C8E6D9"}
          strokeWidth={5}
          strokeDasharray={ghostRight > 0.3 ? "10 7" : undefined}
        />
        <rect x={12} y={12} width={w - 24} height={h - 24} rx={7} fill="#156340" fillOpacity={1 - ghostRight * 0.7} stroke="#7AD1A8" strokeWidth={2.5} />
        <circle cx={w / 2} cy={h / 2} r={40} fill="#0D472E" fillOpacity={1 - ghostRight * 0.65} stroke="#C8E6D9" strokeWidth={2.5} />
        <text x={w - 46} y={40} fill="#E6F7EF" fontSize={26} fontWeight={800} fontFamily="Inter, sans-serif">
          1
        </text>
        <text x={w - 46} y={h - 20} fill="#E6F7EF" fontSize={26} fontWeight={800} fontFamily="Inter, sans-serif">
          1
        </text>
        <text
          x={w / 2}
          y={h / 2 + 16}
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize={44}
          fontWeight={900}
          fontFamily="Inter, sans-serif"
        >
          {label}
        </text>
      </g>
    </g>
  );
};

const SnackBasketSVG: React.FC<{ cx: number; cy: number; scale?: number; dimRightHalf?: number }> = ({
  cx,
  cy,
  scale = 1,
  dimRightHalf = 0,
}) => (
  <g transform={`translate(${cx}, ${cy}) scale(${scale})`}>
    {/* Popcorn bucket */}
    <g transform="translate(-115, -110)">
      <path d="M18 48 L36 165 L124 165 L142 48 Z" fill="#FFFFFF" stroke="#191919" strokeWidth={5} />
      <path d="M44 48 L52 165" stroke="#D32F2F" strokeWidth={16} />
      <path d="M80 48 L80 165" stroke="#D32F2F" strokeWidth={16} />
      <path d="M116 48 L108 165" stroke="#D32F2F" strokeWidth={16} />
      {/* Fluffy popcorn */}
      <circle cx={42} cy={38} r={22} fill="#FFF3C4" stroke="#191919" strokeWidth={4} />
      <circle cx={72} cy={22} r={24} fill="#FFE58F" stroke="#191919" strokeWidth={4} />
      <circle cx={104} cy={28} r={23} fill="#FFF3C4" stroke="#191919" strokeWidth={4} />
      <circle cx={126} cy={44} r={18} fill="#FFE58F" stroke="#191919" strokeWidth={4} />
    </g>
    {/* Soda cup (dims when half vanishes) */}
    <g transform="translate(26, -125)" opacity={Math.max(0.16, 1 - dimRightHalf * 0.84)}>
      <line x1={62} y1={-16} x2={44} y2={38} stroke="#D32F2F" strokeWidth={10} strokeLinecap="round" />
      <path d="M10 38 L24 180 L88 180 L102 38 Z" fill="#00B8D4" stroke="#191919" strokeWidth={5} />
      <rect x={4} y={24} width={104} height={20} rx={8} fill="#FFFFFF" stroke="#191919" strokeWidth={5} />
      <circle cx={56} cy={108} r={22} fill="#FFFFFF" fillOpacity={0.35} />
    </g>
    {/* Basket tray */}
    <path d="M-155 55 L155 55 L132 128 L-132 128 Z" fill="#C98A4B" stroke="#191919" strokeWidth={6} strokeLinejoin="round" />
    <line x1={-144} y1={88} x2={144} y2={88} stroke="#8D5B2A" strokeWidth={5} />
  </g>
);

// S1: Shoebox with crisp $1 bill whose right half ghosts away
export const ShoeboxDollarHero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: SPRING_SNAP, from: 0.9, to: 1 });
  const ghost = interpolate(frame, [260, 355], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const floatY = Math.sin(frame / 18) * 6;

  return (
    <svg viewBox="0 0 900 480" width="100%" height="100%">
      <g transform={`translate(450, 260) scale(${pop}) translate(-450, -260)`}>
        {/* Ambient glow */}
        <ellipse cx={450} cy={355} rx={250} ry={34} fill="#22A06B" fillOpacity={0.18} />
        {/* Shoebox back */}
        <rect x={235} y={195} width={430} height={150} rx={14} fill="#23262A" stroke="#525860" strokeWidth={5} />
        {/* Open lid */}
        <polygon points="235,195 275,112 705,112 665,195" fill="#1B1E22" stroke="#525860" strokeWidth={5} strokeLinejoin="round" />
        {/* Crisp $1 bill floating up slightly */}
        <g transform={`translate(0, ${floatY - ghost * 14})`}>
          <BillSVG x={305} y={136} w={290} h={138} rotate={-4} ghostRight={ghost} />
        </g>
        {/* Cut line on half-vanish */}
        {ghost > 0.15 && (
          <line
            x1={450}
            y1={105}
            x2={450}
            y2={290}
            stroke="#D32F2F"
            strokeWidth={5}
            strokeDasharray="10 8"
            opacity={ghost}
          />
        )}
        {/* Shoebox front */}
        <rect x={225} y={248} width={450} height={108} rx={12} fill="#2C3036" stroke="#7A828C" strokeWidth={5} />
        <rect x={392} y={286} width={116} height={32} rx={10} fill="#17191C" stroke="#7A828C" strokeWidth={3} />
        <text x={450} y={309} textAnchor="middle" fill="#B8B8B8" fontSize={18} fontWeight={700} fontFamily="Inter, sans-serif">
          25 YEARS
        </text>
      </g>
    </svg>
  );
};

// S2: Full movie-snack basket in 2000 tagged $1.00
export const SnackBasketThenHero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: SPRING_SNAP, from: 0.88, to: 1 });
  const badgePop = spring({ frame: Math.max(0, frame - 24), fps, config: SPRING_SNAP, from: 0.6, to: 1 });

  return (
    <svg viewBox="0 0 900 480" width="100%" height="100%">
      <g transform={`translate(450, 265) scale(${enter}) translate(-450, -265)`}>
        <ellipse cx={450} cy={380} rx={240} ry={28} fill="#191919" fillOpacity={0.12} />
        <SnackBasketSVG cx={435} cy={252} scale={1.12} />
        {/* Emerald $1.00 Price Tag */}
        <g transform={`translate(645, 138) rotate(8) scale(${badgePop})`}>
          <circle cx={0} cy={0} r={74} fill="#22A06B" stroke="#191919" strokeWidth={6} />
          <text x={0} y={-8} textAnchor="middle" fill="#E8F8F1" fontSize={22} fontWeight={700} fontFamily="Inter, sans-serif">
            YEAR 2000
          </text>
          <text x={0} y={30} textAnchor="middle" fill="#FFFFFF" fontSize={44} fontWeight={900} fontFamily="Inter, sans-serif">
            $1.00
          </text>
        </g>
      </g>
    </svg>
  );
};

// S3: Lid pops open today — untouched green $1 bill
export const OpenLidTodayHero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const lidOpen = spring({ frame, fps, config: SPRING_SOFT, from: 0, to: 1 });
  const billLift = interpolate(lidOpen, [0, 1], [35, -18]);

  return (
    <svg viewBox="0 0 900 480" width="100%" height="100%">
      <ellipse cx={450} cy={385} rx={250} ry={30} fill="#00E5FF" fillOpacity={0.16} />
      {/* Subtle glowing rings */}
      <circle cx={450} cy={205} r={145 + lidOpen * 30} fill="none" stroke="#00E5FF" strokeOpacity={0.22} strokeWidth={3} strokeDasharray="12 10" />
      {/* Lid flipped open high */}
      <g transform={`translate(450, 220) rotate(${-18 * lidOpen}) translate(-450, -220)`}>
        <polygon points="240,210 280,105 690,105 660,210" fill="#18222B" stroke="#00E5FF" strokeWidth={4} strokeLinejoin="round" />
      </g>
      {/* Crisp untouched bill */}
      <g transform={`translate(0, ${billLift})`}>
        <BillSVG x={295} y={120} w={310} h={146} rotate={2} />
      </g>
      {/* Stamp */}
      <g transform="translate(650, 118) rotate(12)">
        <rect x={-78} y={-28} width={156} height={56} rx={10} fill="#08141A" stroke="#00E5FF" strokeWidth={4} />
        <text x={0} y={10} textAnchor="middle" fill="#00E5FF" fontSize={30} fontWeight={900} fontFamily="Inter, sans-serif">
          2025
        </text>
      </g>
      {/* Box base */}
      <rect x={230} y={265} width={440} height={110} rx={14} fill="#1E242B" stroke="#00E5FF" strokeOpacity={0.65} strokeWidth={5} />
      <text x={450} y={330} textAnchor="middle" fill="#C8F7FF" fontSize={26} fontWeight={800} fontFamily="Inter, sans-serif">
        STILL $1.00
      </text>
    </svg>
  );
};

// S4: Price tag flips $1.00 -> $1.87 on Emerald accent canvas
export const PriceTagFlipHero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const swing = Math.sin(frame / 14) * 3.5;
  const flipProgress = spring({ frame: Math.max(0, frame - 75), fps, config: SPRING_SNAP, from: 0, to: 1 });
  const isNew = flipProgress > 0.5;
  const scaleX = Math.max(0.12, Math.abs(1 - 2 * flipProgress));

  return (
    <svg viewBox="0 0 900 480" width="100%" height="100%">
      {/* Hanging string */}
      <line x1={450} y1={20} x2={450} y2={112} stroke="#C8E6D9" strokeWidth={6} strokeLinecap="round" />
      <circle cx={450} cy={20} r={10} fill="#FFFFFF" />
      {/* Swinging Price Tag */}
      <g transform={`translate(450, 112) rotate(${swing}) scale(${isNew ? scaleX : scaleX}, 1)`}>
        <path
          d="M-190 36 L0 -8 L190 36 L190 295 Q190 322 162 322 L-162 322 Q-190 322 -190 295 Z"
          fill={isNew ? "#FFFFFF" : "#0A4A30"}
          stroke="#FFFFFF"
          strokeWidth={8}
          strokeLinejoin="round"
        />
        <circle cx={0} cy={46} r={18} fill="#085B3A" stroke="#FFFFFF" strokeWidth={4} />
        <text
          x={0}
          y={128}
          textAnchor="middle"
          fill={isNew ? "#525252" : "#C8E6D9"}
          fontSize={30}
          fontWeight={800}
          fontFamily="Inter, sans-serif"
        >
          {isNew ? "SAME BASKET • 2025" : "SAME BASKET • 2000"}
        </text>
        <text
          x={0}
          y={242}
          textAnchor="middle"
          fill={isNew ? "#D32F2F" : "#FFFFFF"}
          fontSize={114}
          fontWeight={900}
          fontFamily="Inter, sans-serif"
        >
          {isNew ? "$1.87" : "$1.00"}
        </text>
      </g>
    </svg>
  );
};

// S5: Basket power bar shrinks to 53¢ with crimson hatched missing half
export const ShrinkingBasketHero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const drain = spring({ frame: Math.max(0, frame - 18), fps, config: SPRING_SOFT, from: 0, to: 1 });
  const barW = 680;
  const fullX = 110;
  const powerPct = interpolate(drain, [0, 1], [1.0, 0.53]);
  const keptW = barW * powerPct;

  return (
    <svg viewBox="0 0 900 480" width="100%" height="100%">
      <defs>
        <pattern id="missingHatch" width="18" height="18" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
          <line x1="0" y1="0" x2="0" y2="18" stroke="#D32F2F" strokeWidth="6" strokeOpacity="0.45" />
        </pattern>
      </defs>
      {/* Top snack basket with right soda dimming */}
      <SnackBasketSVG cx={450} cy={145} scale={0.76} dimRightHalf={drain} />
      {/* Power Bar Frame */}
      <rect x={fullX} y={295} width={barW} height={92} rx={18} fill="url(#missingHatch)" stroke="#D32F2F" strokeWidth={5} strokeDasharray="12 7" />
      <rect x={fullX} y={295} width={keptW} height={92} rx={18} fill="#22A06B" stroke="#191919" strokeWidth={5} />
      {/* Labels inside bar */}
      <text x={fullX + keptW / 2} y={356} textAnchor="middle" fill="#FFFFFF" fontSize={44} fontWeight={900} fontFamily="Inter, sans-serif">
        {`${Math.round(powerPct * 100)}¢`}
      </text>
      {drain > 0.35 && (
        <text x={fullX + keptW + (barW - keptW) / 2} y={352} textAnchor="middle" fill="#B71C1C" fontSize={30} fontWeight={900} fontFamily="Inter, sans-serif" opacity={drain}>
          GONE
        </text>
      )}
      <text x={fullX} y={425} fill="#525252" fontSize={24} fontWeight={700} fontFamily="Inter, sans-serif">
        $0.00
      </text>
      <text x={fullX + barW} y={425} textAnchor="end" fill="#525252" fontSize={24} fontWeight={700} fontFamily="Inter, sans-serif">
        FULL $1.00 (2000)
      </text>
    </svg>
  );
};

// S6: Locked closet + magnifying glass + crossed-out thief
export const NoThiefClosetHero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scanX = Math.sin(frame / 22) * 32;
  const slash = spring({ frame: Math.max(0, frame - 35), fps, config: SPRING_SNAP, from: 0, to: 1 });

  return (
    <svg viewBox="0 0 900 480" width="100%" height="100%">
      {/* Closet doors */}
      <rect x={255} y={62} width={390} height={340} rx={16} fill="#161A20" stroke="#455A64" strokeWidth={6} />
      <line x1={450} y1={62} x2={450} y2={402} stroke="#455A64" strokeWidth={5} />
      {/* Padlock in center */}
      <rect x={412} y={222} width={76} height={66} rx={12} fill="#22A06B" stroke="#FFFFFF" strokeWidth={4} />
      <path d="M428 222 L428 196 Q450 172 472 196 L472 222" fill="none" stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" />
      <circle cx={450} cy={253} r={8} fill="#080808" />
      {/* Magnifying glass sweeping */}
      <g transform={`translate(${450 + scanX}, 235)`}>
        <circle cx={0} cy={0} r={112} fill="#00E5FF" fillOpacity={0.08} stroke="#00E5FF" strokeWidth={10} />
        <line x1={82} y1={82} x2={155} y2={155} stroke="#00E5FF" strokeWidth={18} strokeLinecap="round" />
        {/* Red prohibition slash */}
        <line
          x1={-76}
          y1={76}
          x2={-76 + 152 * slash}
          y2={76 - 152 * slash}
          stroke="#D32F2F"
          strokeWidth={16}
          strokeLinecap="round"
        />
      </g>
      <text x={450} y={448} textAnchor="middle" fill="#B8B8B8" fontSize={26} fontWeight={800} fontFamily="Inter, sans-serif">
        LOCKED • UNTOUCHED
      </text>
    </svg>
  );
};

// S7: 25 rising tiny steps stacking into a steep wall
export const TwentyFiveStepsHero: React.FC = () => {
  const frame = useCurrentFrame();
  const revealed = Math.min(25, Math.floor(interpolate(frame, [0, 500], [3, 25], { extrapolateRight: "clamp" })));
  const startX = 105;
  const baseY = 390;
  const stepW = 27.6;

  return (
    <svg viewBox="0 0 900 480" width="100%" height="100%">
      {/* Baseline */}
      <line x1={90} y1={baseY} x2={810} y2={baseY} stroke="#191919" strokeWidth={5} />
      {/* 25 compounding steps */}
      {Array.from({ length: 25 }).map((_, i) => {
        const idx = i + 1;
        const height = Math.round(52 * Math.pow(1.062, idx));
        const active = idx <= revealed;
        const x = startX + i * stepW;
        return (
          <rect
            key={idx}
            x={x}
            y={baseY - height}
            width={stepW - 4}
            height={height}
            rx={4}
            fill={idx >= 22 ? "#D32F2F" : idx >= 14 ? "#E57373" : "#191919"}
            opacity={active ? 1 : 0.14}
          />
        );
      })}
      {/* Labels */}
      <text x={115} y={428} fill="#525252" fontSize={24} fontWeight={800} fontFamily="Inter, sans-serif">
        YR 1
      </text>
      <text x={785} y={428} textAnchor="end" fill="#D32F2F" fontSize={26} fontWeight={900} fontFamily="Inter, sans-serif">
        YR 25 (+87%)
      </text>
      {/* Arrow highlighting steep climb */}
      <path d="M135 305 Q430 225 765 95" fill="none" stroke="#D32F2F" strokeWidth={7} strokeLinecap="round" strokeDasharray="12 10" />
      <polygon points="782,88 748,86 762,118" fill="#D32F2F" />
    </svg>
  );
};

// S8: Bold INFLATION stamp over crisp $1 bill vs rising price tags
export const InflationSealHero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const stamp = spring({ frame: Math.max(0, frame - 26), fps, config: SPRING_SNAP, from: 1.45, to: 1 });
  const stampOp = interpolate(frame, [20, 32], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <svg viewBox="0 0 900 480" width="100%" height="100%">
      {/* Left intact bill */}
      <BillSVG x={135} y={175} w={270} h={130} rotate={-5} />
      <text x={270} y={360} textAnchor="middle" fill="#C8E6D9" fontSize={26} fontWeight={800} fontFamily="Inter, sans-serif">
        SAME $1 BILL
      </text>
      {/* Right rising price arrows */}
      <g transform="translate(565, 118)">
        <rect x={0} y={108} width={165} height={74} rx={12} fill="#FFFFFF" stroke="#063F28" strokeWidth={5} />
        <text x={82} y={156} textAnchor="middle" fill="#D32F2F" fontSize={40} fontWeight={900} fontFamily="Inter, sans-serif">
          $1.87
        </text>
        <path d="M82 95 L82 18" stroke="#FFFFFF" strokeWidth={12} strokeLinecap="round" />
        <polygon points="82,0 56,36 108,36" fill="#FFFFFF" />
      </g>
      <text x={648} y={360} textAnchor="middle" fill="#C8E6D9" fontSize={26} fontWeight={800} fontFamily="Inter, sans-serif">
        PRICES RISE
      </text>
      {/* Bold slanted rubber stamp */}
      <g transform={`translate(450, 108) rotate(-7) scale(${stamp})`} opacity={stampOp}>
        <rect x={-168} y={-40} width={336} height={80} rx={12} fill="#D32F2F" stroke="#FFFFFF" strokeWidth={6} />
        <text x={0} y={15} textAnchor="middle" fill="#FFFFFF" fontSize={44} fontWeight={900} letterSpacing={4} fontFamily="Inter, sans-serif">
          INFLATION
        </text>
      </g>
    </svg>
  );
};

// S9: Final clean loop seal — SAME $1 vs HALF POWER
export const FinalLoopSealHero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: SPRING_SNAP, from: 0.9, to: 1 });
  const bar = spring({ frame: Math.max(0, frame - 24), fps, config: SPRING_SOFT, from: 1, to: 0.53 });

  return (
    <svg viewBox="0 0 900 480" width="100%" height="100%">
      <g transform={`translate(450, 240) scale(${pop}) translate(-450, -240)`}>
        {/* Outer clean emblem ring */}
        <circle cx={450} cy={235} r={195} fill="none" stroke="#38E1E5" strokeOpacity={0.28} strokeWidth={4} />
        {/* Left badge: SAME $1 */}
        <rect x={145} y={155} width={255} height={150} rx={22} fill="#0F2C21" stroke="#22A06B" strokeWidth={5} />
        <text x={272} y={208} textAnchor="middle" fill="#C8E6D9" fontSize={24} fontWeight={800} fontFamily="Inter, sans-serif">
          ON PAPER
        </text>
        <text x={272} y={272} textAnchor="middle" fill="#FFFFFF" fontSize={62} fontWeight={900} fontFamily="Inter, sans-serif">
          $1.00
        </text>
        {/* Right badge: REAL POWER */}
        <rect x={500} y={155} width={255} height={150} rx={22} fill="#102226" stroke="#38E1E5" strokeWidth={5} />
        <text x={627} y={208} textAnchor="middle" fill="#B2F5F7" fontSize={24} fontWeight={800} fontFamily="Inter, sans-serif">
          REAL POWER
        </text>
        <text x={627} y={272} textAnchor="middle" fill="#38E1E5" fontSize={62} fontWeight={900} fontFamily="Inter, sans-serif">
          {`${Math.round(bar * 100)}¢`}
        </text>
        {/* Center connector */}
        <line x1={408} y1={230} x2={492} y2={230} stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" />
        <polygon points="496,230 472,216 472,244" fill="#FFFFFF" />
      </g>
    </svg>
  );
};
