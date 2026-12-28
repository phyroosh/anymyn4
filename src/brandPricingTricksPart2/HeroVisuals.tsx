import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { BIZ_COLORS } from "./constants";

const easeOutExpo = Easing.out(Easing.exp);
const easeOutCubic = Easing.out(Easing.cubic);

/** Scene 1: Giant striped popcorn bucket towering beside a movie ticket stub */
export const PopcornVsTicketHero: React.FC = () => {
  const frame = useCurrentFrame();
  const bucketBob = Math.sin(frame / 22) * 5;
  const ticketTilt = -8 + Math.sin(frame / 28) * 2;
  const popScale = interpolate(frame, [0, 18], [0.92, 1], {
    extrapolateRight: "clamp",
    easing: easeOutExpo,
  });

  return (
    <svg viewBox="0 0 760 440" width={760} height={440} style={{ overflow: "visible" }}>
      {/* Soft radial glow */}
      <defs>
        <radialGradient id="popGlow" cx="50%" cy="45%" r="50%">
          <stop offset="0%" stopColor={BIZ_COLORS.rose} stopOpacity="0.24" />
          <stop offset="100%" stopColor={BIZ_COLORS.rose} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="290" cy="215" r="200" fill="url(#popGlow)" />

      {/* Giant Striped Popcorn Bucket */}
      <g transform={`translate(285, ${215 + bucketBob}) scale(${popScale})`}>
        {/* Overflowing popcorn cloud */}
        {[
          [-68, -96, 30, "#FEF3C7"],
          [-34, -118, 34, "#FDE68A"],
          [4, -124, 36, "#FFFBEB"],
          [42, -114, 32, "#FDE68A"],
          [72, -92, 28, "#FEF3C7"],
          [-48, -82, 28, "#FCD34D"],
          [-10, -90, 32, "#FEF3C7"],
          [32, -88, 30, "#FFFBEB"],
        ].map(([cx, cy, r, fill], idx) => (
          <circle key={idx} cx={cx as number} cy={cy as number} r={r as number} fill={fill as string} />
        ))}
        {/* Bucket body */}
        <polygon points="-98,-72 98,-72 74,136 -74,136" fill="#FFFFFF" stroke="#1F2937" strokeWidth="4" />
        {/* Burgundy vertical stripes */}
        <polygon points="-76,-72 -44,-72 -34,136 -56,136" fill={BIZ_COLORS.burgundy} />
        <polygon points="-16,-72 16,-72 12,136 -12,136" fill={BIZ_COLORS.burgundy} />
        <polygon points="44,-72 76,-72 56,136 34,136" fill={BIZ_COLORS.burgundy} />
        {/* Center cream pill badge */}
        <rect x="-70" y="10" width="140" height="58" rx="29" fill="#080808" stroke={BIZ_COLORS.goldSoft} strokeWidth="3" />
        <text x="0" y="47" textAnchor="middle" fill={BIZ_COLORS.goldSoft} fontSize="28" fontWeight="800" fontFamily="Inter, sans-serif">
          $12+
        </text>
        {/* Rim lip */}
        <rect x="-106" y="-82" width="212" height="18" rx="9" fill={BIZ_COLORS.rose} />
      </g>

      {/* Modest Movie Ticket Stub */}
      <g transform={`translate(565, ${260 - bucketBob * 0.6}) rotate(${ticketTilt})`}>
        <rect x="-108" y="-62" width="216" height="124" rx="16" fill="#18181B" stroke={BIZ_COLORS.blush} strokeWidth="3" />
        <circle cx="-108" cy="0" r="18" fill="#080808" />
        <circle cx="108" cy="0" r="18" fill="#080808" />
        <line x1="-68" y1="-48" x2="-68" y2="48" stroke={BIZ_COLORS.blush} strokeWidth="2" strokeDasharray="6 6" opacity="0.5" />
        <text x="16" y="-12" textAnchor="middle" fill={BIZ_COLORS.blush} fontSize="22" fontWeight="700" letterSpacing="3" fontFamily="Inter, sans-serif">
          TICKET
        </text>
        <text x="16" y="32" textAnchor="middle" fill="#FFFFFF" fontSize="38" fontWeight="900" fontFamily="Inter, sans-serif">
          $11
        </text>
      </g>
    </svg>
  );
};

/** Scene 2: Tiny golden corn kernel vs towering 10× price bar */
export const CornMarkupHero: React.FC = () => {
  const frame = useCurrentFrame();
  const barProgress = interpolate(frame, [45, 255], [0.16, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutCubic,
  });
  const barH = 260 * barProgress;

  return (
    <svg viewBox="0 0 760 440" width={760} height={440}>
      {/* Baseline floor */}
      <line x1="120" y1="365" x2="640" y2="365" stroke="#18181B" strokeWidth="4" strokeLinecap="round" opacity="0.25" />

      {/* Left: Tiny Kernel Cost */}
      <g transform="translate(245, 365)">
        <rect x="-78" y="-34" width="156" height="34" rx="10" fill="#D97706" />
        {/* Tiny golden kernel icon above bar */}
        <ellipse cx="0" cy="-76" rx="22" ry="28" fill="#F59E0B" transform="rotate(-14 0 -76)" />
        <ellipse cx="-6" cy="-84" rx="8" ry="12" fill="#FEF3C7" opacity="0.7" transform="rotate(-14 -6 -84)" />
        <text x="0" y="-128" textAnchor="middle" fill="#18181B" fontSize="34" fontWeight="900" fontFamily="Inter, sans-serif">
          ~$0.90
        </text>
        <text x="0" y="36" textAnchor="middle" fill="#525252" fontSize="22" fontWeight="700" letterSpacing="2" fontFamily="Inter, sans-serif">
          RAW CORN
        </text>
      </g>

      {/* Right: Towering 10x Retail Bar */}
      <g transform="translate(515, 365)">
        <rect x="-86" y={-barH} width="172" height={barH} rx="18" fill={BIZ_COLORS.burgundy} />
        <rect x="-64" y={-barH + 18} width="128" height="44" rx="22" fill="#FFFFFF" opacity="0.16" />
        <text
          x="0"
          y={-barH - 22}
          textAnchor="middle"
          fill={BIZ_COLORS.burgundy}
          fontSize="42"
          fontWeight="900"
          fontFamily="Inter, sans-serif"
        >
          $9.00
        </text>
        <text x="0" y="36" textAnchor="middle" fill={BIZ_COLORS.burgundy} fontSize="22" fontWeight="800" letterSpacing="2" fontFamily="Inter, sans-serif">
          10× PRICE
        </text>
      </g>
    </svg>
  );
};

/** Scene 3: Two Cash Registers side-by-side */
export const TwoRegistersHero: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 1 + Math.sin(frame / 18) * 0.025;

  const drawRegister = (x: number, label: string, sub: string, accent: string, tagBg: string) => (
    <g transform={`translate(${x}, 225)`}>
      {/* Monitor screen arm */}
      <rect x="-12" y="-128" width="24" height="36" rx="6" fill="#3F3F46" />
      <rect x="-78" y="-168" width="156" height="58" rx="14" fill="#18181B" stroke={accent} strokeWidth="3" />
      <text x="0" y="-131" textAnchor="middle" fill={accent} fontSize="26" fontWeight="900" letterSpacing="2" fontFamily="Inter, sans-serif">
        {label}
      </text>
      {/* Register main body */}
      <rect x="-112" y="-88" width="224" height="170" rx="24" fill="#FFFFFF" opacity="0.96" />
      {/* Top pill */}
      <rect x="-86" y="-60" width="172" height="50" rx="25" fill={tagBg} />
      <text x="0" y="-27" textAnchor="middle" fill="#FFFFFF" fontSize="24" fontWeight="800" letterSpacing="2" fontFamily="Inter, sans-serif">
        {sub}
      </text>
      {/* Keys grid */}
      {[0, 1, 2].map((r) =>
        [0, 1, 2].map((c) => (
          <rect
            key={`${r}-${c}`}
            x={-68 + c * 50}
            y={10 + r * 20}
            width="36"
            height="12"
            rx="4"
            fill={accent}
            opacity="0.35"
          />
        )),
      )}
      {/* Base drawer */}
      <rect x="-126" y="88" width="252" height="44" rx="12" fill="#18181B" />
      <rect x="-32" y="104" width="64" height="10" rx="5" fill={accent} />
    </g>
  );

  return (
    <svg viewBox="0 0 760 440" width={760} height={440} style={{ transform: `scale(${pulse})` }}>
      {drawRegister(205, "REG 1", "TICKETS", BIZ_COLORS.rose, "#18181B")}
      {drawRegister(555, "REG 2", "SNACKS", BIZ_COLORS.goldSoft, BIZ_COLORS.burgundy)}
      {/* Divider dashed line */}
      <line x1="380" y1="60" x2="380" y2="365" stroke="#FFFFFF" strokeWidth="3" strokeDasharray="10 10" opacity="0.45" />
    </svg>
  );
};

/** Scene 4: Register 1 Ticket split sending ~50% away to Hollywood film reel */
export const RegisterHollywoodHero: React.FC = () => {
  const frame = useCurrentFrame();
  const split = interpolate(frame, [100, 210], [0, 0.5], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutExpo,
  });
  const dashOffset = -frame * 2.2;

  return (
    <svg viewBox="0 0 760 440" width={760} height={440}>
      {/* Left: Ticket Dollar */}
      <g transform="translate(205, 220)">
        <rect x="-120" y="-66" width="240" height="132" rx="20" fill="#18181B" stroke={BIZ_COLORS.blush} strokeWidth="3" />
        <text x="0" y="-12" textAnchor="middle" fill={BIZ_COLORS.blush} fontSize="22" fontWeight="700" letterSpacing="2" fontFamily="Inter, sans-serif">
          TICKET $1.00
        </text>
        {/* Split progress bar */}
        <rect x="-92" y="14" width="184" height="30" rx="15" fill="#27272A" />
        <rect x="-92" y="14" width={184 * (1 - split)} height="30" rx="15" fill={BIZ_COLORS.blush} />
        <rect x={-92 + 184 * (1 - split)} y="14" width={184 * split} height="30" rx="15" fill={BIZ_COLORS.rose} />
      </g>

      {/* Arc flying to Hollywood */}
      <path
        d="M 332 195 Q 430 110 518 188"
        fill="none"
        stroke={BIZ_COLORS.rose}
        strokeWidth="6"
        strokeDasharray="12 12"
        strokeDashoffset={dashOffset}
        strokeLinecap="round"
      />
      <rect x="372" y="92" width="128" height="44" rx="22" fill={BIZ_COLORS.burgundy} stroke={BIZ_COLORS.rose} strokeWidth="2.5" />
      <text x="436" y="122" textAnchor="middle" fill="#FFFFFF" fontSize="24" fontWeight="900" fontFamily="Inter, sans-serif">
        ~50%
      </text>

      {/* Right: Film Reel (Hollywood) */}
      <g transform={`translate(585, 220) rotate(${frame * 0.7})`}>
        <circle cx="0" cy="0" r="88" fill="#18181B" stroke={BIZ_COLORS.rose} strokeWidth="5" />
        <circle cx="0" cy="0" r="18" fill={BIZ_COLORS.rose} />
        {[0, 72, 144, 216, 288].map((deg) => (
          <circle
            key={deg}
            cx={Math.cos((deg * Math.PI) / 180) * 50}
            cy={Math.sin((deg * Math.PI) / 180) * 50}
            r="16"
            fill="#080808"
            stroke={BIZ_COLORS.blush}
            strokeWidth="2.5"
          />
        ))}
      </g>
      <text x="585" y="346" textAnchor="middle" fill={BIZ_COLORS.blush} fontSize="22" fontWeight="800" letterSpacing="3" fontFamily="Inter, sans-serif">
        HOLLYWOOD
      </text>
    </svg>
  );
};

/** Scene 5: Opening Weekend studio grab pushing past 50% */
export const OpeningWeekendHero: React.FC = () => {
  const frame = useCurrentFrame();
  const fill = interpolate(frame, [10, 105], [0.48, 0.72], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutCubic,
  });

  return (
    <svg viewBox="0 0 760 440" width={760} height={440}>
      {/* Calendar badge */}
      <g transform="translate(380, 130)">
        <rect x="-135" y="-58" width="270" height="116" rx="22" fill="#FFFFFF" stroke={BIZ_COLORS.burgundy} strokeWidth="4" />
        <rect x="-135" y="-58" width="270" height="38" rx="18" fill={BIZ_COLORS.burgundy} />
        <text x="0" y="-31" textAnchor="middle" fill="#FFFFFF" fontSize="20" fontWeight="800" letterSpacing="3" fontFamily="Inter, sans-serif">
          OPENING WEEKEND
        </text>
        <text x="0" y="32" textAnchor="middle" fill="#18181B" fontSize="42" fontWeight="900" fontFamily="Inter, sans-serif">
          FRI — SUN
        </text>
      </g>

      {/* Studio Share Meter */}
      <g transform="translate(380, 295)">
        <rect x="-250" y="-30" width="500" height="60" rx="30" fill="#D4D4D8" />
        <rect x="-250" y="-30" width={500 * fill} height="60" rx="30" fill={BIZ_COLORS.burgundy} />
        {/* 50% tick line */}
        <line x1="0" y1="-48" x2="0" y2="48" stroke="#18181B" strokeWidth="4" strokeDasharray="6 6" />
        <text x="0" y="-60" textAnchor="middle" fill="#525252" fontSize="20" fontWeight="800" fontFamily="Inter, sans-serif">
          50%
        </text>
        <text x={-250 + 500 * fill - 26} y="9" textAnchor="end" fill="#FFFFFF" fontSize="26" fontWeight="900" fontFamily="Inter, sans-serif">
          {Math.round(fill * 100)}%+
        </text>
      </g>
    </svg>
  );
};

/** Scene 6: Register 2 warm buttered popcorn + giant soda cup */
export const RegisterSnacksHero: React.FC = () => {
  const frame = useCurrentFrame();
  const sway = Math.sin(frame / 20) * 4;

  return (
    <svg viewBox="0 0 760 440" width={760} height={440}>
      {/* Cream halo plate */}
      <rect x="130" y="52" width="500" height="336" rx="44" fill="#FFFFFF" opacity="0.12" stroke={BIZ_COLORS.goldSoft} strokeWidth="2.5" />

      {/* Popcorn bucket */}
      <g transform={`translate(290, ${242 + sway})`}>
        {[
          [-50, -82, 24, "#FEF3C7"],
          [-18, -100, 28, "#FDE68A"],
          [18, -98, 28, "#FFFBEB"],
          [50, -78, 24, "#FDE68A"],
          [0, -74, 28, "#FEF3C7"],
        ].map(([cx, cy, r, fill], idx) => (
          <circle key={idx} cx={cx as number} cy={cy as number} r={r as number} fill={fill as string} />
        ))}
        <polygon points="-76,-64 76,-64 58,96 -58,96" fill="#FFFFFF" />
        <polygon points="-50,-64 -24,-64 -18,96 -36,96" fill={BIZ_COLORS.rose} />
        <polygon points="24,-64 50,-64 36,96 18,96" fill={BIZ_COLORS.rose} />
        <rect x="-82" y="-72" width="164" height="14" rx="7" fill={BIZ_COLORS.goldSoft} />
      </g>

      {/* Giant Soda Cup */}
      <g transform={`translate(495, ${242 - sway})`}>
        {/* Straw */}
        <path d="M 8 -148 L 28 -182 L 58 -182" fill="none" stroke={BIZ_COLORS.goldSoft} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
        {/* Cup body */}
        <polygon points="-58,-86 58,-86 44,96 -44,96" fill="#FFFFFF" />
        <rect x="-46" y="-22" width="92" height="44" rx="10" fill={BIZ_COLORS.burgundy} />
        <text x="0" y="8" textAnchor="middle" fill={BIZ_COLORS.goldSoft} fontSize="22" fontWeight="900" fontFamily="Inter, sans-serif">
          SODA
        </text>
        {/* Lid */}
        <rect x="-66" y="-104" width="132" height="22" rx="11" fill={BIZ_COLORS.goldSoft} />
      </g>
    </svg>
  );
};

/** Scene 7: Live profit-margin slice bar — 20¢ cost vs 80¢ kept inside */
export const EightyCentsHero: React.FC = () => {
  const frame = useCurrentFrame();
  const keepPct = interpolate(frame, [20, 140], [0.25, 0.8], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutExpo,
  });
  const totalW = 540;
  const keepW = totalW * keepPct;

  return (
    <svg viewBox="0 0 760 440" width={760} height={440}>
      {/* Top label pill */}
      <rect x="260" y="76" width="240" height="48" rx="24" fill="#18181B" stroke={BIZ_COLORS.blush} strokeWidth="2.5" />
      <text x="380" y="108" textAnchor="middle" fill={BIZ_COLORS.blush} fontSize="22" fontWeight="800" letterSpacing="2" fontFamily="Inter, sans-serif">
        SNACK $1.00
      </text>

      {/* Main split bar */}
      <g transform="translate(110, 178)">
        <rect x="0" y="0" width={totalW} height="118" rx="28" fill="#27272A" />
        {/* Kept inside theater */}
        <rect x="0" y="0" width={keepW} height="118" rx="28" fill={BIZ_COLORS.rose} />
        <text x={keepW / 2} y="73" textAnchor="middle" fill="#FFFFFF" fontSize="52" fontWeight="900" fontFamily="Inter, sans-serif">
          {Math.round(keepPct * 100)}¢
        </text>
        {/* Cost slice */}
        <text x={keepW + (totalW - keepW) / 2} y="70" textAnchor="middle" fill={BIZ_COLORS.blush} fontSize="30" fontWeight="800" fontFamily="Inter, sans-serif">
          {Math.round((1 - keepPct) * 100)}¢
        </text>
      </g>

      {/* Bottom captions */}
      <text x="275" y="346" textAnchor="middle" fill={BIZ_COLORS.rose} fontSize="24" fontWeight="800" letterSpacing="2" fontFamily="Inter, sans-serif">
        KEPT INSIDE
      </text>
      <text x="585" y="346" textAnchor="middle" fill="#A1A1AA" fontSize="22" fontWeight="700" letterSpacing="2" fontFamily="Inter, sans-serif">
        SUPPLIES
      </text>
    </svg>
  );
};

/** Scene 8: Ticket doorway arrow + three theater overhead cards (RENT, SCREEN, LIGHTS) */
export const PaysTheLightsHero: React.FC = () => {
  const frame = useCurrentFrame();
  const cards = [
    { x: 180, label: "RENT", icon: "⌂", activeFrame: 215 },
    { x: 380, label: "SCREEN", icon: "▭", activeFrame: 280 },
    { x: 580, label: "LIGHTS", icon: "✦", activeFrame: 350 },
  ];

  return (
    <svg viewBox="0 0 760 440" width={760} height={440}>
      {/* Top Doorway Ticket pill */}
      <rect x="200" y="64" width="360" height="72" rx="36" fill="#18181B" />
      <text x="380" y="109" textAnchor="middle" fill="#FFFFFF" fontSize="26" fontWeight="800" letterSpacing="2" fontFamily="Inter, sans-serif">
        TICKET → DOOR
      </text>

      {/* Down connector line */}
      <line x1="380" y1="138" x2="380" y2="188" stroke={BIZ_COLORS.burgundy} strokeWidth="5" strokeLinecap="round" />

      {/* 3 Overhead Cards */}
      {cards.map((c) => {
        const lit = frame >= c.activeFrame;
        return (
          <g key={c.label} transform={`translate(${c.x}, 280)`}>
            <rect
              x="-86"
              y="-80"
              width="172"
              height="160"
              rx="28"
              fill={lit ? BIZ_COLORS.burgundy : "#FFFFFF"}
              stroke={BIZ_COLORS.burgundy}
              strokeWidth="4"
            />
            <text
              x="0"
              y="-6"
              textAnchor="middle"
              fill={lit ? BIZ_COLORS.goldSoft : BIZ_COLORS.burgundy}
              fontSize="52"
              fontWeight="900"
              fontFamily="Inter, sans-serif"
            >
              {c.icon}
            </text>
            <text
              x="0"
              y="50"
              textAnchor="middle"
              fill={lit ? "#FFFFFF" : "#18181B"}
              fontSize="24"
              fontWeight="900"
              letterSpacing="2"
              fontFamily="Inter, sans-serif"
            >
              {c.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

/** Scene 9: Crossed-out Snack Shop vs Cinema emblem */
export const NotSnackShopsHero: React.FC = () => {
  const frame = useCurrentFrame();
  const slashProgress = interpolate(frame, [42, 74], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutExpo,
  });

  return (
    <svg viewBox="0 0 760 440" width={760} height={440}>
      <g transform="translate(380, 220)">
        {/* Awning box */}
        <rect x="-190" y="-110" width="380" height="220" rx="34" fill="#18181B" stroke="#3F3F46" strokeWidth="4" />
        {/* Striped awning top */}
        <rect x="-160" y="-82" width="320" height="44" rx="14" fill={BIZ_COLORS.burgundy} />
        <text x="0" y="28" textAnchor="middle" fill="#FFFFFF" fontSize="38" fontWeight="900" letterSpacing="2" fontFamily="Inter, sans-serif">
          SNACK SHOP
        </text>
        <text x="0" y="70" textAnchor="middle" fill="#A1A1AA" fontSize="22" fontWeight="700" letterSpacing="2" fontFamily="Inter, sans-serif">
          ONLY?
        </text>
        {/* Bold crimson diagonal cross-out */}
        <line
          x1="-155"
          y1="-88"
          x2={-155 + 310 * slashProgress}
          y2={-88 + 176 * slashProgress}
          stroke={BIZ_COLORS.rose}
          strokeWidth="18"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
};

/** Scene 10: Glowing retro cinema marquee bulb loop seal */
export const MarqueeSealHero: React.FC = () => {
  const frame = useCurrentFrame();
  const bulbCount = 16;

  return (
    <svg viewBox="0 0 760 440" width={760} height={440}>
      <g transform="translate(380, 220)">
        {/* Outer glowing marquee frame */}
        <rect x="-250" y="-118" width="500" height="236" rx="44" fill="#080808" stroke={BIZ_COLORS.goldSoft} strokeWidth="6" />
        <rect x="-218" y="-86" width="436" height="172" rx="30" fill={BIZ_COLORS.burgundy} />

        {/* Pulsing perimeter marquee bulbs */}
        {Array.from({ length: bulbCount }).map((_, i) => {
          const angle = (i / bulbCount) * Math.PI * 2;
          const bx = Math.cos(angle) * 234;
          const by = Math.sin(angle) * 102;
          const glow = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(frame / 7 - i * 0.7));
          return (
            <circle
              key={i}
              cx={bx}
              cy={by}
              r={8 + glow * 3}
              fill={BIZ_COLORS.goldSoft}
              opacity={glow}
            />
          );
        })}

        {/* Inner seal copy */}
        <text x="0" y="-14" textAnchor="middle" fill={BIZ_COLORS.goldSoft} fontSize="24" fontWeight="800" letterSpacing="4" fontFamily="Inter, sans-serif">
          SHOWTIME + POPCORN
        </text>
        <text x="0" y="42" textAnchor="middle" fill="#FFFFFF" fontSize="54" fontWeight="900" letterSpacing="4" fontFamily="Inter, sans-serif">
          DOORS OPEN
        </text>
      </g>
    </svg>
  );
};
