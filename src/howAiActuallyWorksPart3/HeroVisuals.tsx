import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { TECH_ACCENT } from "./constants";

const easeOut = Easing.out(Easing.cubic);

export const CalmLieHookHero: React.FC = () => {
  const frame = useCurrentFrame();
  const stamp = interpolate(frame, [62, 74], [1.6, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOut });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="620" height="340" viewBox="0 0 620 340">
        <rect x="74" y="64" width="472" height="196" rx="34" fill="#121826" stroke="#334155" strokeWidth="4" />
        <polygon points="154,260 198,260 158,302" fill="#121826" />
        <rect x="118" y="114" width="268" height="22" rx="11" fill="#475569" />
        <rect x="118" y="158" width="368" height="22" rx="11" fill="#334155" />
        <rect x="118" y="202" width="204" height="22" rx="11" fill="#334155" />
        <g transform={`translate(432, 162) rotate(-14) scale(${stamp})`}>
          <rect x="-102" y="-38" width="204" height="76" rx="14" fill="#0B0F19" stroke={TECH_ACCENT.crimson} strokeWidth="7" />
          <text x="0" y="14" textAnchor="middle" fill={TECH_ACCENT.crimson} fontFamily="Inter, sans-serif" fontSize="42" fontWeight="900">FAKE</text>
        </g>
      </svg>
    </div>
  );
};

export const ImprovStorytellerHero: React.FC = () => {
  const frame = useCurrentFrame();
  const bob = Math.sin(frame * 0.14) * 5;
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="640" height="340" viewBox="0 0 640 340">
        {/* Table top */}
        <rect x="86" y="232" width="468" height="28" rx="12" fill={TECH_ACCENT.navy} />
        <rect x="128" y="260" width="24" height="58" rx="6" fill="#334155" />
        <rect x="488" y="260" width="24" height="58" rx="6" fill="#334155" />
        {/* Floating speech cards */}
        <g transform={`translate(0, ${bob})`}>
          <rect x="152" y="64" width="336" height="136" rx="28" fill="#FFFFFF" stroke={TECH_ACCENT.navy} strokeWidth="6" />
          <text x="320" y="122" textAnchor="middle" fill={TECH_ACCENT.navy} fontFamily="Inter, sans-serif" fontSize="30" fontWeight="900">FAST IMPROV</text>
          <text x="320" y="164" textAnchor="middle" fill="#64748B" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="700">NO PAUSE · NO LOOKUP</text>
        </g>
      </svg>
    </div>
  );
};

export const NoBookCheckHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="600" height="340" viewBox="0 0 600 340">
      <rect x="120" y="56" width="360" height="228" rx="26" fill="#0F172A" stroke="#334155" strokeWidth="5" strokeDasharray="14 10" />
      <rect x="180" y="96" width="240" height="148" rx="12" fill="#1E293B" stroke={TECH_ACCENT.cyan} strokeWidth="4" />
      <line x1="300" y1="96" x2="300" y2="244" stroke={TECH_ACCENT.cyan} strokeWidth="4" />
      <line x1="214" y1="142" x2="274" y2="142" stroke="#64748B" strokeWidth="6" strokeLinecap="round" />
      <line x1="326" y1="142" x2="386" y2="142" stroke="#64748B" strokeWidth="6" strokeLinecap="round" />
      <rect x="208" y="180" width="184" height="44" rx="12" fill="#0F172A" stroke={TECH_ACCENT.cyan} strokeWidth="2.5" />
      <text x="300" y="211" textAnchor="middle" fill={TECH_ACCENT.cyan} fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900">0 LOOKUPS</text>
    </svg>
  </div>
);

export const LibrarianCompareHero: React.FC = () => {
  const frame = useCurrentFrame();
  const scan = Math.sin(frame * 0.08) * 18;
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="620" height="340" viewBox="0 0 620 340">
        {/* Book stack */}
        <rect x="86" y="216" width="320" height="54" rx="12" fill="#FFFFFF" />
        <rect x="108" y="154" width="290" height="54" rx="12" fill={TECH_ACCENT.ice} />
        <rect x="128" y="92" width="260" height="54" rx="12" fill="#FFFFFF" />
        <text x="258" y="128" textAnchor="middle" fill={TECH_ACCENT.deepNavy} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">REAL SOURCE</text>
        {/* Magnifying glass */}
        <g transform={`translate(${458 + scan}, 182)`}>
          <circle cx="0" cy="0" r="52" fill={TECH_ACCENT.deepNavy} fillOpacity="0.4" stroke={TECH_ACCENT.cyan} strokeWidth="10" />
          <line x1="37" y1="37" x2="80" y2="80" stroke={TECH_ACCENT.cyan} strokeWidth="16" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
};

export const WordGameHero: React.FC = () => {
  const frame = useCurrentFrame();
  const slide = interpolate(frame, [10, 72], [28, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOut });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="660" height="320" viewBox="0 0 660 320">
        <rect x="44" y="102" width="168" height="116" rx="22" fill="#FFFFFF" stroke={TECH_ACCENT.navy} strokeWidth="5" />
        <text x="128" y="170" textAnchor="middle" fill={TECH_ACCENT.navy} fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900">THE</text>
        <rect x="242" y="102" width="168" height="116" rx="22" fill="#FFFFFF" stroke={TECH_ACCENT.navy} strokeWidth="5" />
        <text x="326" y="170" textAnchor="middle" fill={TECH_ACCENT.navy} fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900">SKY</text>
        <g transform={`translate(${slide}, 0)`}>
          <rect x="440" y="96" width="176" height="128" rx="22" fill={TECH_ACCENT.navy} />
          <text x="528" y="168" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900">IS _?</text>
        </g>
      </svg>
    </div>
  );
};

export const SmoothGrammarHero: React.FC = () => {
  const frame = useCurrentFrame();
  const draw = interpolate(frame, [0, 120], [0.15, 1], { extrapolateRight: "clamp", easing: easeOut });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="660" height="320" viewBox="0 0 660 320">
        <rect x="52" y="54" width="556" height="212" rx="28" fill="#0F172A" stroke="#1E293B" strokeWidth="4" />
        <path
          d="M 96 196 C 180 96, 260 228, 344 134 C 420 62, 488 202, 564 128"
          fill="none"
          stroke={TECH_ACCENT.cyan}
          strokeWidth="10"
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray="1"
          strokeDashoffset={1 - draw}
        />
        <text x="330" y="238" textAnchor="middle" fill={TECH_ACCENT.ice} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="800" letterSpacing="2">OPTIMIZED FOR SMOOTHNESS</text>
      </svg>
    </div>
  );
};

export const ConfidentMaskHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="580" height="340" viewBox="0 0 580 340">
      {/* Hidden question box behind */}
      <rect x="262" y="72" width="212" height="196" rx="28" fill="#FEE2E2" stroke={TECH_ACCENT.crimson} strokeWidth="6" />
      <text x="368" y="196" textAnchor="middle" fill={TECH_ACCENT.crimson} fontFamily="Inter, sans-serif" fontSize="92" fontWeight="900">?</text>
      {/* Smooth calm mask front */}
      <rect x="108" y="64" width="214" height="212" rx="34" fill="#FFFFFF" stroke={TECH_ACCENT.navy} strokeWidth="6" />
      <circle cx="176" cy="144" r="14" fill={TECH_ACCENT.navy} />
      <circle cx="254" cy="144" r="14" fill={TECH_ACCENT.navy} />
      <path d="M 168 198 Q 215 232 262 198" fill="none" stroke={TECH_ACCENT.navy} strokeWidth="10" strokeLinecap="round" />
    </svg>
  </div>
);

export const FakeDetailsHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="660" height="320" viewBox="0 0 660 320">
      {[
        { x: 46, label: "QUOTE", val: "“...”" },
        { x: 244, label: "DATE", val: "1999?" },
        { x: 442, label: "NUM", val: "$4.2M?" },
      ].map((card, i) => (
        <g key={i}>
          <rect x={card.x} y="66" width="172" height="188" rx="24" fill="#111827" stroke={TECH_ACCENT.crimson} strokeWidth="5" />
          <text x={card.x + 86} y="122" textAnchor="middle" fill={TECH_ACCENT.crimson} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">{card.label}</text>
          <text x={card.x + 86} y="186" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900">{card.val}</text>
        </g>
      ))}
    </svg>
  </div>
);

export const BrokenFactHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="600" height="320" viewBox="0 0 600 320">
      <rect x="78" y="88" width="444" height="144" rx="28" fill="#FFFFFF" stroke={TECH_ACCENT.navy} strokeWidth="6" />
      <path d="M 300 88 L 280 138 L 320 166 L 286 232" fill="none" stroke={TECH_ACCENT.navy} strokeWidth="7" strokeLinejoin="round" />
      <text x="184" y="172" textAnchor="middle" fill={TECH_ACCENT.navy} fontFamily="Inter, sans-serif" fontSize="30" fontWeight="900">NEAT</text>
      <text x="412" y="172" textAnchor="middle" fill="#64748B" fontFamily="Inter, sans-serif" fontSize="30" fontWeight="900">BROKEN</text>
    </svg>
  </div>
);

export const CheckReceiptsHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="560" height="360" viewBox="0 0 560 360">
      <rect x="148" y="42" width="264" height="276" rx="18" fill="#FFFFFF" />
      <rect x="184" y="84" width="192" height="18" rx="9" fill="#CBD5E1" />
      <rect x="184" y="122" width="144" height="18" rx="9" fill="#CBD5E1" />
      <rect x="184" y="160" width="176" height="18" rx="9" fill="#CBD5E1" />
      <circle cx="280" cy="242" r="44" fill={TECH_ACCENT.cyan} />
      <path d="M 260 242 L 274 256 L 304 226" fill="none" stroke={TECH_ACCENT.deepNavy} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </div>
);

export const VerifySealHero: React.FC = () => {
  const frame = useCurrentFrame();
  const rot = frame * 0.4;
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="360" viewBox="0 0 560 360">
        <g transform={`translate(280,180) rotate(${rot})`}>
          <circle cx="0" cy="0" r="142" fill="none" stroke={TECH_ACCENT.cyan} strokeOpacity="0.45" strokeWidth="4" strokeDasharray="12 10" />
          <circle cx="0" cy="-142" r="10" fill={TECH_ACCENT.cyan} />
        </g>
        <circle cx="280" cy="180" r="118" fill="#0F172A" stroke={TECH_ACCENT.cyan} strokeWidth="5" />
        <text x="280" y="160" textAnchor="middle" fill={TECH_ACCENT.cyan} fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900">VERIFY FIRST</text>
        <text x="280" y="200" textAnchor="middle" fill={TECH_ACCENT.ice} fontFamily="Inter, sans-serif" fontSize="18" fontWeight="800">NAMES · DATES</text>
        <text x="280" y="226" textAnchor="middle" fill={TECH_ACCENT.ice} fontFamily="Inter, sans-serif" fontSize="18" fontWeight="800">NUMBERS</text>
      </svg>
    </div>
  );
};
