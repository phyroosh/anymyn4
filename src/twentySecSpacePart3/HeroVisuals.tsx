import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { SPACE_ACCENT } from "./constants";

const easeOutCubic = Easing.out(Easing.cubic);

export const ZeroGMythHero: React.FC = () => {
  const frame = useCurrentFrame();
  const rot = frame * 0.5;
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="360" viewBox="0 0 560 360">
        <g transform={`translate(280,180) rotate(${rot})`}>
          <circle cx="0" cy="0" r="128" fill="none" stroke={SPACE_ACCENT.warmGold} strokeOpacity="0.35" strokeWidth="4" strokeDasharray="14 10" />
          <circle cx="128" cy="0" r="12" fill={SPACE_ACCENT.warmGold} />
        </g>
        <circle cx="280" cy="180" r="96" fill="#18122B" stroke={SPACE_ACCENT.warmGold} strokeWidth="6" />
        <text x="280" y="202" textAnchor="middle" fill={SPACE_ACCENT.warmGold} fontFamily="Inter, sans-serif" fontSize="82" fontWeight="900">0g</text>
        <line x1="208" y1="252" x2="352" y2="108" stroke="#FFFFFF" strokeWidth="10" strokeLinecap="round" />
        <rect x="196" y="290" width="168" height="40" rx="20" fill={SPACE_ACCENT.deepViolet} />
        <text x="280" y="317" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900">MYTH BUSTED</text>
      </svg>
    </div>
  );
};

export const BallThrowHero: React.FC = () => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [0, 210], [0.1, 0.96], { extrapolateRight: "clamp", easing: easeOutCubic });
  const bx = 96 + 380 * t;
  const by = 228 - Math.sin(t * Math.PI) * 140;
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="600" height="340" viewBox="0 0 600 340">
        <path d="M 60 250 Q 300 218 540 250 L 540 300 L 60 300 Z" fill="#EDE9FE" stroke={SPACE_ACCENT.deepViolet} strokeWidth="4" />
        <path d="M 96 228 Q 286 48 476 228" fill="none" stroke={SPACE_ACCENT.deepViolet} strokeWidth="6" strokeDasharray="12 10" strokeLinecap="round" />
        <circle cx={bx} cy={by} r="22" fill="#FFFFFF" stroke={SPACE_ACCENT.deepViolet} strokeWidth="6" />
        <path d={`M ${bx - 12} ${by - 10} Q ${bx} ${by} ${bx - 12} ${by + 10}`} fill="none" stroke={SPACE_ACCENT.deepViolet} strokeWidth="3" />
        <text x="300" y="284" textAnchor="middle" fill={SPACE_ACCENT.deepViolet} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900" letterSpacing="2">EARTH GRAVITY PULL</text>
      </svg>
    </div>
  );
};

export const ThrowHarderHero: React.FC = () => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [8, 190], [0.12, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="620" height="350" viewBox="0 0 620 350">
        <circle cx="310" cy="480" r="290" fill="#18122B" stroke={SPACE_ACCENT.softViolet} strokeWidth="6" />
        <path d="M 180 212 Q 260 112 318 190" fill="none" stroke="#6D28D9" strokeWidth="6" strokeDasharray="10 8" strokeLinecap="round" />
        <path
          d={`M 180 212 Q ${320 + 60 * p} ${42 - 10 * p} ${180 + 330 * p} ${212 + 34 * p}`}
          fill="none"
          stroke={SPACE_ACCENT.softViolet}
          strokeWidth="8"
          strokeLinecap="round"
        />
        <circle cx={180 + 330 * p} cy={212 + 34 * p} r="14" fill="#FFFFFF" />
        <rect x="200" y="48" width="220" height="44" rx="22" fill={SPACE_ACCENT.deepViolet} />
        <text x="310" y="77" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">FASTER = FARTHER</text>
      </svg>
    </div>
  );
};

export const IssAltitudeHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="560" height="340" viewBox="0 0 560 340">
      <circle cx="280" cy="410" r="190" fill="#2E1065" stroke={SPACE_ACCENT.warmGold} strokeWidth="6" />
      <line x1="280" y1="138" x2="280" y2="218" stroke={SPACE_ACCENT.warmGold} strokeWidth="5" strokeDasharray="8 8" />
      <rect x="130" y="54" width="300" height="84" rx="42" fill={SPACE_ACCENT.warmGold} />
      <text x="280" y="109" textAnchor="middle" fill={SPACE_ACCENT.deepViolet} fontFamily="Inter, sans-serif" fontSize="48" fontWeight="900">250 MI UP</text>
      <rect x="236" y="164" width="88" height="22" rx="6" fill="#FFFFFF" />
      <rect x="208" y="156" width="22" height="38" rx="4" fill={SPACE_ACCENT.paleLavender} />
      <rect x="330" y="156" width="22" height="38" rx="4" fill={SPACE_ACCENT.paleLavender} />
    </svg>
  </div>
);

export const NinetyPctPullHero: React.FC = () => {
  const frame = useCurrentFrame();
  const fill = interpolate(frame, [0, 175], [0.22, 0.885], { extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="350" viewBox="0 0 560 350">
        <rect x="88" y="64" width="160" height="220" rx="24" fill="#EDE9FE" stroke={SPACE_ACCENT.deepViolet} strokeWidth="5" />
        <rect x="96" y={72 + 204 * (1 - 1.0)} width="144" height="204" rx="18" fill={SPACE_ACCENT.deepViolet} />
        <text x="168" y="188" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="42" fontWeight="900">100%</text>
        <text x="168" y="318" textAnchor="middle" fill={SPACE_ACCENT.deepViolet} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">GROUND</text>

        <rect x="312" y="64" width="160" height="220" rx="24" fill="#EDE9FE" stroke={SPACE_ACCENT.deepViolet} strokeWidth="5" />
        <rect x="320" y={72 + 204 * (1 - fill)} width="144" height={204 * fill} rx="18" fill={SPACE_ACCENT.softViolet} />
        <text x="392" y="188" textAnchor="middle" fill="#1F1147" fontFamily="Inter, sans-serif" fontSize="42" fontWeight="900">{Math.round(fill * 100)}%</text>
        <text x="392" y="318" textAnchor="middle" fill={SPACE_ACCENT.deepViolet} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">STATION</text>
      </svg>
    </div>
  );
};

export const SeventeenKMphHero: React.FC = () => {
  const frame = useCurrentFrame();
  const dashOffset = -frame * 6;
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="640" height="330" viewBox="0 0 640 330">
        <line x1="70" y1="165" x2="570" y2="165" stroke={SPACE_ACCENT.warmGold} strokeOpacity="0.4" strokeWidth="8" strokeDasharray="24 18" strokeDashoffset={dashOffset} strokeLinecap="round" />
        <rect x="112" y="96" width="416" height="138" rx="69" fill="#18122B" stroke={SPACE_ACCENT.warmGold} strokeWidth="6" />
        <text x="320" y="170" textAnchor="middle" fill={SPACE_ACCENT.warmGold} fontFamily="Inter, sans-serif" fontSize="62" fontWeight="900">17,000 MPH</text>
        <text x="320" y="208" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="800" letterSpacing="3">SIDEWAYS SPEED</text>
      </svg>
    </div>
  );
};

export const EarthCurvesHero: React.FC = () => {
  const frame = useCurrentFrame();
  const arrowLen = interpolate(frame, [0, 110], [24, 78], { extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="600" height="350" viewBox="0 0 600 350">
        <path d="M 60 220 Q 300 130 540 300" fill="none" stroke={SPACE_ACCENT.deepViolet} strokeWidth="10" strokeLinecap="round" />
        <line x1="160" y1="108" x2="430" y2="108" stroke={SPACE_ACCENT.softViolet} strokeWidth="6" strokeDasharray="12 8" strokeLinecap="round" />
        <circle cx="160" cy="108" r="14" fill={SPACE_ACCENT.deepViolet} />
        <line x1="430" y1="108" x2="430" y2={108 + arrowLen} stroke={SPACE_ACCENT.deepViolet} strokeWidth="8" strokeLinecap="round" />
        <polygon points={`416,${102 + arrowLen} 444,${102 + arrowLen} 430,${122 + arrowLen}`} fill={SPACE_ACCENT.deepViolet} />
        <rect x="176" y="42" width="248" height="44" rx="22" fill={SPACE_ACCENT.deepViolet} />
        <text x="300" y="71" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900">DROP = EARTH CURVE</text>
      </svg>
    </div>
  );
};

export const OrbitSealHero: React.FC = () => {
  const frame = useCurrentFrame();
  const rot = frame * 0.9;
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="360" viewBox="0 0 560 360">
        <g transform={`translate(280,180) rotate(${rot})`}>
          <circle cx="0" cy="0" r="134" fill="none" stroke={SPACE_ACCENT.softViolet} strokeOpacity="0.6" strokeWidth="5" strokeDasharray="14 10" />
          <circle cx="0" cy="-134" r="14" fill="#FFFFFF" />
        </g>
        <circle cx="280" cy="180" r="98" fill="#141024" stroke={SPACE_ACCENT.softViolet} strokeWidth="6" />
        <text x="280" y="172" textAnchor="middle" fill={SPACE_ACCENT.softViolet} fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900">ORBIT</text>
        <text x="280" y="212" textAnchor="middle" fill={SPACE_ACCENT.paleLavender} fontFamily="Inter, sans-serif" fontSize="18" fontWeight="800">KEEP MISSING</text>
      </svg>
    </div>
  );
};
