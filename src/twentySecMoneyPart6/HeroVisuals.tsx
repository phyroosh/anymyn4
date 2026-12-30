import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";

export const TSM6_ACCENT = {
  emeraldDeep: "#085B3A",
  emeraldDark: "#043824",
  emerald: "#22A06B",
  mint: "#6EE7B7",
  mintSoft: "#C8E6D9",
  gold: "#FDE68A",
} as const;

const easeOutCubic = Easing.out(Easing.cubic);

export const DoubleHookHero: React.FC = () => {
  const frame = useCurrentFrame();
  const grow = interpolate(frame, [0, 70], [1, 2], {
    extrapolateRight: "clamp",
    easing: easeOutCubic,
  });

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="620" height="360" viewBox="0 0 620 360">
        {/* Left bar: 1x */}
        <rect x="136" y="182" width="120" height="102" rx="18" fill="#1E2B25" stroke={TSM6_ACCENT.mintSoft} strokeWidth="4" />
        <text x="196" y="244" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="38" fontWeight="900">
          1x
        </text>
        {/* Arrow */}
        <path d="M276 226 L342 226 M326 208 L346 226 L326 244" fill="none" stroke={TSM6_ACCENT.gold} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        {/* Right bar growing to 2x */}
        <rect x="366" y={284 - 102 * grow} width="120" height={102 * grow} rx="18" fill={TSM6_ACCENT.emerald} />
        <text x="426" y={284 - 51 * grow + 14} textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="42" fontWeight="900">
          2x
        </text>
        <text x="310" y="334" textAnchor="middle" fill={TSM6_ACCENT.gold} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900" letterSpacing="4">
          3-SECOND SHORTCUT
        </text>
      </svg>
    </div>
  );
};

export const Rule72FormulaHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="620" height="360" viewBox="0 0 620 360">
      <rect x="78" y="64" width="464" height="228" rx="34" fill={TSM6_ACCENT.emeraldDeep} />
      <text x="310" y="152" textAnchor="middle" fill={TSM6_ACCENT.gold} fontFamily="Inter, sans-serif" fontSize="88" fontWeight="900">
        72
      </text>
      <line x1="176" y1="178" x2="444" y2="178" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" />
      <text x="310" y="242" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="42" fontWeight="900" letterSpacing="3">
        YEARLY RATE
      </text>
      <text x="310" y="332" textAnchor="middle" fill={TSM6_ACCENT.emeraldDeep} fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900" letterSpacing="3">
        = YEARS TO DOUBLE
      </text>
    </svg>
  </div>
);

export const EightPercentProofHero: React.FC = () => {
  const frame = useCurrentFrame();
  const amt = Math.round(
    interpolate(frame, [0, 80], [1000, 1999], {
      extrapolateRight: "clamp",
      easing: easeOutCubic,
    })
  );

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="620" height="360" viewBox="0 0 620 360">
        <rect x="76" y="54" width="468" height="248" rx="30" fill="#FFFFFF" />
        <text x="310" y="128" textAnchor="middle" fill={TSM6_ACCENT.emeraldDeep} fontFamily="Inter, sans-serif" fontSize="56" fontWeight="900">
          72 ÷ 8 = 9 YRS
        </text>
        <line x1="128" y1="158" x2="492" y2="158" stroke="#E2E8F0" strokeWidth="4" />
        <text x="310" y="210" textAnchor="middle" fill="#475569" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="800" letterSpacing="2">
          $1,000 AT 8% FOR 9 YEARS
        </text>
        <text x="310" y="270" textAnchor="middle" fill={TSM6_ACCENT.emerald} fontFamily="Inter, sans-serif" fontSize="56" fontWeight="900">
          ${amt.toLocaleString("en-US")}
        </text>
      </svg>
    </div>
  );
};

export const SixPercentProofHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="620" height="360" viewBox="0 0 620 360">
      <rect x="72" y="66" width="476" height="106" rx="22" fill={TSM6_ACCENT.emeraldDeep} />
      <text x="116" y="132" fill={TSM6_ACCENT.gold} fontFamily="Inter, sans-serif" fontSize="42" fontWeight="900">
        6%
      </text>
      <text x="320" y="130" textAnchor="middle" fill={TSM6_ACCENT.mintSoft} fontFamily="Inter, sans-serif" fontSize="26" fontWeight="700">
        72 ÷ 6 =
      </text>
      <text x="506" y="132" textAnchor="end" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="42" fontWeight="900">
        12 YRS
      </text>

      <rect x="72" y="196" width="476" height="92" rx="22" fill="#E8EFEA" stroke="#CBD5E1" strokeWidth="4" />
      <text x="116" y="254" fill="#475569" fontFamily="Inter, sans-serif" fontSize="32" fontWeight="900">
        2%
      </text>
      <text x="320" y="252" textAnchor="middle" fill="#64748B" fontFamily="Inter, sans-serif" fontSize="24" fontWeight="700">
        72 ÷ 2 =
      </text>
      <text x="506" y="254" textAnchor="end" fill="#0F172A" fontFamily="Inter, sans-serif" fontSize="32" fontWeight="900">
        36 YRS
      </text>
    </svg>
  </div>
);

export const TwelvePercentProofHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="620" height="360" viewBox="0 0 620 360">
      <rect x="86" y="72" width="448" height="214" rx="32" fill="#111916" stroke={TSM6_ACCENT.emerald} strokeWidth="6" />
      <text x="310" y="142" textAnchor="middle" fill={TSM6_ACCENT.mint} fontFamily="Inter, sans-serif" fontSize="24" fontWeight="800" letterSpacing="4">
        72 ÷ 12
      </text>
      <text x="310" y="226" textAnchor="middle" fill={TSM6_ACCENT.gold} fontFamily="Inter, sans-serif" fontSize="82" fontWeight="900">
        6 YEARS
      </text>
      <text x="310" y="264" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="18" fontWeight="800" letterSpacing="3">
        EXACT MATH: 6.12 YRS
      </text>
    </svg>
  </div>
);

export const Rule72SealHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="620" height="360" viewBox="0 0 620 360">
      {[
        { rate: "6%", yrs: "12 YRS", x: 52, bg: "#E8EFEA", fg: TSM6_ACCENT.emeraldDeep },
        { rate: "8%", yrs: "9 YRS", x: 228, bg: TSM6_ACCENT.emeraldDeep, fg: "#FFFFFF" },
        { rate: "12%", yrs: "6 YRS", x: 404, bg: TSM6_ACCENT.emerald, fg: "#FFFFFF" },
      ].map((c) => (
        <g key={c.rate}>
          <rect x={c.x} y="92" width="164" height="176" rx="24" fill={c.bg} />
          <text x={c.x + 82} y="164" textAnchor="middle" fill={c.fg} fontFamily="Inter, sans-serif" fontSize="44" fontWeight="900">
            {c.rate}
          </text>
          <text x={c.x + 82} y="224" textAnchor="middle" fill={c.fg} fontFamily="Inter, sans-serif" fontSize="26" fontWeight="800">
            {c.yrs}
          </text>
        </g>
      ))}
      <text x="310" y="318" textAnchor="middle" fill={TSM6_ACCENT.emeraldDeep} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900" letterSpacing="3">
        RULE OF 72 CHEAT SHEET
      </text>
    </svg>
  </div>
);
