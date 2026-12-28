import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { QP_ACCENT } from "./constants";

const easeOutCubic = Easing.out(Easing.cubic);

export const HookCutoffHero: React.FC = () => {
  const frame = useCurrentFrame();
  const split = interpolate(frame, [40, 120], [0, 26], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="600" height="330" viewBox="0 0 600 330">
        <line x1="100" y1="165" x2={285 - split} y2="165" stroke={QP_ACCENT.sky} strokeWidth="14" strokeLinecap="round" />
        <line x1={315 + split} y1="165" x2="500" y2="165" stroke={QP_ACCENT.paleSky} strokeOpacity="0.45" strokeWidth="14" strokeLinecap="round" />
        <line x1="300" y1="92" x2="300" y2="238" stroke="#FFFFFF" strokeWidth="6" strokeDasharray="10 8" />
      </svg>
    </div>
  );
};

export const ShrinkOrSnapHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="620" height="330" viewBox="0 0 620 330">
      <circle cx="185" cy="175" r="56" fill="#E0F2FE" stroke={QP_ACCENT.sapphire} strokeWidth="7" />
      <text x="185" y="185" textAnchor="middle" fill={QP_ACCENT.sapphire} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">QUIET</text>
      <polygon points="435,88 498,224 372,224" fill={QP_ACCENT.sapphire} />
      <text x="435" y="200" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">SNAP</text>
    </svg>
  </div>
);

export const HandOverPowerHero: React.FC = () => {
  const frame = useCurrentFrame();
  const bar = interpolate(frame, [0, 100], [320, 96], { extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="580" height="320" viewBox="0 0 580 320">
        <rect x="110" y="128" width="360" height="64" rx="32" fill={QP_ACCENT.deepNavy} stroke="#FFFFFF" strokeOpacity="0.3" strokeWidth="4" />
        <rect x="110" y="128" width={bar} height="64" rx="32" fill="#FFFFFF" />
        <text x="290" y="246" textAnchor="middle" fill={QP_ACCENT.paleSky} fontFamily="Inter, sans-serif" fontSize="24" fontWeight="800" letterSpacing="2">FLOOR CONTROL</text>
      </svg>
    </div>
  );
};

export const CalmLineSetupHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="620" height="320" viewBox="0 0 620 320">
      <path d="M80 160 Q180 128 280 160 T480 160 T560 160" fill="none" stroke={QP_ACCENT.sky} strokeWidth="10" strokeLinecap="round" />
      <circle cx="300" cy="160" r="18" fill="#FFFFFF" />
      <text x="300" y="242" textAnchor="middle" fill={QP_ACCENT.paleSky} fontFamily="Inter, sans-serif" fontSize="24" fontWeight="800" letterSpacing="3">STEADY PACE</text>
    </svg>
  </div>
);

export const PalmStopSignHero: React.FC = () => {
  const frame = useCurrentFrame();
  const s = interpolate(frame, [0, 90], [0.85, 1.05], { extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="340" viewBox="0 0 560 340" style={{ transform: `scale(${s})` }}>
        <circle cx="280" cy="170" r="110" fill="#E0F2FE" stroke={QP_ACCENT.sapphire} strokeWidth="9" />
        <rect x="242" y="120" width="24" height="100" rx="12" fill={QP_ACCENT.sapphire} />
        <rect x="294" y="120" width="24" height="100" rx="12" fill={QP_ACCENT.sapphire} />
      </svg>
    </div>
  );
};

export const ExactScriptHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="640" height="340" viewBox="0 0 640 340">
      <rect x="78" y="84" width="484" height="168" rx="34" fill={QP_ACCENT.deepNavy} stroke="#FFFFFF" strokeWidth="6" />
      <text x="320" y="156" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="30" fontWeight="900">“Let me finish this thought,</text>
      <text x="320" y="204" textAnchor="middle" fill={QP_ACCENT.paleSky} fontFamily="Inter, sans-serif" fontSize="30" fontWeight="800">then I’m all yours.”</text>
    </svg>
  </div>
);

export const FriendlyBookmarkHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="560" height="350" viewBox="0 0 560 350">
      <path d="M210 66 H350 V284 L280 236 L210 284 Z" fill={QP_ACCENT.sky} />
      <text x="280" y="170" textAnchor="middle" fill={QP_ACCENT.deepNavy} fontFamily="Inter, sans-serif" fontSize="28" fontWeight="900">HOLD</text>
    </svg>
  </div>
);

export const QuietClearZeroHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="620" height="330" viewBox="0 0 620 330">
      {[155, 310, 465].map((cx, i) => (
        <g key={cx}>
          <circle cx={cx} cy="165" r="58" fill="#E0F2FE" stroke={QP_ACCENT.sapphire} strokeWidth="7" />
          <text x={cx} y="174" textAnchor="middle" fill={QP_ACCENT.sapphire} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900">{["QUIET", "CLEAR", "CALM"][i]}</text>
        </g>
      ))}
    </svg>
  </div>
);

export const CalmLineSealHero: React.FC = () => {
  const frame = useCurrentFrame();
  const r = interpolate(frame, [0, 90], [64, 114], { extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="340" viewBox="0 0 560 340">
        <circle cx="280" cy="170" r={r} fill="none" stroke={QP_ACCENT.sky} strokeWidth="8" strokeOpacity="0.45" />
        <circle cx="280" cy="170" r="76" fill="#0E263D" stroke={QP_ACCENT.sky} strokeWidth="8" />
        <text x="280" y="180" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="28" fontWeight="900" letterSpacing="2">CALM</text>
      </svg>
    </div>
  );
};
