import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { SPACE_ACCENT } from "./constants";

const easeOutQuint = Easing.out(Easing.poly(5));
const easeOutCubic = Easing.out(Easing.cubic);

/** Scene 1: 1M vs 1B dual cosmic orbs */
export const CousinsHookHero: React.FC = () => {
  const frame = useCurrentFrame();
  const pop = interpolate(frame, [0, 20], [0.9, 1], { extrapolateRight: "clamp", easing: easeOutQuint });
  const rot = frame * 0.7;
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${pop})` }}>
      <svg width="640" height="370" viewBox="0 0 640 370" style={{ overflow: "visible" }}>
        <g transform={`translate(180,185) rotate(${rot})`}>
          <circle cx="0" cy="0" r="102" fill="none" stroke={SPACE_ACCENT.softViolet} strokeOpacity="0.35" strokeWidth="4" strokeDasharray="10 10" />
        </g>
        <circle cx="180" cy="185" r="78" fill="#1E1436" stroke={SPACE_ACCENT.softViolet} strokeWidth="6" />
        <text x="180" y="196" textAnchor="middle" fill={SPACE_ACCENT.softViolet} fontFamily="Inter, sans-serif" fontSize="40" fontWeight="900">1M</text>

        <text x="320" y="198" textAnchor="middle" fill={SPACE_ACCENT.paleLavender} fontFamily="Inter, sans-serif" fontSize="34" fontWeight="800">vs</text>

        <g transform={`translate(460,185) rotate(${-rot * 0.6})`}>
          <circle cx="0" cy="0" r="118" fill="none" stroke={SPACE_ACCENT.warmGold} strokeOpacity="0.35" strokeWidth="4" strokeDasharray="12 10" />
        </g>
        <circle cx="460" cy="185" r="92" fill="#231942" stroke={SPACE_ACCENT.warmGold} strokeWidth="6" />
        <text x="460" y="198" textAnchor="middle" fill={SPACE_ACCENT.warmGold} fontFamily="Inter, sans-serif" fontSize="46" fontWeight="900">1B</text>
      </svg>
    </div>
  );
};

/** Scene 2: Crisp studio calendar card with ticking hand */
export const CalendarTrickHero: React.FC = () => {
  const frame = useCurrentFrame();
  const hand = Math.floor(frame / 18) * 30;
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="360" viewBox="0 0 560 360">
        <rect x="110" y="42" width="340" height="276" rx="30" fill="#FFFFFF" stroke={SPACE_ACCENT.deepViolet} strokeWidth="6" />
        <rect x="110" y="42" width="340" height="68" rx="28" fill={SPACE_ACCENT.deepViolet} />
        <text x="280" y="88" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="26" fontWeight="900" letterSpacing="4">CALENDAR</text>
        <circle cx="280" cy="212" r="78" fill="#EDE9FE" stroke={SPACE_ACCENT.deepViolet} strokeWidth="5" />
        <line x1="280" y1="212" x2={280 + Math.cos(((hand - 90) * Math.PI) / 180) * 56} y2={212 + Math.sin(((hand - 90) * Math.PI) / 180) * 56} stroke={SPACE_ACCENT.deepViolet} strokeWidth="7" strokeLinecap="round" />
        <circle cx="280" cy="212" r="8" fill={SPACE_ACCENT.deepViolet} />
      </svg>
    </div>
  );
};

/** Scene 3: 14-day mini grid filling to 11.57 DAYS */
export const MillionDaysHero: React.FC = () => {
  const frame = useCurrentFrame();
  const lit = interpolate(frame, [20, 190], [1, 11.57], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="640" height="370" viewBox="0 0 640 370">
        <rect x="44" y="40" width="552" height="290" rx="30" fill="#141024" stroke={SPACE_ACCENT.softViolet} strokeOpacity="0.45" strokeWidth="3.5" />
        <text x="320" y="92" textAnchor="middle" fill={SPACE_ACCENT.paleLavender} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="800" letterSpacing="3">2-WEEK CALENDAR</text>
        {Array.from({ length: 14 }).map((_, i) => {
          const col = i % 7;
          const row = Math.floor(i / 7);
          const x = 82 + col * 70;
          const y = 122 + row * 72;
          const active = i < lit;
          return (
            <g key={i}>
              <rect x={x} y={y} width="56" height="56" rx="14" fill={active ? SPACE_ACCENT.softViolet : "#2A2242"} />
              <text x={x + 28} y={y + 36} textAnchor="middle" fill={active ? "#080808" : "#A78BFA"} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">{i + 1}</text>
            </g>
          );
        })}
        <rect x="200" y="274" width="240" height="44" rx="22" fill={SPACE_ACCENT.warmGold} />
        <text x="320" y="303" textAnchor="middle" fill={SPACE_ACCENT.deepViolet} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">11.57 DAYS</text>
      </svg>
    </div>
  );
};

/** Scene 4: Zero cascade morphing 1M -> 1B */
export const AddZerosHero: React.FC = () => {
  const frame = useCurrentFrame();
  const z1 = interpolate(frame, [20, 40], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const z2 = interpolate(frame, [50, 70], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const z3 = interpolate(frame, [80, 100], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="680" height="320" viewBox="0 0 680 320">
        <rect x="30" y="70" width="620" height="180" rx="34" fill="#3B0764" fillOpacity="0.65" stroke={SPACE_ACCENT.warmGold} strokeWidth="4" />
        <text x="200" y="180" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="56" fontWeight="900">1,000,000</text>
        <text x="380" y="180" textAnchor="middle" fill={SPACE_ACCENT.warmGold} fontFamily="Inter, sans-serif" fontSize="56" fontWeight="900" opacity={z1}>,</text>
        <text x="422" y="180" textAnchor="middle" fill={SPACE_ACCENT.warmGold} fontFamily="Inter, sans-serif" fontSize="56" fontWeight="900" opacity={z1}>0</text>
        <text x="466" y="180" textAnchor="middle" fill={SPACE_ACCENT.warmGold} fontFamily="Inter, sans-serif" fontSize="56" fontWeight="900" opacity={z2}>0</text>
        <text x="510" y="180" textAnchor="middle" fill={SPACE_ACCENT.warmGold} fontFamily="Inter, sans-serif" fontSize="56" fontWeight="900" opacity={z3}>0</text>
      </svg>
    </div>
  );
};

/** Scene 5: Dual bar compare (11.6d sliver vs 31.69 YRS) */
export const BillionYearsHero: React.FC = () => {
  const frame = useCurrentFrame();
  const grow = interpolate(frame, [20, 150], [0.05, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="680" height="360" viewBox="0 0 680 360">
        <rect x="34" y="42" width="612" height="276" rx="34" fill="#FFFFFF" stroke={SPACE_ACCENT.deepViolet} strokeOpacity="0.18" strokeWidth="3" />
        <text x="72" y="130" fill="#191919" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">1M SEC</text>
        <rect x="190" y="102" width="12" height="44" rx="6" fill="#F59E0B" />
        <text x="220" y="132" fill="#B45309" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">11.57 DAYS</text>

        <text x="72" y="232" fill="#191919" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">1B SEC</text>
        <rect x="190" y="202" width={420 * grow} height="52" rx="26" fill={SPACE_ACCENT.deepViolet} />
        <text x="190" y="286" fill={SPACE_ACCENT.deepViolet} fontFamily="Inter, sans-serif" fontSize="26" fontWeight="900">31.69 YEARS</text>
      </svg>
    </div>
  );
};

/** Scene 6: Generation arrow timeline */
export const BabyRentHero: React.FC = () => {
  const frame = useCurrentFrame();
  const prog = interpolate(frame, [10, 140], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="640" height="330" viewBox="0 0 640 330">
        <rect x="44" y="54" width="552" height="222" rx="30" fill="#141024" stroke={SPACE_ACCENT.softViolet} strokeOpacity="0.4" strokeWidth="3" />
        <line x1="150" y1="165" x2={150 + 340 * prog} y2="165" stroke={SPACE_ACCENT.warmGold} strokeWidth="10" strokeLinecap="round" />
        <circle cx="150" cy="165" r="46" fill="#2A2242" stroke={SPACE_ACCENT.softViolet} strokeWidth="5" />
        <text x="150" y="174" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900">YR 0</text>
        <circle cx="490" cy="165" r="46" fill={prog > 0.85 ? SPACE_ACCENT.warmGold : "#2A2242"} stroke={SPACE_ACCENT.warmGold} strokeWidth="5" />
        <text x="490" y="174" textAnchor="middle" fill={prog > 0.85 ? SPACE_ACCENT.deepViolet : "#FDE68A"} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900">YR 32</text>
      </svg>
    </div>
  );
};

/** Scene 7: Bold ×1,000 scale badge */
export const ThousandBiggerHero: React.FC = () => {
  const frame = useCurrentFrame();
  const s = interpolate(frame, [0, 35], [0.85, 1.04], { extrapolateRight: "clamp", easing: easeOutQuint });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${s})` }}>
      <svg width="560" height="320" viewBox="0 0 560 320">
        <rect x="64" y="60" width="432" height="200" rx="100" fill={SPACE_ACCENT.warmGold} />
        <text x="280" y="190" textAnchor="middle" fill={SPACE_ACCENT.deepViolet} fontFamily="Inter, sans-serif" fontSize="86" fontWeight="900">×1,000</text>
      </svg>
    </div>
  );
};

/** Scene 8: Ice Age glacial timeline */
export const TrillionIceAgeHero: React.FC = () => {
  const frame = useCurrentFrame();
  const rise = interpolate(frame, [20, 200], [0.2, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="660" height="360" viewBox="0 0 660 360">
        <rect x="34" y="40" width="592" height="280" rx="34" fill="#E0F2FE" stroke="#0284C7" strokeOpacity="0.35" strokeWidth="3.5" />
        <polygon points={`110,270 250,${270 - 150 * rise} 350,270`} fill="#38BDF8" />
        <polygon points={`280,270 430,${270 - 190 * rise} 560,270`} fill="#0284C7" />
        <rect x="170" y="68" width="320" height="52" rx="26" fill={SPACE_ACCENT.deepViolet} />
        <text x="330" y="102" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="26" fontWeight="900">31,688 YEARS</text>
      </svg>
    </div>
  );
};

/** Scene 9: Orbital Triad Seal (1M · 1B · 1T) */
export const LoopSealHero: React.FC = () => {
  const frame = useCurrentFrame();
  const rot = -frame * 0.45;
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="580" height="370" viewBox="0 0 580 370">
        <g transform={`translate(290, 185) rotate(${rot})`}>
          <circle cx="0" cy="0" r="150" fill="none" stroke={SPACE_ACCENT.softViolet} strokeOpacity="0.45" strokeWidth="4" strokeDasharray="12 10" />
          <circle cx="0" cy="-150" r="10" fill={SPACE_ACCENT.warmGold} />
        </g>
        <circle cx="290" cy="185" r="126" fill="#141024" stroke={SPACE_ACCENT.softViolet} strokeWidth="5" />
        <text x="290" y="156" textAnchor="middle" fill={SPACE_ACCENT.softViolet} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">1M · 12 DAYS</text>
        <text x="290" y="196" textAnchor="middle" fill={SPACE_ACCENT.warmGold} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">1B · 31.7 YRS</text>
        <text x="290" y="236" textAnchor="middle" fill={SPACE_ACCENT.iceCyan} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">1T · 31,688 YRS</text>
      </svg>
    </div>
  );
};
