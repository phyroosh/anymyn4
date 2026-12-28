import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { LT_ACCENT } from "./constants";

const easeOutCubic = Easing.out(Easing.cubic);

export const HookThermostatHero: React.FC = () => {
  const frame = useCurrentFrame();
  const angle = interpolate(frame, [20, 180], [45, -25], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="360" viewBox="0 0 560 360">
        <circle cx="280" cy="180" r="126" fill="#0E263D" stroke={LT_ACCENT.sky} strokeWidth="8" />
        <circle cx="280" cy="180" r="98" fill="none" stroke={LT_ACCENT.paleSky} strokeOpacity="0.3" strokeWidth="4" strokeDasharray="10 10" />
        <g transform={`translate(280,180) rotate(${angle})`}>
          <line x1="0" y1="0" x2="0" y2="-82" stroke={LT_ACCENT.sky} strokeWidth="10" strokeLinecap="round" />
        </g>
        <circle cx="280" cy="180" r="14" fill="#FFFFFF" />
        <text x="280" y="244" textAnchor="middle" fill={LT_ACCENT.paleSky} fontFamily="Inter, sans-serif" fontSize="26" fontWeight="900">JOY DIAL</text>
      </svg>
    </div>
  );
};

export const NewShoesWinHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="640" height="340" viewBox="0 0 640 340">
      {/* Stylized Trophy */}
      <g transform="translate(210,170)">
        <path d="M-64 -76 H64 V-12 C64 28 36 52 0 52 C-36 52 -64 28 -64 -12 Z" fill={LT_ACCENT.sapphire} />
        <rect x="-14" y="52" width="28" height="38" fill={LT_ACCENT.sapphire} />
        <rect x="-48" y="90" width="96" height="22" rx="11" fill={LT_ACCENT.sapphire} />
        <text x="0" y="2" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="32" fontWeight="900">WIN</text>
      </g>
      {/* Clean shoe badge */}
      <g transform="translate(440,170)">
        <circle cx="0" cy="0" r="88" fill="#E0F2FE" stroke={LT_ACCENT.sapphire} strokeWidth="6" />
        <path d="M-46 20 L-22 -24 L4 -6 L32 -12 L48 20 Z" fill={LT_ACCENT.sapphire} stroke={LT_ACCENT.sapphire} strokeWidth="4" strokeLinejoin="round" />
        <line x1="-48" y1="30" x2="50" y2="30" stroke={LT_ACCENT.sapphire} strokeWidth="8" strokeLinecap="round" />
      </g>
    </svg>
  </div>
);

export const TwentyMinutesHero: React.FC = () => {
  const frame = useCurrentFrame();
  const arc = interpolate(frame, [0, 140], [60, 320], { extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="350" viewBox="0 0 560 350">
        <circle cx="280" cy="175" r="120" fill={LT_ACCENT.deepNavy} stroke="#FFFFFF" strokeOpacity="0.28" strokeWidth="14" />
        <circle cx="280" cy="175" r="120" fill="none" stroke="#FFFFFF" strokeWidth="14" strokeDasharray={`${arc} 800`} strokeLinecap="round" transform="rotate(-90 280 175)" />
        <text x="280" y="176" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="72" fontWeight="900">20</text>
        <text x="280" y="218" textAnchor="middle" fill={LT_ACCENT.paleSky} fontFamily="Inter, sans-serif" fontSize="26" fontWeight="800" letterSpacing="3">MINUTES</text>
      </svg>
    </div>
  );
};

export const TuesdayNormalHero: React.FC = () => {
  const frame = useCurrentFrame();
  const level = interpolate(frame, [100, 260], [180, 62], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="640" height="350" viewBox="0 0 640 350">
        {/* Calendar card */}
        <rect x="92" y="72" width="212" height="206" rx="26" fill="#0E263D" stroke={LT_ACCENT.sky} strokeWidth="6" />
        <rect x="92" y="72" width="212" height="58" rx="20" fill={LT_ACCENT.sky} />
        <text x="198" y="110" textAnchor="middle" fill={LT_ACCENT.deepNavy} fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900">NEXT WEEK</text>
        <text x="198" y="216" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="64" fontWeight="900">TUE</text>
        {/* Falling excitement bar */}
        <rect x="380" y="72" width="144" height="206" rx="20" fill="#0E263D" stroke={LT_ACCENT.sky} strokeOpacity="0.5" strokeWidth="4" />
        <rect x="398" y={262 - level} width="108" height={level} rx="12" fill={LT_ACCENT.sky} />
        <text x="452" y="314" textAnchor="middle" fill={LT_ACCENT.paleSky} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="800">THRILL</text>
      </svg>
    </div>
  );
};

export const SeventyDegreesHero: React.FC = () => {
  const frame = useCurrentFrame();
  const temp = Math.round(interpolate(frame, [20, 110], [95, 70], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutCubic }));
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="350" viewBox="0 0 560 350">
        <circle cx="280" cy="175" r="124" fill="#E0F2FE" stroke={LT_ACCENT.sapphire} strokeWidth="10" />
        <text x="280" y="196" textAnchor="middle" fill={LT_ACCENT.sapphire} fontFamily="Inter, sans-serif" fontSize="92" fontWeight="900">{temp}°</text>
        <text x="280" y="238" textAnchor="middle" fill={LT_ACCENT.sapphire} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="800" letterSpacing="2">BASELINE</text>
      </svg>
    </div>
  );
};

export const JoyDialNeutralHero: React.FC = () => {
  const frame = useCurrentFrame();
  const ang = interpolate(frame, [0, 140], [52, 0], { extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="330" viewBox="0 0 560 330">
        <path d="M120 230 A160 160 0 0 1 440 230" fill="none" stroke={LT_ACCENT.paleSky} strokeOpacity="0.4" strokeWidth="22" strokeLinecap="round" />
        <line x1="280" y1="62" x2="280" y2="96" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />
        <g transform={`translate(280,230) rotate(${ang})`}>
          <line x1="0" y1="0" x2="0" y2="-130" stroke="#FFFFFF" strokeWidth="12" strokeLinecap="round" />
        </g>
        <circle cx="280" cy="230" r="20" fill="#FFFFFF" />
        <text x="280" y="294" textAnchor="middle" fill={LT_ACCENT.paleSky} fontFamily="Inter, sans-serif" fontSize="26" fontWeight="900" letterSpacing="3">NEUTRAL</text>
      </svg>
    </div>
  );
};

export const ShinyShelfHero: React.FC = () => {
  const frame = useCurrentFrame();
  const op = interpolate(frame, [260, 420], [1, 0.35], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="640" height="330" viewBox="0 0 640 330">
        <g opacity={op}>
          {/* Phone */}
          <rect x="92" y="102" width="110" height="148" rx="18" fill="#0E263D" stroke={LT_ACCENT.sky} strokeWidth="6" />
          <circle cx="147" cy="222" r="8" fill={LT_ACCENT.sky} />
          {/* Check */}
          <rect x="242" y="138" width="156" height="112" rx="18" fill="#0E263D" stroke={LT_ACCENT.sky} strokeWidth="6" />
          <text x="320" y="206" textAnchor="middle" fill={LT_ACCENT.sky} fontFamily="Inter, sans-serif" fontSize="42" fontWeight="900">$$$</text>
          {/* Trophy box */}
          <rect x="438" y="114" width="110" height="136" rx="18" fill="#0E263D" stroke={LT_ACCENT.sky} strokeWidth="6" />
          <polygon points="493,144 503,168 528,170 509,186 515,212 493,198 471,212 477,186 458,170 483,168" fill={LT_ACCENT.sky} />
        </g>
        {/* Shelf line */}
        <line x1="60" y1="264" x2="580" y2="264" stroke={LT_ACCENT.sky} strokeOpacity="0.65" strokeWidth="10" strokeLinecap="round" />
      </svg>
    </div>
  );
};

export const SmallMomentsHero: React.FC = () => {
  const cards = [
    { x: 60, label: "WALK", sub: "SUN" },
    { x: 242, label: "SONG", sub: "NEW" },
    { x: 424, label: "COFFEE", sub: "PAL" },
  ];
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="640" height="330" viewBox="0 0 640 330">
        {cards.map((c) => (
          <g key={c.label}>
            <rect x={c.x} y="82" width="156" height="172" rx="26" fill={LT_ACCENT.sapphire} />
            <text x={c.x + 78} y="160" textAnchor="middle" fill={LT_ACCENT.paleSky} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="800">{c.sub}</text>
            <text x={c.x + 78} y="206" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="28" fontWeight="900">{c.label}</text>
          </g>
        ))}
      </svg>
    </div>
  );
};

export const SurprisesBeatHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="640" height="340" viewBox="0 0 640 340">
      <rect x="82" y="114" width="194" height="132" rx="24" fill={LT_ACCENT.paleSky} fillOpacity="0.3" stroke="#FFFFFF" strokeWidth="4" />
      <text x="179" y="176" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="54" fontWeight="900">1</text>
      <text x="179" y="218" textAnchor="middle" fill={LT_ACCENT.paleSky} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="800">BIG BUY</text>
      <text x="320" y="188" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="42" fontWeight="900">→</text>
      <rect x="364" y="84" width="194" height="176" rx="28" fill="#FFFFFF" />
      <text x="461" y="170" textAnchor="middle" fill={LT_ACCENT.sapphire} fontFamily="Inter, sans-serif" fontSize="78" fontWeight="900">3</text>
      <text x="461" y="222" textAnchor="middle" fill={LT_ACCENT.sapphire} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">MOMENTS</text>
    </svg>
  </div>
);

export const ChaseMomentsSealHero: React.FC = () => {
  const frame = useCurrentFrame();
  const rot = frame * 0.45;
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="360" viewBox="0 0 560 360">
        <g transform={`translate(280,150) rotate(${rot})`}>
          <circle cx="0" cy="0" r="118" fill="none" stroke={LT_ACCENT.sky} strokeOpacity="0.45" strokeWidth="5" strokeDasharray="12 10" />
        </g>
        <circle cx="280" cy="150" r="92" fill="#0E263D" stroke={LT_ACCENT.sky} strokeWidth="6" />
        <polygon points="280,96 296,134 336,138 306,164 314,204 280,184 246,204 254,164 224,138 264,134" fill={LT_ACCENT.sky} />
        <rect x="172" y="286" width="216" height="46" rx="23" fill={LT_ACCENT.sky} />
        <text x="280" y="317" textAnchor="middle" fill="#0E263D" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900" letterSpacing="1.5">MOMENTS</text>
      </svg>
    </div>
  );
};
