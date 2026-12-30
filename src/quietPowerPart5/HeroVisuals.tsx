import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { QP_ACCENT } from "./constants";

const easeOutCubic = Easing.out(Easing.cubic);

export const HandleHookHero: React.FC = () => {
  const frame = useCurrentFrame();
  const tug = Math.sin(frame * 0.2) * 5;
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="360" viewBox="0 0 560 360">
        <rect x="130" y="96" width="230" height="168" rx="22" fill="#132638" stroke="#FFFFFF" strokeWidth="7" />
        <text x="245" y="196" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="64" fontWeight="900">NO</text>
        <path d={`M 360 152 H ${430 + tug} A 26 26 0 0 1 ${430 + tug} 208 H 360`} fill="none" stroke={QP_ACCENT.coral} strokeWidth="16" strokeLinecap="round" />
        <text x="280" y="318" textAnchor="middle" fill={QP_ACCENT.coral} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900" letterSpacing="2">EXCUSE = GRAB HANDLE</text>
      </svg>
    </div>
  );
};

export const TiredExcuseHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="560" height="360" viewBox="0 0 560 360">
      <rect x="92" y="92" width="376" height="162" rx="34" fill="#EFF6FF" stroke={QP_ACCENT.brandBlue} strokeWidth="6" />
      <text x="280" y="164" textAnchor="middle" fill={QP_ACCENT.brandBlue} fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900">&ldquo;I&apos;m really tired...&rdquo;</text>
      <rect x="190" y="192" width="180" height="38" rx="19" fill={QP_ACCENT.brandBlue} />
      <text x="280" y="218" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="18" fontWeight="800">HANDLE #1</text>
      <text x="280" y="308" textAnchor="middle" fill={QP_ACCENT.brandBlue} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="800" letterSpacing="2">OPEN FOR DEBATE</text>
    </svg>
  </div>
);

export const TenMinCounterHero: React.FC = () => {
  const frame = useCurrentFrame();
  const angle = interpolate(frame, [0, 140], [0, 300], { extrapolateRight: "clamp" });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="360" viewBox="0 0 560 360">
        <circle cx="280" cy="162" r="96" fill="#132638" stroke={QP_ACCENT.amber} strokeWidth="8" />
        <line x1="280" y1="162" x2={280 + Math.cos(((angle - 90) * Math.PI) / 180) * 64} y2={162 + Math.sin(((angle - 90) * Math.PI) / 180) * 64} stroke={QP_ACCENT.amber} strokeWidth="8" strokeLinecap="round" />
        <circle cx="280" cy="162" r="10" fill="#FFFFFF" />
        <text x="280" y="312" textAnchor="middle" fill={QP_ACCENT.amber} fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900">&ldquo;ONLY 10 MINUTES!&rdquo;</text>
      </svg>
    </div>
  );
};

export const ErrandsCounterHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="560" height="360" viewBox="0 0 560 360">
      <rect x="86" y="88" width="180" height="148" rx="22" fill="#EFF6FF" stroke={QP_ACCENT.brandBlue} strokeWidth="6" />
      <text x="176" y="156" textAnchor="middle" fill={QP_ACCENT.brandBlue} fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900">ERRANDS</text>
      <text x="176" y="188" textAnchor="middle" fill={QP_ACCENT.brandBlue} fontFamily="Inter, sans-serif" fontSize="16" fontWeight="700">HANDLE #2</text>
      <path d="M 274 162 H 314" stroke={QP_ACCENT.coral} strokeWidth="7" strokeLinecap="round" />
      <polygon points="310,148 334,162 310,176" fill={QP_ACCENT.coral} />
      <rect x="338" y="88" width="142" height="148" rx="22" fill={QP_ACCENT.coral} />
      <text x="409" y="154" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">RIGHT</text>
      <text x="409" y="186" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">AFTER</text>
      <text x="280" y="302" textAnchor="middle" fill={QP_ACCENT.brandBlue} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900" letterSpacing="2">COUNTER-OFFER TRAP</text>
    </svg>
  </div>
);

export const CalendarDebateHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="560" height="360" viewBox="0 0 560 360">
      <rect x="132" y="72" width="296" height="216" rx="24" fill="#0F2B46" stroke={QP_ACCENT.amber} strokeWidth="7" />
      <rect x="132" y="72" width="296" height="58" rx="18" fill={QP_ACCENT.amber} />
      <text x="280" y="110" textAnchor="middle" fill="#0F2B46" fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900">MY CALENDAR</text>
      {[0, 1, 2].map((r) =>
        [0, 1, 2, 3].map((c) => (
          <rect key={`${r}-${c}`} x={162 + c * 62} y={150 + r * 42} width="48" height="28" rx="6" fill={(r + c) % 2 === 0 ? "#38BDF8" : "#1E4E79"} stroke="#FFFFFF" strokeOpacity="0.25" strokeWidth="2" />
        ))
      )}
      <text x="280" y="328" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="800" letterSpacing="2">ARGUING YOUR OWN TIME</text>
    </svg>
  </div>
);

export const ProblemsToSolveHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="560" height="360" viewBox="0 0 560 360">
      <rect x="120" y="96" width="320" height="156" rx="26" fill="#132638" stroke={QP_ACCENT.sky} strokeWidth="7" />
      <text x="280" y="166" textAnchor="middle" fill={QP_ACCENT.sky} fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900">EXCUSE = PUZZLE</text>
      <text x="280" y="210" textAnchor="middle" fill="#CBD5E1" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="700">PEOPLE TRY TO &ldquo;FIX&rdquo; IT</text>
    </svg>
  </div>
);

export const CleanLineHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="560" height="360" viewBox="0 0 560 360">
      <rect x="64" y="88" width="432" height="176" rx="30" fill="#EFF6FF" stroke={QP_ACCENT.emerald} strokeWidth="8" />
      <text x="280" y="160" textAnchor="middle" fill={QP_ACCENT.brandBlue} fontFamily="Inter, sans-serif" fontSize="28" fontWeight="900">&ldquo;Thanks for asking.</text>
      <text x="280" y="206" textAnchor="middle" fill={QP_ACCENT.brandBlue} fontFamily="Inter, sans-serif" fontSize="28" fontWeight="900">I can&apos;t make it this time.&rdquo;</text>
      <text x="280" y="314" textAnchor="middle" fill={QP_ACCENT.emerald} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900" letterSpacing="2">CALM · KIND · COMPLETE</text>
    </svg>
  </div>
);

export const ZeroHandlesHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="560" height="360" viewBox="0 0 560 360">
      <rect x="148" y="86" width="264" height="178" rx="89" fill="#132638" stroke={QP_ACCENT.amber} strokeWidth="8" />
      <text x="280" y="182" textAnchor="middle" fill={QP_ACCENT.amber} fontFamily="Inter, sans-serif" fontSize="62" fontWeight="900">NO</text>
      <text x="280" y="220" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="18" fontWeight="800" letterSpacing="3">0 HANDLES</text>
    </svg>
  </div>
);

export const LetItBreatheHero: React.FC = () => {
  const frame = useCurrentFrame();
  const r = 82 + Math.sin(frame * 0.09) * 18;
  const rOuter = interpolate(Math.sin(frame * 0.09), [-1, 1], [108, 134], { easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="360" viewBox="0 0 560 360">
        <circle cx="280" cy="170" r={rOuter} fill={QP_ACCENT.emerald} fillOpacity="0.18" stroke={QP_ACCENT.emerald} strokeOpacity="0.55" strokeWidth="4" />
        <circle cx="280" cy="170" r={r} fill={QP_ACCENT.emerald} />
        <text x="280" y="178" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900" letterSpacing="2">BREATHE</text>
      </svg>
    </div>
  );
};
