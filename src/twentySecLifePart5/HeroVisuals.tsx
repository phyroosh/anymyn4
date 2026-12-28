import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { LIFE_ACCENT } from "./constants";

const easeOutCubic = Easing.out(Easing.cubic);

export const HookMagnetHero: React.FC = () => {
  const frame = useCurrentFrame();
  const pull = interpolate(frame, [0, 140], [0, 56], { extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="640" height="360" viewBox="0 0 640 360">
        {/* U-shaped magnet on left */}
        <path d="M120 96 H204 C256 96 292 132 292 180 C292 228 256 264 204 264 H120" fill="none" stroke={LIFE_ACCENT.sky} strokeWidth="44" strokeLinecap="butt" />
        <rect x="96" y="74" width="44" height="44" rx="6" fill="#FFFFFF" />
        <rect x="96" y="242" width="44" height="44" rx="6" fill="#FFFFFF" />
        {/* Field lines */}
        <path d="M316 142 C340 164 340 196 316 218" fill="none" stroke={LIFE_ACCENT.paleSky} strokeOpacity="0.65" strokeWidth="5" strokeLinecap="round" strokeDasharray="8 8" />
        <path d="M342 120 C376 154 376 206 342 240" fill="none" stroke={LIFE_ACCENT.paleSky} strokeOpacity="0.35" strokeWidth="4" strokeLinecap="round" strokeDasharray="8 10" />
        {/* Price tag pulled left */}
        <g transform={`translate(${450 - pull}, 180)`}>
          <path d="M-86 -54 L52 -54 L94 0 L52 54 L-86 54 Z" fill="#132A40" stroke={LIFE_ACCENT.sky} strokeWidth="6" />
          <circle cx="58" cy="0" r="10" fill={LIFE_ACCENT.sky} />
          <text x="-10" y="16" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="50" fontWeight="900">1st #</text>
        </g>
      </svg>
    </div>
  );
};

export const WheelLowHero: React.FC = () => {
  const frame = useCurrentFrame();
  const rot = interpolate(frame, [0, 70], [-220, 0], { extrapolateRight: "clamp", easing: easeOutCubic });
  const barH = interpolate(frame, [50, 130], [18, 92], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="640" height="360" viewBox="0 0 640 360">
        {/* Spinner wheel */}
        <g transform={`translate(210,185) rotate(${rot})`}>
          <circle cx="0" cy="0" r="120" fill="#E0F2FE" stroke={LIFE_ACCENT.sapphire} strokeWidth="8" />
          <line x1="-120" y1="0" x2="120" y2="0" stroke={LIFE_ACCENT.sapphire} strokeOpacity="0.3" strokeWidth="4" />
          <line x1="0" y1="-120" x2="0" y2="120" stroke={LIFE_ACCENT.sapphire} strokeOpacity="0.3" strokeWidth="4" />
          <circle cx="0" cy="0" r="54" fill={LIFE_ACCENT.sapphire} />
          <text x="0" y="18" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="52" fontWeight="900">10</text>
        </g>
        {/* Top pointer */}
        <polygon points="210,44 192,76 228,76" fill={LIFE_ACCENT.sapphire} />
        {/* Low guess bar */}
        <rect x="408" y="88" width="128" height="218" rx="18" fill="#E0F2FE" stroke={LIFE_ACCENT.sapphire} strokeWidth="4" />
        <rect x="424" y={292 - barH} width="96" height={barH} rx="12" fill={LIFE_ACCENT.sapphire} />
        <text x="472" y="128" textAnchor="middle" fill={LIFE_ACCENT.sapphire} fontFamily="Inter, sans-serif" fontSize="28" fontWeight="900">LOW</text>
        <text x="472" y="338" textAnchor="middle" fill={LIFE_ACCENT.sapphire} fontFamily="Inter, sans-serif" fontSize="24" fontWeight="800">25%</text>
      </svg>
    </div>
  );
};

export const WheelHighHero: React.FC = () => {
  const frame = useCurrentFrame();
  const hHigh = interpolate(frame, [20, 140], [92, 184], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="640" height="360" viewBox="0 0 640 360">
        {/* Comparison baseline */}
        <line x1="90" y1="286" x2="550" y2="286" stroke={LIFE_ACCENT.paleSky} strokeOpacity="0.6" strokeWidth="5" strokeLinecap="round" />
        {/* Bar 1: wheel 10 -> 25% */}
        <rect x="148" y={286 - 96} width="126" height="96" rx="16" fill={LIFE_ACCENT.paleSky} fillOpacity="0.45" />
        <text x="211" y="172" textAnchor="middle" fill={LIFE_ACCENT.paleSky} fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900">25%</text>
        <text x="211" y="326" textAnchor="middle" fill={LIFE_ACCENT.paleSky} fontFamily="Inter, sans-serif" fontSize="24" fontWeight="800">WHEEL 10</text>
        {/* Arrow jump */}
        <path d="M294 210 Q328 118 354 118" fill="none" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" strokeDasharray="10 8" />
        {/* Bar 2: wheel 65 -> 45% */}
        <rect x="366" y={286 - hHigh} width="126" height={hHigh} rx="16" fill="#FFFFFF" />
        <text x="429" y={266 - hHigh} textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="40" fontWeight="900">45%</text>
        <text x="429" y="326" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="24" fontWeight="800">WHEEL 65</text>
      </svg>
    </div>
  );
};

export const AnchorDropHero: React.FC = () => {
  const frame = useCurrentFrame();
  const dropY = interpolate(frame, [0, 62], [-90, 0], { extrapolateRight: "clamp", easing: Easing.out(Easing.bounce) });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="370" viewBox="0 0 560 370">
        {/* Base wallet card */}
        <rect x="130" y="250" width="300" height="84" rx="20" fill="#132A40" stroke={LIFE_ACCENT.sky} strokeWidth="5" />
        <text x="280" y="302" textAnchor="middle" fill={LIFE_ACCENT.paleSky} fontFamily="Inter, sans-serif" fontSize="28" fontWeight="900" letterSpacing="2">YOUR WALLET</text>
        {/* Dropping Anchor */}
        <g transform={`translate(280, ${142 + dropY})`}>
          <circle cx="0" cy="-76" r="22" fill="none" stroke={LIFE_ACCENT.sky} strokeWidth="10" />
          <line x1="0" y1="-54" x2="0" y2="86" stroke={LIFE_ACCENT.sky} strokeWidth="14" strokeLinecap="round" />
          <line x1="-54" y1="-20" x2="54" y2="-20" stroke={LIFE_ACCENT.sky} strokeWidth="12" strokeLinecap="round" />
          <path d="M-86 38 C-86 92 -42 104 0 104 C42 104 86 92 86 38" fill="none" stroke={LIFE_ACCENT.sky} strokeWidth="14" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
};

export const JacketTagHero: React.FC = () => {
  const frame = useCurrentFrame();
  const showSale = frame >= 125;
  const strike = interpolate(frame, [132, 160], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="640" height="360" viewBox="0 0 640 360">
        {/* Stylized jacket */}
        <path d="M168 78 L224 58 L272 58 L328 78 L368 158 L326 178 L306 132 L306 286 L190 286 L190 132 L170 178 L128 158 Z" fill={LIFE_ACCENT.sapphire} stroke={LIFE_ACCENT.sapphire} strokeWidth="6" strokeLinejoin="round" />
        <line x1="248" y1="62" x2="248" y2="286" stroke="#BAE6FD" strokeWidth="5" strokeDasharray="8 8" />
        {/* Price tag stack */}
        <rect x="380" y="92" width="196" height="84" rx="18" fill="#E0F2FE" stroke={LIFE_ACCENT.sapphire} strokeWidth="5" />
        <text x="478" y="148" textAnchor="middle" fill={LIFE_ACCENT.sapphire} fontFamily="Inter, sans-serif" fontSize="48" fontWeight="900">$200</text>
        {strike > 0 && (
          <line x1="402" y1="134" x2={402 + 152 * strike} y2="134" stroke={LIFE_ACCENT.sapphire} strokeWidth="9" strokeLinecap="round" />
        )}
        {showSale && (
          <g>
            <rect x="380" y="202" width="196" height="90" rx="20" fill={LIFE_ACCENT.sapphire} />
            <text x="478" y="262" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="54" fontWeight="900">$100</text>
          </g>
        )}
      </svg>
    </div>
  );
};

export const WorthEightyHero: React.FC = () => {
  const frame = useCurrentFrame();
  const realW = interpolate(frame, [95, 165], [220, 176], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="640" height="340" viewBox="0 0 640 340">
        {/* Paid bar */}
        <text x="92" y="102" fill={LIFE_ACCENT.paleSky} fontFamily="Inter, sans-serif" fontSize="26" fontWeight="800">YOU PAID</text>
        <rect x="92" y="118" width="420" height="62" rx="16" fill="#FFFFFF" />
        <text x="488" y="160" textAnchor="end" fill={LIFE_ACCENT.sapphire} fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900">$100</text>
        {/* Real value bar */}
        <text x="92" y="228" fill={LIFE_ACCENT.paleSky} fontFamily="Inter, sans-serif" fontSize="26" fontWeight="800">REAL VALUE</text>
        <rect x="92" y="244" width={realW * 1.9} height="62" rx="16" fill={LIFE_ACCENT.paleSky} fillOpacity="0.45" stroke="#FFFFFF" strokeWidth="4" />
        <text x="122" y="286" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900">$80</text>
      </svg>
    </div>
  );
};

export const TossAnchorHero: React.FC = () => {
  const frame = useCurrentFrame();
  const rot = Math.sin(frame * 0.04) * 4;
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="580" height="360" viewBox="0 0 580 360">
        <g transform={`translate(290,148) rotate(${rot})`}>
          <circle cx="0" cy="0" r="118" fill="none" stroke={LIFE_ACCENT.sky} strokeOpacity="0.45" strokeWidth="5" strokeDasharray="12 10" />
        </g>
        <circle cx="290" cy="148" r="96" fill="#0E263D" stroke={LIFE_ACCENT.sky} strokeWidth="6" />
        <path d="M246 148 L278 180 L338 114" fill="none" stroke={LIFE_ACCENT.sky} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="180" y="286" width="220" height="46" rx="23" fill={LIFE_ACCENT.sky} />
        <text x="290" y="317" textAnchor="middle" fill="#0E263D" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900" letterSpacing="1.5">YOUR PRICE</text>
      </svg>
    </div>
  );
};
