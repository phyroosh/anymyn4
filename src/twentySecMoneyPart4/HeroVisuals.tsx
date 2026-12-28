import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { FINANCE_ACCENT } from "./constants";

const easeOutCubic = Easing.out(Easing.cubic);
const easeInOutCubic = Easing.inOut(Easing.cubic);

export const DividendHookHero: React.FC = () => {
  const frame = useCurrentFrame();
  const drop = interpolate(frame, [105, 165], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutCubic });
  const coinY = interpolate(drop, [0, 1], [148, 250]);
  const priceText = drop > 0.55 ? "$98" : "$100";
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="640" height="360" viewBox="0 0 640 360">
        {/* Share Ticket */}
        <rect x="120" y="42" width="400" height="172" rx="28" fill="#121A16" stroke={FINANCE_ACCENT.emerald} strokeWidth="6" />
        <text x="164" y="98" fill={FINANCE_ACCENT.mintSoft} fontFamily="Inter, sans-serif" fontSize="26" fontWeight="800" letterSpacing="3">1 SHARE</text>
        <text x="164" y="170" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="78" fontWeight="900">{priceText}</text>
        {/* Falling $2 coin */}
        <g transform={`translate(432, ${coinY})`}>
          <circle cx="0" cy="0" r="42" fill={FINANCE_ACCENT.emerald} stroke="#FFFFFF" strokeWidth="5" />
          <text x="0" y="13" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900">$2</text>
        </g>
        <rect x="352" y="302" width="160" height="44" rx="22" fill="#121A16" stroke={FINANCE_ACCENT.emerald} strokeWidth="3" opacity={0.35 + 0.65 * drop} />
        <text x="432" y="332" textAnchor="middle" fill={FINANCE_ACCENT.mintSoft} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">DIVIDEND</text>
      </svg>
    </div>
  );
};

export const FreeCashNopeHero: React.FC = () => {
  const frame = useCurrentFrame();
  const stampScale = interpolate(frame, [130, 146], [2.1, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutCubic });
  const stampOp = interpolate(frame, [128, 138], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="640" height="360" viewBox="0 0 640 360">
        {/* Paper bill card */}
        <rect x="96" y="76" width="448" height="208" rx="26" fill="#FFFFFF" stroke="#262626" strokeWidth="6" />
        <rect x="120" y="100" width="400" height="160" rx="16" fill="none" stroke="#D4D4D4" strokeWidth="3" strokeDasharray="10 8" />
        <text x="320" y="176" textAnchor="middle" fill="#191919" fontFamily="Inter, sans-serif" fontSize="48" fontWeight="900">FREE $2?</text>
        <text x="320" y="220" textAnchor="middle" fill="#666666" fontFamily="Inter, sans-serif" fontSize="24" fontWeight="700">MAGIC BONUS</text>
        {/* Crimson stamp */}
        <g transform={`translate(320, 180) rotate(-11) scale(${stampScale})`} opacity={stampOp}>
          <rect x="-152" y="-54" width="304" height="108" rx="18" fill="none" stroke={FINANCE_ACCENT.crimson} strokeWidth="11" />
          <text x="0" y="22" textAnchor="middle" fill={FINANCE_ACCENT.crimson} fontFamily="Inter, sans-serif" fontSize="66" fontWeight="900" letterSpacing="4">NOPE</text>
        </g>
      </svg>
    </div>
  );
};

export const CompanyVaultHero: React.FC = () => {
  const frame = useCurrentFrame();
  const wheelRot = interpolate(frame, [0, 300], [0, 110], { extrapolateRight: "clamp" });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="620" height="360" viewBox="0 0 620 360">
        {/* Vault outer frame */}
        <rect x="126" y="42" width="368" height="276" rx="34" fill="#042F1E" stroke={FINANCE_ACCENT.mintSoft} strokeWidth="7" />
        <rect x="158" y="74" width="304" height="212" rx="22" fill="#0B6D46" stroke={FINANCE_ACCENT.mintSoft} strokeWidth="3" />
        {/* Hinges */}
        <rect x="112" y="96" width="24" height="46" rx="8" fill={FINANCE_ACCENT.mintSoft} />
        <rect x="112" y="218" width="24" height="46" rx="8" fill={FINANCE_ACCENT.mintSoft} />
        {/* Cash stacks inside */}
        <g transform="translate(194, 126)">
          <rect x="0" y="48" width="120" height="34" rx="8" fill={FINANCE_ACCENT.mintSoft} />
          <rect x="0" y="26" width="120" height="34" rx="8" fill="#E6F4EE" stroke={FINANCE_ACCENT.emeraldDeep} strokeWidth="2.5" />
          <rect x="0" y="4" width="120" height="34" rx="8" fill="#FFFFFF" stroke={FINANCE_ACCENT.emeraldDeep} strokeWidth="2.5" />
          <text x="60" y="29" textAnchor="middle" fill={FINANCE_ACCENT.emeraldDeep} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">CASH</text>
        </g>
        {/* Vault wheel */}
        <g transform={`translate(394, 180) rotate(${wheelRot})`}>
          <circle cx="0" cy="0" r="46" fill="none" stroke="#FFFFFF" strokeWidth="9" />
          <line x1="-46" y1="0" x2="46" y2="0" stroke="#FFFFFF" strokeWidth="7" />
          <line x1="0" y1="-46" x2="0" y2="46" stroke="#FFFFFF" strokeWidth="7" />
          <circle cx="0" cy="0" r="14" fill={FINANCE_ACCENT.mintSoft} />
        </g>
        {/* Label badge */}
        <rect x="218" y="278" width="184" height="48" rx="24" fill="#FFFFFF" />
        <text x="310" y="310" textAnchor="middle" fill={FINANCE_ACCENT.emeraldDeep} fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900">$100 SHARE</text>
      </svg>
    </div>
  );
};

export const PayoutSlideHero: React.FC = () => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [16, 155], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeInOutCubic });
  const billX = interpolate(t, [0, 1], [276, 404]);
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="680" height="360" viewBox="0 0 680 360">
        {/* Track arrow */}
        <line x1="224" y1="180" x2="456" y2="180" stroke="#C8E6D9" strokeWidth="14" strokeLinecap="round" strokeDasharray="16 14" />
        {/* Vault Left */}
        <rect x="44" y="88" width="176" height="184" rx="24" fill={FINANCE_ACCENT.emeraldDeep} />
        <circle cx="132" cy="180" r="48" fill="none" stroke="#FFFFFF" strokeWidth="7" />
        <text x="132" y="188" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">VAULT</text>
        {/* Pocket Right */}
        <path d="M460 116 H636 V228 C636 266 592 292 548 292 C504 292 460 266 460 228 Z" fill="#1F2937" stroke={FINANCE_ACCENT.emeraldDeep} strokeWidth="6" />
        <path d="M478 138 H618 V224 C618 252 582 272 548 272 C514 272 478 252 478 224 Z" fill="none" stroke={FINANCE_ACCENT.mintSoft} strokeWidth="3.5" strokeDasharray="10 8" />
        <text x="548" y="218" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">POCKET</text>
        {/* Sliding $2 bill — rides cleanly in the gap between Vault & Pocket */}
        <g transform={`translate(${billX}, 180)`}>
          <rect x="-48" y="-32" width="96" height="64" rx="12" fill={FINANCE_ACCENT.emerald} stroke="#FFFFFF" strokeWidth="4" />
          <text x="0" y="12" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900">$2</text>
        </g>
      </svg>
    </div>
  );
};

export const PriceDropsHero: React.FC = () => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [20, 185], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutCubic });
  const price = p < 0.72 ? "$100" : "$98";
  const barW = interpolate(p, [0, 1], [440, 392]);
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="640" height="360" viewBox="0 0 640 360">
        <rect x="76" y="54" width="488" height="252" rx="30" fill="#171111" stroke={FINANCE_ACCENT.crimson} strokeWidth="5" />
        <text x="116" y="114" fill="#B8B8B8" fontFamily="Inter, sans-serif" fontSize="24" fontWeight="800" letterSpacing="2">SHARE PRICE</text>
        <text x="116" y="196" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="86" fontWeight="900">{price}</text>
        <path d="M454 128 L516 196 M516 196 L474 196 M516 196 L516 154" stroke={FINANCE_ACCENT.crimson} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="100" y="232" width="440" height="32" rx="16" fill="#2A1C1C" />
        <rect x="100" y="232" width={barW} height="32" rx="16" fill={FINANCE_ACCENT.crimson} />
        <text x="530" y="294" textAnchor="end" fill="#FCA5A5" fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900">- $2.00</text>
      </svg>
    </div>
  );
};

export const StillHundredHero: React.FC = () => {
  const frame = useCurrentFrame();
  const s = interpolate(frame, [0, 50], [0.85, 1], { extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="680" height="360" viewBox="0 0 680 360" style={{ transform: `scale(${s})` }}>
        {/* Total pill */}
        <rect x="190" y="42" width="300" height="70" rx="35" fill={FINANCE_ACCENT.emeraldDeep} />
        <text x="340" y="88" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="36" fontWeight="900">TOTAL: $100</text>
        {/* $98 Stock + $2 Cash */}
        <rect x="64" y="156" width="392" height="118" rx="22" fill="#FFFFFF" stroke={FINANCE_ACCENT.emeraldDeep} strokeWidth="6" />
        <text x="260" y="212" textAnchor="middle" fill="#191919" fontFamily="Inter, sans-serif" fontSize="52" fontWeight="900">$98</text>
        <text x="260" y="250" textAnchor="middle" fill="#525252" fontFamily="Inter, sans-serif" fontSize="24" fontWeight="800">STOCK</text>

        <text x="482" y="230" textAnchor="middle" fill={FINANCE_ACCENT.emeraldDeep} fontFamily="Inter, sans-serif" fontSize="52" fontWeight="900">+</text>

        <rect x="508" y="156" width="112" height="118" rx="22" fill={FINANCE_ACCENT.emerald} />
        <text x="564" y="212" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="42" fontWeight="900">$2</text>
        <text x="564" y="250" textAnchor="middle" fill="#E6F4EE" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="800">CASH</text>
        <text x="340" y="324" textAnchor="middle" fill={FINANCE_ACCENT.emeraldDeep} fontFamily="Inter, sans-serif" fontSize="26" fontWeight="900">NET GAIN = $0</text>
      </svg>
    </div>
  );
};

export const PocketSwapSealHero: React.FC = () => {
  const frame = useCurrentFrame();
  const arcT = interpolate(frame, [20, 170], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeInOutCubic });
  const x = interpolate(arcT, [0, 1], [176, 464]);
  const y = 128 - Math.sin(arcT * Math.PI) * 86;
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="640" height="360" viewBox="0 0 640 360">
        {/* Arc guide */}
        <path d="M176 128 Q320 -40 464 128" fill="none" stroke={FINANCE_ACCENT.emerald} strokeWidth="6" strokeDasharray="12 10" strokeOpacity="0.6" />
        {/* Left Pocket */}
        <path d="M84 176 H268 V264 C268 298 224 322 176 322 C128 322 84 298 84 264 Z" fill="#141E19" stroke={FINANCE_ACCENT.mintSoft} strokeWidth="5" />
        <text x="176" y="252" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900">LEFT</text>
        <text x="176" y="284" textAnchor="middle" fill={FINANCE_ACCENT.mintSoft} fontFamily="Inter, sans-serif" fontSize="18" fontWeight="800">VAULT</text>
        {/* Right Pocket */}
        <path d="M372 176 H556 V264 C556 298 512 322 464 322 C416 322 372 298 372 264 Z" fill="#085B3A" stroke={FINANCE_ACCENT.emerald} strokeWidth="5" />
        <text x="464" y="252" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900">RIGHT</text>
        <text x="464" y="284" textAnchor="middle" fill={FINANCE_ACCENT.mintSoft} fontFamily="Inter, sans-serif" fontSize="18" fontWeight="800">WALLET</text>
        {/* Arcing $2 coin cleanly above pocket rims */}
        <g transform={`translate(${x}, ${y})`}>
          <circle cx="0" cy="0" r="36" fill={FINANCE_ACCENT.emerald} stroke="#FFFFFF" strokeWidth="5" />
          <text x="0" y="12" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="30" fontWeight="900">$2</text>
        </g>
      </svg>
    </div>
  );
};
