import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { TECH_ACCENT } from "./constants";

const easeOut = Easing.out(Easing.cubic);

export const ThreeSecHookHero: React.FC = () => {
  const frame = useCurrentFrame();
  const bars = [26, 52, 84, 62, 98, 70, 44, 78, 56, 38];
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="620" height="320" viewBox="0 0 620 320">
        <rect x="64" y="48" width="492" height="224" rx="34" fill="#101827" stroke={TECH_ACCENT.cyan} strokeWidth="5" />
        {bars.map((h, i) => {
          const wave = 0.6 + 0.4 * Math.sin(frame * 0.18 + i * 0.7);
          const bh = h * wave;
          return <rect key={i} x={118 + i * 40} y={160 - bh / 2} width="22" height={bh} rx="11" fill={TECH_ACCENT.cyan} />;
        })}
        <text x="310" y="246" textAnchor="middle" fill="#BAE6FD" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">0:03 AUDIO CLIP</text>
      </svg>
    </div>
  );
};

export const NoChopHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="620" height="320" viewBox="0 0 620 320">
      <rect x="76" y="102" width="136" height="116" rx="20" fill="#F1F5F9" stroke="#94A3B8" strokeWidth="4" />
      <rect x="242" y="102" width="136" height="116" rx="20" fill="#F1F5F9" stroke="#94A3B8" strokeWidth="4" />
      <rect x="408" y="102" width="136" height="116" rx="20" fill="#F1F5F9" stroke="#94A3B8" strokeWidth="4" />
      <line x1="66" y1="242" x2="554" y2="78" stroke={TECH_ACCENT.crimson} strokeWidth="12" strokeLinecap="round" />
      <text x="310" y="286" textAnchor="middle" fill={TECH_ACCENT.navy} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">NOT CUT & PASTE</text>
    </svg>
  </div>
);

export const MathFingerprintHero: React.FC = () => {
  const frame = useCurrentFrame();
  const rScale = interpolate(frame, [0, 36], [0.85, 1], { extrapolateRight: "clamp", easing: easeOut });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="340" viewBox="0 0 560 340">
        <g transform={`translate(280 170) scale(${rScale}) translate(-280 -170)`}>
          {[42, 68, 94, 120].map((r, i) => (
            <circle key={r} cx="280" cy="170" r={r} fill="none" stroke={i % 2 === 0 ? TECH_ACCENT.cyan : "#BAE6FD"} strokeWidth="6" strokeDasharray={`${42 + i * 18} 20`} />
          ))}
        </g>
        <text x="280" y="178" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900">0.84</text>
      </svg>
    </div>
  );
};

export const ThreeTraitsHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="640" height="320" viewBox="0 0 640 320">
      {[
        { label: "PITCH", val: "HIGH", x: 56 },
        { label: "SPEED", val: "FAST", x: 242 },
        { label: "TONE", val: "WARM", x: 428 },
      ].map((t) => (
        <g key={t.label}>
          <rect x={t.x} y="82" width="156" height="156" rx="28" fill={TECH_ACCENT.deepNavy} stroke={TECH_ACCENT.cyan} strokeWidth="6" />
          <text x={t.x + 78} y="148" textAnchor="middle" fill={TECH_ACCENT.ice} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="800">{t.label}</text>
          <text x={t.x + 78} y="196" textAnchor="middle" fill={TECH_ACCENT.cyan} fontFamily="Inter, sans-serif" fontSize="28" fontWeight="900">{t.val}</text>
        </g>
      ))}
    </svg>
  </div>
);

export const NumberListHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="640" height="320" viewBox="0 0 640 320">
      <rect x="76" y="76" width="488" height="168" rx="28" fill="#FFFFFF" stroke={TECH_ACCENT.navy} strokeWidth="7" />
      <text x="320" y="152" textAnchor="middle" fill={TECH_ACCENT.navy} fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900">[ 0.82, -0.14, 0.59 ]</text>
      <text x="320" y="206" textAnchor="middle" fill="#64748B" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="800">YOUR VOICE VECTOR</text>
    </svg>
  </div>
);

export const ThousandsHoursHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="600" height="320" viewBox="0 0 600 320">
      <rect x="92" y="72" width="416" height="176" rx="30" fill="#101827" stroke={TECH_ACCENT.cyan} strokeWidth="5" />
      <text x="300" y="156" textAnchor="middle" fill={TECH_ACCENT.cyan} fontFamily="Inter, sans-serif" fontSize="64" fontWeight="900">10,000+</text>
      <text x="300" y="206" textAnchor="middle" fill="#BAE6FD" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="800">HOURS OF SPEECH</text>
    </svg>
  </div>
);

export const SheetMusicHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="640" height="320" viewBox="0 0 640 320">
      <rect x="76" y="64" width="488" height="192" rx="24" fill="#FFFFFF" stroke={TECH_ACCENT.navy} strokeWidth="6" />
      {[110, 138, 166, 194, 222].map((y) => (
        <line key={y} x1="112" y1={y} x2="528" y2={y} stroke="#CBD5E1" strokeWidth="4" />
      ))}
      {[170, 260, 350, 440].map((x, i) => (
        <circle key={x} cx={x} cy={i % 2 === 0 ? 138 : 194} r="18" fill={TECH_ACCENT.navy} />
      ))}
    </svg>
  </div>
);

export const VoicemailRiskHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="560" height="320" viewBox="0 0 560 320">
      <rect x="86" y="72" width="388" height="176" rx="34" fill="#1F0B0E" stroke={TECH_ACCENT.crimson} strokeWidth="6" />
      <circle cx="216" cy="154" r="40" fill="none" stroke={TECH_ACCENT.crimson} strokeWidth="8" />
      <circle cx="344" cy="154" r="40" fill="none" stroke={TECH_ACCENT.crimson} strokeWidth="8" />
      <line x1="216" y1="194" x2="344" y2="194" stroke={TECH_ACCENT.crimson} strokeWidth="8" />
      <text x="280" y="230" textAnchor="middle" fill="#FCA5A5" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900">VOICEMAIL SAMPLE</text>
    </svg>
  </div>
);

export const CallBackSealHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="580" height="320" viewBox="0 0 580 320">
      <rect x="116" y="64" width="348" height="192" rx="34" fill={TECH_ACCENT.deepNavy} stroke={TECH_ACCENT.cyan} strokeWidth="7" />
      <text x="290" y="148" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900">1. HANG UP</text>
      <text x="290" y="206" textAnchor="middle" fill={TECH_ACCENT.cyan} fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900">2. CALL BACK</text>
    </svg>
  </div>
);
