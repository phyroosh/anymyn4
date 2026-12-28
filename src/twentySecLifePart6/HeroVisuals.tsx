import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { LIFE_ACCENT } from "./constants";

const easeOutCubic = Easing.out(Easing.cubic);

export const HookSlowPlayerHero: React.FC = () => {
  const frame = useCurrentFrame();
  const w = interpolate(frame, [0, 140], [280, 120], { extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="580" height="320" viewBox="0 0 580 320">
        <rect x="120" y="132" width="340" height="56" rx="28" fill="#0E263D" stroke={LIFE_ACCENT.sky} strokeWidth="5" />
        <rect x="120" y="132" width={w} height="56" rx="28" fill={LIFE_ACCENT.sky} />
        <text x="290" y="238" textAnchor="middle" fill={LIFE_ACCENT.paleSky} fontFamily="Inter, sans-serif" fontSize="24" fontWeight="800" letterSpacing="2">SPEED</text>
      </svg>
    </div>
  );
};

export const ExpectShineHero: React.FC = () => {
  const frame = useCurrentFrame();
  const s = interpolate(frame, [0, 110], [0.85, 1.08], { extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="340" viewBox="0 0 560 340" style={{ transform: `scale(${s})` }}>
        <polygon points="280,68 308,144 388,144 322,190 346,266 280,220 214,266 238,190 172,144 252,144" fill={LIFE_ACCENT.sapphire} />
      </svg>
    </div>
  );
};

export const RisingStarsHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="620" height="330" viewBox="0 0 620 330">
      {[170, 310, 450].map((cx, i) => (
        <g key={cx} transform={`translate(${cx}, ${185 - i * 24})`}>
          <circle cx="0" cy="0" r="46" fill="#FFFFFF" />
          <text x="0" y="10" textAnchor="middle" fill={LIFE_ACCENT.sapphire} fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900">★</text>
        </g>
      ))}
    </svg>
  </div>
);

export const TeachersHopeHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="560" height="330" viewBox="0 0 560 330">
      <circle cx="280" cy="165" r="102" fill="#0E263D" stroke={LIFE_ACCENT.sky} strokeWidth="8" />
      <text x="280" y="177" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900" letterSpacing="3">HOPE</text>
    </svg>
  </div>
);

export const WarmSmilesHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="620" height="330" viewBox="0 0 620 330">
      {[155, 310, 465].map((cx, i) => (
        <g key={cx}>
          <rect x={cx - 66} y="108" width="132" height="114" rx="24" fill="#E0F2FE" stroke={LIFE_ACCENT.sapphire} strokeWidth="6" />
          <text x={cx} y="175" textAnchor="middle" fill={LIFE_ACCENT.sapphire} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">{["WARM", "HINTS", "TIME"][i]}</text>
        </g>
      ))}
    </svg>
  </div>
);

export const TinyMirrorHero: React.FC = () => {
  const frame = useCurrentFrame();
  const h = interpolate(frame, [0, 140], [90, 210], { extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="580" height="340" viewBox="0 0 580 340">
        <rect x="190" y="64" width="200" height="212" rx="100" fill={LIFE_ACCENT.deepNavy} stroke="#FFFFFF" strokeWidth="8" />
        <line x1="230" y1={270 - h} x2="350" y2={270 - h} stroke={LIFE_ACCENT.paleSky} strokeWidth="8" strokeLinecap="round" />
        <text x="290" y="182" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="26" fontWeight="900" letterSpacing="2">MIRROR</text>
      </svg>
    </div>
  );
};

export const BetBigSealHero: React.FC = () => {
  const frame = useCurrentFrame();
  const y = interpolate(frame, [160, 290], [22, -16], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="340" viewBox="0 0 560 340">
        <circle cx="280" cy="170" r="108" fill="#0E263D" stroke={LIFE_ACCENT.sky} strokeWidth="8" />
        <g transform={`translate(0, ${y})`}>
          <polygon points="280,104 326,174 294,174 294,228 266,228 266,174 234,174" fill={LIFE_ACCENT.sky} />
        </g>
      </svg>
    </div>
  );
};
