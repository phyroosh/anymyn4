import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { SPACE_ACCENT } from "./constants";

const easeOutCubic = Easing.out(Easing.cubic);

export const SunWideHookHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="560" height="360" viewBox="0 0 560 360">
      <circle cx="280" cy="180" r="142" fill={SPACE_ACCENT.warmGold} fillOpacity="0.18" />
      <circle cx="280" cy="180" r="108" fill={SPACE_ACCENT.warmGold} />
      {Array.from({ length: 11 }).map((_, i) => (
        <circle key={i} cx={190 + i * 18} cy="180" r="6" fill={SPACE_ACCENT.deepViolet} />
      ))}
      <rect x="172" y="294" width="216" height="40" rx="20" fill={SPACE_ACCENT.deepViolet} />
      <text x="280" y="321" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900">109 EARTHS WIDE</text>
    </svg>
  </div>
);

export const SoundsBrokenHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="620" height="320" viewBox="0 0 620 320">
      <rect x="46" y="72" width="528" height="176" rx="30" fill="#FFFFFF" stroke={SPACE_ACCENT.deepViolet} strokeWidth="6" />
      <text x="165" y="176" textAnchor="middle" fill={SPACE_ACCENT.deepViolet} fontFamily="Inter, sans-serif" fontSize="64" fontWeight="900">109</text>
      <text x="260" y="172" textAnchor="middle" fill={SPACE_ACCENT.softViolet} fontFamily="Inter, sans-serif" fontSize="52" fontWeight="900">→</text>
      <text x="430" y="176" textAnchor="middle" fill={SPACE_ACCENT.deepViolet} fontFamily="Inter, sans-serif" fontSize="54" fontWeight="900">1.3M?</text>
      <text x="310" y="220" textAnchor="middle" fill="#4C1D95" fontFamily="Inter, sans-serif" fontSize="18" fontWeight="800" letterSpacing="2">WIDTH VS VOLUME</text>
    </svg>
  </div>
);

export const MarbleLineHero: React.FC = () => {
  const frame = useCurrentFrame();
  const count = Math.min(10, Math.max(2, Math.floor(interpolate(frame, [0, 220], [2, 10.9], { extrapolateRight: "clamp" }))));
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="620" height="300" viewBox="0 0 620 300">
        <line x1="60" y1="184" x2="560" y2="184" stroke={SPACE_ACCENT.softViolet} strokeOpacity="0.4" strokeWidth="6" strokeLinecap="round" />
        {Array.from({ length: count }).map((_, i) => (
          <circle key={i} cx={88 + i * 49} cy="150" r="19" fill={SPACE_ACCENT.softViolet} stroke="#FFFFFF" strokeWidth="3" />
        ))}
        <rect x="220" y="216" width="180" height="42" rx="21" fill={SPACE_ACCENT.deepViolet} />
        <text x="310" y="244" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">10 IN A ROW</text>
      </svg>
    </div>
  );
};

export const FlatFloor100Hero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="560" height="360" viewBox="0 0 560 360">
      <rect x="148" y="34" width="264" height="264" rx="24" fill="#2E1065" stroke={SPACE_ACCENT.warmGold} strokeWidth="6" />
      {Array.from({ length: 10 }).map((_, r) =>
        Array.from({ length: 10 }).map((__, c) => (
          <circle key={`${r}-${c}`} cx={172 + c * 24} cy={58 + r * 24} r="7" fill={SPACE_ACCENT.warmGold} />
        ))
      )}
      <text x="280" y="336" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="28" fontWeight="900">10 × 10 = 100</text>
    </svg>
  </div>
);

export const StackBox1000Hero: React.FC = () => {
  const frame = useCurrentFrame();
  const layers = Math.min(5, Math.max(1, Math.floor(interpolate(frame, [0, 260], [1, 5.9], { extrapolateRight: "clamp", easing: easeOutCubic }))));
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="360" viewBox="0 0 560 360">
        {Array.from({ length: layers }).map((_, i) => {
          const y = 236 - i * 34;
          return (
            <g key={i}>
              <polygon points={`280,${y - 44} 400,${y} 280,${y + 44} 160,${y}`} fill={i === layers - 1 ? SPACE_ACCENT.softViolet : "#EDE9FE"} stroke={SPACE_ACCENT.deepViolet} strokeWidth="4" />
            </g>
          );
        })}
        <rect x="160" y="294" width="240" height="44" rx="22" fill={SPACE_ACCENT.deepViolet} />
        <text x="280" y="324" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900">10³ = 1,000</text>
      </svg>
    </div>
  );
};

export const SunSneakyGameHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="600" height="350" viewBox="0 0 600 350">
      <rect x="74" y="196" width="84" height="84" rx="14" fill="#2A2242" stroke={SPACE_ACCENT.warmGold} strokeWidth="5" />
      <text x="116" y="314" textAnchor="middle" fill={SPACE_ACCENT.paleLavender} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="800">10³ BOX</text>
      <circle cx="386" cy="176" r="126" fill={SPACE_ACCENT.warmGold} fillOpacity="0.22" stroke={SPACE_ACCENT.warmGold} strokeWidth="7" />
      <text x="386" y="186" textAnchor="middle" fill={SPACE_ACCENT.warmGold} fontFamily="Inter, sans-serif" fontSize="42" fontWeight="900">109³</text>
      <text x="386" y="224" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="800">THE SUN</text>
    </svg>
  </div>
);

export const ThreeDirectionsHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="560" height="360" viewBox="0 0 560 360">
      <line x1="280" y1="210" x2="280" y2="68" stroke={SPACE_ACCENT.deepViolet} strokeWidth="10" strokeLinecap="round" />
      <polygon points="262,76 298,76 280,46" fill={SPACE_ACCENT.deepViolet} />
      <line x1="280" y1="210" x2="430" y2="210" stroke={SPACE_ACCENT.deepViolet} strokeWidth="10" strokeLinecap="round" />
      <polygon points="422,192 422,228 454,210" fill={SPACE_ACCENT.deepViolet} />
      <line x1="280" y1="210" x2="150" y2="294" stroke={SPACE_ACCENT.deepViolet} strokeWidth="10" strokeLinecap="round" />
      <polygon points="150,274 170,304 132,306" fill={SPACE_ACCENT.deepViolet} />
      <text x="342" y="76" fill={SPACE_ACCENT.deepViolet} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">TALL</text>
      <text x="454" y="252" textAnchor="middle" fill={SPACE_ACCENT.deepViolet} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">WIDE</text>
      <text x="196" y="330" textAnchor="middle" fill={SPACE_ACCENT.deepViolet} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">DEEP</text>
    </svg>
  </div>
);

export const MillionEarthsPourHero: React.FC = () => {
  const dots = [];
  for (let i = 0; i < 42; i++) {
    const a = i * 2.39996;
    const rad = Math.sqrt(i / 42) * 86;
    dots.push({ x: 280 + Math.cos(a) * rad, y: 164 + Math.sin(a) * rad });
  }
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="360" viewBox="0 0 560 360">
        <circle cx="280" cy="164" r="110" fill="#18122B" stroke={SPACE_ACCENT.warmGold} strokeWidth="7" />
        {dots.map((d, idx) => (
          <circle key={idx} cx={d.x} cy={d.y} r="7" fill={SPACE_ACCENT.warmGold} />
        ))}
        <rect x="148" y="290" width="264" height="44" rx="22" fill={SPACE_ACCENT.warmGold} />
        <text x="280" y="320" textAnchor="middle" fill={SPACE_ACCENT.deepViolet} fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900">~1,300,000 EARTHS</text>
      </svg>
    </div>
  );
};

export const Explode3dSealHero: React.FC = () => {
  const frame = useCurrentFrame();
  const rot = frame * 0.55;
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="360" viewBox="0 0 560 360">
        <g transform={`translate(280,180) rotate(${rot})`}>
          <circle cx="0" cy="0" r="134" fill="none" stroke={SPACE_ACCENT.deepViolet} strokeOpacity="0.35" strokeWidth="5" strokeDasharray="14 10" />
          <circle cx="0" cy="-134" r="12" fill={SPACE_ACCENT.deepViolet} />
        </g>
        <circle cx="280" cy="180" r="98" fill="#FFFFFF" stroke={SPACE_ACCENT.deepViolet} strokeWidth="6" />
        <text x="280" y="176" textAnchor="middle" fill={SPACE_ACCENT.deepViolet} fontFamily="Inter, sans-serif" fontSize="42" fontWeight="900">109³</text>
        <text x="280" y="216" textAnchor="middle" fill="#4C1D95" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900">≈ 1.3M EARTHS</text>
      </svg>
    </div>
  );
};
