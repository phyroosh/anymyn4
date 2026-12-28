import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { SPACE_ACCENT } from "./constants";

const easeOutCubic = Easing.out(Easing.cubic);

export const EmptySpaceHookHero: React.FC = () => {
  const frame = useCurrentFrame();
  const rot = frame * 0.7;
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="360" viewBox="0 0 560 360">
        <g transform={`translate(280,180) rotate(${rot})`}>
          <ellipse cx="0" cy="0" rx="140" ry="52" fill="none" stroke={SPACE_ACCENT.warmGold} strokeOpacity="0.6" strokeWidth="4" />
          <circle cx="140" cy="0" r="9" fill={SPACE_ACCENT.warmGold} />
        </g>
        <g transform={`translate(280,180) rotate(${rot + 60})`}>
          <ellipse cx="0" cy="0" rx="140" ry="52" fill="none" stroke={SPACE_ACCENT.softViolet} strokeOpacity="0.6" strokeWidth="4" />
          <circle cx="-140" cy="0" r="9" fill={SPACE_ACCENT.softViolet} />
        </g>
        <g transform={`translate(280,180) rotate(${rot + 120})`}>
          <ellipse cx="0" cy="0" rx="140" ry="52" fill="none" stroke={SPACE_ACCENT.paleLavender} strokeOpacity="0.45" strokeWidth="4" />
        </g>
        <circle cx="280" cy="180" r="10" fill="#FFFFFF" />
        <rect x="172" y="294" width="216" height="40" rx="20" fill={SPACE_ACCENT.deepViolet} />
        <text x="280" y="321" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900">ALMOST NOTHING</text>
      </svg>
    </div>
  );
};

export const HandDeskQuestionHero: React.FC = () => {
  const frame = useCurrentFrame();
  const hover = Math.sin(frame * 0.08) * 8;
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="340" viewBox="0 0 560 340">
        <rect x="90" y="216" width="380" height="36" rx="10" fill={SPACE_ACCENT.deepViolet} />
        <rect x="130" y="252" width="24" height="58" rx="6" fill={SPACE_ACCENT.softViolet} />
        <rect x="406" y="252" width="24" height="58" rx="6" fill={SPACE_ACCENT.softViolet} />
        <g transform={`translate(0, ${hover})`}>
          <rect x="218" y="132" width="124" height="46" rx="23" fill="#FFFFFF" stroke={SPACE_ACCENT.deepViolet} strokeWidth="6" />
          <text x="280" y="163" textAnchor="middle" fill={SPACE_ACCENT.deepViolet} fontFamily="Inter, sans-serif" fontSize="26" fontWeight="900">SOLID?</text>
          <path d="M 280 178 L 280 206" stroke={SPACE_ACCENT.deepViolet} strokeWidth="5" strokeDasharray="6 6" strokeLinecap="round" />
        </g>
        <text x="280" y="88" textAnchor="middle" fill={SPACE_ACCENT.deepViolet} fontFamily="Inter, sans-serif" fontSize="54" fontWeight="900">?</text>
      </svg>
    </div>
  );
};

export const StadiumMarbleHero: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 1 + Math.sin(frame * 0.12) * 0.18;
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="600" height="360" viewBox="0 0 600 360">
        <ellipse cx="300" cy="180" rx="260" ry="145" fill="#18122B" stroke={SPACE_ACCENT.softViolet} strokeWidth="8" />
        <ellipse cx="300" cy="180" rx="210" ry="108" fill="none" stroke={SPACE_ACCENT.paleLavender} strokeOpacity="0.28" strokeWidth="3" strokeDasharray="10 8" />
        <rect x="130" y="106" width="340" height="148" rx="18" fill="#134E4A" stroke="#FFFFFF" strokeOpacity="0.65" strokeWidth="4" />
        <line x1="300" y1="106" x2="300" y2="254" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="3" />
        <circle cx="300" cy="180" r={10 * pulse} fill={SPACE_ACCENT.warmGold} />
        <text x="300" y="346" textAnchor="middle" fill={SPACE_ACCENT.paleLavender} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="800" letterSpacing="2">50-YARD LINE</text>
      </svg>
    </div>
  );
};

export const NucleusCoreHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="560" height="340" viewBox="0 0 560 340">
      <circle cx="280" cy="160" r="110" fill="#2E1065" stroke={SPACE_ACCENT.warmGold} strokeWidth="6" strokeDasharray="14 10" />
      <circle cx="264" cy="146" r="24" fill={SPACE_ACCENT.warmGold} />
      <circle cx="298" cy="148" r="24" fill="#FFFFFF" />
      <circle cx="280" cy="180" r="24" fill={SPACE_ACCENT.softViolet} />
      <rect x="176" y="256" width="208" height="48" rx="24" fill={SPACE_ACCENT.warmGold} />
      <text x="280" y="288" textAnchor="middle" fill={SPACE_ACCENT.deepViolet} fontFamily="Inter, sans-serif" fontSize="26" fontWeight="900">NUCLEUS</text>
    </svg>
  </div>
);

export const BleachersElectronsHero: React.FC = () => {
  const frame = useCurrentFrame();
  const a1 = frame * 0.05;
  const a2 = a1 + Math.PI;
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="600" height="360" viewBox="0 0 600 360">
        <ellipse cx="300" cy="180" rx="250" ry="136" fill="#EDE9FE" stroke={SPACE_ACCENT.deepViolet} strokeWidth="8" strokeDasharray="16 12" />
        <ellipse cx="300" cy="180" rx="190" ry="96" fill="#FFFFFF" stroke={SPACE_ACCENT.softViolet} strokeWidth="4" />
        <circle cx="300" cy="180" r="8" fill={SPACE_ACCENT.deepViolet} />
        <circle cx={300 + Math.cos(a1) * 250} cy={180 + Math.sin(a1) * 136} r="16" fill={SPACE_ACCENT.deepViolet} />
        <circle cx={300 + Math.cos(a2) * 250} cy={180 + Math.sin(a2) * 136} r="16" fill={SPACE_ACCENT.deepViolet} />
        <text x="300" y="346" textAnchor="middle" fill={SPACE_ACCENT.deepViolet} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900" letterSpacing="2">OUTER BLEACHERS</text>
      </svg>
    </div>
  );
};

export const EmptyVoidGapHero: React.FC = () => {
  const frame = useCurrentFrame();
  const span = interpolate(frame, [0, 100], [60, 210], { extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="600" height="320" viewBox="0 0 600 320">
        <circle cx="300" cy="160" r="9" fill={SPACE_ACCENT.warmGold} />
        <line x1={300 - span} y1="160" x2={300 - 22} y2="160" stroke={SPACE_ACCENT.paleLavender} strokeWidth="5" strokeDasharray="8 8" />
        <line x1={300 + 22} y1="160" x2={300 + span} y2="160" stroke={SPACE_ACCENT.paleLavender} strokeWidth="5" strokeDasharray="8 8" />
        <circle cx={300 - span} cy="160" r="12" fill={SPACE_ACCENT.softViolet} />
        <circle cx={300 + span} cy="160" r="12" fill={SPACE_ACCENT.softViolet} />
        <rect x="190" y="220" width="220" height="44" rx="22" fill="#18122B" stroke={SPACE_ACCENT.warmGold} strokeWidth="4" />
        <text x="300" y="249" textAnchor="middle" fill={SPACE_ACCENT.warmGold} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">EMPTY SPACE</text>
      </svg>
    </div>
  );
};

export const ElectricBumpersHero: React.FC = () => {
  const frame = useCurrentFrame();
  const gap = 36 + Math.abs(Math.sin(frame * 0.08)) * 28;
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="340" viewBox="0 0 560 340">
        <circle cx={280 - 70 - gap} cy="170" r="68" fill="#EDE9FE" stroke={SPACE_ACCENT.deepViolet} strokeWidth="6" />
        <text x={280 - 70 - gap} y="182" textAnchor="middle" fill={SPACE_ACCENT.deepViolet} fontFamily="Inter, sans-serif" fontSize="42" fontWeight="900">e⁻</text>
        <circle cx={280 + 70 + gap} cy="170" r="68" fill="#EDE9FE" stroke={SPACE_ACCENT.deepViolet} strokeWidth="6" />
        <text x={280 + 70 + gap} y="182" textAnchor="middle" fill={SPACE_ACCENT.deepViolet} fontFamily="Inter, sans-serif" fontSize="42" fontWeight="900">e⁻</text>
        <path d="M 280 96 L 280 244" stroke={SPACE_ACCENT.softViolet} strokeWidth="6" strokeDasharray="10 8" strokeLinecap="round" />
        <text x="280" y="294" textAnchor="middle" fill={SPACE_ACCENT.deepViolet} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900" letterSpacing="2">PUSH BACK</text>
      </svg>
    </div>
  );
};

export const NeverTouchSealHero: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = Math.sin(frame * 0.1) * 6;
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="320" viewBox="0 0 560 320">
        <path d={`M ${235 - pulse} 70 Q ${265 - pulse} 160 ${235 - pulse} 250`} fill="none" stroke={SPACE_ACCENT.warmGold} strokeWidth="10" strokeLinecap="round" />
        <path d={`M ${325 + pulse} 70 Q ${295 + pulse} 160 ${325 + pulse} 250`} fill="none" stroke={SPACE_ACCENT.softViolet} strokeWidth="10" strokeLinecap="round" />
        <rect x="256" y="132" width="48" height="56" rx="14" fill="#18122B" stroke="#FFFFFF" strokeWidth="3" />
        <text x="280" y="168" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900">≠</text>
        <text x="280" y="296" textAnchor="middle" fill={SPACE_ACCENT.paleLavender} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="800" letterSpacing="2">NO REAL CONTACT</text>
      </svg>
    </div>
  );
};

export const ForceFieldCloseHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="540" height="320" viewBox="0 0 540 320">
      <rect x="90" y="88" width="360" height="144" rx="72" fill={SPACE_ACCENT.deepViolet} />
      <rect x="106" y="104" width="328" height="112" rx="56" fill="none" stroke={SPACE_ACCENT.warmGold} strokeWidth="4" strokeDasharray="10 8" />
      <text x="270" y="158" textAnchor="middle" fill={SPACE_ACCENT.warmGold} fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900">FORCE FIELDS</text>
      <text x="270" y="194" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="800" letterSpacing="2">PUSHING BACK</text>
    </svg>
  </div>
);
