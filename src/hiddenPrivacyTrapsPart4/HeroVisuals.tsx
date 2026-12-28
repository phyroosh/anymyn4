import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { TECH_ACCENT } from "./constants";

const easeOut = Easing.out(Easing.cubic);

export const StickerHookHero: React.FC = () => {
  const frame = useCurrentFrame();
  const peel = interpolate(frame, [16, 70], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOut });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="580" height="360" viewBox="0 0 580 360">
        {/* Meter body */}
        <rect x="160" y="36" width="260" height="288" rx="34" fill="#101827" stroke="#334155" strokeWidth="5" />
        <rect x="210" y="76" width="160" height="160" rx="18" fill="#FFFFFF" />
        {/* Real QR corners */}
        <rect x="228" y="94" width="38" height="38" fill="#0F172A" />
        <rect x="314" y="94" width="38" height="38" fill="#0F172A" />
        <rect x="228" y="180" width="38" height="38" fill="#0F172A" />
        {/* Fake sticker overlay */}
        <g transform={`translate(${(1 - peel) * 18}, ${(1 - peel) * -14}) rotate(${-4 + peel * 4} 290 156)`}>
          <rect x="206" y="72" width="168" height="168" rx="16" fill="#FEE2E2" stroke={TECH_ACCENT.crimson} strokeWidth="6" />
          <rect x="224" y="90" width="36" height="36" fill={TECH_ACCENT.crimson} />
          <rect x="320" y="90" width="36" height="36" fill={TECH_ACCENT.crimson} />
          <rect x="224" y="186" width="36" height="36" fill={TECH_ACCENT.crimson} />
          <rect x="278" y="138" width="44" height="44" rx="6" fill={TECH_ACCENT.crimson} />
        </g>
        <text x="290" y="294" textAnchor="middle" fill={TECH_ACCENT.crimson} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">FAKE STICKER</text>
      </svg>
    </div>
  );
};

export const StickerSwapHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="640" height="340" viewBox="0 0 640 340">
      <rect x="86" y="64" width="184" height="212" rx="22" fill="#FFFFFF" stroke={TECH_ACCENT.navy} strokeWidth="6" />
      <text x="178" y="128" textAnchor="middle" fill={TECH_ACCENT.navy} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">MENU</text>
      <rect x="128" y="148" width="100" height="100" rx="10" fill={TECH_ACCENT.navy} />
      <rect x="370" y="64" width="184" height="212" rx="22" fill="#FFFFFF" stroke={TECH_ACCENT.crimson} strokeWidth="6" strokeDasharray="14 10" />
      <text x="462" y="128" textAnchor="middle" fill={TECH_ACCENT.crimson} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">METER</text>
      <rect x="412" y="148" width="100" height="100" rx="10" fill={TECH_ACCENT.crimson} />
    </svg>
  </div>
);

export const NormalSquareHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="520" height="340" viewBox="0 0 520 340">
      <rect x="130" y="40" width="260" height="260" rx="26" fill="#FFFFFF" stroke={TECH_ACCENT.cyan} strokeWidth="6" />
      {[0, 1, 2, 3, 4].map((r) =>
        [0, 1, 2, 3, 4].map((c) => ((r + c * 2) % 2 === 0 ? <rect key={`${r}-${c}`} x={162 + c * 40} y={72 + r * 40} width="32" height="32" rx="4" fill="#0F172A" /> : null)),
      )}
    </svg>
  </div>
);

export const CameraBlindHero: React.FC = () => {
  const frame = useCurrentFrame();
  const scanY = 86 + ((frame * 2.2) % 168);
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="580" height="340" viewBox="0 0 580 340">
        <rect x="160" y="46" width="260" height="248" rx="34" fill={TECH_ACCENT.deepNavy} stroke={TECH_ACCENT.cyan} strokeWidth="6" />
        <line x1="186" y1={scanY} x2="394" y2={scanY} stroke={TECH_ACCENT.cyan} strokeWidth="5" />
        <text x="290" y="182" textAnchor="middle" fill={TECH_ACCENT.ice} fontFamily="Inter, sans-serif" fontSize="28" fontWeight="900">REAL = ???</text>
      </svg>
    </div>
  );
};

export const ReadsSquaresHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="640" height="320" viewBox="0 0 640 320">
      <rect x="66" y="88" width="144" height="144" rx="18" fill={TECH_ACCENT.navy} />
      <rect x="92" y="114" width="92" height="92" rx="8" fill="#FFFFFF" />
      <line x1="226" y1="160" x2="318" y2="160" stroke={TECH_ACCENT.navy} strokeWidth="8" strokeLinecap="round" />
      <rect x="336" y="106" width="242" height="108" rx="22" fill="#FFFFFF" stroke={TECH_ACCENT.crimson} strokeWidth="6" />
      <text x="457" y="170" textAnchor="middle" fill={TECH_ACCENT.crimson} fontFamily="Inter, sans-serif" fontSize="26" fontWeight="900">pay-now.xyz</text>
    </svg>
  </div>
);

export const FakePaymentHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="600" height="350" viewBox="0 0 600 350">
      <rect x="90" y="54" width="420" height="242" rx="26" fill="#181018" stroke={TECH_ACCENT.crimson} strokeWidth="6" />
      <text x="300" y="114" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="26" fontWeight="900">PAY PARKING FEE</text>
      <rect x="144" y="144" width="312" height="46" rx="12" fill="#0F172A" stroke="#475569" strokeWidth="3" />
      <text x="300" y="174" textAnchor="middle" fill="#94A3B8" fontFamily="Inter, sans-serif" fontSize="18" fontWeight="700">Card Number ••••</text>
      <rect x="190" y="216" width="220" height="48" rx="24" fill={TECH_ACCENT.crimson} />
      <text x="300" y="248" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900">SUBMIT</text>
    </svg>
  </div>
);

export const TwoSecCheckHero: React.FC = () => {
  const frame = useCurrentFrame();
  const angle = interpolate(frame, [0, 90], [0, 360], { extrapolateRight: "clamp" });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="520" height="340" viewBox="0 0 520 340">
        <circle cx="260" cy="170" r="112" fill="#FFFFFF" stroke={TECH_ACCENT.navy} strokeWidth="10" />
        <line x1="260" y1="170" x2={260 + 70 * Math.sin((angle * Math.PI) / 180)} y2={170 - 70 * Math.cos((angle * Math.PI) / 180)} stroke={TECH_ACCENT.crimson} strokeWidth="8" strokeLinecap="round" />
        <text x="260" y="218" textAnchor="middle" fill={TECH_ACCENT.navy} fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900">2 SEC</text>
      </svg>
    </div>
  );
};

export const FeelEdgeHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="560" height="340" viewBox="0 0 560 340">
      <rect x="130" y="88" width="300" height="164" rx="22" fill="#101827" stroke="#334155" strokeWidth="5" />
      <path d="M 150 108 L 410 108 L 410 232 L 190 232 L 150 192 Z" fill="#FFFFFF" stroke={TECH_ACCENT.cyan} strokeWidth="6" />
      <path d="M 150 192 L 190 192 L 190 232 Z" fill={TECH_ACCENT.cyan} />
      <text x="295" y="178" textAnchor="middle" fill="#0F172A" fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900">RAISED EDGE</text>
    </svg>
  </div>
);

export const PreviewSealHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="640" height="340" viewBox="0 0 640 340">
      <rect x="76" y="72" width="488" height="90" rx="24" fill={TECH_ACCENT.deepNavy} stroke={TECH_ACCENT.cyan} strokeWidth="6" />
      <text x="320" y="128" textAnchor="middle" fill={TECH_ACCENT.cyan} fontFamily="Inter, sans-serif" fontSize="28" fontWeight="900">✓ citypark.gov</text>
      <rect x="76" y="190" width="488" height="90" rx="24" fill="#1F0B0E" stroke={TECH_ACCENT.crimson} strokeWidth="6" />
      <text x="320" y="246" textAnchor="middle" fill="#FCA5A5" fontFamily="Inter, sans-serif" fontSize="26" fontWeight="900">✕ citypark-pay.xyz</text>
    </svg>
  </div>
);
