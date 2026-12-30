import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { SPACE_ACCENT } from "./constants";

const easeOutCubic = Easing.out(Easing.cubic);

export const MoonNextDoorHero: React.FC = () => {
  const frame = useCurrentFrame();
  const gap = interpolate(frame, [0, 180], [180, 290], { extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="620" height="320" viewBox="0 0 620 320">
        <line x1={120} y1={160} x2={120 + gap} y2={160} stroke={SPACE_ACCENT.warmGold} strokeWidth="5" strokeDasharray="10 8" />
        <circle cx={120} cy={160} r={44} fill="#3B82F6" stroke="#FFFFFF" strokeWidth="4" />
        <circle cx={120 + gap} cy={160} r={16} fill="#E5E7EB" />
        <text x={120} y={240} textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="18" fontWeight="800">EARTH</text>
        <text x={120 + gap} y={240} textAnchor="middle" fill="#E5E7EB" fontFamily="Inter, sans-serif" fontSize="18" fontWeight="800">MOON</text>
        <text x={310} y={292} textAnchor="middle" fill={SPACE_ACCENT.warmGold} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900" letterSpacing="2">238,855 MILES APART</text>
      </svg>
    </div>
  );
};

export const LineEmUpHero: React.FC = () => {
  const frame = useCurrentFrame();
  const planets = [
    { x: 155, r: 58, c: "#D97706" },
    { x: 263, r: 48, c: "#EAB308" },
    { x: 334, r: 22, c: "#06B6D4" },
    { x: 378, r: 21, c: "#2563EB" },
    { x: 409, r: 9, c: "#F59E0B" },
    { x: 424, r: 6, c: "#EF4444" },
    { x: 435, r: 4, c: "#9CA3AF" },
  ];
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="620" height="320" viewBox="0 0 620 320">
        <line x1="80" y1="160" x2="540" y2="160" stroke={SPACE_ACCENT.deepViolet} strokeOpacity="0.3" strokeWidth="4" strokeDasharray="8 8" />
        <circle cx="62" cy="160" r="24" fill={SPACE_ACCENT.deepViolet} />
        <circle cx="566" cy="160" r="12" fill="#64748B" />
        {planets.map((p, i) => {
          const op = interpolate(frame, [i * 22, i * 22 + 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          return <circle key={i} cx={p.x} cy={160} r={p.r} fill={p.c} opacity={op} stroke="#FFFFFF" strokeWidth="2" />;
        })}
        <text x="310" y="280" textAnchor="middle" fill={SPACE_ACCENT.deepViolet} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900" letterSpacing="2">7 PLANETS IN THE GAP</text>
      </svg>
    </div>
  );
};

export const JupiterSaturnHero: React.FC = () => {
  const frame = useCurrentFrame();
  const w = interpolate(frame, [0, 140], [0, 340], { extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="620" height="320" viewBox="0 0 620 320">
        <circle cx="215" cy="140" r="76" fill="#D97706" stroke={SPACE_ACCENT.warmGold} strokeWidth="5" />
        <ellipse cx="400" cy="140" rx="108" ry="22" fill="none" stroke={SPACE_ACCENT.warmGold} strokeWidth="8" opacity="0.7" />
        <circle cx="400" cy="140" r="64" fill="#B45309" stroke={SPACE_ACCENT.warmGold} strokeWidth="4" />
        <rect x="60" y="246" width="500" height="22" rx="11" fill="#1F1638" />
        <rect x="60" y="246" width={w} height="22" rx="11" fill={SPACE_ACCENT.warmGold} />
        <text x="310" y="302" textAnchor="middle" fill={SPACE_ACCENT.warmGold} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900" letterSpacing="2">67% OF THE ENTIRE GAP</text>
      </svg>
    </div>
  );
};

export const RestSqueezeInHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="620" height="320" viewBox="0 0 620 320">
      {[
        { cx: 140, r: 52, label: "URANUS", fill: "#67E8F9" },
        { cx: 266, r: 50, label: "NEPTUNE", fill: "#60A5FA" },
        { cx: 368, r: 22, label: "VENUS", fill: "#FDE68A" },
        { cx: 438, r: 16, label: "MARS", fill: "#FCA5A5" },
        { cx: 498, r: 11, label: "MERC", fill: "#E5E7EB" },
      ].map((p) => (
        <g key={p.label}>
          <circle cx={p.cx} cy={148} r={p.r} fill={p.fill} stroke="#FFFFFF" strokeWidth="3" />
          <text x={p.cx} y={248} textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="14" fontWeight="800">{p.label}</text>
        </g>
      ))}
      <text x="310" y="294" textAnchor="middle" fill={SPACE_ACCENT.paleLavender} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900" letterSpacing="2">REMAINING 5 PLANETS</text>
    </svg>
  </div>
);

export const Sum236kHero: React.FC = () => {
  const frame = useCurrentFrame();
  const val = Math.round(interpolate(frame, [0, 120], [100000, 236100], { extrapolateRight: "clamp", easing: easeOutCubic }));
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="620" height="320" viewBox="0 0 620 320">
        <rect x="65" y="76" width="490" height="168" rx="28" fill="#EDE9FE" stroke={SPACE_ACCENT.deepViolet} strokeWidth="6" />
        <text x="310" y="166" textAnchor="middle" fill={SPACE_ACCENT.deepViolet} fontFamily="Inter, sans-serif" fontSize="64" fontWeight="900">{val.toLocaleString()}</text>
        <text x="310" y="210" textAnchor="middle" fill={SPACE_ACCENT.deepViolet} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="800" letterSpacing="3">MILES TOTAL WIDTH</text>
      </svg>
    </div>
  );
};

export const Gap238kHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="620" height="320" viewBox="0 0 620 320">
      <line x1="70" y1="120" x2="550" y2="120" stroke={SPACE_ACCENT.softViolet} strokeWidth="10" strokeLinecap="round" />
      <rect x="70" y="164" width="446" height="28" rx="14" fill="#FFFFFF" opacity="0.88" />
      <rect x="516" y="164" width="34" height="28" rx="10" fill={SPACE_ACCENT.warmGold} />
      <text x="310" y="88" textAnchor="middle" fill={SPACE_ACCENT.softViolet} fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900">238,855 MI GAP</text>
      <text x="293" y="232" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="18" fontWeight="800">236,127 MI (7 PLANETS)</text>
    </svg>
  </div>
);

export const Spare2700Hero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="620" height="320" viewBox="0 0 620 320">
      <rect x="65" y="92" width="490" height="136" rx="68" fill={SPACE_ACCENT.deepViolet} />
      <text x="310" y="168" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="52" fontWeight="900">+2,728 MILES</text>
      <text x="310" y="204" textAnchor="middle" fill={SPACE_ACCENT.paleLavender} fontFamily="Inter, sans-serif" fontSize="18" fontWeight="800" letterSpacing="3">ROOM TO SPARE</text>
    </svg>
  </div>
);

export const OrbitWobbleHero: React.FC = () => {
  const frame = useCurrentFrame();
  const moonX = 310 + Math.sin(frame * 0.055) * 145;
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="620" height="320" viewBox="0 0 620 320">
        <ellipse cx="310" cy="150" rx="220" ry="74" fill="none" stroke={SPACE_ACCENT.paleLavender} strokeWidth="4" strokeDasharray="10 8" />
        <circle cx="310" cy="150" r="30" fill="#3B82F6" stroke="#FFFFFF" strokeWidth="3" />
        <circle cx={moonX} cy={150 + Math.cos(frame * 0.055) * 20} r="14" fill={SPACE_ACCENT.warmGold} />
        <text x="115" y="268" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="18" fontWeight="800">CLOSE: 225.7K</text>
        <text x="505" y="268" textAnchor="middle" fill={SPACE_ACCENT.warmGold} fontFamily="Inter, sans-serif" fontSize="18" fontWeight="800">FAR: 252.0K</text>
      </svg>
    </div>
  );
};

export const EmptySpaceSealHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="620" height="320" viewBox="0 0 620 320">
      <rect x="85" y="76" width="450" height="168" rx="84" fill="#18122B" stroke={SPACE_ACCENT.softViolet} strokeWidth="6" />
      <text x="310" y="164" textAnchor="middle" fill={SPACE_ACCENT.softViolet} fontFamily="Inter, sans-serif" fontSize="54" fontWeight="900">EMPTY AIR</text>
      <text x="310" y="204" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="18" fontWeight="800" letterSpacing="3">MOST OF THE UNIVERSE</text>
    </svg>
  </div>
);
