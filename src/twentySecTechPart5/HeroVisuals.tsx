import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { TECH_ACCENT } from "./constants";

const easeOutCubic = Easing.out(Easing.cubic);

export const DeleteHookHero: React.FC = () => {
  const frame = useCurrentFrame();
  const op = 0.72 + Math.sin(frame * 0.16) * 0.2;
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="580" height="340" viewBox="0 0 580 340">
        <rect x="200" y="90" width="180" height="170" rx="22" fill="#18181B" stroke={TECH_ACCENT.coral} strokeWidth="6" />
        <rect x="176" y="72" width="228" height="22" rx="10" fill={TECH_ACCENT.coral} />
        <rect x="252" y="54" width="76" height="18" rx="8" fill={TECH_ACCENT.coral} />
        <rect x="242" y="128" width="14" height="92" rx="7" fill={TECH_ACCENT.coral} fillOpacity={op} />
        <rect x="283" y="128" width="14" height="92" rx="7" fill={TECH_ACCENT.coral} fillOpacity={op} />
        <rect x="324" y="128" width="14" height="92" rx="7" fill={TECH_ACCENT.coral} fillOpacity={op} />
        <text x="290" y="304" textAnchor="middle" fill={TECH_ACCENT.coral} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900" letterSpacing="2">STILL ON THE DRIVE</text>
      </svg>
    </div>
  );
};

export const BigBookTocHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="580" height="340" viewBox="0 0 580 340">
      <rect x="116" y="56" width="174" height="218" rx="14" fill="#EEF2FF" stroke={TECH_ACCENT.indigo} strokeWidth="6" />
      <rect x="290" y="56" width="174" height="218" rx="14" fill="#FFFFFF" stroke={TECH_ACCENT.indigo} strokeWidth="6" />
      <line x1="148" y1="108" x2="258" y2="108" stroke={TECH_ACCENT.indigo} strokeWidth="7" strokeLinecap="round" />
      <line x1="148" y1="148" x2="258" y2="148" stroke={TECH_ACCENT.indigo} strokeWidth="7" strokeLinecap="round" />
      <line x1="148" y1="188" x2="232" y2="188" stroke={TECH_ACCENT.indigo} strokeWidth="7" strokeLinecap="round" />
      <rect x="322" y="100" width="110" height="14" rx="7" fill="#CBD5E1" />
      <rect x="322" y="136" width="110" height="14" rx="7" fill="#CBD5E1" />
      <rect x="322" y="172" width="90" height="14" rx="7" fill="#CBD5E1" />
      <text x="290" y="312" textAnchor="middle" fill={TECH_ACCENT.indigo} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900" letterSpacing="2">TABLE OF CONTENTS</text>
    </svg>
  </div>
);

export const RipsOneLineHero: React.FC = () => {
  const frame = useCurrentFrame();
  const x = interpolate(frame, [60, 180], [0, 320], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="580" height="340" viewBox="0 0 580 340">
        <rect x="110" y="64" width="360" height="212" rx="22" fill="#0F172A" stroke={TECH_ACCENT.amber} strokeWidth="5" />
        <rect x="150" y="104" width="240" height="22" rx="8" fill="#334155" />
        <rect x={150 + x} y="152" width="260" height="26" rx="8" fill={TECH_ACCENT.amber} opacity={interpolate(x, [0, 300], [1, 0.25])} />
        <rect x="150" y="204" width="210" height="22" rx="8" fill="#334155" />
        <text x="290" y="310" textAnchor="middle" fill={TECH_ACCENT.amber} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900" letterSpacing="2">INDEX LINE REMOVED</text>
      </svg>
    </div>
  );
};

export const PagesStayHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="580" height="340" viewBox="0 0 580 340">
      <rect x="172" y="66" width="236" height="206" rx="18" fill="#1E1B4B" stroke={TECH_ACCENT.amber} strokeWidth="6" />
      <rect x="196" y="96" width="188" height="16" rx="8" fill="#FFFFFF" fillOpacity="0.9" />
      <rect x="196" y="132" width="160" height="16" rx="8" fill="#FFFFFF" fillOpacity="0.7" />
      <rect x="196" y="168" width="176" height="16" rx="8" fill="#FFFFFF" fillOpacity="0.7" />
      <rect x="196" y="204" width="142" height="16" rx="8" fill={TECH_ACCENT.amber} />
      <text x="290" y="310" textAnchor="middle" fill={TECH_ACCENT.amber} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900" letterSpacing="2">DATA STILL SITTING THERE</text>
    </svg>
  </div>
);

export const MarkedFreeHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="580" height="340" viewBox="0 0 580 340">
      {[0, 1, 2, 3].map((i) => (
        <rect
          key={i}
          x={96 + i * 100}
          y={114}
          width={86}
          height={112}
          rx={16}
          fill={i === 2 ? "#FFFFFF" : "#EEF2FF"}
          stroke={TECH_ACCENT.indigo}
          strokeWidth={i === 2 ? 6 : 4}
          strokeDasharray={i === 2 ? "10 8" : undefined}
        />
      ))}
      <text x="339" y="178" textAnchor="middle" fill={TECH_ACCENT.indigo} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900">FREE</text>
      <text x="290" y="284" textAnchor="middle" fill={TECH_ACCENT.indigo} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900" letterSpacing="2">AVAILABLE TO REUSE</text>
    </svg>
  </div>
);

export const OlderDrivesHero: React.FC = () => {
  const frame = useCurrentFrame();
  const rot = frame * 1.4;
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="580" height="340" viewBox="0 0 580 340">
        <g transform={`translate(290, 154) rotate(${rot})`}>
          <circle cx="0" cy="0" r="96" fill="#0F172A" stroke={TECH_ACCENT.cyan} strokeWidth="7" />
          <circle cx="0" cy="0" r="28" fill="#1E293B" stroke={TECH_ACCENT.cyan} strokeWidth="4" />
          <line x1="0" y1="-84" x2="0" y2="-40" stroke={TECH_ACCENT.cyan} strokeWidth="6" strokeLinecap="round" />
        </g>
        <text x="290" y="302" textAnchor="middle" fill={TECH_ACCENT.cyan} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900" letterSpacing="2">HDD: KEPT UNTIL OVERWRITTEN</text>
      </svg>
    </div>
  );
};

export const SsdTrimHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="580" height="340" viewBox="0 0 580 340">
      <rect x="116" y="90" width="348" height="148" rx="24" fill="#EEF2FF" stroke={TECH_ACCENT.indigo} strokeWidth="6" />
      <rect x="150" y="122" width="124" height="84" rx="12" fill={TECH_ACCENT.indigo} />
      <text x="212" y="172" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="26" fontWeight="900">SSD</text>
      <rect x="302" y="122" width="128" height="84" rx="12" fill="#FFFFFF" stroke={TECH_ACCENT.indigo} strokeWidth="4" />
      <text x="366" y="172" textAnchor="middle" fill={TECH_ACCENT.indigo} fontFamily="Inter, sans-serif" fontSize="26" fontWeight="900">TRIM</text>
      <text x="290" y="294" textAnchor="middle" fill={TECH_ACCENT.indigo} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900" letterSpacing="2">CLEARS BLOCKS LATER</text>
    </svg>
  </div>
);

export const HidesPathSealHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="580" height="320" viewBox="0 0 580 320">
      <rect x="76" y="80" width="428" height="160" rx="80" fill="#0F172A" stroke={TECH_ACCENT.cyan} strokeWidth="6" />
      <text x="290" y="156" textAnchor="middle" fill={TECH_ACCENT.cyan} fontFamily="Inter, sans-serif" fontSize="48" fontWeight="900">PATH HIDDEN</text>
      <text x="290" y="198" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="18" fontWeight="800" letterSpacing="3">NOT WIPED RIGHT AWAY</text>
    </svg>
  </div>
);
