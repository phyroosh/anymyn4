import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { TECH_ACCENT } from "./constants";

const easeOutCubic = Easing.out(Easing.cubic);

export const CantReadHookHero: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 1 + Math.sin(frame * 0.12) * 0.1;
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="580" height="340" viewBox="0 0 580 340">
        <rect x="64" y="96" width="170" height="118" rx="22" fill="#18182F" stroke={TECH_ACCENT.softIndigo} strokeWidth="5" />
        <text x="149" y="168" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="42" fontWeight="900">CAT</text>
        <line x1="250" y1="155" x2="314" y2="155" stroke={TECH_ACCENT.softIndigo} strokeWidth="6" strokeLinecap="round" />
        <polygon points="310,141 334,155 310,169" fill={TECH_ACCENT.softIndigo} />
        <rect x="348" y="96" width="170" height="118" rx="22" fill="#18182F" stroke={TECH_ACCENT.softIndigo} strokeWidth="5" />
        <circle cx="433" cy="144" r={16 * pulse} fill={TECH_ACCENT.softIndigo} />
        <text x="433" y="192" textAnchor="middle" fill={TECH_ACCENT.softIndigo} fontFamily="monospace" fontSize="22" fontWeight="900">[1.8, 7.6]</text>
        <text x="290" y="286" textAnchor="middle" fill={TECH_ACCENT.paleIndigo} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900" letterSpacing="2">WORD → MAP SPOT</text>
      </svg>
    </div>
  );
};

export const HugeWordTownHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="580" height="340" viewBox="0 0 580 340">
      <rect x="82" y="54" width="416" height="232" rx="26" fill="#EEF2FF" stroke={TECH_ACCENT.indigo} strokeWidth="6" />
      <line x1="82" y1="170" x2="498" y2="170" stroke={TECH_ACCENT.indigo} strokeOpacity="0.22" strokeWidth="4" />
      <line x1="290" y1="54" x2="290" y2="286" stroke={TECH_ACCENT.indigo} strokeOpacity="0.22" strokeWidth="4" />
      {[
        { x: 158, y: 112, t: "CAT" },
        { x: 214, y: 132, t: "DOG" },
        { x: 376, y: 114, t: "PIZZA" },
        { x: 422, y: 146, t: "CHEESE" },
        { x: 290, y: 236, t: "ROCKET" },
      ].map((p) => (
        <g key={p.t}>
          <circle cx={p.x} cy={p.y} r="9" fill={TECH_ACCENT.indigo} />
          <text x={p.x} y={p.y - 16} textAnchor="middle" fill={TECH_ACCENT.indigo} fontFamily="Inter, sans-serif" fontSize="16" fontWeight="900">{p.t}</text>
        </g>
      ))}
    </svg>
  </div>
);

export const CatDogNeighborsHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="580" height="340" viewBox="0 0 580 340">
      <rect x="108" y="68" width="364" height="204" rx="34" fill="#0F172A" stroke={TECH_ACCENT.cyan} strokeWidth="5" strokeDasharray="12 8" />
      <circle cx="222" cy="166" r="46" fill={TECH_ACCENT.cyan} fillOpacity="0.22" stroke={TECH_ACCENT.cyan} strokeWidth="5" />
      <text x="222" y="174" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="26" fontWeight="900">CAT</text>
      <circle cx="358" cy="166" r="46" fill={TECH_ACCENT.cyan} fillOpacity="0.22" stroke={TECH_ACCENT.cyan} strokeWidth="5" />
      <text x="358" y="174" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="26" fontWeight="900">DOG</text>
      <line x1="268" y1="166" x2="312" y2="166" stroke={TECH_ACCENT.cyan} strokeWidth="5" />
      <text x="290" y="308" textAnchor="middle" fill={TECH_ACCENT.cyan} fontFamily="Inter, sans-serif" fontSize="19" fontWeight="900" letterSpacing="2">NEXT-DOOR NEIGHBORS</text>
    </svg>
  </div>
);

export const PizzaVsRocketHero: React.FC = () => {
  const frame = useCurrentFrame();
  const dash = interpolate(frame, [0, 140], [220, 0], { extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="580" height="340" viewBox="0 0 580 340">
        <rect x="64" y="88" width="212" height="118" rx="22" fill="#1E1B4B" stroke={TECH_ACCENT.amber} strokeWidth="5" />
        <text x="170" y="138" textAnchor="middle" fill={TECH_ACCENT.amber} fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900">PIZZA • CHEESE</text>
        <text x="170" y="172" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="16" fontWeight="800">FOOD ZONE</text>
        <line x1="276" y1="148" x2="394" y2="226" stroke={TECH_ACCENT.amber} strokeWidth="5" strokeDasharray="10 8" strokeDashoffset={dash} />
        <rect x="386" y="178" width="142" height="94" rx="22" fill="#1E1B4B" stroke="#FFFFFF" strokeWidth="4" />
        <text x="457" y="224" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900">ROCKET</text>
        <text x="457" y="252" textAnchor="middle" fill={TECH_ACCENT.amber} fontFamily="Inter, sans-serif" fontSize="14" fontWeight="900">FAR AWAY</text>
      </svg>
    </div>
  );
};

export const NumberPinsHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="580" height="340" viewBox="0 0 580 340">
      {[
        { label: "cat", vals: "0.81   0.14   0.92", y: 84 },
        { label: "dog", vals: "0.79   0.18   0.88", y: 156 },
        { label: "rocket", vals: "0.09   0.94   0.22", y: 228 },
      ].map((r) => (
        <g key={r.label}>
          <rect x="86" y={r.y} width="408" height="54" rx="14" fill="#EEF2FF" stroke={TECH_ACCENT.indigo} strokeWidth="4" />
          <text x="116" y={r.y + 35} fill={TECH_ACCENT.indigo} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">{r.label}</text>
          <text x="466" y={r.y + 35} textAnchor="end" fill={TECH_ACCENT.indigo} fontFamily="monospace" fontSize="20" fontWeight="800">[{r.vals}]</text>
        </g>
      ))}
    </svg>
  </div>
);

export const CloseSpotsHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="580" height="340" viewBox="0 0 580 340">
      <circle cx="290" cy="158" r="98" fill={TECH_ACCENT.cyan} fillOpacity="0.1" stroke={TECH_ACCENT.cyan} strokeWidth="5" />
      <circle cx="250" cy="136" r="14" fill={TECH_ACCENT.cyan} />
      <circle cx="312" cy="144" r="14" fill="#FFFFFF" />
      <circle cx="276" cy="186" r="14" fill={TECH_ACCENT.cyan} />
      <circle cx="326" cy="190" r="11" fill="#FFFFFF" />
      <text x="290" y="300" textAnchor="middle" fill={TECH_ACCENT.cyan} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900" letterSpacing="2">SIMILAR = CLUSTERED</text>
    </svg>
  </div>
);

export const ChecksDistanceHero: React.FC = () => {
  const frame = useCurrentFrame();
  const w = interpolate(frame, [0, 120], [40, 210], { extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="580" height="340" viewBox="0 0 580 340">
        <line x1="120" y1="168" x2="460" y2="168" stroke="#CBD5E1" strokeWidth="8" strokeLinecap="round" />
        <line x1="160" y1="168" x2={160 + w} y2="168" stroke={TECH_ACCENT.indigo} strokeWidth="10" strokeLinecap="round" />
        <circle cx="160" cy="168" r="22" fill={TECH_ACCENT.indigo} />
        <circle cx="420" cy="168" r="22" fill={TECH_ACCENT.indigo} />
        <text x="160" y="226" textAnchor="middle" fill={TECH_ACCENT.indigo} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900">CAT</text>
        <text x="420" y="226" textAnchor="middle" fill={TECH_ACCENT.indigo} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900">ROCKET</text>
        <rect x="200" y="66" width="180" height="46" rx="23" fill={TECH_ACCENT.indigo} />
        <text x="290" y="96" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900">GAP = 6.89</text>
      </svg>
    </div>
  );
};

export const FastMathSealHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="580" height="320" viewBox="0 0 580 320">
      <rect x="78" y="80" width="424" height="160" rx="80" fill="#18182F" stroke={TECH_ACCENT.amber} strokeWidth="6" />
      <text x="290" y="156" textAnchor="middle" fill={TECH_ACCENT.amber} fontFamily="Inter, sans-serif" fontSize="50" fontWeight="900">WORD MAP</text>
      <text x="290" y="198" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="18" fontWeight="800" letterSpacing="3">FAST MATH, NOT FEELINGS</text>
    </svg>
  </div>
);
