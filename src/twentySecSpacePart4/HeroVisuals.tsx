import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { SPACE_ACCENT } from "./constants";

const easeOutCubic = Easing.out(Easing.cubic);

export const TeaspoonHookHero: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 1 + Math.sin(frame * 0.14) * 0.12;
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="340" viewBox="0 0 560 340">
        <ellipse cx="210" cy="175" rx="74" ry="42" fill="#18122B" stroke={SPACE_ACCENT.warmGold} strokeWidth="7" />
        <rect x="280" y="164" width="180" height="22" rx="11" fill={SPACE_ACCENT.warmGold} />
        <circle cx="210" cy="162" r={22 * pulse} fill="#FFFFFF" />
        <circle cx="210" cy="162" r={12 * pulse} fill={SPACE_ACCENT.softViolet} />
        <rect x="150" y="256" width="260" height="44" rx="22" fill={SPACE_ACCENT.deepViolet} />
        <text x="280" y="286" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">1 BILLION TONS</text>
      </svg>
    </div>
  );
};

export const SmallSpoonWhyHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="560" height="340" viewBox="0 0 560 340">
      <polygon points="280,220 250,270 310,270" fill={SPACE_ACCENT.deepViolet} />
      <line x1="120" y1="210" x2="440" y2="175" stroke={SPACE_ACCENT.deepViolet} strokeWidth="8" strokeLinecap="round" />
      <circle cx="150" cy="186" r="18" fill={SPACE_ACCENT.warmGold} stroke={SPACE_ACCENT.deepViolet} strokeWidth="5" />
      <rect x="370" y="122" width="58" height="48" rx="10" fill="#EDE9FE" stroke={SPACE_ACCENT.deepViolet} strokeWidth="5" />
      <text x="280" y="310" textAnchor="middle" fill={SPACE_ACCENT.deepViolet} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900" letterSpacing="2">HEAVY AS A MOUNTAIN</text>
    </svg>
  </div>
);

export const AtomEmptyRoomHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="560" height="340" viewBox="0 0 560 340">
      <rect x="130" y="54" width="300" height="220" rx="22" fill="#18122B" stroke={SPACE_ACCENT.softViolet} strokeWidth="6" strokeDasharray="12 10" />
      <circle cx="280" cy="164" r="10" fill={SPACE_ACCENT.warmGold} />
      <text x="280" y="310" textAnchor="middle" fill={SPACE_ACCENT.paleLavender} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="800" letterSpacing="2">MOSTLY EMPTY ROOM</text>
    </svg>
  </div>
);

export const StarCollapseHero: React.FC = () => {
  const frame = useCurrentFrame();
  const r = interpolate(frame, [0, 110], [116, 46], { extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="340" viewBox="0 0 560 340">
        <circle cx="280" cy="168" r="118" fill="none" stroke={SPACE_ACCENT.paleLavender} strokeOpacity="0.35" strokeWidth="4" strokeDasharray="10 8" />
        <circle cx="280" cy="168" r={r} fill={SPACE_ACCENT.warmGold} />
        <text x="280" y="316" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900" letterSpacing="2">GRAVITY CRUSH</text>
      </svg>
    </div>
  );
};

export const EmptySpaceGoneHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="560" height="340" viewBox="0 0 560 340">
      {[0, 1, 2, 3].map((row) =>
        [0, 1, 2, 3, 4].map((col) => (
          <circle
            key={`${row}-${col}`}
            cx={184 + col * 48 + (row % 2) * 16}
            cy={92 + row * 44}
            r="22"
            fill={row % 2 === 0 ? SPACE_ACCENT.deepViolet : SPACE_ACCENT.softViolet}
            stroke="#FFFFFF"
            strokeWidth="3"
          />
        ))
      )}
      <text x="280" y="302" textAnchor="middle" fill={SPACE_ACCENT.deepViolet} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900" letterSpacing="2">ZERO GAPS LEFT</text>
    </svg>
  </div>
);

export const SunMassBallHero: React.FC = () => {
  const frame = useCurrentFrame();
  const s = interpolate(frame, [0, 120], [1, 0.36], { extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="340" viewBox="0 0 560 340">
        <circle cx="280" cy="160" r="108" fill="none" stroke={SPACE_ACCENT.warmGold} strokeOpacity="0.4" strokeWidth="4" strokeDasharray="12 10" />
        <circle cx="280" cy="160" r={108 * s} fill={SPACE_ACCENT.warmGold} />
        <text x="280" y="308" textAnchor="middle" fill={SPACE_ACCENT.paleLavender} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="800" letterSpacing="2">MORE MASS THAN SUN</text>
      </svg>
    </div>
  );
};

export const TwelveMilesCityHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="560" height="340" viewBox="0 0 560 340">
      <rect x="130" y="156" width="44" height="86" fill={SPACE_ACCENT.deepViolet} />
      <rect x="184" y="114" width="52" height="128" fill={SPACE_ACCENT.softViolet} />
      <rect x="246" y="88" width="60" height="154" fill={SPACE_ACCENT.deepViolet} />
      <rect x="316" y="132" width="48" height="110" fill={SPACE_ACCENT.softViolet} />
      <rect x="374" y="162" width="52" height="80" fill={SPACE_ACCENT.deepViolet} />
      <line x1="120" y1="264" x2="440" y2="264" stroke={SPACE_ACCENT.deepViolet} strokeWidth="6" />
      <text x="280" y="304" textAnchor="middle" fill={SPACE_ACCENT.deepViolet} fontFamily="Inter, sans-serif" fontSize="26" fontWeight="900">12 MILES WIDE</text>
    </svg>
  </div>
);

export const MillionCarsSealHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="580" height="320" viewBox="0 0 580 320">
      <rect x="90" y="86" width="400" height="148" rx="74" fill="#18122B" stroke={SPACE_ACCENT.warmGold} strokeWidth="6" />
      <text x="290" y="164" textAnchor="middle" fill={SPACE_ACCENT.warmGold} fontFamily="Inter, sans-serif" fontSize="58" fontWeight="900">500M CARS</text>
      <text x="290" y="202" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="18" fontWeight="800" letterSpacing="3">ON ONE TINY SPOON</text>
    </svg>
  </div>
);
