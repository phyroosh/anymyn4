import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { TECH_ACCENT } from "./constants";

const easeOutCubic = Easing.out(Easing.cubic);

export const FlashlightHookHero: React.FC = () => {
  const frame = useCurrentFrame();
  const beam = 0.72 + Math.sin(frame * 0.14) * 0.18;
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="580" height="340" viewBox="0 0 580 340">
        <polygon points="235,136 455,66 455,216 235,156" fill={TECH_ACCENT.cyan} fillOpacity={0.18 * beam} />
        <rect x="112" y="122" width="106" height="48" rx="14" fill="#1E293B" stroke={TECH_ACCENT.cyan} strokeWidth="5" />
        <rect x="218" y="112" width="24" height="68" rx="8" fill={TECH_ACCENT.cyan} />
        <circle cx="152" cy="146" r="7" fill={TECH_ACCENT.cyan} />
        <rect x="330" y="96" width="150" height="106" rx="16" fill="#0F172A" stroke={TECH_ACCENT.cyan} strokeWidth="4" />
        <text x="405" y="138" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="18" fontWeight="900">ALLOW</text>
        <text x="405" y="164" textAnchor="middle" fill={TECH_ACCENT.cyan} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900">CONTACTS?</text>
        <rect x="150" y="256" width="280" height="44" rx="22" fill="#1E293B" stroke={TECH_ACCENT.cyan} strokeWidth="3" />
        <text x="290" y="286" textAnchor="middle" fill={TECH_ACCENT.cyan} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900" letterSpacing="2">WAIT... WHY?</text>
      </svg>
    </div>
  );
};

export const TinyLightContrastHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="580" height="340" viewBox="0 0 580 340">
      <rect x="88" y="88" width="176" height="176" rx="26" fill="#EEF2FF" stroke={TECH_ACCENT.indigo} strokeWidth="6" />
      <circle cx="176" cy="160" r="34" fill={TECH_ACCENT.indigo} />
      <circle cx="176" cy="160" r="16" fill="#FFFFFF" />
      <text x="176" y="232" textAnchor="middle" fill={TECH_ACCENT.indigo} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900">LIGHT ONLY</text>
      <rect x="316" y="88" width="176" height="176" rx="26" fill="#FFFFFF" stroke={TECH_ACCENT.indigo} strokeWidth="5" strokeDasharray="10 8" />
      <text x="404" y="172" textAnchor="middle" fill={TECH_ACCENT.indigo} fontFamily="Inter, sans-serif" fontSize="54" fontWeight="900">✕</text>
      <text x="404" y="232" textAnchor="middle" fill={TECH_ACCENT.indigo} fontFamily="Inter, sans-serif" fontSize="18" fontWeight="900">MOM'S NUMBER</text>
    </svg>
  </div>
);

export const BorrowPenMetaphorHero: React.FC = () => {
  const frame = useCurrentFrame();
  const sway = Math.sin(frame * 0.08) * 6;
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="580" height="340" viewBox="0 0 580 340">
        <g transform="translate(88, 138) rotate(-18)">
          <rect x="0" y="0" width="150" height="28" rx="8" fill={TECH_ACCENT.amber} />
          <polygon points="150,0 184,14 150,28" fill="#FFFFFF" />
          <polygon points="172,9 184,14 172,19" fill="#0F172A" />
        </g>
        <text x="290" y="168" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900">≠</text>
        <g transform={`translate(390, 148) rotate(${sway})`}>
          <circle cx="0" cy="0" r="44" fill="none" stroke={TECH_ACCENT.amber} strokeWidth="8" />
          <rect x="-8" y="42" width="16" height="72" rx="4" fill={TECH_ACCENT.amber} />
          <rect x="-36" y="34" width="14" height="58" rx="4" fill="#FFFFFF" transform="rotate(24 -29 34)" />
          <rect x="22" y="34" width="14" height="58" rx="4" fill={TECH_ACCENT.amber} transform="rotate(-24 29 34)" />
        </g>
        <text x="172" y="294" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="19" fontWeight="800" letterSpacing="2">1 PEN</text>
        <text x="394" y="294" textAnchor="middle" fill={TECH_ACCENT.amber} fontFamily="Inter, sans-serif" fontSize="19" fontWeight="900" letterSpacing="2">WHOLE KEY RING</text>
      </svg>
    </div>
  );
};

export const AppsBegDataHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="580" height="340" viewBox="0 0 580 340">
      {[
        { x: 64, label: "CONTACTS" },
        { x: 214, label: "LOCATION" },
        { x: 364, label: "CALL LOGS" },
      ].map((item) => (
        <g key={item.label}>
          <rect x={item.x} y="92" width="142" height="148" rx="22" fill="#1E1B4B" stroke={TECH_ACCENT.amber} strokeWidth="5" />
          <circle cx={item.x + 71} cy="152" r="24" fill={TECH_ACCENT.amber} />
          <text x={item.x + 71} y="160" textAnchor="middle" fill="#1E1B4B" fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900">!</text>
          <text x={item.x + 71} y="210" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="16" fontWeight="900">{item.label}</text>
        </g>
      ))}
      <text x="290" y="294" textAnchor="middle" fill={TECH_ACCENT.amber} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900" letterSpacing="2">WAY MORE THAN NEEDED</text>
    </svg>
  </div>
);

export const RealPriceFreeHero: React.FC = () => {
  const frame = useCurrentFrame();
  const y = interpolate(frame, [0, 80], [22, 0], { extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="580" height="340" viewBox="0 0 580 340">
        <g transform={`translate(0, ${y})`}>
          <rect x="130" y="76" width="320" height="162" rx="28" fill="#EEF2FF" stroke={TECH_ACCENT.indigo} strokeWidth="7" />
          <text x="290" y="138" textAnchor="middle" fill={TECH_ACCENT.indigo} fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900">$0 APP</text>
          <line x1="176" y1="164" x2="404" y2="164" stroke={TECH_ACCENT.indigo} strokeWidth="4" strokeDasharray="8 6" />
          <text x="290" y="206" textAnchor="middle" fill={TECH_ACCENT.indigo} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">PAID WITH YOUR DATA</text>
        </g>
        <text x="290" y="296" textAnchor="middle" fill={TECH_ACCENT.indigo} fontFamily="Inter, sans-serif" fontSize="19" fontWeight="900" letterSpacing="2">VALUABLE TO SELLERS</text>
      </svg>
    </div>
  );
};

export const TapDontAllowHero: React.FC = () => {
  const frame = useCurrentFrame();
  const scale = frame > 140 ? 0.94 : 1;
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="580" height="340" viewBox="0 0 580 340">
        <rect x="108" y="64" width="364" height="212" rx="28" fill="#18181B" stroke={TECH_ACCENT.coral} strokeWidth="5" />
        <text x="290" y="124" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="800">Share contacts with</text>
        <text x="290" y="156" textAnchor="middle" fill="#A1A1AA" fontFamily="Inter, sans-serif" fontSize="19" fontWeight="700">Flashlight Free?</text>
        <g transform={`translate(290, 218) scale(${scale}) translate(-290, -218)`}>
          <rect x="148" y="190" width="284" height="56" rx="28" fill={TECH_ACCENT.coral} />
          <text x="290" y="226" textAnchor="middle" fill="#111827" fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900">DON'T ALLOW</text>
        </g>
      </svg>
    </div>
  );
};

export const MonthlySettingsHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="580" height="340" viewBox="0 0 580 340">
      {[
        { label: "Contacts", y: 82, on: false },
        { label: "Location", y: 154, on: false },
        { label: "Camera Flash", y: 226, on: true },
      ].map((row) => (
        <g key={row.label}>
          <rect x="96" y={row.y} width="388" height="56" rx="16" fill="#EEF2FF" stroke={TECH_ACCENT.indigo} strokeWidth="3" />
          <text x="126" y={row.y + 36} fill={TECH_ACCENT.indigo} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">{row.label}</text>
          <rect x="382" y={row.y + 12} width="76" height="32" rx="16" fill={row.on ? TECH_ACCENT.indigo : "#CBD5E1"} />
          <circle cx={row.on ? 442 : 398} cy={row.y + 28} r="12" fill="#FFFFFF" />
        </g>
      ))}
    </svg>
  </div>
);

export const OneKeySealHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="580" height="320" viewBox="0 0 580 320">
      <rect x="90" y="76" width="400" height="168" rx="84" fill="#0F172A" stroke={TECH_ACCENT.cyan} strokeWidth="6" />
      <circle cx="192" cy="160" r="30" fill="none" stroke={TECH_ACCENT.cyan} strokeWidth="8" />
      <rect x="220" y="152" width="128" height="16" rx="6" fill={TECH_ACCENT.cyan} />
      <rect x="308" y="168" width="14" height="22" rx="3" fill={TECH_ACCENT.cyan} />
      <rect x="332" y="168" width="14" height="16" rx="3" fill={TECH_ACCENT.cyan} />
      <text x="290" y="294" textAnchor="middle" fill={TECH_ACCENT.cyan} fontFamily="Inter, sans-serif" fontSize="21" fontWeight="900" letterSpacing="3">ONE APP. ONE KEY.</text>
    </svg>
  </div>
);
