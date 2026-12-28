import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { TECH_ACCENT } from "./constants";

const easeOut = Easing.out(Easing.cubic);

export const WifiBarsHookHero: React.FC = () => {
  const frame = useCurrentFrame();
  const spin = frame * 5.2;
  const barH = [42, 74, 108, 142, 176];
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="620" height="360" viewBox="0 0 620 360">
        <rect x="64" y="42" width="492" height="276" rx="34" fill="#121826" stroke={TECH_ACCENT.cyan} strokeOpacity="0.45" strokeWidth="4" />
        {/* 5 full bars */}
        {barH.map((h, i) => (
          <rect
            key={i}
            x={116 + i * 44}
            y={248 - h}
            width="28"
            height={h}
            rx="8"
            fill={TECH_ACCENT.cyan}
            fillOpacity={interpolate(frame, [i * 5, i * 5 + 14], [0.45, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
          />
        ))}
        {/* Stalled spinner */}
        <g transform={`translate(432, 168) rotate(${spin})`}>
          <circle cx="0" cy="0" r="52" fill="none" stroke="#243047" strokeWidth="14" />
          <path d="M 0 -52 A 52 52 0 0 1 45 26" fill="none" stroke="#FFFFFF" strokeWidth="14" strokeLinecap="round" />
        </g>
        <rect x="376" y="246" width="112" height="38" rx="19" fill="#1E293B" />
        <text x="432" y="272" textAnchor="middle" fill={TECH_ACCENT.ice} fontFamily="Inter, sans-serif" fontSize="19" fontWeight="900">0 KB/s</text>
      </svg>
    </div>
  );
};

export const UnpluggedRouterHero: React.FC = () => {
  const frame = useCurrentFrame();
  const pull = interpolate(frame, [10, 90], [0, 32], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOut });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="660" height="360" viewBox="0 0 660 360">
        {/* Router body */}
        <rect x="86" y="182" width="290" height="92" rx="22" fill="#FFFFFF" stroke={TECH_ACCENT.navy} strokeWidth="6" />
        <line x1="146" y1="182" x2="128" y2="96" stroke={TECH_ACCENT.navy} strokeWidth="10" strokeLinecap="round" />
        <line x1="316" y1="182" x2="334" y2="96" stroke={TECH_ACCENT.navy} strokeWidth="10" strokeLinecap="round" />
        <circle cx="136" cy="228" r="9" fill="#22A06B" />
        <circle cx="168" cy="228" r="9" fill="#22A06B" />
        <circle cx="200" cy="228" r="9" fill={TECH_ACCENT.crimson} />
        <text x="296" y="236" textAnchor="middle" fill={TECH_ACCENT.navy} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">ROUTER</text>
        {/* Unplugged cable */}
        <path d={`M ${378 + pull} 228 L ${468 + pull} 228`} stroke={TECH_ACCENT.crimson} strokeWidth="12" strokeLinecap="round" strokeDasharray="16 10" />
        <rect x={374 + pull} y="208" width="26" height="40" rx="6" fill={TECH_ACCENT.crimson} />
        <text x={428 + pull} y="276" textAnchor="middle" fill={TECH_ACCENT.crimson} fontFamily="Inter, sans-serif" fontSize="19" fontWeight="900">UNPLUGGED</text>
        {/* Full bars phone badge */}
        <rect x="466" y="54" width="148" height="114" rx="22" fill={TECH_ACCENT.navy} />
        {[16, 26, 36, 46, 56].map((h, i) => (
          <rect key={i} x={496 + i * 19} y={146 - h} width="12" height={h} rx="4" fill="#FFFFFF" />
        ))}
        <text x="540" y="82" textAnchor="middle" fill="#BAE6FD" fontFamily="Inter, sans-serif" fontSize="16" fontWeight="800">5 BARS</text>
      </svg>
    </div>
  );
};

export const WalkieHighwayHero: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = (frame * 2.2) % 44;
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="680" height="340" viewBox="0 0 680 340">
        {/* Walkie-talkie card */}
        <rect x="52" y="54" width="256" height="232" rx="28" fill="#101827" stroke={TECH_ACCENT.cyan} strokeWidth="4" />
        <rect x="148" y="128" width="64" height="106" rx="14" fill={TECH_ACCENT.cyan} />
        <line x1="164" y1="128" x2="164" y2="88" stroke={TECH_ACCENT.cyan} strokeWidth="8" strokeLinecap="round" />
        <circle cx="180" cy="112" r={10 + pulse * 0.6} fill="none" stroke={TECH_ACCENT.cyan} strokeOpacity={1 - pulse / 44} strokeWidth="3" />
        <text x="180" y="266" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">YOUR ROOM</text>
        {/* Plus symbol */}
        <text x="340" y="184" textAnchor="middle" fill={TECH_ACCENT.cyan} fontFamily="Inter, sans-serif" fontSize="54" fontWeight="900">+</text>
        {/* Highway card */}
        <rect x="372" y="54" width="256" height="232" rx="28" fill="#101827" stroke="#475569" strokeWidth="4" />
        <polygon points="462,98 538,98 582,226 418,226" fill="#1E293B" />
        <line x1="500" y1="112" x2="500" y2="212" stroke="#94A3B8" strokeWidth="6" strokeDasharray="16 14" />
        <rect x="448" y="160" width="28" height="20" rx="5" fill={TECH_ACCENT.crimson} />
        <rect x="524" y="138" width="28" height="20" rx="5" fill={TECH_ACCENT.crimson} />
        <text x="500" y="266" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">THE ROAD</text>
      </svg>
    </div>
  );
};

export const RoomLoudnessHero: React.FC = () => {
  const frame = useCurrentFrame();
  const r1 = 56 + ((frame * 1.4) % 90);
  const r2 = 56 + (((frame * 1.4) + 45) % 90);
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="580" height="360" viewBox="0 0 580 360">
        <rect x="86" y="42" width="408" height="276" rx="34" fill={TECH_ACCENT.deepNavy} stroke={TECH_ACCENT.ice} strokeWidth="4" strokeDasharray="12 10" />
        <circle cx="290" cy="180" r={r1} fill="none" stroke={TECH_ACCENT.cyan} strokeOpacity={Math.max(0, 1 - (r1 - 56) / 90)} strokeWidth="6" />
        <circle cx="290" cy="180" r={r2} fill="none" stroke={TECH_ACCENT.cyan} strokeOpacity={Math.max(0, 1 - (r2 - 56) / 90)} strokeWidth="6" />
        <circle cx="290" cy="180" r="46" fill={TECH_ACCENT.cyan} />
        <text x="290" y="188" textAnchor="middle" fill={TECH_ACCENT.deepNavy} fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900">LOUD</text>
        <text x="290" y="294" textAnchor="middle" fill={TECH_ACCENT.ice} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="800" letterSpacing="2">LOCAL ROOM ONLY</text>
      </svg>
    </div>
  );
};

export const TrafficJamHero: React.FC = () => {
  const frame = useCurrentFrame();
  const jitter = Math.sin(frame * 0.25) * 3;
  const cars = [0, 1, 2, 3, 4];
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="660" height="320" viewBox="0 0 660 320">
        <rect x="44" y="88" width="572" height="144" rx="28" fill="#1F2937" />
        <line x1="76" y1="160" x2="584" y2="160" stroke="#9CA3AF" strokeWidth="4" strokeDasharray="18 14" />
        {cars.map((i) => (
          <g key={i} transform={`translate(${86 + i * 98 + (i % 2 === 0 ? jitter : -jitter)}, 0)`}>
            <rect x="0" y="106" width="70" height="36" rx="10" fill={TECH_ACCENT.crimson} />
            <rect x="18" y="178" width="70" height="36" rx="10" fill={i === 2 ? "#F59E0B" : TECH_ACCENT.crimson} />
          </g>
        ))}
        <rect x="234" y="34" width="192" height="40" rx="20" fill={TECH_ACCENT.crimson} />
        <text x="330" y="61" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900">GRIDLOCK</text>
      </svg>
    </div>
  );
};

export const TwentyFivePhonesHero: React.FC = () => {
  const frame = useCurrentFrame();
  const meter = interpolate(frame, [40, 260], [0.12, 0.96], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOut });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="680" height="360" viewBox="0 0 680 360">
        {/* 5x5 grid of 25 phones */}
        {Array.from({ length: 25 }).map((_, idx) => {
          const col = idx % 5;
          const row = Math.floor(idx / 5);
          return (
            <rect
              key={idx}
              x={68 + col * 42}
              y={58 + row * 48}
              width="28"
              height="38"
              rx="6"
              fill={idx % 3 === 0 ? "#FFFFFF" : "#334155"}
              stroke={TECH_ACCENT.crimson}
              strokeOpacity="0.85"
              strokeWidth="2"
            />
          );
        })}
        {/* Funnel lines */}
        <path d="M 284 74 L 386 156 L 386 196 L 284 278 Z" fill={TECH_ACCENT.crimson} fillOpacity="0.22" stroke={TECH_ACCENT.crimson} strokeWidth="3" />
        {/* Narrow pipe */}
        <rect x="386" y="156" width="218" height="40" rx="20" fill="#1F2937" stroke={TECH_ACCENT.crimson} strokeWidth="4" />
        <rect x="394" y="164" width={202 * meter} height="24" rx="12" fill={TECH_ACCENT.crimson} />
        <text x="495" y="128" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900">25x SLOWER</text>
        <text x="495" y="236" textAnchor="middle" fill="#94A3B8" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="800">1 SHARED LINE</text>
      </svg>
    </div>
  );
};

export const NothingLoadsHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="620" height="340" viewBox="0 0 620 340">
      <rect x="74" y="56" width="472" height="228" rx="26" fill="#FFFFFF" stroke={TECH_ACCENT.navy} strokeWidth="6" />
      <rect x="74" y="56" width="472" height="54" rx="20" fill={TECH_ACCENT.navy} />
      <circle cx="114" cy="83" r="8" fill="#BAE6FD" />
      <circle cx="142" cy="83" r="8" fill="#BAE6FD" />
      <text x="310" y="90" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="800">LOADING...</text>
      <rect x="136" y="156" width="348" height="28" rx="14" fill="#E2E8F0" />
      <rect x="136" y="156" width="44" height="28" rx="14" fill={TECH_ACCENT.navy} />
      <text x="310" y="234" textAnchor="middle" fill="#64748B" fontFamily="Inter, sans-serif" fontSize="24" fontWeight="800">5 BARS · STUCK AT 10%</text>
    </svg>
  </div>
);

export const RoadJammedSealHero: React.FC = () => {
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
        <text x="280" y="164" textAnchor="middle" fill={TECH_ACCENT.ice} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="800">ROOM: OK</text>
        <line x1="210" y1="184" x2="350" y2="184" stroke="#334155" strokeWidth="3" />
        <text x="280" y="220" textAnchor="middle" fill={TECH_ACCENT.cyan} fontFamily="Inter, sans-serif" fontSize="26" fontWeight="900">ROAD JAMMED</text>
      </svg>
    </div>
  );
};
