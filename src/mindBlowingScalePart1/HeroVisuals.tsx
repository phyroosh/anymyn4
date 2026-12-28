import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { VIOLET, VIOLET_DEEP, VIOLET_PALE, VIOLET_SOFT } from "./constants";

const easeOutExpo = Easing.out(Easing.exp);
const easeOutQuint = Easing.out(Easing.poly(5));

const HERO_BOX: React.CSSProperties = {
  width: 900,
  height: 480,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  position: "relative",
};

const Stars: React.FC<{ count?: number; color?: string; opacity?: number }> = ({
  count = 16,
  color = VIOLET_PALE,
  opacity = 0.5,
}) => {
  const f = useCurrentFrame();
  const pts = [
    [90, 70], [180, 140], [260, 55], [370, 110], [490, 48], [620, 88], [760, 62], [820, 150],
    [130, 290], [240, 360], [340, 405], [560, 390], [690, 340], [800, 280], [450, 200], [60, 200],
  ].slice(0, count);
  return (
    <g>
      {pts.map(([x, y], i) => {
        const twinkle = 0.45 + 0.55 * Math.sin(f * 0.08 + i * 1.7);
        return (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={i % 3 === 0 ? 3.2 : 2}
            fill={color}
            opacity={opacity * twinkle}
          />
        );
      })}
    </g>
  );
};

// S1 — Glowing thin 0.1 mm paper sheet curving along dotted orbital arc toward Moon
export const PaperToMoonHookHero: React.FC = () => {
  const f = useCurrentFrame();
  const arcProg = interpolate(f, [0, 180], [0.22, 1], { extrapolateRight: "clamp", easing: easeOutExpo });
  const floatY = Math.sin(f * 0.06) * 8;
  const moonPulse = 1 + 0.04 * Math.sin(f * 0.09);

  return (
    <div style={HERO_BOX}>
      <svg width={900} height={480} viewBox="0 0 900 480">
        <defs>
          <radialGradient id="s1MoonGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={VIOLET_SOFT} stopOpacity="0.65" />
            <stop offset="100%" stopColor={VIOLET} stopOpacity="0" />
          </radialGradient>
        </defs>
        <Stars count={16} />
        {/* Dotted trajectory arc */}
        <path
          d="M 190 360 Q 410 150 695 145"
          fill="none"
          stroke={VIOLET_SOFT}
          strokeWidth={4}
          strokeDasharray="12 12"
          strokeDashoffset={-f * 1.4}
          opacity={0.7}
        />
        {/* Moon glow + craters */}
        <circle cx={710} cy={145} r={118 * moonPulse} fill="url(#s1MoonGlow)" />
        <circle cx={710} cy={145} r={74} fill="#E5E7EB" stroke={VIOLET_SOFT} strokeWidth={4} />
        <circle cx={686} cy={126} r={13} fill="#CBD5E1" />
        <circle cx={728} cy={166} r={18} fill="#CBD5E1" />
        <circle cx={732} cy={120} r={8} fill="#CBD5E1" />
        <text x={710} y={258} textAnchor="middle" fill={VIOLET_PALE} fontSize={26} fontWeight={700} letterSpacing={3}>
          238,855 MI
        </text>
        {/* Single thin paper sheet */}
        <g transform={`translate(175, ${360 + floatY}) rotate(-14)`}>
          <rect x={-95} y={-22} width={190} height={44} rx={4} fill="#FFFFFF" stroke={VIOLET_SOFT} strokeWidth={3} />
          <line x1={-75} y1={-4} x2={75} y2={-4} stroke="#94A3B8" strokeWidth={2} opacity={0.6} />
          <line x1={-75} y1={8} x2={45} y2={8} stroke="#94A3B8" strokeWidth={2} opacity={0.6} />
        </g>
        <text x={175} y={442} textAnchor="middle" fill="#E5E7EB" fontSize={26} fontWeight={700} letterSpacing={3}>
          0.1 MM THICK
        </text>
        {/* Animated traveling marker */}
        <circle
          cx={interpolate(arcProg, [0, 1], [230, 628])}
          cy={interpolate(arcProg, [0, 0.5, 1], [335, 195, 152])}
          r={8}
          fill={VIOLET_SOFT}
        />
      </svg>
    </div>
  );
};

// S2 — Crisp geometric dial flipping past 1M / 1B and locking on 42
export const FortyTwoSlamHero: React.FC = () => {
  const f = useCurrentFrame();
  const locked = f >= 210;
  const display = f < 95 ? "1,000,000?" : f < 185 ? "1,000?" : "42";
  const ringScale = interpolate(f, [210, 232], [0.92, 1.04], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutExpo });

  return (
    <div style={HERO_BOX}>
      <svg width={900} height={480} viewBox="0 0 900 480">
        <circle cx={450} cy={240} r={195 * ringScale} fill="none" stroke={locked ? VIOLET : "#CBD5E1"} strokeWidth={locked ? 12 : 6} strokeDasharray={locked ? "none" : "18 14"} />
        <circle cx={450} cy={240} r={160} fill={locked ? VIOLET : "#FFFFFF"} stroke={VIOLET} strokeWidth={4} />
        <text
          x={450}
          y={240}
          dominantBaseline="central"
          textAnchor="middle"
          fill={locked ? "#FFFFFF" : "#334155"}
          fontSize={locked ? 164 : display.length > 6 ? 46 : 68}
          fontWeight={900}
          letterSpacing={locked ? 6 : 2}
        >
          {display}
        </text>
        <text x={450} y={356} textAnchor="middle" fill={locked ? VIOLET_PALE : "#64748B"} fontSize={26} fontWeight={800} letterSpacing={4}>
          {locked ? "FOLDS" : "GUESS?"}
        </text>
      </svg>
    </div>
  );
};

// S3 — Live animated doubling stack multiplying 1 -> 2 -> 4 -> 8
export const DoublingStackHero: React.FC = () => {
  const f = useCurrentFrame();
  const stage = f < 160 ? 1 : f < 240 ? 2 : f < 310 ? 4 : 8;
  const cols = [
    { label: "1", count: 1, x: 150, active: true },
    { label: "2", count: 2, x: 350, active: stage >= 2 },
    { label: "4", count: 4, x: 550, active: stage >= 4 },
    { label: "8", count: 8, x: 750, active: stage >= 8 },
  ];

  return (
    <div style={HERO_BOX}>
      <svg width={900} height={480} viewBox="0 0 900 480">
        <Stars count={10} opacity={0.35} />
        <line x1={80} y1={370} x2={820} y2={370} stroke={VIOLET_SOFT} strokeWidth={3} opacity={0.45} />
        {cols.map((col, idx) => {
          const op = col.active ? 1 : 0.28;
          const layerH = 26;
          return (
            <g key={idx} opacity={op}>
              {Array.from({ length: col.count }).map((_, i) => (
                <rect
                  key={i}
                  x={col.x - 62}
                  y={350 - i * (layerH + 5) - layerH}
                  width={124}
                  height={layerH}
                  rx={4}
                  fill={i % 2 === 0 ? "#FFFFFF" : VIOLET_PALE}
                  stroke={VIOLET_SOFT}
                  strokeWidth={2.5}
                />
              ))}
              <text x={col.x} y={422} textAnchor="middle" fill={col.active ? "#FFFFFF" : "#94A3B8"} fontSize={36} fontWeight={900}>
                {col.label}x
              </text>
              {idx < 3 && (
                <text x={col.x + 100} y={325} textAnchor="middle" fill={VIOLET_SOFT} fontSize={34} fontWeight={900}>
                  →
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
};

// S4 — Microscopic 0.1 mm caliper showing tiny thickness on Deep Violet canvas
export const TinySheetHero: React.FC = () => {
  const f = useCurrentFrame();
  const pulse = 1 + 0.08 * Math.sin(f * 0.14);
  return (
    <div style={HERO_BOX}>
      <svg width={900} height={480} viewBox="0 0 900 480">
        <Stars count={12} color="#FFFFFF" opacity={0.4} />
        {/* Clean ruler grid */}
        <line x1={120} y1={240} x2={780} y2={240} stroke={VIOLET_PALE} strokeWidth={4} opacity={0.5} />
        {Array.from({ length: 13 }).map((_, i) => (
          <line
            key={i}
            x1={140 + i * 52}
            y1={222}
            x2={140 + i * 52}
            y2={258}
            stroke="#FFFFFF"
            strokeWidth={i % 4 === 0 ? 4 : 2}
            opacity={0.7}
          />
        ))}
        {/* Tiny glowing sheet line */}
        <rect x={280} y={234} width={340} height={12 * pulse} rx={6} fill="#FFFFFF" />
        {/* Callout brackets */}
        <path d="M 420 140 L 420 205 M 480 140 L 480 205 M 420 172 L 480 172" stroke={VIOLET_PALE} strokeWidth={4} fill="none" />
        <text x={450} y={118} textAnchor="middle" fill="#FFFFFF" fontSize={44} fontWeight={900} letterSpacing={3}>
          0.1 MM
        </text>
        <text x={450} y={345} textAnchor="middle" fill={VIOLET_PALE} fontSize={30} fontWeight={700} letterSpacing={4}>
          THINNER THAN A NAIL
        </text>
      </svg>
    </div>
  );
};

// S5 — Paper bending limit stopping at ~7 folds with PURE MATH badge
export const RealLimitHero: React.FC = () => {
  const f = useCurrentFrame();
  const stampScale = interpolate(f, [180, 210], [1.4, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutQuint });
  return (
    <div style={HERO_BOX}>
      <svg width={900} height={480} viewBox="0 0 900 480">
        {/* Stacked curved/tight bent paper bar */}
        <g transform="translate(150, 120)">
          {Array.from({ length: 7 }).map((_, i) => (
            <path
              key={i}
              d={`M ${i * 18} ${220 - i * 24} Q 180 ${120 - i * 18} ${340 - i * 10} ${220 - i * 24}`}
              fill="none"
              stroke={i === 6 ? VIOLET : "#475569"}
              strokeWidth={14}
              strokeLinecap="round"
            />
          ))}
        </g>
        {/* Stop bar */}
        <line x1={140} y1={372} x2={520} y2={372} stroke="#94A3B8" strokeWidth={5} strokeDasharray="10 10" />
        <text x={330} y={422} textAnchor="middle" fill="#334155" fontSize={30} fontWeight={800} letterSpacing={3}>
          REAL PAPER: ~7 FOLDS
        </text>
        {/* Crisp violet badge */}
        <g transform={`translate(690, 210) scale(${stampScale}) rotate(-6)`}>
          <rect x={-135} y={-80} width={270} height={160} rx={20} fill={VIOLET} />
          <text x={0} y={-12} textAnchor="middle" fill={VIOLET_PALE} fontSize={26} fontWeight={800} letterSpacing={3}>
            THIS IS
          </text>
          <text x={0} y={42} textAnchor="middle" fill="#FFFFFF" fontSize={44} fontWeight={900} letterSpacing={3}>
            PURE MATH
          </text>
        </g>
      </svg>
    </div>
  );
};

// S6 — 10 folds matching a crisp coffee mug (4.0 in / 10.2 cm)
export const Fold10MugHero: React.FC = () => {
  const f = useCurrentFrame();
  const h = interpolate(f, [0, 120], [50, 250], { extrapolateRight: "clamp", easing: easeOutExpo });
  return (
    <div style={HERO_BOX}>
      <svg width={900} height={480} viewBox="0 0 900 480">
        <Stars count={10} opacity={0.35} />
        <line x1={100} y1={390} x2={800} y2={390} stroke={VIOLET_SOFT} strokeWidth={4} opacity={0.6} />
        {/* Rising paper stack */}
        <rect x={220} y={390 - h} width={150} height={h} rx={8} fill={VIOLET} stroke={VIOLET_PALE} strokeWidth={3} />
        {Array.from({ length: 8 }).map((_, i) => (
          <line
            key={i}
            x1={232}
            x2={358}
            y1={390 - (h / 8) * (i + 0.5)}
            y2={390 - (h / 8) * (i + 0.5)}
            stroke={VIOLET_PALE}
            strokeWidth={2}
            opacity={0.55}
          />
        ))}
        {/* Coffee mug beside it */}
        <g transform="translate(510, 140)">
          <path d="M 18 0 L 188 0 L 178 250 L 28 250 Z" fill="#FFFFFF" stroke={VIOLET_SOFT} strokeWidth={4} />
          <path d="M 186 48 Q 248 48 248 118 Q 248 188 180 188" fill="none" stroke="#FFFFFF" strokeWidth={22} strokeLinecap="round" />
          <rect x={38} y={24} width={130} height={24} rx={8} fill={VIOLET_DEEP} opacity={0.25} />
        </g>
        {/* Height dashed marker */}
        <line x1={200} y1={140} x2={710} y2={140} stroke={VIOLET_SOFT} strokeWidth={3} strokeDasharray="10 8" />
        <text x={295} y={442} textAnchor="middle" fill={VIOLET_PALE} fontSize={28} fontWeight={800}>
          10.2 CM
        </text>
        <text x={612} y={442} textAnchor="middle" fill="#FFFFFF" fontSize={28} fontWeight={800}>
          4.0 IN MUG
        </text>
      </svg>
    </div>
  );
};

// S7 — 20 folds towering beside a 30-story skyscraper (344 ft / 105 m)
export const Fold20SkyscraperHero: React.FC = () => {
  const f = useCurrentFrame();
  const h = interpolate(f, [0, 110], [80, 320], { extrapolateRight: "clamp", easing: easeOutExpo });
  return (
    <div style={HERO_BOX}>
      <svg width={900} height={480} viewBox="0 0 900 480">
        <Stars count={12} color="#FFFFFF" opacity={0.4} />
        <line x1={100} y1={400} x2={800} y2={400} stroke="#FFFFFF" strokeWidth={4} opacity={0.65} />
        {/* Glowing paper stack */}
        <rect x={235} y={400 - h} width={130} height={h} rx={6} fill="#FFFFFF" />
        <text x={300} y={448} textAnchor="middle" fill={VIOLET_PALE} fontSize={28} fontWeight={800}>
          105 M
        </text>
        {/* Skyscraper silhouette */}
        <g transform="translate(500, 80)">
          <rect x={20} y={0} width={150} height={320} rx={4} fill="rgba(255,255,255,0.18)" stroke="#FFFFFF" strokeWidth={4} />
          <line x1={95} y1={-40} x2={95} y2={0} stroke="#FFFFFF" strokeWidth={6} />
          {Array.from({ length: 7 }).map((_, r) =>
            Array.from({ length: 3 }).map((__, c) => (
              <rect
                key={`${r}-${c}`}
                x={42 + c * 38}
                y={24 + r * 40}
                width={24}
                height={22}
                rx={3}
                fill={VIOLET_PALE}
                opacity={(r + c) % 2 === 0 ? 0.9 : 0.45}
              />
            ))
          )}
        </g>
        <line x1={210} y1={80} x2={700} y2={80} stroke={VIOLET_PALE} strokeWidth={3} strokeDasharray="10 8" />
        <text x={595} y={448} textAnchor="middle" fill="#FFFFFF" fontSize={28} fontWeight={800}>
          344 FT TOWER
        </text>
      </svg>
    </div>
  );
};

// S8 — 30 folds piercing past the Kármán line (100 km / 62 mi) into space
export const Fold30SpaceHero: React.FC = () => {
  const f = useCurrentFrame();
  const beamY = interpolate(f, [0, 140], [340, 72], { extrapolateRight: "clamp", easing: easeOutExpo });
  return (
    <div style={HERO_BOX}>
      <svg width={900} height={480} viewBox="0 0 900 480">
        {/* Space backdrop band */}
        <rect x={60} y={40} width={780} height={175} rx={18} fill="#0F172A" />
        <Stars count={12} color={VIOLET_PALE} opacity={0.85} />
        {/* Curved Earth horizon */}
        <path d="M 60 360 Q 450 250 840 360 L 840 440 L 60 440 Z" fill="#CBD5E1" stroke={VIOLET} strokeWidth={4} />
        {/* Kármán line */}
        <line x1={60} y1={215} x2={840} y2={215} stroke={VIOLET} strokeWidth={4} strokeDasharray="14 10" />
        <text x={710} y={196} textAnchor="middle" fill={VIOLET_PALE} fontSize={24} fontWeight={800} letterSpacing={2}>
          KÁRMÁN 62 MI
        </text>
        {/* Piercing stack */}
        <rect x={418} y={beamY} width={64} height={380 - beamY} rx={8} fill={VIOLET} stroke="#FFFFFF" strokeWidth={3} />
        <circle cx={450} cy={beamY} r={14} fill={VIOLET_SOFT} />
        <text x={245} y={120} textAnchor="middle" fill="#FFFFFF" fontSize={34} fontWeight={900} letterSpacing={2}>
          67 MI / 107 KM
        </text>
      </svg>
    </div>
  );
};

// S9 — 41 folds reaching past halfway to the Moon (136.6K mi)
export const Fold41HalfwayHero: React.FC = () => {
  const f = useCurrentFrame();
  const prog = interpolate(f, [0, 140], [0.18, 0.57], { extrapolateRight: "clamp", easing: easeOutExpo });
  const barW = 580 * prog;
  return (
    <div style={HERO_BOX}>
      <svg width={900} height={480} viewBox="0 0 900 480">
        <Stars count={14} opacity={0.5} />
        {/* Earth */}
        <circle cx={140} cy={240} r={54} fill="#3B82F6" stroke={VIOLET_PALE} strokeWidth={4} />
        <text x={140} y={338} textAnchor="middle" fill="#FFFFFF" fontSize={24} fontWeight={800}>EARTH</text>
        {/* Moon */}
        <circle cx={780} cy={240} r={34} fill="#E5E7EB" stroke={VIOLET_SOFT} strokeWidth={3} />
        <text x={780} y={338} textAnchor="middle" fill="#FFFFFF" fontSize={24} fontWeight={800}>MOON</text>
        {/* Track */}
        <rect x={200} y={222} width={540} height={36} rx={18} fill="rgba(255,255,255,0.14)" />
        {/* Halfway tick */}
        <line x1={470} y1={170} x2={470} y2={305} stroke={VIOLET_PALE} strokeWidth={3} strokeDasharray="8 8" />
        <text x={470} y={150} textAnchor="middle" fill={VIOLET_PALE} fontSize={26} fontWeight={800} letterSpacing={2}>
          50% MARK
        </text>
        {/* Glowing fill */}
        <rect x={200} y={222} width={barW} height={36} rx={18} fill={VIOLET_SOFT} />
        <text x={470} y={365} textAnchor="middle" fill="#FFFFFF" fontSize={36} fontWeight={900} letterSpacing={2}>
          136,641 MI (57%)
        </text>
      </svg>
    </div>
  );
};

// S10 — 42 folds blasting clean past the Moon! (273K mi / 439,805 km)
export const Fold42MoonBlastHero: React.FC = () => {
  const f = useCurrentFrame();
  const beamEnd = interpolate(f, [0, 140], [490, 845], { extrapolateRight: "clamp", easing: easeOutExpo });
  return (
    <div style={HERO_BOX}>
      <svg width={900} height={480} viewBox="0 0 900 480">
        <Stars count={16} color="#FFFFFF" opacity={0.6} />
        {/* Earth */}
        <circle cx={115} cy={240} r={46} fill="#60A5FA" stroke="#FFFFFF" strokeWidth={4} />
        <text x={115} y={325} textAnchor="middle" fill="#FFFFFF" fontSize={22} fontWeight={800}>EARTH</text>
        {/* Moon at 238,855 mi */}
        <circle cx={690} cy={240} r={42} fill="#F1F5F9" stroke={VIOLET_PALE} strokeWidth={4} />
        <text x={690} y={175} textAnchor="middle" fill={VIOLET_PALE} fontSize={24} fontWeight={800}>MOON</text>
        {/* Blasting beam past Moon */}
        <rect x={165} y={220} width={Math.max(10, beamEnd - 165)} height={40} rx={20} fill="#FFFFFF" />
        <polygon
          points={`${beamEnd + 24},240 ${beamEnd - 10},206 ${beamEnd - 10},274`}
          fill={VIOLET_PALE}
        />
        <text x={450} y={372} textAnchor="middle" fill="#FFFFFF" fontSize={40} fontWeight={900} letterSpacing={3}>
          439,805 KM · +55K PAST
        </text>
      </svg>
    </div>
  );
};

// S11 — Smooth exponential curve climbing to a violet star seal
export const ExponentialSealHero: React.FC = () => {
  const f = useCurrentFrame();
  const pulse = 1 + 0.06 * Math.sin(f * 0.1);
  return (
    <div style={HERO_BOX}>
      <svg width={900} height={480} viewBox="0 0 900 480">
        <Stars count={16} color={VIOLET_PALE} opacity={0.55} />
        {/* Axes */}
        <line x1={150} y1={370} x2={750} y2={370} stroke="rgba(255,255,255,0.35)" strokeWidth={4} />
        <line x1={150} y1={85} x2={150} y2={370} stroke="rgba(255,255,255,0.35)" strokeWidth={4} />
        {/* Exponential curve */}
        <path
          d="M 160 364 C 360 360, 560 355, 635 280 C 685 230, 710 155, 725 88"
          fill="none"
          stroke={VIOLET_SOFT}
          strokeWidth={10}
          strokeLinecap="round"
        />
        {/* Starburst tip */}
        <circle cx={725} cy={88} r={34 * pulse} fill={VIOLET} opacity={0.5} />
        <circle cx={725} cy={88} r={16} fill="#FFFFFF" />
        <text x={240} y={340} fill="#94A3B8" fontSize={26} fontWeight={700}>TINY</text>
        <text x={665} y={88} textAnchor="end" fill={VIOLET_PALE} fontSize={30} fontWeight={900} letterSpacing={2}>
          42 FOLDS → MOON
        </text>
      </svg>
    </div>
  );
};
