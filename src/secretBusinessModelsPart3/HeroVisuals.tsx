import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { BIZ_ACCENT } from "./constants";

const easeOutCubic = Easing.out(Easing.cubic);

export const EmptyGymHookHero: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 0.55 + 0.45 * Math.sin(frame * 0.12);
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="620" height="350" viewBox="0 0 620 350">
        {/* Gym keycard */}
        <rect x="116" y="66" width="388" height="218" rx="28" fill="#1C1917" stroke={BIZ_ACCENT.amber} strokeWidth="6" />
        <rect x="150" y="102" width="118" height="32" rx="16" fill={BIZ_ACCENT.burntOrange} />
        <text x="209" y="124" textAnchor="middle" fill={BIZ_ACCENT.gold} fontFamily="Inter, sans-serif" fontSize="16" fontWeight="900">GYM PASS</text>
        <circle cx="446" cy="118" r="10" fill={BIZ_ACCENT.amber} fillOpacity={pulse} />
        <text x="310" y="200" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="54" fontWeight="900" letterSpacing="3">NO-SHOW</text>
        <text x="310" y="246" textAnchor="middle" fill="#A8A29E" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="800">LAST VISIT: 42 DAYS AGO</text>
      </svg>
    </div>
  );
};

export const TreadmillVsPassesHero: React.FC = () => {
  const frame = useCurrentFrame();
  const h2 = interpolate(frame, [205, 290], [18, 198], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="640" height="360" viewBox="0 0 640 360">
        <line x1="88" y1="292" x2="552" y2="292" stroke="#9CA3AF" strokeWidth="5" strokeLinecap="round" />
        {/* 50 treadmills */}
        <rect x="136" y="256" width="150" height="36" rx="10" fill="#6B7280" />
        <text x="211" y="236" textAnchor="middle" fill="#1F2937" fontFamily="Inter, sans-serif" fontSize="48" fontWeight="900">50</text>
        <text x="211" y="330" textAnchor="middle" fill="#4B5563" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900">TREADMILLS</text>
        {/* 5,000 passes */}
        <rect x="354" y={292 - h2} width="150" height={h2} rx="18" fill={BIZ_ACCENT.burntOrange} />
        <text x="429" y={292 - h2 - 18} textAnchor="middle" fill={BIZ_ACCENT.burntOrange} fontFamily="Inter, sans-serif" fontSize="44" fontWeight="900">5,000</text>
        <text x="429" y="330" textAnchor="middle" fill={BIZ_ACCENT.burntOrange} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900">PASSES SOLD</text>
      </svg>
    </div>
  );
};

export const DoorsBurstQuestionHero: React.FC = () => {
  const frame = useCurrentFrame();
  const shake = Math.sin(frame * 0.65) * 4;
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="580" height="350" viewBox="0 0 580 350">
        <g transform={`translate(${shake}, 0)`}>
          <rect x="148" y="48" width="136" height="248" rx="16" fill="#1C1917" stroke={BIZ_ACCENT.amber} strokeWidth="6" />
          <rect x="296" y="48" width="136" height="248" rx="16" fill="#1C1917" stroke={BIZ_ACCENT.amber} strokeWidth="6" />
          <rect x="256" y="156" width="14" height="44" rx="7" fill={BIZ_ACCENT.gold} />
          <rect x="310" y="156" width="14" height="44" rx="7" fill={BIZ_ACCENT.gold} />
          <circle cx="290" cy="172" r="56" fill={BIZ_ACCENT.amber} />
          <text x="290" y="196" textAnchor="middle" fill={BIZ_ACCENT.espresso} fontFamily="Inter, sans-serif" fontSize="72" fontWeight="900">?</text>
        </g>
      </svg>
    </div>
  );
};

export const CouchWinsHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="620" height="340" viewBox="0 0 620 340">
      {/* Stylized couch */}
      <rect x="130" y="108" width="360" height="106" rx="28" fill={BIZ_ACCENT.espresso} stroke={BIZ_ACCENT.gold} strokeWidth="6" />
      <rect x="96" y="156" width="48" height="114" rx="20" fill={BIZ_ACCENT.amber} stroke={BIZ_ACCENT.espresso} strokeWidth="5" />
      <rect x="476" y="156" width="48" height="114" rx="20" fill={BIZ_ACCENT.amber} stroke={BIZ_ACCENT.espresso} strokeWidth="5" />
      <rect x="142" y="186" width="336" height="82" rx="18" fill={BIZ_ACCENT.gold} />
      <line x1="310" y1="186" x2="310" y2="268" stroke={BIZ_ACCENT.espresso} strokeWidth="5" />
      <text x="310" y="160" textAnchor="middle" fill={BIZ_ACCENT.gold} fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900" letterSpacing="4">ZZZ</text>
      <rect x="210" y="284" width="200" height="36" rx="18" fill={BIZ_ACCENT.espresso} />
      <text x="310" y="309" textAnchor="middle" fill={BIZ_ACCENT.gold} fontFamily="Inter, sans-serif" fontSize="18" fontWeight="900">COUCH: 1 — GYM: 0</text>
    </svg>
  </div>
);

export const TenDollarLeakHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="640" height="330" viewBox="0 0 640 330">
      {[
        { x: 46, m: "JAN" },
        { x: 242, m: "FEB" },
        { x: 438, m: "MAR" },
      ].map((it) => (
        <g key={it.m}>
          <rect x={it.x} y="76" width="156" height="176" rx="24" fill="#FFFFFF" stroke={BIZ_ACCENT.burntOrange} strokeWidth="6" />
          <rect x={it.x} y="76" width="156" height="52" rx="20" fill={BIZ_ACCENT.burntOrange} />
          <text x={it.x + 78} y="110" textAnchor="middle" fill={BIZ_ACCENT.gold} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">{it.m}</text>
          <text x={it.x + 78} y="198" textAnchor="middle" fill={BIZ_ACCENT.burntOrange} fontFamily="Inter, sans-serif" fontSize="48" fontWeight="900">-$10</text>
        </g>
      ))}
    </svg>
  </div>
);

export const GiantLineStreetHero: React.FC = () => {
  const dots = Array.from({ length: 18 }, (_, i) => i);
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="660" height="340" viewBox="0 0 660 340">
        {/* Tiny gym */}
        <rect x="64" y="106" width="128" height="156" rx="18" fill={BIZ_ACCENT.amber} stroke={BIZ_ACCENT.gold} strokeWidth="5" />
        <text x="128" y="176" textAnchor="middle" fill={BIZ_ACCENT.espresso} fontFamily="Inter, sans-serif" fontSize="30" fontWeight="900">GYM</text>
        <text x="128" y="212" textAnchor="middle" fill={BIZ_ACCENT.espresso} fontFamily="Inter, sans-serif" fontSize="18" fontWeight="900">FULL!</text>
        {/* Long queue of member dots */}
        {dots.map((i) => {
          const row = i < 9 ? 0 : 1;
          const col = i < 9 ? i : i - 9;
          return (
            <circle key={i} cx={232 + col * 42} cy={176 + row * 48} r="14" fill={row === 0 ? BIZ_ACCENT.gold : BIZ_ACCENT.amber} />
          );
        })}
        <text x="330" y="302" textAnchor="middle" fill="#D6D3D1" fontFamily="Inter, sans-serif" fontSize="21" fontWeight="800" letterSpacing="2">OUT THE DOOR &amp; DOWN THE BLOCK</text>
      </svg>
    </div>
  );
};

export const SellsHopeModelHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="600" height="330" viewBox="0 0 600 330">
      <rect x="86" y="76" width="428" height="178" rx="30" fill={BIZ_ACCENT.gold} stroke={BIZ_ACCENT.espresso} strokeWidth="8" />
      <text x="300" y="148" textAnchor="middle" fill={BIZ_ACCENT.burntOrange} fontFamily="Inter, sans-serif" fontSize="28" fontWeight="900" letterSpacing="3">REAL PRODUCT</text>
      <text x="300" y="212" textAnchor="middle" fill={BIZ_ACCENT.espresso} fontFamily="Inter, sans-serif" fontSize="64" fontWeight="900">HOPE</text>
    </svg>
  </div>
);

export const VisitsPerDollarHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="620" height="320" viewBox="0 0 620 320">
      <rect x="74" y="74" width="472" height="172" rx="30" fill="#FFFFFF" stroke={BIZ_ACCENT.burntOrange} strokeWidth="7" />
      <text x="310" y="154" textAnchor="middle" fill={BIZ_ACCENT.burntOrange} fontFamily="Inter, sans-serif" fontSize="54" fontWeight="900">$10 ÷ VISITS</text>
      <text x="310" y="208" textAnchor="middle" fill="#4B5563" fontFamily="Inter, sans-serif" fontSize="26" fontWeight="800">= YOUR REAL COST</text>
    </svg>
  </div>
);

export const NoDustSealHero: React.FC = () => {
  const frame = useCurrentFrame();
  const rot = frame * 0.45;
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="360" viewBox="0 0 560 360">
        <g transform={`translate(280,180) rotate(${rot})`}>
          <circle cx="0" cy="0" r="134" fill="none" stroke={BIZ_ACCENT.amber} strokeOpacity="0.45" strokeWidth="4" strokeDasharray="12 10" />
          <circle cx="0" cy="-134" r="10" fill={BIZ_ACCENT.gold} />
        </g>
        <circle cx="280" cy="180" r="108" fill="#1C1917" stroke={BIZ_ACCENT.amber} strokeWidth="6" />
        <text x="280" y="170" textAnchor="middle" fill={BIZ_ACCENT.gold} fontFamily="Inter, sans-serif" fontSize="26" fontWeight="900" letterSpacing="2">NO</text>
        <text x="280" y="214" textAnchor="middle" fill={BIZ_ACCENT.amber} fontFamily="Inter, sans-serif" fontSize="44" fontWeight="900">DUST</text>
      </svg>
    </div>
  );
};
