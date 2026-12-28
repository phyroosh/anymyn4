import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { QP_ACCENT } from "./constants";

const easeOutCubic = Easing.out(Easing.cubic);

export const HookThreeWordsHero: React.FC = () => {
  const frame = useCurrentFrame();
  const r2 = 1 + Math.sin(frame * 0.08) * 0.06;
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="640" height="350" viewBox="0 0 640 350">
        {/* Echo concentric arcs */}
        <circle cx="320" cy="175" r={108 * r2} fill="none" stroke={QP_ACCENT.sky} strokeOpacity="0.25" strokeWidth="5" />
        <circle cx="320" cy="175" r={138 * r2} fill="none" stroke={QP_ACCENT.sky} strokeOpacity="0.14" strokeWidth="4" strokeDasharray="10 10" />
        {/* Three glowing word pills */}
        {[178, 320, 462].map((cx, i) => {
          const op = interpolate(frame, [i * 22, i * 22 + 24], [0.45, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          return (
            <g key={cx} opacity={op}>
              <rect x={cx - 58} y="140" width="116" height="70" rx="35" fill={i === 2 ? QP_ACCENT.sky : "#132A40"} stroke={QP_ACCENT.sky} strokeWidth="5" />
              <line x1={cx - 28} y1="175" x2={cx + 28} y2="175" stroke={i === 2 ? QP_ACCENT.deepNavy : "#FFFFFF"} strokeWidth="9" strokeLinecap="round" />
            </g>
          );
        })}
      </svg>
    </div>
  );
};

export const FriendMessyHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="640" height="340" viewBox="0 0 640 340">
      <rect x="64" y="64" width="512" height="190" rx="36" fill="#E0F2FE" stroke={QP_ACCENT.sapphire} strokeWidth="6" />
      <polygon points="148,254 118,302 204,254" fill="#E0F2FE" stroke={QP_ACCENT.sapphire} strokeWidth="6" strokeLinejoin="round" />
      <line x1="152" y1="254" x2="200" y2="254" stroke="#E0F2FE" strokeWidth="8" />
      <text x="320" y="148" textAnchor="middle" fill="#475569" fontFamily="Inter, sans-serif" fontSize="34" fontWeight="700">“today was just...</text>
      <text x="320" y="206" textAnchor="middle" fill={QP_ACCENT.sapphire} fontFamily="Inter, sans-serif" fontSize="48" fontWeight="900">really messy.”</text>
    </svg>
  </div>
);

export const AdviceShutsDoorHero: React.FC = () => {
  const frame = useCurrentFrame();
  const shut = interpolate(frame, [95, 165], [0.22, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="620" height="360" viewBox="0 0 620 360">
        {/* Advice pill on left with generous gap */}
        <rect x="44" y="150" width="168" height="60" rx="30" fill={QP_ACCENT.paleSky} />
        <text x="128" y="188" textAnchor="middle" fill={QP_ACCENT.deepNavy} fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900">ADVICE!</text>
        {/* Door frame */}
        <rect x="252" y="42" width="212" height="276" rx="18" fill={QP_ACCENT.deepNavy} stroke="#FFFFFF" strokeWidth="6" />
        {/* Closing panel */}
        <rect x="258" y="48" width={200 * shut} height="264" rx="12" fill="#FFFFFF" />
        {shut > 0.7 && <circle cx="426" cy="182" r="10" fill={QP_ACCENT.sapphire} />}
      </svg>
    </div>
  );
};

export const CalmBeatHero: React.FC = () => {
  const frame = useCurrentFrame();
  const sweep = interpolate(frame, [0, 140], [0, 502], { extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="540" height="350" viewBox="0 0 540 350">
        <circle cx="270" cy="168" r="88" fill="#0E263D" stroke={QP_ACCENT.sky} strokeOpacity="0.3" strokeWidth="10" />
        <circle cx="270" cy="168" r="88" fill="none" stroke={QP_ACCENT.sky} strokeWidth="10" strokeDasharray={`${sweep} 600`} strokeLinecap="round" transform="rotate(-90 270 168)" />
        {/* Pause bars */}
        <rect x="246" y="138" width="16" height="60" rx="8" fill="#FFFFFF" />
        <rect x="278" y="138" width="16" height="60" rx="8" fill="#FFFFFF" />
        {/* Upward voice curve */}
        <path d="M120 296 Q270 292 420 250" fill="none" stroke={QP_ACCENT.sky} strokeWidth="6" strokeLinecap="round" />
        <polygon points="430,247 408,244 415,263" fill={QP_ACCENT.sky} />
      </svg>
    </div>
  );
};

export const EchoQuestionHero: React.FC = () => {
  const frame = useCurrentFrame();
  const wave = Math.sin(frame * 0.1) * 4;
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="640" height="340" viewBox="0 0 640 340">
        <rect x="96" y="76" width="448" height="128" rx="64" fill={QP_ACCENT.sapphire} />
        <text x="320" y="156" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="48" fontWeight="900">“really messy?”</text>
        {/* Quiet gentle flatline wave below */}
        <path d={`M120 264 Q220 ${264 + wave} 320 264 T520 264`} fill="none" stroke={QP_ACCENT.sapphire} strokeOpacity="0.45" strokeWidth="6" strokeLinecap="round" />
        <text x="320" y="308" textAnchor="middle" fill={QP_ACCENT.sapphire} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="800" letterSpacing="3">STAY QUIET</text>
      </svg>
    </div>
  );
};

export const SafeAndHeardHero: React.FC = () => {
  const frame = useCurrentFrame();
  const open = interpolate(frame, [20, 160], [0.9, 0.25], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="640" height="360" viewBox="0 0 640 360">
        {/* Open door revealing layered truth cards */}
        <rect x="130" y="48" width="180" height="264" rx="18" fill={QP_ACCENT.deepNavy} stroke="#FFFFFF" strokeWidth="6" />
        <rect x="136" y="54" width={168 * open} height="252" rx="12" fill={QP_ACCENT.paleSky} />
        {/* Emerging story cards */}
        {[82, 152, 222].map((y, idx) => (
          <g key={y}>
            <rect x="348" y={y} width="220" height="54" rx="14" fill="#FFFFFF" />
            <rect x="372" y={y + 20} width={idx === 2 ? 120 : 160} height="14" rx="7" fill={QP_ACCENT.sapphire} fillOpacity={0.85 - idx * 0.2} />
          </g>
        ))}
      </svg>
    </div>
  );
};

export const KindNotSneakyHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="520" height="340" viewBox="0 0 520 340">
      <circle cx="260" cy="170" r="112" fill="#0E263D" stroke={QP_ACCENT.sky} strokeWidth="6" />
      <path d="M260 226 C260 226 196 184 196 144 C196 122 214 106 234 106 C246 106 254 114 260 124 C266 114 274 106 286 106 C306 106 324 122 324 144 C324 184 260 226 260 226 Z" fill={QP_ACCENT.sky} />
    </svg>
  </div>
);

export const OneVsTenHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="640" height="340" viewBox="0 0 640 340">
      {/* 1 Echo big calm pill */}
      <rect x="88" y="84" width="212" height="172" rx="28" fill={QP_ACCENT.sapphire} />
      <text x="194" y="176" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="82" fontWeight="900">1</text>
      <text x="194" y="224" textAnchor="middle" fill={QP_ACCENT.paleSky} fontFamily="Inter, sans-serif" fontSize="24" fontWeight="800">SOFT ECHO</text>
      {/* vs */}
      <text x="320" y="180" textAnchor="middle" fill={QP_ACCENT.sapphire} fontFamily="Inter, sans-serif" fontSize="28" fontWeight="900">vs</text>
      {/* 10 Questions faded crowded card */}
      <rect x="348" y="114" width="204" height="142" rx="24" fill="#E0F2FE" stroke={QP_ACCENT.sapphire} strokeOpacity="0.45" strokeWidth="4" />
      <text x="450" y="190" textAnchor="middle" fill={QP_ACCENT.sapphire} fillOpacity="0.6" fontFamily="Inter, sans-serif" fontSize="64" fontWeight="900">10</text>
      <text x="450" y="232" textAnchor="middle" fill={QP_ACCENT.sapphire} fillOpacity="0.6" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="800">QUESTIONS</text>
    </svg>
  </div>
);

export const TryThreeSealHero: React.FC = () => {
  const frame = useCurrentFrame();
  const rot = frame * 0.4;
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="360" viewBox="0 0 560 360">
        <g transform={`translate(280,150) rotate(${rot})`}>
          <circle cx="0" cy="0" r="118" fill="none" stroke={QP_ACCENT.sky} strokeOpacity="0.45" strokeWidth="5" strokeDasharray="12 10" />
        </g>
        <circle cx="280" cy="150" r="92" fill="#0E263D" stroke={QP_ACCENT.sky} strokeWidth="6" />
        <text x="280" y="176" textAnchor="middle" fill={QP_ACCENT.sky} fontFamily="Inter, sans-serif" fontSize="82" fontWeight="900">3</text>
        <rect x="172" y="286" width="216" height="46" rx="23" fill={QP_ACCENT.sky} />
        <text x="280" y="317" textAnchor="middle" fill="#0E263D" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900" letterSpacing="1.5">LAST WORDS</text>
      </svg>
    </div>
  );
};
