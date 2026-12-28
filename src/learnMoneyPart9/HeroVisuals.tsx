import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { FINANCE_ACCENT } from "./constants";

const easeOutCubic = Easing.out(Easing.cubic);
const easeInOutCubic = Easing.inOut(Easing.cubic);

export const TicketHookHero: React.FC = () => {
  const frame = useCurrentFrame();
  const s = interpolate(frame, [0, 50], [0.88, 1], { extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="680" height="360" viewBox="0 0 680 360" style={{ transform: `scale(${s})` }}>
        {/* $1 USD pill */}
        <rect x="240" y="34" width="200" height="72" rx="36" fill={FINANCE_ACCENT.emerald} />
        <text x="340" y="82" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="36" fontWeight="900">$1 USD</text>
        <path d="M296 112 L190 176 M384 112 L490 176" stroke="#C8E6D9" strokeWidth="6" strokeDasharray="10 8" strokeLinecap="round" />
        {/* Left Ticket */}
        <rect x="74" y="182" width="232" height="132" rx="22" fill="#121A16" stroke={FINANCE_ACCENT.emerald} strokeWidth="5" />
        <text x="190" y="246" textAnchor="middle" fill={FINANCE_ACCENT.emerald} fontFamily="Inter, sans-serif" fontSize="56" fontWeight="900">100</text>
        <text x="190" y="286" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="800">TICKETS</text>
        {/* Right Coin */}
        <rect x="374" y="182" width="232" height="132" rx="22" fill="#121A16" stroke={FINANCE_ACCENT.mintSoft} strokeWidth="5" />
        <text x="490" y="246" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="56" fontWeight="900">0.8</text>
        <text x="490" y="286" textAnchor="middle" fill={FINANCE_ACCENT.mintSoft} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="800">COIN</text>
      </svg>
    </div>
  );
};

export const CarnivalWorldHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="680" height="360" viewBox="0 0 680 360">
      {/* Booth A */}
      <g transform="translate(68, 72)">
        <polygon points="0,78 118,0 236,78" fill={FINANCE_ACCENT.emeraldDeep} />
        <rect x="20" y="78" width="196" height="162" rx="14" fill="#FFFFFF" stroke={FINANCE_ACCENT.emeraldDeep} strokeWidth="6" />
        <rect x="52" y="110" width="132" height="68" rx="10" fill="#E6F4EE" stroke={FINANCE_ACCENT.emeraldDeep} strokeWidth="3" />
        <text x="118" y="153" textAnchor="middle" fill={FINANCE_ACCENT.emeraldDeep} fontFamily="Inter, sans-serif" fontSize="26" fontWeight="900">PARK A</text>
        <text x="118" y="216" textAnchor="middle" fill="#525252" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="800">100 / $1</text>
      </g>
      {/* Booth B */}
      <g transform="translate(376, 72)">
        <polygon points="0,78 118,0 236,78" fill="#1F2937" />
        <rect x="20" y="78" width="196" height="162" rx="14" fill="#FFFFFF" stroke="#1F2937" strokeWidth="6" />
        <rect x="52" y="110" width="132" height="68" rx="10" fill="#F3F4F6" stroke="#1F2937" strokeWidth="3" />
        <text x="118" y="153" textAnchor="middle" fill="#1F2937" fontFamily="Inter, sans-serif" fontSize="26" fontWeight="900">PARK B</text>
        <text x="118" y="216" textAnchor="middle" fill="#525252" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="800">0.8 / $1</text>
      </g>
    </svg>
  </div>
);

export const BoothSwapHero: React.FC = () => {
  const frame = useCurrentFrame();
  const isSecond = frame > 172;
  const xSlide = interpolate(frame, [160, 195], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeInOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="640" height="360" viewBox="0 0 640 360">
        <rect x="84" y="66" width="472" height="228" rx="30" fill="#042F1E" stroke={FINANCE_ACCENT.mintSoft} strokeWidth="6" />
        <text x="320" y="128" textAnchor="middle" fill={FINANCE_ACCENT.mintSoft} fontFamily="Inter, sans-serif" fontSize="24" fontWeight="800" letterSpacing="3">SWAP BOOTH</text>
        <text x="176" y="220" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="58" fontWeight="900">$1</text>
        <text x="274" y="216" textAnchor="middle" fill={FINANCE_ACCENT.mintSoft} fontFamily="Inter, sans-serif" fontSize="48" fontWeight="900">→</text>
        <g transform={`translate(${interpolate(xSlide, [0, 1], [0, 0])}, 0)`}>
          <rect x="326" y="156" width="186" height="88" rx="20" fill="#FFFFFF" />
          <text x="419" y="214" textAnchor="middle" fill={FINANCE_ACCENT.emeraldDeep} fontFamily="Inter, sans-serif" fontSize="46" fontWeight="900">
            {isSecond ? "0.8" : "100"}
          </text>
        </g>
        <text x="419" y="272" textAnchor="middle" fill={FINANCE_ACCENT.mintSoft} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="800">
          {isSecond ? "GOLD COIN" : "BLUE TICKETS"}
        </text>
      </svg>
    </div>
  );
};

export const CheaperNopeHero: React.FC = () => {
  const frame = useCurrentFrame();
  const stamp = interpolate(frame, [104, 120], [2.1, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutCubic });
  const op = interpolate(frame, [102, 112], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="600" height="340" viewBox="0 0 600 340">
        <rect x="86" y="68" width="428" height="204" rx="28" fill="#FFFFFF" stroke="#262626" strokeWidth="6" />
        <text x="300" y="166" textAnchor="middle" fill="#191919" fontFamily="Inter, sans-serif" fontSize="48" fontWeight="900">CHEAPER?</text>
        <text x="300" y="210" textAnchor="middle" fill="#666666" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="700">100 vs 0.8</text>
        <g transform={`translate(300, 170) rotate(-10) scale(${stamp})`} opacity={op}>
          <rect x="-148" y="-52" width="296" height="104" rx="18" fill="none" stroke={FINANCE_ACCENT.crimson} strokeWidth="11" />
          <text x="0" y="22" textAnchor="middle" fill={FINANCE_ACCENT.crimson} fontFamily="Inter, sans-serif" fontSize="64" fontWeight="900" letterSpacing="4">NOPE</text>
        </g>
      </svg>
    </div>
  );
};

export const SameSodaTestHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="680" height="360" viewBox="0 0 680 360">
      {/* Left Soda Can */}
      <g transform="translate(116, 62)">
        <rect x="20" y="0" width="124" height="190" rx="24" fill="#121A16" stroke={FINANCE_ACCENT.emerald} strokeWidth="6" />
        <rect x="34" y="10" width="96" height="16" rx="8" fill={FINANCE_ACCENT.mintSoft} />
        <text x="82" y="114" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900">SODA</text>
        <rect x="0" y="206" width="164" height="48" rx="24" fill={FINANCE_ACCENT.emerald} />
        <text x="82" y="238" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900">100 TIX</text>
      </g>
      <text x="340" y="182" textAnchor="middle" fill={FINANCE_ACCENT.mintSoft} fontFamily="Inter, sans-serif" fontSize="64" fontWeight="900">=</text>
      {/* Right Soda Can */}
      <g transform="translate(400, 62)">
        <rect x="20" y="0" width="124" height="190" rx="24" fill="#121A16" stroke={FINANCE_ACCENT.mintSoft} strokeWidth="6" />
        <rect x="34" y="10" width="96" height="16" rx="8" fill={FINANCE_ACCENT.mintSoft} />
        <text x="82" y="114" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900">SODA</text>
        <rect x="0" y="206" width="164" height="48" rx="24" fill="#FFFFFF" />
        <text x="82" y="238" textAnchor="middle" fill={FINANCE_ACCENT.emeraldDeep} fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900">0.8 COIN</text>
      </g>
    </svg>
  </div>
);

export const SliceSizeRuleHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="680" height="360" viewBox="0 0 680 360">
      {/* Same width bar, sliced into many tiny pieces vs big piece */}
      <text x="340" y="64" textAnchor="middle" fill={FINANCE_ACCENT.emeraldDeep} fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900" letterSpacing="2">SAME WHOLE VALUE ($1)</text>
      {/* Top: many slices */}
      <rect x="84" y="96" width="512" height="72" rx="14" fill="#E6F4EE" stroke={FINANCE_ACCENT.emeraldDeep} strokeWidth="5" />
      {[1,2,3,4,5,6,7,8,9].map((i) => (
        <line key={i} x1={84 + i * 51.2} y1="96" x2={84 + i * 51.2} y2="168" stroke={FINANCE_ACCENT.emeraldDeep} strokeWidth="3" />
      ))}
      <text x="340" y="202" textAnchor="middle" fill="#525252" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="800">TINY SLICES (100 TICKETS)</text>
      {/* Bottom: 1 big piece */}
      <rect x="84" y="230" width="512" height="72" rx="14" fill={FINANCE_ACCENT.emeraldDeep} />
      <text x="340" y="276" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="28" fontWeight="900">BIG SLICE (0.8 COIN)</text>
    </svg>
  </div>
);

export const DemandEngineHero: React.FC = () => {
  const frame = useCurrentFrame();
  // Swing right during "crowds rush in -> jumps", swing left during "fewer crowds -> drops"
  const angle = frame < 395
    ? interpolate(frame, [180, 330], [-20, 58], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeInOutCubic })
    : interpolate(frame, [405, 495], [58, -56], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeInOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="640" height="360" viewBox="0 0 640 360">
        {/* Semicircle gauge */}
        <path d="M120 264 A200 200 0 0 1 520 264" fill="none" stroke={FINANCE_ACCENT.mintSoft} strokeOpacity="0.35" strokeWidth="26" strokeLinecap="round" />
        <path d="M320 64 A200 200 0 0 1 520 264" fill="none" stroke="#FFFFFF" strokeWidth="26" strokeLinecap="round" />
        {/* Labels */}
        <text x="120" y="316" textAnchor="middle" fill={FINANCE_ACCENT.mintSoft} fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900">DROP</text>
        <text x="520" y="316" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900">JUMP</text>
        {/* Needle */}
        <g transform={`translate(320, 264) rotate(${angle})`}>
          <line x1="0" y1="0" x2="0" y2="-156" stroke="#FFFFFF" strokeWidth="12" strokeLinecap="round" />
          <circle cx="0" cy="0" r="26" fill={FINANCE_ACCENT.mintSoft} stroke="#042F1E" strokeWidth="6" />
        </g>
        <text x="320" y="328" textAnchor="middle" fill={FINANCE_ACCENT.mintSoft} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="800">DEMAND DIAL</text>
      </svg>
    </div>
  );
};

export const PizzaCheckSealHero: React.FC = () => {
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
        {/* Clean pizza slice */}
        <polygon points="280,104 222,226 338,226" fill={FINANCE_ACCENT.emerald} stroke="#FFFFFF" strokeWidth="4" strokeLinejoin="round" />
        <path d="M222 226 Q280 250 338 226" fill="none" stroke="#FFFFFF" strokeWidth="10" strokeLinecap="round" />
        <circle cx="268" cy="182" r="9" fill="#085B3A" />
        <circle cx="298" cy="202" r="9" fill="#085B3A" />
        <circle cx="284" cy="152" r="7" fill="#085B3A" />
      </svg>
    </div>
  );
};
