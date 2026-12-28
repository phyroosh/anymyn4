import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { SPACE_ACCENT } from "./constants";

const easeOutCubic = Easing.out(Easing.cubic);

export const SunVideoHookHero: React.FC = () => {
  const frame = useCurrentFrame();
  const bar = interpolate(frame, [0, 300], [0.18, 0.84], { extrapolateRight: "clamp" });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="360" viewBox="0 0 560 360">
        <circle cx="280" cy="148" r="110" fill={SPACE_ACCENT.warmGold} fillOpacity="0.2" />
        <circle cx="280" cy="148" r="76" fill={SPACE_ACCENT.solarAmber} />
        <circle cx="280" cy="148" r="56" fill={SPACE_ACCENT.warmGold} />
        <rect x="84" y="256" width="392" height="16" rx="8" fill="#2A2242" />
        <rect x="84" y="256" width={392 * bar} height="16" rx="8" fill={SPACE_ACCENT.softViolet} />
        <circle cx={84 + 392 * bar} cy="264" r="13" fill="#FFFFFF" />
        <rect x="206" y="286" width="148" height="40" rx="20" fill={SPACE_ACCENT.deepViolet} />
        <text x="280" y="313" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">-08:19</text>
      </svg>
    </div>
  );
};

export const CosmicPostcardHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="600" height="340" viewBox="0 0 600 340">
      <rect x="64" y="48" width="472" height="244" rx="26" fill="#FFFFFF" stroke={SPACE_ACCENT.deepViolet} strokeWidth="6" />
      <rect x="412" y="76" width="88" height="96" rx="12" fill="#EDE9FE" stroke={SPACE_ACCENT.deepViolet} strokeWidth="3.5" />
      <circle cx="456" cy="124" r="24" fill={SPACE_ACCENT.solarAmber} />
      <text x="104" y="138" fill={SPACE_ACCENT.deepViolet} fontFamily="Inter, sans-serif" fontSize="28" fontWeight="900" letterSpacing="2">FROM: SUN</text>
      <text x="104" y="192" fill="#4C1D95" fontFamily="Inter, sans-serif" fontSize="24" fontWeight="700">TO: EARTH (93M MI)</text>
      <line x1="104" y1="224" x2="360" y2="224" stroke="#DDD6FE" strokeWidth="6" strokeLinecap="round" />
    </svg>
  </div>
);

export const NinetyThreeMilesHero: React.FC = () => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [10, 220], [0.08, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="660" height="330" viewBox="0 0 660 330">
        <circle cx="110" cy="165" r="56" fill={SPACE_ACCENT.solarAmber} />
        <line x1="176" y1="165" x2={176 + 318 * p} y2="165" stroke={SPACE_ACCENT.warmGold} strokeWidth="8" strokeDasharray="16 10" strokeLinecap="round" />
        <circle cx="550" cy="165" r="36" fill={SPACE_ACCENT.earthBlue} />
        <rect x="210" y="64" width="240" height="46" rx="23" fill={SPACE_ACCENT.deepViolet} />
        <text x="330" y="95" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900">93M MILES</text>
      </svg>
    </div>
  );
};

export const EightMinutesHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="560" height="320" viewBox="0 0 560 320">
      <rect x="64" y="68" width="432" height="184" rx="92" fill={SPACE_ACCENT.warmGold} />
      <text x="280" y="186" textAnchor="middle" fill={SPACE_ACCENT.deepViolet} fontFamily="Inter, sans-serif" fontSize="82" fontWeight="900">8m 19s</text>
    </svg>
  </div>
);

export const SunVanishHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="520" height="340" viewBox="0 0 520 340">
      <circle cx="260" cy="170" r="106" fill="#EDE9FE" stroke={SPACE_ACCENT.deepViolet} strokeWidth="6" strokeDasharray="14 12" />
      <text x="260" y="206" textAnchor="middle" fill={SPACE_ACCENT.deepViolet} fontFamily="Inter, sans-serif" fontSize="112" fontWeight="900">?</text>
    </svg>
  </div>
);

export const WarmSunshineHero: React.FC = () => {
  const frame = useCurrentFrame();
  const x = 140 + ((frame * 3.2) % 340);
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="640" height="320" viewBox="0 0 640 320">
        <line x1="120" y1="160" x2="520" y2="160" stroke="#2A2242" strokeWidth="10" strokeLinecap="round" />
        <circle cx={x} cy="160" r="24" fill={SPACE_ACCENT.warmGold} />
        <circle cx="520" cy="160" r="38" fill={SPACE_ACCENT.earthBlue} />
      </svg>
    </div>
  );
};

export const LightsOffHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="520" height="320" viewBox="0 0 520 320">
      <rect x="96" y="76" width="328" height="168" rx="84" fill="#1F2937" stroke={SPACE_ACCENT.deepViolet} strokeWidth="8" />
      <circle cx="182" cy="160" r="56" fill="#FFFFFF" />
      <text x="316" y="176" textAnchor="middle" fill="#A78BFA" fontFamily="Inter, sans-serif" fontSize="42" fontWeight="900">OFF</text>
    </svg>
  </div>
);

export const ReplaySealHero: React.FC = () => {
  const frame = useCurrentFrame();
  const rot = -frame * 0.45;
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="360" viewBox="0 0 560 360">
        <g transform={`translate(280,180) rotate(${rot})`}>
          <circle cx="0" cy="0" r="130" fill="none" stroke={SPACE_ACCENT.softViolet} strokeOpacity="0.45" strokeWidth="4" strokeDasharray="12 10" />
          <circle cx="0" cy="-130" r="10" fill={SPACE_ACCENT.warmGold} />
        </g>
        <circle cx="280" cy="180" r="108" fill="#141024" stroke={SPACE_ACCENT.softViolet} strokeWidth="5" />
        <text x="280" y="174" textAnchor="middle" fill={SPACE_ACCENT.warmGold} fontFamily="Inter, sans-serif" fontSize="28" fontWeight="900">REPLAY</text>
        <text x="280" y="214" textAnchor="middle" fill={SPACE_ACCENT.paleLavender} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="800">8m 19s AGO</text>
      </svg>
    </div>
  );
};
