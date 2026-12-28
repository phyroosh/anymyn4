import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { SPACE_ACCENT } from "./constants";

const easeOutQuint = Easing.out(Easing.poly(5));
const easeOutCubic = Easing.out(Easing.cubic);

/** Reusable sculpted golden Venus globe with cloud bands */
const VenusGlobe: React.FC<{
  cx: number;
  cy: number;
  r: number;
  bandOffset?: number;
  idSuffix: string;
}> = ({ cx, cy, r, bandOffset = 0, idSuffix }) => (
  <g>
    <defs>
      <radialGradient id={`venusGrad_${idSuffix}`} cx="35%" cy="32%" r="72%">
        <stop offset="0%" stopColor="#FEF3C7" />
        <stop offset="48%" stopColor="#F59E0B" />
        <stop offset="100%" stopColor="#92400E" />
      </radialGradient>
      <clipPath id={`venusClip_${idSuffix}`}>
        <circle cx={cx} cy={cy} r={r} />
      </clipPath>
    </defs>
    <circle cx={cx} cy={cy} r={r} fill={`url(#venusGrad_${idSuffix})`} />
    <g clipPath={`url(#venusClip_${idSuffix})`} opacity="0.42">
      <ellipse cx={cx + bandOffset} cy={cy - r * 0.35} rx={r * 1.15} ry={r * 0.17} fill="#FDE68A" />
      <ellipse cx={cx - bandOffset * 0.8} cy={cy + r * 0.08} rx={r * 1.25} ry={r * 0.14} fill="#FFFBEB" />
      <ellipse cx={cx + bandOffset * 0.6} cy={cy + r * 0.45} rx={r * 1.1} ry={r * 0.16} fill="#D97706" />
    </g>
    <circle cx={cx} cy={cy} r={r} fill="none" stroke="#FDE68A" strokeOpacity="0.4" strokeWidth="2.5" />
  </g>
);

/** Reusable cute birthday cake SVG icon */
const BirthdayCake: React.FC<{ x: number; y: number; scale?: number; flicker?: number }> = ({
  x,
  y,
  scale = 1,
  flicker = 1,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    {/* Plate */}
    <ellipse cx="0" cy="30" rx="40" ry="9" fill="#DDD6FE" />
    {/* Cake body */}
    <rect x="-28" y="-8" width="56" height="36" rx="8" fill="#FFFFFF" stroke="#5B21B6" strokeWidth="3" />
    {/* Frosting wave */}
    <path
      d="M-28 0 Q-14 14 0 2 Q14 14 28 0 L28 -8 Q28 -12 22 -12 L-22 -12 Q-28 -12 -28 -8 Z"
      fill="#A78BFA"
    />
    {/* Candle */}
    <rect x="-4" y="-32" width="8" height="22" rx="3" fill="#FDE68A" stroke="#D97706" strokeWidth="1.5" />
    {/* Flame */}
    <ellipse cx="0" cy={-40 - (flicker - 1) * 4} rx="5" ry={9 * flicker} fill="#F59E0B" />
    <ellipse cx="0" cy={-38} rx="2.5" ry="4.5" fill="#FEF3C7" />
  </g>
);

/** Scene 1: Golden Venus spinning slowly backwards inside a fast violet orbit ring + birthday cake */
export const VenusHookHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 18], [0.92, 1], {
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const orbitDeg = frame * 1.4;
  const bandOffset = Math.sin(frame / 28) * 18;
  const cakePop = interpolate(frame, [66, 86], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const flicker = 0.92 + Math.sin(frame / 4) * 0.1;

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: `scale(${enter})`,
      }}
    >
      <svg width="560" height="410" viewBox="0 0 560 410" style={{ overflow: "visible" }}>
        <defs>
          <radialGradient id="hookVioletGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#A78BFA" stopOpacity="0.34" />
            <stop offset="62%" stopColor="#5B21B6" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#080808" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="280" cy="205" r="196" fill="url(#hookVioletGlow)" />
        {/* Outer orbit ring */}
        <circle
          cx="280"
          cy="205"
          r="156"
          fill="none"
          stroke={SPACE_ACCENT.softViolet}
          strokeOpacity="0.45"
          strokeWidth="3.5"
          strokeDasharray="10 10"
        />

        {/* Orbiting fast dot */}
        <g transform={`translate(280, 205) rotate(${orbitDeg - 90})`}>
          <circle cx="156" cy="0" r="11" fill={SPACE_ACCENT.warmGold} />
          <circle cx="156" cy="0" r="20" fill={SPACE_ACCENT.warmGold} fillOpacity="0.24" />
        </g>

        {/* Retrograde curved arrow around Venus */}
        <path
          d="M 358 148 A 96 96 0 0 0 202 148"
          fill="none"
          stroke={SPACE_ACCENT.softViolet}
          strokeWidth="6"
          strokeLinecap="round"
        />
        <polyline
          points="200,126 196,152 222,152"
          fill="none"
          stroke={SPACE_ACCENT.softViolet}
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        <VenusGlobe cx={280} cy={205} r={84} bandOffset={bandOffset} idSuffix="s1" />

        {/* Birthday cake pops on "birthday" */}
        <BirthdayCake x={422} y={92} scale={0.95 * (0.25 + cakePop * 0.75)} flicker={flicker} />

        {/* Tiny floating star dots */}
        {[
          [82, 86, 4], [116, 304, 3], [468, 286, 4.5], [442, 344, 2.5], [96, 178, 2.5],
        ].map(([cx, cy, r], i) => (
          <circle key={i} cx={cx} cy={cy} r={r} fill={SPACE_ACCENT.paleLavender} opacity={0.55 + Math.sin(frame / 10 + i) * 0.35} />
        ))}
      </svg>
    </div>
  );
};

/** Scene 2: Crisp studio card with slamming Deep Violet "?" orbital emblem (light) */
export const SoundsWeirdHero: React.FC = () => {
  const frame = useCurrentFrame();
  const slam = interpolate(frame, [28, 48], [1.26, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const ringRot = frame * -0.5;
  const floatY = Math.sin(frame / 16) * 5;

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: `translateY(${floatY}px)`,
      }}
    >
      <svg width="560" height="360" viewBox="0 0 560 360" style={{ overflow: "visible" }}>
        <rect
          x="56"
          y="34"
          width="448"
          height="292"
          rx="36"
          fill="#FFFFFF"
          stroke="#5B21B6"
          strokeOpacity="0.16"
          strokeWidth="3"
        />
        <g transform={`translate(280, 180) scale(${slam})`}>
          <g transform={`rotate(${ringRot})`}>
            <circle cx="0" cy="0" r="106" fill="none" stroke={SPACE_ACCENT.deepViolet} strokeOpacity="0.28" strokeWidth="4" strokeDasharray="12 10" />
            <circle cx="106" cy="0" r="8" fill={SPACE_ACCENT.venusAmber} />
          </g>
          <circle cx="0" cy="0" r="86" fill="#EDE9FE" stroke={SPACE_ACCENT.deepViolet} strokeWidth="8" />
          <text
            x="0"
            y="34"
            textAnchor="middle"
            fill={SPACE_ACCENT.deepViolet}
            fontFamily="Inter, sans-serif"
            fontSize="106"
            fontWeight="900"
          >
            ?
          </text>
        </g>
      </svg>
    </div>
  );
};

/** Scene 3: Two sleek side-by-side clocks framing one planet (dark) */
export const TwoClocksHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 16], [0.92, 1], {
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const orbitHand = frame * 3.0;
  const spinHand = -frame * 1.1; // noticeably slower & backwards!

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: `scale(${enter})`,
      }}
    >
      <svg width="660" height="360" viewBox="0 0 660 360" style={{ overflow: "visible" }}>
        {/* Left Clock: ORBIT (fast gold) */}
        <g transform="translate(178, 180)">
          <circle cx="0" cy="0" r="118" fill="#141024" stroke={SPACE_ACCENT.warmGold} strokeWidth="6" />
          <circle cx="0" cy="0" r="96" fill="none" stroke={SPACE_ACCENT.warmGold} strokeOpacity="0.25" strokeWidth="2.5" strokeDasharray="6 8" />
          <line x1="0" y1="0" x2={Math.cos(((orbitHand - 90) * Math.PI) / 180) * 76} y2={Math.sin(((orbitHand - 90) * Math.PI) / 180) * 76} stroke={SPACE_ACCENT.warmGold} strokeWidth="8" strokeLinecap="round" />
          <circle cx="0" cy="0" r="10" fill={SPACE_ACCENT.warmGold} />
          <text x="0" y="156" textAnchor="middle" fill={SPACE_ACCENT.warmGold} fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900" letterSpacing="4">
            ORBIT
          </text>
        </g>

        {/* Connector pulse */}
        <circle cx="330" cy="180" r="12" fill={SPACE_ACCENT.softViolet} opacity="0.9" />

        {/* Right Clock: SPIN (slow backwards violet) */}
        <g transform="translate(482, 180)">
          <circle cx="0" cy="0" r="118" fill="#141024" stroke={SPACE_ACCENT.softViolet} strokeWidth="6" />
          <circle cx="0" cy="0" r="96" fill="none" stroke={SPACE_ACCENT.softViolet} strokeOpacity="0.25" strokeWidth="2.5" strokeDasharray="6 8" />
          <line x1="0" y1="0" x2={Math.cos(((spinHand - 90) * Math.PI) / 180) * 76} y2={Math.sin(((spinHand - 90) * Math.PI) / 180) * 76} stroke={SPACE_ACCENT.softViolet} strokeWidth="8" strokeLinecap="round" />
          <circle cx="0" cy="0" r="10" fill={SPACE_ACCENT.softViolet} />
          <text x="0" y="156" textAnchor="middle" fill={SPACE_ACCENT.softViolet} fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900" letterSpacing="4">
            SPIN
          </text>
        </g>
      </svg>
    </div>
  );
};

/** Scene 4: Sun-orbit ring sweeping full 360° -> 225 DAYS (accent #5B21B6) */
export const OrbitClockHero: React.FC = () => {
  const frame = useCurrentFrame();
  const sweep = interpolate(frame, [16, 210], [0.06, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutCubic,
  });
  const angleRad = (sweep * 360 - 90) * (Math.PI / 180);
  const r = 136;
  const vx = 280 + Math.cos(angleRad) * r;
  const vy = 195 + Math.sin(angleRad) * r;
  const circ = 2 * Math.PI * r;
  const days = Math.round(sweep * 225);

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="580" height="400" viewBox="0 0 580 400" style={{ overflow: "visible" }}>
        {/* Base orbit track */}
        <circle cx="280" cy="195" r={r} fill="none" stroke="#DDD6FE" strokeOpacity="0.28" strokeWidth="8" />
        {/* Sweeping progress ring */}
        <circle
          cx="280"
          cy="195"
          r={r}
          fill="none"
          stroke={SPACE_ACCENT.warmGold}
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={circ * (1 - sweep)}
          transform="rotate(-90 280 195)"
        />

        {/* Warm Sun in center */}
        <circle cx="280" cy="195" r="56" fill="#FDE68A" fillOpacity="0.22" />
        <circle cx="280" cy="195" r="38" fill="#FDE68A" />
        <circle cx="280" cy="195" r="28" fill="#F59E0B" />

        {/* Orbiting Venus */}
        <VenusGlobe cx={vx} cy={vy} r={22} bandOffset={0} idSuffix="s4" />

        {/* Live Days Pill */}
        <g transform="translate(390, 44)">
          <rect width="160" height="54" rx="27" fill={SPACE_ACCENT.warmGold} />
          <text x="80" y="36" textAnchor="middle" fill={SPACE_ACCENT.deepViolet} fontFamily="Inter, sans-serif" fontSize="26" fontWeight="900">
            {days} DAYS
          </text>
        </g>
      </svg>
    </div>
  );
};

/** Scene 5: Minimalist Deep Violet spin dial (light) */
export const SpinClockHero: React.FC = () => {
  const frame = useCurrentFrame();
  const sweep = interpolate(frame, [10, 160], [0.08, 0.42], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutCubic,
  });
  const r = 132;
  const circ = 2 * Math.PI * r;
  const bandOffset = Math.sin(frame / 20) * 14;

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="390" viewBox="0 0 560 390" style={{ overflow: "visible" }}>
        {/* Axis line */}
        <line x1="280" y1="30" x2="280" y2="360" stroke="#5B21B6" strokeOpacity="0.3" strokeWidth="4" strokeDasharray="10 8" />
        {/* Dial circle */}
        <circle cx="280" cy="195" r={r} fill="#FFFFFF" stroke="#DDD6FE" strokeWidth="10" />
        <circle
          cx="280"
          cy="195"
          r={r}
          fill="none"
          stroke={SPACE_ACCENT.deepViolet}
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={circ * (1 - sweep)}
          transform="rotate(-90 280 195)"
        />
        <VenusGlobe cx={280} cy={195} r={80} bandOffset={bandOffset} idSuffix="s5" />
        <g transform="translate(384, 52)">
          <rect width="142" height="48" rx="24" fill={SPACE_ACCENT.deepViolet} />
          <text x="71" y="32" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900" letterSpacing="2">
            360° SPIN
          </text>
        </g>
      </svg>
    </div>
  );
};

/** Scene 6: Retrograde backwards Venus + bar stretching past 225d -> 243 DAYS (dark) */
export const BackwardsSlowHero: React.FC = () => {
  const frame = useCurrentFrame();
  const barP = interpolate(frame, [24, 245], [0.15, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutCubic,
  });
  const bandOffset = -Math.sin(frame / 36) * 20;
  const maxW = 492;
  const yearX = 84 + maxW * (225 / 243);
  const spinW = maxW * barP;
  const days = Math.round(barP * 243);

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="660" height="390" viewBox="0 0 660 390" style={{ overflow: "visible" }}>
        {/* Retrograde Venus top */}
        <path
          d="M 412 108 A 92 92 0 0 0 248 108"
          fill="none"
          stroke={SPACE_ACCENT.softViolet}
          strokeWidth="6.5"
          strokeLinecap="round"
        />
        <polyline
          points="244,84 242,112 270,112"
          fill="none"
          stroke={SPACE_ACCENT.softViolet}
          strokeWidth="6.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <VenusGlobe cx={330} cy={138} r={66} bandOffset={bandOffset} idSuffix="s6" />

        {/* Progress Track Card */}
        <rect x="52" y="236" width="556" height="122" rx="26" fill="#141024" stroke="#A78BFA" strokeOpacity="0.35" strokeWidth="3" />
        <text x="84" y="274" fill="#DDD6FE" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="800" letterSpacing="3">
          FULL SPIN PROGRESS
        </text>
        <text x="576" y="274" textAnchor="end" fill={SPACE_ACCENT.softViolet} fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900">
          {days}d
        </text>

        {/* Track */}
        <rect x="84" y="294" width={maxW} height="34" rx="17" fill="#2A2242" />
        {/* Fill */}
        <rect x="84" y="294" width={Math.max(34, spinW)} height="34" rx="17" fill={SPACE_ACCENT.softViolet} />

        {/* 225d dashed year marker */}
        <line x1={yearX} y1="284" x2={yearX} y2="338" stroke={SPACE_ACCENT.warmGold} strokeWidth="4" strokeDasharray="6 4" />
        <text x={yearX} y="352" textAnchor="middle" fill={SPACE_ACCENT.warmGold} fontFamily="Inter, sans-serif" fontSize="15" fontWeight="900">
          1 YEAR (225d)
        </text>
      </svg>
    </div>
  );
};

/** Scene 7: Dual bar comparison (225d vs 243d) + birthday cake + +18 DAYS bracket (light) */
export const BirthdayEarlyHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 22], [0.92, 1], {
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const cakePop = interpolate(frame, [38, 66], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const gapGlow = interpolate(frame, [95, 130], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const flicker = 0.92 + Math.sin(frame / 4) * 0.1;
  const maxW = 420;
  const yearW = maxW * (225 / 243);
  const gapX = 128 + yearW;
  const gapW = maxW - yearW;

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: `scale(${enter})`,
      }}
    >
      <svg width="680" height="390" viewBox="0 0 680 390" style={{ overflow: "visible" }}>
        <rect x="34" y="54" width="612" height="292" rx="34" fill="#FFFFFF" stroke="#5B21B6" strokeOpacity="0.16" strokeWidth="3" />

        {/* Year Bar (225d) */}
        <text x="64" y="168" fill="#191919" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900">
          YEAR
        </text>
        <rect x="128" y="138" width={yearW} height="48" rx="24" fill={SPACE_ACCENT.venusAmber} />
        <text x={128 + yearW - 18} y="170" textAnchor="end" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">
          225 DAYS
        </text>

        {/* Birthday cake pops right at 225d finish line! */}
        <BirthdayCake x={gapX} y={96} scale={0.95 * (0.25 + cakePop * 0.75)} flicker={flicker} />

        {/* Spin Bar (243d) */}
        <text x="64" y="254" fill="#191919" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900">
          SPIN
        </text>
        <rect x="128" y="224" width={maxW} height="48" rx="24" fill={SPACE_ACCENT.deepViolet} />
        <text x={128 + maxW - 18} y="256" textAnchor="end" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">
          243 DAYS
        </text>

        {/* +18 DAYS highlighted gap */}
        <g opacity={0.25 + gapGlow * 0.75}>
          <rect x={gapX} y="138" width={gapW} height="134" rx="10" fill="#5B21B6" fillOpacity="0.18" stroke="#5B21B6" strokeWidth="3" strokeDasharray="6 4" />
          <rect x={gapX - 36} y="286" width="128" height="40" rx="20" fill="#5B21B6" />
          <text x={gapX + 28} y="313" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900">
            +18 DAYS
          </text>
        </g>
      </svg>
    </div>
  );
};

/** Scene 8: Luminous cosmic Two-Clock Loop Seal (dark) */
export const LoopSealHero: React.FC = () => {
  const frame = useCurrentFrame();
  const breath = 1 + Math.sin(frame / 18) * 0.03;
  const ringRot = -frame * 0.45;
  const bandOffset = Math.sin(frame / 28) * 14;

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="390" viewBox="0 0 560 390" style={{ overflow: "visible" }}>
        <defs>
          <radialGradient id="sealGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#A78BFA" stopOpacity="0.38" />
            <stop offset="60%" stopColor="#FDE68A" stopOpacity="0.10" />
            <stop offset="100%" stopColor="#080808" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="280" cy="195" r={190 * breath} fill="url(#sealGlow)" />

        {/* Outer rotating violet ring */}
        <g transform={`translate(280, 195) rotate(${ringRot})`}>
          <circle cx="0" cy="0" r="144" fill="none" stroke={SPACE_ACCENT.softViolet} strokeOpacity="0.45" strokeWidth="3.5" strokeDasharray="12 10" />
          <circle cx="0" cy="-144" r="9" fill={SPACE_ACCENT.warmGold} />
          <circle cx="0" cy="144" r="9" fill={SPACE_ACCENT.softViolet} />
        </g>

        {/* Central emblem */}
        <g transform={`scale(${breath})`} style={{ transformOrigin: "280px 195px" }}>
          <circle cx="280" cy="195" r="112" fill="#141024" stroke={SPACE_ACCENT.softViolet} strokeWidth="5" />
          <VenusGlobe cx={280} cy={176} r={54} bandOffset={bandOffset} idSuffix="s8" />
          <rect x="200" y="242" width="160" height="44" rx="22" fill={SPACE_ACCENT.deepViolet} stroke={SPACE_ACCENT.warmGold} strokeWidth="2.5" />
          <text x="280" y="272" textAnchor="middle" fill={SPACE_ACCENT.warmGold} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900" letterSpacing="1">
            243 &gt; 225
          </text>
        </g>
      </svg>
    </div>
  );
};
