import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";

export const LM11_ACCENT = {
  emeraldDeep: "#085B3A",
  emeraldDark: "#043824",
  emerald: "#22A06B",
  mint: "#6EE7B7",
  mintSoft: "#C8E6D9",
  gold: "#FDE68A",
  crimson: "#EF4444",
} as const;

const easeOutCubic = Easing.out(Easing.cubic);

export const GiantReceiptHookHero: React.FC = () => {
  const frame = useCurrentFrame();
  const h = interpolate(frame, [0, 65], [140, 260], {
    extrapolateRight: "clamp",
    easing: easeOutCubic,
  });

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="600" height="360" viewBox="0 0 600 360">
        <rect x="170" y="42" width="260" height={h} rx="14" fill="#FFFFFF" stroke={LM11_ACCENT.emerald} strokeWidth="6" />
        <text x="300" y="92" textAnchor="middle" fill={LM11_ACCENT.emeraldDeep} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900" letterSpacing="3">
          YEARLY RECEIPT
        </text>
        <line x1="204" y1="112" x2="396" y2="112" stroke="#CBD5E1" strokeWidth="4" strokeDasharray="8 6" />
        <rect x="204" y="132" width="128" height="14" rx="7" fill="#94A3B8" />
        <rect x="348" y="132" width="48" height="14" rx="7" fill={LM11_ACCENT.emerald} />
        <rect x="204" y="162" width="110" height="14" rx="7" fill="#94A3B8" />
        <rect x="348" y="162" width="48" height="14" rx="7" fill={LM11_ACCENT.emerald} />
        {h > 200 && (
          <>
            <rect x="204" y="192" width="136" height="14" rx="7" fill="#94A3B8" />
            <rect x="348" y="192" width="48" height="14" rx="7" fill={LM11_ACCENT.emerald} />
            <line x1="204" y1="224" x2="396" y2="224" stroke={LM11_ACCENT.emeraldDeep} strokeWidth="4" />
            <text x="300" y="264" textAnchor="middle" fill={LM11_ACCENT.emeraldDeep} fontFamily="Inter, sans-serif" fontSize="30" fontWeight="900">
              TOTAL = GDP
            </text>
          </>
        )}
      </svg>
    </div>
  );
};

export const ToyTownSetupHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="620" height="360" viewBox="0 0 620 360">
      {/* Ground line */}
      <line x1="70" y1="264" x2="550" y2="264" stroke={LM11_ACCENT.emeraldDeep} strokeWidth="8" strokeLinecap="round" />
      {/* Lemonade stand */}
      <rect x="104" y="182" width="102" height="82" rx="8" fill={LM11_ACCENT.gold} stroke={LM11_ACCENT.emeraldDeep} strokeWidth="5" />
      <rect x="92" y="142" width="126" height="28" rx="8" fill={LM11_ACCENT.emeraldDeep} />
      <text x="155" y="232" textAnchor="middle" fill={LM11_ACCENT.emeraldDark} fontFamily="Inter, sans-serif" fontSize="16" fontWeight="900">
        DRINKS
      </text>
      {/* Barber shop */}
      <rect x="248" y="138" width="124" height="126" rx="10" fill="#E8EFEA" stroke={LM11_ACCENT.emeraldDeep} strokeWidth="5" />
      <rect x="276" y="176" width="68" height="44" rx="6" fill={LM11_ACCENT.emerald} opacity="0.25" />
      <text x="310" y="164" textAnchor="middle" fill={LM11_ACCENT.emeraldDeep} fontFamily="Inter, sans-serif" fontSize="16" fontWeight="900">
        SALON
      </text>
      {/* Bike shop */}
      <rect x="412" y="162" width="112" height="102" rx="10" fill={LM11_ACCENT.emeraldDeep} />
      <circle cx="446" cy="222" r="14" fill="none" stroke="#FFFFFF" strokeWidth="4" />
      <circle cx="490" cy="222" r="14" fill="none" stroke="#FFFFFF" strokeWidth="4" />
      <text x="468" y="194" textAnchor="middle" fill={LM11_ACCENT.mint} fontFamily="Inter, sans-serif" fontSize="16" fontWeight="900">
        BIKES
      </text>
      <text x="310" y="314" textAnchor="middle" fill={LM11_ACCENT.emeraldDeep} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900" letterSpacing="3">
        ONE TINY TOWN • 1 YEAR
      </text>
    </svg>
  </div>
);

export const ReceiptItemsHero: React.FC = () => {
  const frame = useCurrentFrame();
  const show1 = frame >= 0 ? 1 : 0;
  const show2 = interpolate(frame, [45, 70], [0.2, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const show3 = interpolate(frame, [95, 120], [0.2, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="620" height="360" viewBox="0 0 620 360">
        <rect x="86" y="42" width="448" height="276" rx="26" fill="#FFFFFF" />
        <g opacity={show1}>
          <text x="128" y="114" fill={LM11_ACCENT.emeraldDark} fontFamily="Inter, sans-serif" fontSize="28" fontWeight="800">
            Lemonade Cups
          </text>
          <text x="492" y="114" textAnchor="end" fill={LM11_ACCENT.emeraldDeep} fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900">
            $200
          </text>
        </g>
        <line x1="128" y1="142" x2="492" y2="142" stroke="#E2E8F0" strokeWidth="3" />
        <g opacity={show2}>
          <text x="128" y="192" fill={LM11_ACCENT.emeraldDark} fontFamily="Inter, sans-serif" fontSize="28" fontWeight="800">
            Fresh Haircuts
          </text>
          <text x="492" y="192" textAnchor="end" fill={LM11_ACCENT.emeraldDeep} fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900">
            $300
          </text>
        </g>
        <line x1="128" y1="220" x2="492" y2="220" stroke="#E2E8F0" strokeWidth="3" />
        <g opacity={show3}>
          <text x="128" y="270" fill={LM11_ACCENT.emeraldDark} fontFamily="Inter, sans-serif" fontSize="28" fontWeight="800">
            Brand-New Bikes
          </text>
          <text x="492" y="270" textAnchor="end" fill={LM11_ACCENT.emeraldDeep} fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900">
            $500
          </text>
        </g>
      </svg>
    </div>
  );
};

export const TownTotalThousandHero: React.FC = () => {
  const frame = useCurrentFrame();
  const total = Math.round(
    interpolate(frame, [0, 55], [200, 1000], {
      extrapolateRight: "clamp",
      easing: easeOutCubic,
    })
  );

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="620" height="360" viewBox="0 0 620 360">
        <rect x="96" y="74" width="428" height="212" rx="30" fill={LM11_ACCENT.emeraldDeep} />
        <text x="310" y="132" textAnchor="middle" fill={LM11_ACCENT.mint} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="800" letterSpacing="4">
          TOWN RECEIPT TOTAL
        </text>
        <text x="310" y="218" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="88" fontWeight="900">
          ${total.toLocaleString("en-US")}
        </text>
        <text x="310" y="262" textAnchor="middle" fill={LM11_ACCENT.mintSoft} fontFamily="Inter, sans-serif" fontSize="18" fontWeight="700" letterSpacing="2">
          $200 + $300 + $500
        </text>
      </svg>
    </div>
  );
};

export const SkipIngredientsHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="620" height="360" viewBox="0 0 620 360">
      <rect x="108" y="72" width="404" height="210" rx="28" fill="#111916" stroke={LM11_ACCENT.crimson} strokeWidth="6" strokeDasharray="14 10" />
      <circle cx="204" cy="176" r="46" fill={LM11_ACCENT.gold} />
      <rect x="274" y="140" width="180" height="72" rx="14" fill="#1F2937" />
      <text x="364" y="172" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">
        LEMONS +
      </text>
      <text x="364" y="198" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">
        SUGAR ($40)
      </text>
      <line x1="150" y1="244" x2="470" y2="108" stroke={LM11_ACCENT.crimson} strokeWidth="12" strokeLinecap="round" />
      <text x="310" y="324" textAnchor="middle" fill={LM11_ACCENT.crimson} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900" letterSpacing="3">
        SKIP — ALREADY INSIDE CUP
      </text>
    </svg>
  </div>
);

export const SkipUsedBikeHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="620" height="360" viewBox="0 0 620 360">
      <rect x="108" y="68" width="404" height="210" rx="28" fill="#FFFFFF" stroke={LM11_ACCENT.crimson} strokeWidth="6" strokeDasharray="14 10" />
      {/* Simple bike icon */}
      <circle cx="220" cy="196" r="38" fill="none" stroke="#334155" strokeWidth="8" />
      <circle cx="386" cy="196" r="38" fill="none" stroke="#334155" strokeWidth="8" />
      <path d="M220 196 L286 138 L354 138 L386 196 M286 138 L314 196 L220 196" fill="none" stroke="#334155" strokeWidth="7" strokeLinejoin="round" />
      <line x1="164" y1="244" x2="446" y2="106" stroke={LM11_ACCENT.crimson} strokeWidth="12" strokeLinecap="round" />
      <rect x="200" y="294" width="220" height="44" rx="22" fill={LM11_ACCENT.crimson} />
      <text x="310" y="323" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900" letterSpacing="2">
        USED BIKE = $0
      </text>
    </svg>
  </div>
);

export const GdpRevealHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="620" height="360" viewBox="0 0 620 360">
      <rect x="116" y="76" width="388" height="206" rx="34" fill={LM11_ACCENT.gold} />
      <text x="310" y="206" textAnchor="middle" fill={LM11_ACCENT.emeraldDark} fontFamily="Inter, sans-serif" fontSize="118" fontWeight="900" letterSpacing="8">
        GDP
      </text>
      <text x="310" y="252" textAnchor="middle" fill={LM11_ACCENT.emeraldDeep} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900" letterSpacing="3">
        GROSS DOMESTIC PRODUCT
      </text>
    </svg>
  </div>
);

export const UsaTrillionSealHero: React.FC = () => {
  const frame = useCurrentFrame();
  const val = Math.round(
    interpolate(frame, [0, 75], [5, 30], {
      extrapolateRight: "clamp",
      easing: easeOutCubic,
    })
  );

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="620" height="360" viewBox="0 0 620 360">
        <rect x="78" y="68" width="464" height="224" rx="34" fill="#111916" stroke={LM11_ACCENT.emerald} strokeWidth="6" />
        <text x="310" y="128" textAnchor="middle" fill={LM11_ACCENT.mint} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="800" letterSpacing="4">
          U.S. YEARLY RECEIPT
        </text>
        <text x="310" y="220" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="92" fontWeight="900">
          ~${val}T
        </text>
        <text x="310" y="264" textAnchor="middle" fill={LM11_ACCENT.mintSoft} fontFamily="Inter, sans-serif" fontSize="18" fontWeight="700" letterSpacing="2">
          BRAND-NEW GOODS &amp; SERVICES
        </text>
      </svg>
    </div>
  );
};
