import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { BIZ_ACCENT } from "./constants";

const easeOutCubic = Easing.out(Easing.cubic);

export const EmptyShelfHookHero: React.FC = () => {
  const frame = useCurrentFrame();
  const glow = 0.25 + 0.1 * Math.sin(frame * 0.12);
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="640" height="360" viewBox="0 0 640 360">
        {/* Luxury wall */}
        <rect x="64" y="42" width="512" height="272" rx="26" fill="#1C1917" stroke={BIZ_ACCENT.gold} strokeWidth="5" />
        {/* Spotlight cone */}
        <polygon points="270,42 370,42 455,252 185,252" fill={BIZ_ACCENT.gold} fillOpacity={glow} />
        {/* Single shelf */}
        <line x1="170" y1="252" x2="470" y2="252" stroke={BIZ_ACCENT.gold} strokeWidth="8" strokeLinecap="round" />
        {/* Single luxury bag */}
        <rect x="276" y="176" width="88" height="72" rx="12" fill={BIZ_ACCENT.amber} stroke={BIZ_ACCENT.gold} strokeWidth="5" />
        <path d="M298,176 C298,142 342,142 342,176" fill="none" stroke={BIZ_ACCENT.gold} strokeWidth="6" />
        <text x="320" y="294" textAnchor="middle" fill={BIZ_ACCENT.gold} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900" letterSpacing="3">90% EMPTY SPACE</text>
      </svg>
    </div>
  );
};

export const TenFootWallHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="640" height="340" viewBox="0 0 640 340">
      <rect x="44" y="64" width="248" height="186" rx="22" fill="#FFFFFF" stroke="#9CA3AF" strokeWidth="6" />
      <text x="168" y="150" textAnchor="middle" fill="#6B7280" fontFamily="Inter, sans-serif" fontSize="26" fontWeight="900">DISCOUNT</text>
      <text x="168" y="190" textAnchor="middle" fill="#1F2937" fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900">10 FT</text>
      <rect x="348" y="64" width="248" height="186" rx="22" fill="#FFFFFF" stroke={BIZ_ACCENT.burntOrange} strokeWidth="7" />
      <text x="472" y="150" textAnchor="middle" fill={BIZ_ACCENT.burntOrange} fontFamily="Inter, sans-serif" fontSize="26" fontWeight="900">LUXURY</text>
      <text x="472" y="190" textAnchor="middle" fill={BIZ_ACCENT.burntOrange} fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900">10 FT</text>
      <text x="320" y="168" textAnchor="middle" fill="#6B7280" fontFamily="Inter, sans-serif" fontSize="32" fontWeight="900">=</text>
      <text x="320" y="302" textAnchor="middle" fill={BIZ_ACCENT.burntOrange} fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900" letterSpacing="2">EXACT SAME WALL</text>
    </svg>
  </div>
);

export const CrowdedRackHero: React.FC = () => {
  const frame = useCurrentFrame();
  const pop = interpolate(frame, [0, 35], [0.92, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="640" height="360" viewBox="0 0 640 360">
        <g transform={`translate(320,180) scale(${pop}) translate(-320,-180)`}>
          <rect x="54" y="54" width="532" height="222" rx="22" fill="#1C1917" stroke="#78716C" strokeWidth="5" />
          {/* 40 miniature bags jammed in 4 rows x 10 cols */}
          {Array.from({ length: 40 }).map((_, idx) => {
            const row = Math.floor(idx / 10);
            const col = idx % 10;
            const x = 80 + col * 49;
            const y = 78 + row * 48;
            return (
              <rect
                key={idx}
                x={x}
                y={y}
                width={38}
                height={34}
                rx={6}
                fill={idx % 3 === 0 ? "#78716C" : idx % 3 === 1 ? "#57534E" : "#A8A29E"}
              />
            );
          })}
          <rect x="190" y="294" width="260" height="44" rx="22" fill={BIZ_ACCENT.burntOrange} />
          <text x="320" y="324" textAnchor="middle" fill={BIZ_ACCENT.gold} fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900">40 BAGS JAMMED</text>
        </g>
      </svg>
    </div>
  );
};

export const SpotlightBagHero: React.FC = () => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, 60], [0.94, 1.04], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="640" height="360" viewBox="0 0 640 360">
        <polygon points="260,18 380,18 470,282 170,282" fill={BIZ_ACCENT.gold} fillOpacity="0.26" />
        <g transform={`translate(320,186) scale(${scale}) translate(-320,-186)`}>
          <rect x="242" y="132" width="156" height="122" rx="20" fill={BIZ_ACCENT.gold} stroke={BIZ_ACCENT.espresso} strokeWidth="7" />
          <path d="M278,132 C278,76 362,76 362,132" fill="none" stroke={BIZ_ACCENT.gold} strokeWidth="12" />
          <rect x="304" y="178" width="32" height="22" rx="5" fill={BIZ_ACCENT.espresso} />
        </g>
        <text x="320" y="326" textAnchor="middle" fill={BIZ_ACCENT.gold} fontFamily="Inter, sans-serif" fontSize="26" fontWeight="900" letterSpacing="3">ONLY ONE ON DISPLAY</text>
      </svg>
    </div>
  );
};

export const MuseumFrameHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="620" height="360" viewBox="0 0 620 360">
      <rect x="120" y="36" width="380" height="260" rx="16" fill="#FFFFFF" stroke={BIZ_ACCENT.burntOrange} strokeWidth="14" />
      <rect x="148" y="64" width="324" height="204" rx="8" fill="#FEF3C7" stroke={BIZ_ACCENT.amber} strokeWidth="4" />
      <rect x="256" y="128" width="108" height="82" rx="14" fill={BIZ_ACCENT.burntOrange} />
      <path d="M282,128 C282,94 338,94 338,128" fill="none" stroke={BIZ_ACCENT.burntOrange} strokeWidth="8" />
      <text x="310" y="336" textAnchor="middle" fill={BIZ_ACCENT.burntOrange} fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900" letterSpacing="3">MUSEUM EFFECT</text>
    </svg>
  </div>
);

export const RareSpecialHero: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 1 + 0.06 * Math.sin(frame * 0.14);
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="600" height="350" viewBox="0 0 600 350">
        <circle cx="300" cy="166" r={116 * pulse} fill={BIZ_ACCENT.amber} fillOpacity="0.16" />
        <circle cx="300" cy="166" r="88" fill="#1C1917" stroke={BIZ_ACCENT.gold} strokeWidth="6" />
        <polygon points="300,98 322,146 374,152 334,186 346,236 300,208 254,236 266,186 226,152 278,146" fill={BIZ_ACCENT.gold} />
        <text x="300" y="318" textAnchor="middle" fill={BIZ_ACCENT.gold} fontFamily="Inter, sans-serif" fontSize="26" fontWeight="900" letterSpacing="3">RARE &amp; PRESTIGE</text>
      </svg>
    </div>
  );
};

export const WallMathCompareHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="660" height="350" viewBox="0 0 660 350">
      <rect x="36" y="64" width="272" height="214" rx="26" fill={BIZ_ACCENT.espresso} stroke={BIZ_ACCENT.gold} strokeOpacity="0.5" strokeWidth="5" />
      <text x="172" y="126" textAnchor="middle" fill={BIZ_ACCENT.gold} fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900">40 BAGS × $30</text>
      <text x="172" y="210" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="66" fontWeight="900">$1,200</text>
      <text x="330" y="184" textAnchor="middle" fill={BIZ_ACCENT.gold} fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900">VS</text>
      <rect x="352" y="64" width="272" height="214" rx="26" fill={BIZ_ACCENT.gold} />
      <text x="488" y="126" textAnchor="middle" fill={BIZ_ACCENT.espresso} fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900">1 BAG × $1,500</text>
      <text x="488" y="210" textAnchor="middle" fill={BIZ_ACCENT.espresso} fontFamily="Inter, sans-serif" fontSize="66" fontWeight="900">$1,500</text>
    </svg>
  </div>
);

export const SellingTheAirHero: React.FC = () => {
  const frame = useCurrentFrame();
  const drift = Math.sin(frame * 0.08) * 10;
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="640" height="340" viewBox="0 0 640 340">
        <rect x="64" y="62" width="512" height="212" rx="28" fill="#FFFFFF" stroke={BIZ_ACCENT.burntOrange} strokeWidth="6" strokeDasharray="18 12" />
        <text x="320" y={154 + drift * 0.4} textAnchor="middle" fill={BIZ_ACCENT.burntOrange} fontFamily="Inter, sans-serif" fontSize="64" fontWeight="900">WHITESPACE</text>
        <text x="320" y="214" textAnchor="middle" fill="#6B7280" fontFamily="Inter, sans-serif" fontSize="26" fontWeight="900" letterSpacing="3">= LUXURY PRICE TAG</text>
      </svg>
    </div>
  );
};

export const SpotlightSealHero: React.FC = () => {
  const frame = useCurrentFrame();
  const rot = frame * 0.45;
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="360" viewBox="0 0 560 360">
        <g transform={`translate(280,180) rotate(${rot})`}>
          <circle cx="0" cy="0" r="134" fill="none" stroke={BIZ_ACCENT.amber} strokeOpacity="0.45" strokeWidth="4" strokeDasharray="12 10" />
          <circle cx="0" cy="-134" r="10" fill={BIZ_ACCENT.gold} />
        </g>
        <circle cx="280" cy="180" r="106" fill="#1C1917" stroke={BIZ_ACCENT.gold} strokeWidth="6" />
        <text x="280" y="168" textAnchor="middle" fill={BIZ_ACCENT.gold} fontFamily="Inter, sans-serif" fontSize="28" fontWeight="900">EMPTY =</text>
        <text x="280" y="214" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="32" fontWeight="900">EXPENSIVE</text>
      </svg>
    </div>
  );
};
