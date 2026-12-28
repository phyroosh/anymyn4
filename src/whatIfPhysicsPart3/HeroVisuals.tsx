import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { SPACE_ACCENT } from "./constants";

const easeOutCubic = Easing.out(Easing.cubic);

export const StarSilenceHookHero: React.FC = () => {
  const frame = useCurrentFrame();
  const rPulse = 104 + Math.sin(frame * 0.08) * 14;
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="360" viewBox="0 0 560 360">
        <circle cx="280" cy="176" r={rPulse} fill={SPACE_ACCENT.warmGold} fillOpacity="0.16" />
        <circle cx="280" cy="176" r="76" fill={SPACE_ACCENT.warmGold} fillOpacity="0.35" stroke={SPACE_ACCENT.warmGold} strokeWidth="5" />
        <polygon points="244,158 268,158 292,138 292,214 268,194 244,194" fill="#FFFFFF" />
        <line x1="308" y1="158" x2="338" y2="194" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" />
        <line x1="338" y1="158" x2="308" y2="194" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" />
        <rect x="200" y="286" width="160" height="40" rx="20" fill={SPACE_ACCENT.deepViolet} />
        <text x="280" y="313" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900">0 dB · MUTE</text>
      </svg>
    </div>
  );
};

export const MovieBoomsHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="580" height="340" viewBox="0 0 580 340">
      <rect x="96" y="72" width="388" height="200" rx="24" fill="#FFFFFF" stroke={SPACE_ACCENT.deepViolet} strokeWidth="6" />
      <rect x="96" y="72" width="388" height="52" rx="18" fill={SPACE_ACCENT.deepViolet} />
      <line x1="150" y1="72" x2="128" y2="124" stroke="#FFFFFF" strokeWidth="10" />
      <line x1="230" y1="72" x2="208" y2="124" stroke="#FFFFFF" strokeWidth="10" />
      <line x1="310" y1="72" x2="288" y2="124" stroke="#FFFFFF" strokeWidth="10" />
      <line x1="390" y1="72" x2="368" y2="124" stroke="#FFFFFF" strokeWidth="10" />
      <text x="290" y="218" textAnchor="middle" fill={SPACE_ACCENT.deepViolet} fontFamily="Inter, sans-serif" fontSize="64" fontWeight="900" letterSpacing="4">BOOM!</text>
    </svg>
  </div>
);

export const ZeroPopsHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="620" height="320" viewBox="0 0 620 320">
      <rect x="58" y="64" width="504" height="192" rx="28" fill="#18122B" stroke={SPACE_ACCENT.softViolet} strokeWidth="5" />
      <line x1="94" y1="160" x2="526" y2="160" stroke={SPACE_ACCENT.softViolet} strokeWidth="8" strokeLinecap="round" />
      <rect x="210" y="210" width="200" height="36" rx="18" fill={SPACE_ACCENT.deepViolet} />
      <text x="310" y="235" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="18" fontWeight="900">FLATLINE · 0 dB</text>
    </svg>
  </div>
);

export const NoMagicSignalHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="560" height="320" viewBox="0 0 560 320">
      <rect x="74" y="68" width="412" height="184" rx="92" fill={SPACE_ACCENT.warmGold} />
      <text x="280" y="176" textAnchor="middle" fill={SPACE_ACCENT.deepViolet} fontFamily="Inter, sans-serif" fontSize="48" fontWeight="900">NEEDS MATTER</text>
    </svg>
  </div>
);

export const DominoRowHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="600" height="340" viewBox="0 0 600 340">
      <line x1="60" y1="260" x2="540" y2="260" stroke={SPACE_ACCENT.deepViolet} strokeWidth="8" strokeLinecap="round" />
      {[100, 175, 250, 325, 400, 475].map((x) => (
        <g key={x}>
          <rect x={x - 18} y="106" width="36" height="150" rx="8" fill="#FFFFFF" stroke={SPACE_ACCENT.deepViolet} strokeWidth="5" />
          <line x1={x - 12} y1="181" x2={x + 12} y2="181" stroke={SPACE_ACCENT.deepViolet} strokeWidth="3" />
          <circle cx={x} cy="142" r="5" fill={SPACE_ACCENT.deepViolet} />
          <circle cx={x} cy="218" r="5" fill={SPACE_ACCENT.deepViolet} />
        </g>
      ))}
    </svg>
  </div>
);

export const ClapChainHero: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="640" height="340" viewBox="0 0 640 340">
        <line x1="48" y1="256" x2="600" y2="256" stroke={SPACE_ACCENT.warmGold} strokeOpacity="0.45" strokeWidth="6" strokeLinecap="round" />
        {[92, 164, 236, 308, 380].map((x, i) => {
          const trig = 40 + i * 28;
          const rot = interpolate(frame, [trig, trig + 22], [0, 24], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutCubic });
          return (
            <g key={x} transform={`translate(${x},256) rotate(${rot})`}>
              <rect x="-15" y="-142" width="30" height="142" rx="7" fill={SPACE_ACCENT.warmGold} />
              <line x1="-10" y1="-71" x2="10" y2="-71" stroke="#18122B" strokeWidth="3" />
            </g>
          );
        })}
        <circle cx="540" cy="184" r="46" fill="#18122B" stroke={SPACE_ACCENT.warmGold} strokeWidth="6" />
        <text x="540" y="192" textAnchor="middle" fill={SPACE_ACCENT.warmGold} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">EAR</text>
      </svg>
    </div>
  );
};

export const EarthPackedAirHero: React.FC = () => {
  const frame = useCurrentFrame();
  const dots = [];
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 6; c++) {
      const dx = Math.sin(frame * 0.25 + r * 1.3 + c) * 4;
      dots.push({ x: 155 + c * 58 + dx, y: 88 + r * 54 });
    }
  }
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="600" height="330" viewBox="0 0 600 330">
        <rect x="108" y="48" width="384" height="236" rx="28" fill="#EDE9FE" stroke={SPACE_ACCENT.deepViolet} strokeWidth="5" />
        {dots.map((d, idx) => (
          <circle key={idx} cx={d.x} cy={d.y} r="14" fill={SPACE_ACCENT.deepViolet} />
        ))}
      </svg>
    </div>
  );
};

export const SoundSpeed767Hero: React.FC = () => {
  const frame = useCurrentFrame();
  const r = 104 + ((frame * 2.2) % 44);
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="600" height="340" viewBox="0 0 600 340">
        <circle cx="300" cy="170" r={r} fill="none" stroke={SPACE_ACCENT.softViolet} strokeOpacity="0.32" strokeWidth="5" />
        <rect x="116" y="102" width="368" height="136" rx="68" fill="#18122B" stroke={SPACE_ACCENT.softViolet} strokeWidth="6" />
        <text x="300" y="176" textAnchor="middle" fill={SPACE_ACCENT.softViolet} fontFamily="Inter, sans-serif" fontSize="64" fontWeight="900">767 MPH</text>
        <text x="300" y="212" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="18" fontWeight="800" letterSpacing="3">IN EARTH AIR</text>
      </svg>
    </div>
  );
};

export const EmptySpaceGapHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="640" height="320" viewBox="0 0 640 320">
      <rect x="52" y="56" width="536" height="208" rx="28" fill="#EDE9FE" stroke={SPACE_ACCENT.deepViolet} strokeWidth="5" strokeDasharray="14 10" />
      <circle cx="116" cy="160" r="18" fill={SPACE_ACCENT.deepViolet} />
      <circle cx="524" cy="160" r="18" fill={SPACE_ACCENT.deepViolet} />
      <line x1="158" y1="160" x2="482" y2="160" stroke={SPACE_ACCENT.deepViolet} strokeOpacity="0.35" strokeWidth="4" strokeDasharray="8 12" />
      <text x="320" y="148" textAnchor="middle" fill={SPACE_ACCENT.deepViolet} fontFamily="Inter, sans-serif" fontSize="28" fontWeight="900">EMPTY GAP</text>
      <text x="320" y="190" textAnchor="middle" fill="#4C1D95" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="700">TOO FAR TO BUMP</text>
    </svg>
  </div>
);

export const ZeroSoundSealHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="560" height="360" viewBox="0 0 560 360">
      <circle cx="280" cy="180" r="126" fill="none" stroke={SPACE_ACCENT.warmGold} strokeOpacity="0.35" strokeWidth="4" strokeDasharray="12 12" />
      <circle cx="280" cy="180" r="98" fill="#141024" stroke={SPACE_ACCENT.warmGold} strokeWidth="6" />
      <text x="280" y="176" textAnchor="middle" fill={SPACE_ACCENT.warmGold} fontFamily="Inter, sans-serif" fontSize="60" fontWeight="900">0 dB</text>
      <text x="280" y="216" textAnchor="middle" fill={SPACE_ACCENT.paleLavender} fontFamily="Inter, sans-serif" fontSize="18" fontWeight="800">NO DOMINOES</text>
    </svg>
  </div>
);

export const MoviesFakeBoomHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="560" height="320" viewBox="0 0 560 320">
      <rect x="92" y="78" width="376" height="164" rx="82" fill="#FFFFFF" stroke={SPACE_ACCENT.deepViolet} strokeWidth="8" />
      <circle cx="178" cy="160" r="56" fill={SPACE_ACCENT.deepViolet} />
      <text x="330" y="176" textAnchor="middle" fill={SPACE_ACCENT.deepViolet} fontFamily="Inter, sans-serif" fontSize="44" fontWeight="900">MUTE</text>
    </svg>
  </div>
);
