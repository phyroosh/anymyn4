import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { BIZ_ACCENT } from "./constants";

const easeOutCubic = Easing.out(Easing.cubic);

export const MilkDoorHookHero: React.FC = () => {
  const frame = useCurrentFrame();
  const bob = Math.sin(frame * 0.12) * 5;
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="620" height="360" viewBox="0 0 620 360">
        {/* Milk jug */}
        <g transform={`translate(0, ${bob})`}>
          <rect x="242" y="92" width="136" height="176" rx="26" fill="#FFFFFF" stroke={BIZ_ACCENT.gold} strokeWidth="6" />
          <rect x="278" y="64" width="64" height="32" rx="10" fill={BIZ_ACCENT.amber} />
          <rect x="262" y="158" width="96" height="62" rx="10" fill={BIZ_ACCENT.burntOrange} />
          <text x="310" y="199" textAnchor="middle" fill={BIZ_ACCENT.gold} fontFamily="Inter, sans-serif" fontSize="30" fontWeight="900">MILK</text>
        </g>
        <text x="310" y="324" textAnchor="middle" fill={BIZ_ACCENT.gold} fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900" letterSpacing="3">ALWAYS AT THE BACK</text>
      </svg>
    </div>
  );
};

export const BackWallPlanHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="640" height="350" viewBox="0 0 640 350">
      <rect x="64" y="48" width="512" height="244" rx="22" fill="#FFFFFF" stroke={BIZ_ACCENT.burntOrange} strokeWidth="7" />
      {/* Aisles */}
      {[180, 260, 340, 420].map((x) => (
        <rect key={x} x={x} y="98" width="44" height="140" rx="8" fill="#E5E7EB" stroke="#9CA3AF" strokeWidth="3" />
      ))}
      {/* Door marker */}
      <rect x="78" y="142" width="52" height="58" rx="8" fill="#1F2937" />
      <text x="104" y="178" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="14" fontWeight="900">IN</text>
      {/* Back wall milk */}
      <rect x="498" y="74" width="60" height="192" rx="10" fill={BIZ_ACCENT.burntOrange} />
      <text x="528" y="176" textAnchor="middle" fill={BIZ_ACCENT.gold} fontFamily="Inter, sans-serif" fontSize="16" fontWeight="900" transform="rotate(-90 528 176)">MILK WALL</text>
      <text x="320" y="330" textAnchor="middle" fill={BIZ_ACCENT.burntOrange} fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900" letterSpacing="2">STORE FLOOR PLAN</text>
    </svg>
  </div>
);

export const SnackGauntletHero: React.FC = () => {
  const frame = useCurrentFrame();
  const walkX = interpolate(frame, [10, 180], [90, 520], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="660" height="340" viewBox="0 0 660 340">
        {[
          { x: 48, label: "CANDY" },
          { x: 242, label: "CHIPS" },
          { x: 436, label: "BAKERY" },
        ].map((it) => (
          <g key={it.label}>
            <rect x={it.x} y="66" width="174" height="132" rx="22" fill="#1C1917" stroke={BIZ_ACCENT.amber} strokeWidth="5" />
            <text x={it.x + 87} y="142" textAnchor="middle" fill={BIZ_ACCENT.gold} fontFamily="Inter, sans-serif" fontSize="28" fontWeight="900">{it.label}</text>
          </g>
        ))}
        <line x1="76" y1="254" x2="584" y2="254" stroke="#57534E" strokeWidth="8" strokeLinecap="round" />
        <line x1="76" y1="254" x2={walkX} y2="254" stroke={BIZ_ACCENT.amber} strokeWidth="10" strokeLinecap="round" />
        <circle cx={walkX} cy="254" r="16" fill={BIZ_ACCENT.gold} />
        <text x="330" y="308" textAnchor="middle" fill={BIZ_ACCENT.gold} fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900" letterSpacing="2">IMPULSE GAUNTLET</text>
      </svg>
    </div>
  );
};

export const ImpulseGrabHero: React.FC = () => {
  const frame = useCurrentFrame();
  const pop = interpolate(frame, [0, 30], [0.85, 1.04], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="620" height="350" viewBox="0 0 620 350">
        <g transform={`translate(310,175) scale(${pop}) translate(-310,-175)`}>
          <rect x="130" y="72" width="360" height="204" rx="28" fill={BIZ_ACCENT.gold} stroke={BIZ_ACCENT.espresso} strokeWidth="8" />
          <text x="310" y="152" textAnchor="middle" fill={BIZ_ACCENT.espresso} fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900">+1 SNACK</text>
          <text x="310" y="226" textAnchor="middle" fill={BIZ_ACCENT.espresso} fontFamily="Inter, sans-serif" fontSize="72" fontWeight="900">+$5.00</text>
        </g>
      </svg>
    </div>
  );
};

export const ReceiptJumpHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="640" height="350" viewBox="0 0 640 350">
      <rect x="48" y="68" width="234" height="202" rx="24" fill="#FFFFFF" stroke="#9CA3AF" strokeWidth="6" />
      <text x="165" y="136" textAnchor="middle" fill="#6B7280" fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900">MILK ONLY</text>
      <text x="165" y="216" textAnchor="middle" fill="#1F2937" fontFamily="Inter, sans-serif" fontSize="76" fontWeight="900">$4</text>
      <text x="320" y="182" textAnchor="middle" fill={BIZ_ACCENT.burntOrange} fontFamily="Inter, sans-serif" fontSize="42" fontWeight="900">→</text>
      <rect x="358" y="68" width="234" height="202" rx="24" fill={BIZ_ACCENT.cream} stroke={BIZ_ACCENT.burntOrange} strokeWidth="8" />
      <text x="475" y="136" textAnchor="middle" fill={BIZ_ACCENT.burntOrange} fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900">WITH SNACK</text>
      <text x="475" y="216" textAnchor="middle" fill={BIZ_ACCENT.burntOrange} fontFamily="Inter, sans-serif" fontSize="76" fontWeight="900">$9</text>
    </svg>
  </div>
);

export const NotBadDesignHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="620" height="340" viewBox="0 0 620 340">
      <rect x="86" y="74" width="448" height="190" rx="26" fill="#1C1917" stroke={BIZ_ACCENT.amber} strokeWidth="6" />
      <text x="310" y="158" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="42" fontWeight="900">BY DESIGN</text>
      <text x="310" y="216" textAnchor="middle" fill={BIZ_ACCENT.gold} fontFamily="Inter, sans-serif" fontSize="28" fontWeight="900" letterSpacing="3">NOT AN ACCIDENT</text>
    </svg>
  </div>
);

export const ProfitPathSealHero: React.FC = () => {
  const frame = useCurrentFrame();
  const rot = frame * 0.45;
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="360" viewBox="0 0 560 360">
        <g transform={`translate(280,180) rotate(${rot})`}>
          <circle cx="0" cy="0" r="134" fill="none" stroke={BIZ_ACCENT.gold} strokeOpacity="0.55" strokeWidth="4" strokeDasharray="12 10" />
          <circle cx="0" cy="-134" r="10" fill={BIZ_ACCENT.gold} />
        </g>
        <circle cx="280" cy="180" r="106" fill={BIZ_ACCENT.espresso} stroke={BIZ_ACCENT.gold} strokeWidth="6" />
        <text x="280" y="168" textAnchor="middle" fill={BIZ_ACCENT.gold} fontFamily="Inter, sans-serif" fontSize="28" fontWeight="900">PROFIT</text>
        <text x="280" y="214" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900">PATH</text>
      </svg>
    </div>
  );
};
