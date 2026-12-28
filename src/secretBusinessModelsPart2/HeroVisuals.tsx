import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { BIZ_COLORS } from "./constants";

const easeOutQuint = Easing.out(Easing.poly(5));
const easeOutCubic = Easing.out(Easing.cubic);

/** Scene 1: Glowing burger flips aside to reveal golden corner plot + rent key (dark, rose) */
export const BurgerHookHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 14], [0.94, 1], {
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const flipProgress = interpolate(frame, [118, 172], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutCubic,
  });
  const burgerX = interpolate(flipProgress, [0, 1], [0, -165]);
  const burgerRot = interpolate(flipProgress, [0, 1], [0, -18]);
  const burgerOp = interpolate(flipProgress, [0, 1], [1, 0.34]);
  const keyScale = interpolate(flipProgress, [0.25, 1], [0.68, 1.05], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const floatY = Math.sin(frame / 19) * 5;
  const glow = 0.28 + 0.1 * Math.sin(frame / 8);

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: `translateY(${floatY}px) scale(${enter})`,
      }}
    >
      <svg width="780" height="410" viewBox="0 0 780 410" style={{ overflow: "visible" }}>
        <defs>
          <filter id="roseHookGlow" x="-25%" y="-25%" width="150%" height="150%">
            <feDropShadow dx="0" dy="18" stdDeviation="24" floodColor={BIZ_COLORS.rose} floodOpacity={glow} />
          </filter>
          <filter id="goldKeyGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow dx="0" dy="14" stdDeviation="20" floodColor={BIZ_COLORS.goldSoft} floodOpacity="0.32" />
          </filter>
        </defs>

        {/* Revealed Behind: Golden Corner Plot + Rent Key */}
        <g
          transform={`translate(456, 205) scale(${keyScale}) translate(-456, -205)`}
          opacity={0.35 + 0.65 * flipProgress}
          filter="url(#goldKeyGlow)"
        >
          {/* Isometric corner land tile */}
          <polygon
            points="456,96 636,164 456,232 276,164"
            fill="#1F1218"
            stroke={BIZ_COLORS.goldSoft}
            strokeWidth="4"
          />
          <polygon points="276,164 456,232 456,262 276,194" fill={BIZ_COLORS.burgundy} />
          <polygon points="636,164 456,232 456,262 636,194" fill={BIZ_COLORS.burgundyDeep} />

          {/* Crossroad lines */}
          <line x1="336" y1="186" x2="516" y2="118" stroke={BIZ_COLORS.goldSoft} strokeWidth="2.5" strokeDasharray="8 8" opacity="0.55" />
          <line x1="396" y1="118" x2="576" y2="186" stroke={BIZ_COLORS.goldSoft} strokeWidth="2.5" strokeDasharray="8 8" opacity="0.55" />

          {/* Brass / Gold Rent Key */}
          <g transform="translate(456, 134)">
            <circle cx="-48" cy="0" r="28" fill="none" stroke={BIZ_COLORS.goldSoft} strokeWidth="10" />
            <circle cx="-48" cy="0" r="10" fill={BIZ_COLORS.goldSoft} />
            <rect x="-20" y="-6" width="98" height="12" rx="6" fill={BIZ_COLORS.goldSoft} />
            <rect x="44" y="6" width="12" height="22" rx="3" fill={BIZ_COLORS.goldSoft} />
            <rect x="64" y="6" width="12" height="16" rx="3" fill={BIZ_COLORS.goldSoft} />
          </g>

          {/* Generously padded pill */}
          <rect x="336" y="294" width="240" height="58" rx="29" fill={BIZ_COLORS.burgundy} stroke={BIZ_COLORS.goldSoft} strokeWidth="2.5" />
          <text x="456" y="332" textAnchor="middle" fill={BIZ_COLORS.goldSoft} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900" letterSpacing="2">
            CORNER RENT
          </text>
        </g>

        {/* Foreground Burger flipping aside */}
        <g
          transform={`translate(${390 + burgerX}, 190) rotate(${burgerRot}) translate(-390, -190)`}
          opacity={burgerOp}
          filter="url(#roseHookGlow)"
        >
          {/* Top bun */}
          <path d="M 278 164 C 278 96 502 96 502 164 Z" fill="#F59E0B" stroke="#FDE68A" strokeWidth="3" />
          {/* Sesame seeds */}
          <ellipse cx="348" cy="128" rx="6" ry="3.5" fill="#FEF3C7" transform="rotate(-18 348 128)" />
          <ellipse cx="390" cy="118" rx="6" ry="3.5" fill="#FEF3C7" />
          <ellipse cx="432" cy="130" rx="6" ry="3.5" fill="#FEF3C7" transform="rotate(18 432 130)" />
          {/* Lettuce wave */}
          <path d="M 268 168 Q 298 184 328 168 T 390 168 T 452 168 T 512 168" fill="none" stroke="#34D399" strokeWidth="14" strokeLinecap="round" />
          {/* Cheese */}
          <polygon points="274,180 506,180 488,202 390,192 292,202" fill="#FBBF24" />
          {/* Patty */}
          <rect x="272" y="192" width="236" height="32" rx="16" fill="#451A03" stroke="#92400E" strokeWidth="2.5" />
          {/* Bottom bun */}
          <rect x="280" y="226" width="220" height="30" rx="14" fill="#D97706" stroke="#FDE68A" strokeWidth="2" />
          {/* Pill label */}
          <rect x="294" y="294" width="192" height="58" rx="29" fill="#18181B" stroke={BIZ_COLORS.rose} strokeWidth="2.5" />
          <text x="390" y="332" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900" letterSpacing="2">
            BURGERS
          </text>
        </g>
      </svg>
    </div>
  );
};

/** Scene 2: 43,000+ store dots (~95% franchised paying monthly $ rent) (light, burgundy) */
export const StoresSplitHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 14], [0.95, 1], {
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const reveal = interpolate(frame, [260, 340], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutCubic,
  });

  // 10 x 4 grid = 40 crisp nodes -> 38 burgundy (95%) + 2 slate (5% corporate)
  const cols = 10;
  const rows = 4;
  const dots: Array<{ cx: number; cy: number; isCorporate: boolean; idx: number }> = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const idx = r * cols + c;
      dots.push({
        cx: 120 + c * 60,
        cy: 112 + r * 54,
        isCorporate: idx === 19 || idx === 39,
        idx,
      });
    }
  }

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
      <svg width="780" height="410" viewBox="0 0 780 410" style={{ overflow: "visible" }}>
        {/* Clean editorial card */}
        <rect x="64" y="42" width="652" height="328" rx="30" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="3" />
        {/* Header bar */}
        <text x="110" y="84" fill={BIZ_COLORS.muted} fontFamily="Inter, sans-serif" fontSize="18" fontWeight="800" letterSpacing="2">
          WORLDWIDE STORES · 43,477
        </text>
        <text x="670" y="84" textAnchor="end" fill={BIZ_COLORS.burgundy} fontFamily="Inter, sans-serif" fontSize="18" fontWeight="900" letterSpacing="1.5">
          FY2024 10-K
        </text>

        {/* Dot matrix */}
        {dots.map((d) => {
          const pulse = reveal > 0.1 && !d.isCorporate
            ? 1 + 0.08 * Math.sin(frame / 10 + d.idx * 0.4)
            : 1;
          const pop = interpolate(frame, [d.idx * 1.6, d.idx * 1.6 + 10], [0.25, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: easeOutQuint,
          });
          const fill = d.isCorporate ? "#CBD5E1" : BIZ_COLORS.burgundy;
          return (
            <g key={d.idx} transform={`translate(${d.cx}, ${d.cy}) scale(${pop * pulse})`}>
              <circle cx="0" cy="0" r="18" fill={fill} />
              {!d.isCorporate && reveal > 0.2 && (
                <text
                  x="0"
                  y="6"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontFamily="Inter, sans-serif"
                  fontSize="16"
                  fontWeight="900"
                  opacity={reveal}
                >
                  $
                </text>
              )}
            </g>
          );
        })}

        {/* Generously padded legend pills */}
        <g transform="translate(106, 304)">
          <rect x="0" y="0" width="290" height="46" rx="23" fill={BIZ_COLORS.burgundy} />
          <circle cx="28" cy="23" r="8" fill={BIZ_COLORS.goldSoft} />
          <text x="158" y="30" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="19" fontWeight="800" letterSpacing="1.2">
            95% FRANCHISED
          </text>
        </g>
        <g transform="translate(420, 304)">
          <rect x="0" y="0" width="250" height="46" rx="23" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="2" />
          <circle cx="28" cy="23" r="8" fill="#94A3B8" />
          <text x="138" y="30" textAnchor="middle" fill="#334155" fontFamily="Inter, sans-serif" fontSize="19" fontWeight="800" letterSpacing="1.2">
            5% OWNED
          </text>
        </g>
      </svg>
    </div>
  );
};

/** Scene 3: $25.9B Total Revenue Ledger Vault (dark, rose) */
export const RevenueVaultHero: React.FC = () => {
  const frame = useCurrentFrame();
  const barGrow = interpolate(frame, [10, 145], [0.18, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutCubic,
  });
  const pulse = 1 + 0.03 * Math.sin(frame / 10);

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="780" height="410" viewBox="0 0 780 410" style={{ overflow: "visible" }}>
        <defs>
          <filter id="vaultGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="14" stdDeviation="20" floodColor={BIZ_COLORS.rose} floodOpacity="0.28" />
          </filter>
        </defs>

        {/* Glass dark ledger card */}
        <rect x="90" y="42" width="600" height="328" rx="30" fill="#18181B" stroke="#3F3F46" strokeWidth="3" />
        <text x="134" y="92" fill="#A1A1AA" fontFamily="Inter, sans-serif" fontSize="18" fontWeight="800" letterSpacing="2">
          FY2024 TOTAL REVENUE
        </text>
        <text x="646" y="92" textAnchor="end" fill={BIZ_COLORS.rose} fontFamily="Inter, sans-serif" fontSize="18" fontWeight="900">
          ANNUAL
        </text>

        {/* Big glowing revenue readout */}
        <g transform={`translate(390, 178) scale(${pulse}) translate(-390, -178)`} filter="url(#vaultGlow)">
          <text x="390" y="206" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="98" fontWeight="900" letterSpacing="-2">
            $25.9B
          </text>
        </g>

        {/* Animated progress split bar */}
        <rect x="134" y="256" width="512" height="28" rx="14" fill="#27272A" />
        <rect x="134" y="256" width={310 * barGrow} height="28" rx="14" fill={BIZ_COLORS.rose} />
        <rect x={134 + 318 * barGrow} y="256" width={194 * barGrow} height="28" rx="14" fill="#52525B" />

        {/* Labels with generous room */}
        <text x="134" y="324" fill={BIZ_COLORS.blush} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="800" letterSpacing="1">
          FRANCHISE RENT & FEES
        </text>
        <text x="646" y="324" textAnchor="end" fill="#A1A1AA" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="700" letterSpacing="1">
          BURGERS
        </text>
      </svg>
    </div>
  );
};

/** Scene 4: Giant LANDLORD rubber-stamp lease seal (accent burgundy) */
export const LandlordStampHero: React.FC = () => {
  const frame = useCurrentFrame();
  const stampScale = interpolate(frame, [74, 96], [2.1, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const stampOp = interpolate(frame, [72, 86], [0.22, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const shake = frame >= 95 && frame <= 108 ? Math.sin((frame - 95) * 2.4) * 5 : 0;

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: `translateY(${shake}px)`,
      }}
    >
      <svg width="780" height="410" viewBox="0 0 780 410" style={{ overflow: "visible" }}>
        {/* Crisp cream property deed sheet */}
        <rect x="190" y="34" width="400" height="342" rx="22" fill="#FFFBEB" stroke={BIZ_COLORS.goldSoft} strokeWidth="3.5" />
        <text x="390" y="88" textAnchor="middle" fill={BIZ_COLORS.burgundy} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900" letterSpacing="3">
          PROPERTY DEED
        </text>
        <line x1="234" y1="108" x2="546" y2="108" stroke="#E7E5E4" strokeWidth="3" />
        {/* Clean document lines */}
        <rect x="234" y="132" width="248" height="14" rx="7" fill="#D6D3D1" />
        <rect x="234" y="160" width="312" height="14" rx="7" fill="#E7E5E4" />
        <rect x="234" y="188" width="276" height="14" rx="7" fill="#E7E5E4" />
        <rect x="234" y="294" width="160" height="10" rx="5" fill="#A8A29E" />
        <rect x="234" y="318" width="210" height="16" rx="8" fill={BIZ_COLORS.burgundy} opacity="0.22" />

        {/* Gold wax corner seal */}
        <circle cx="516" cy="308" r="32" fill={BIZ_COLORS.goldSoft} stroke={BIZ_COLORS.goldRich} strokeWidth="4" />
        <text x="516" y="316" textAnchor="middle" fill={BIZ_COLORS.burgundyDeep} fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900">
          $
        </text>

        {/* Tilted rubber stamp slamming down */}
        <g
          transform={`translate(390, 214) rotate(-11) scale(${stampScale}) translate(-390, -214)`}
          opacity={stampOp}
        >
          <rect x="148" y="162" width="484" height="104" rx="18" fill="rgba(136,19,55,0.12)" stroke={BIZ_COLORS.burgundy} strokeWidth="9" />
          <text
            x="390"
            y="230"
            textAnchor="middle"
            fill={BIZ_COLORS.burgundy}
            fontFamily="Inter, sans-serif"
            fontSize="56"
            fontWeight="900"
            letterSpacing="6"
          >
            LANDLORD
          </text>
        </g>
      </svg>
    </div>
  );
};

/** Scene 5: Corner lot blueprint -> store drops on top -> monthly $ rent flow (light, burgundy) */
export const CornerLeaseHero: React.FC = () => {
  const frame = useCurrentFrame();
  const dropY = interpolate(frame, [130, 185], [-110, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const coinCycle = (frame % 60) / 60;
  const coinY = interpolate(coinCycle, [0, 1], [150, 260]);
  const coinOp = frame >= 180 ? interpolate(coinCycle, [0, 0.2, 0.85, 1], [0, 1, 1, 0]) : 0;

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="780" height="410" viewBox="0 0 780 410" style={{ overflow: "visible" }}>
        {/* Clean corner street intersection */}
        <rect x="86" y="42" width="608" height="328" rx="30" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="3" />
        {/* Road grid */}
        <rect x="116" y="256" width="548" height="62" rx="12" fill="#E2E8F0" />
        <line x1="140" y1="287" x2="640" y2="287" stroke="#FFFFFF" strokeWidth="5" strokeDasharray="18 18" />

        {/* Prime corner plot owned by HQ */}
        <polygon points="180,256 390,256 390,210 180,210" fill={BIZ_COLORS.burgundy} />
        <text x="285" y="240" textAnchor="middle" fill={BIZ_COLORS.goldSoft} fontFamily="Inter, sans-serif" fontSize="18" fontWeight="900" letterSpacing="1.6">
          PRIME CORNER
        </text>

        {/* Store box dropping onto the corner lot */}
        <g transform={`translate(0, ${dropY})`}>
          <rect x="206" y="106" width="158" height="104" rx="16" fill="#F8FAFC" stroke={BIZ_COLORS.burgundy} strokeWidth="4" />
          {/* Stylized golden arches icon */}
          <path d="M 248 176 Q 266 116 285 176 Q 304 116 322 176" fill="none" stroke={BIZ_COLORS.goldRich} strokeWidth="10" strokeLinecap="round" />
          <rect x="234" y="182" width="102" height="28" rx="6" fill={BIZ_COLORS.burgundy} opacity="0.16" />
        </g>

        {/* Monthly rent arrow flowing to HQ Vault */}
        <path d="M 390 158 L 516 158" stroke={BIZ_COLORS.burgundy} strokeWidth="5" strokeDasharray="10 10" />
        <polygon points="512,146 534,158 512,170" fill={BIZ_COLORS.burgundy} />

        {/* HQ Landlord Vault */}
        <rect x="542" y="96" width="112" height="128" rx="18" fill={BIZ_COLORS.burgundy} />
        <text x="598" y="150" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">
          HQ
        </text>
        <text x="598" y="182" textAnchor="middle" fill={BIZ_COLORS.goldSoft} fontFamily="Inter, sans-serif" fontSize="16" fontWeight="800">
          LANDLORD
        </text>

        {/* Flowing monthly $ coin */}
        <g transform={`translate(456, ${coinY - 64})`} opacity={coinOp}>
          <circle cx="0" cy="0" r="22" fill={BIZ_COLORS.goldSoft} stroke={BIZ_COLORS.burgundy} strokeWidth="3" />
          <text x="0" y="8" textAnchor="middle" fill={BIZ_COLORS.burgundyDeep} fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900">
            $
          </text>
        </g>

        {/* Footer pill */}
        <rect x="242" y="328" width="296" height="36" rx="18" fill="#FDF2F8" />
        <text x="390" y="352" textAnchor="middle" fill={BIZ_COLORS.burgundy} fontFamily="Inter, sans-serif" fontSize="16" fontWeight="900" letterSpacing="1.6">
          MONTHLY RENT CHECK
        </text>
      </svg>
    </div>
  );
};

/** Scene 6: $10.0B Rent vs $9.8B Company-Run Burger Sales (dark, rose) */
export const RentVsBurgersHero: React.FC = () => {
  const frame = useCurrentFrame();
  const rentH = interpolate(frame, [16, 112], [24, 166], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const burgerH = interpolate(frame, [52, 148], [24, 156], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="780" height="410" viewBox="0 0 780 410" style={{ overflow: "visible" }}>
        <rect x="92" y="28" width="596" height="354" rx="30" fill="#18181B" stroke="#3F3F46" strokeWidth="3" />
        <text x="390" y="70" textAnchor="middle" fill="#A1A1AA" fontFamily="Inter, sans-serif" fontSize="17" fontWeight="800" letterSpacing="2">
          FY2024 REVENUE COMPARISON ($B)
        </text>

        {/* Baseline */}
        <line x1="150" y1="322" x2="630" y2="322" stroke="#3F3F46" strokeWidth="3" />

        {/* Left Bar: Rent Alone ($10.0B) */}
        <rect x="196" y={322 - rentH} width="150" height={rentH} rx="18" fill={BIZ_COLORS.rose} />
        <text x="271" y={304 - rentH} textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900">
          $10.0B
        </text>
        <text x="271" y="356" textAnchor="middle" fill={BIZ_COLORS.blush} fontFamily="Inter, sans-serif" fontSize="19" fontWeight="900" letterSpacing="1.5">
          RENT ONLY
        </text>

        {/* Right Bar: Company-Run Burgers ($9.8B) */}
        <rect x="434" y={322 - burgerH} width="150" height={burgerH} rx="18" fill="#52525B" />
        <text x="509" y={304 - burgerH} textAnchor="middle" fill="#E4E4E7" fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900">
          $9.8B
        </text>
        <text x="509" y="356" textAnchor="middle" fill="#A1A1AA" fontFamily="Inter, sans-serif" fontSize="19" fontWeight="800" letterSpacing="1.5">
          BURGERS
        </text>
      </svg>
    </div>
  );
};

/** Scene 7: Margin Gap — 15¢ Fries vs 84¢ Rent per $1 (light, burgundy) */
export const MarginGapHero: React.FC = () => {
  const frame = useCurrentFrame();
  const friesW = interpolate(frame, [20, 96], [24, 92], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutCubic,
  });
  const rentW = interpolate(frame, [196, 266], [24, 496], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="780" height="410" viewBox="0 0 780 410" style={{ overflow: "visible" }}>
        <rect x="74" y="46" width="632" height="318" rx="30" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="3" />
        <text x="116" y="96" fill={BIZ_COLORS.muted} fontFamily="Inter, sans-serif" fontSize="18" fontWeight="800" letterSpacing="2">
          PROFIT KEPT PER $1 COLLECTED
        </text>

        {/* Row 1: Flipping Burgers / Fries (~15¢) */}
        <text x="116" y="152" fill="#334155" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="800">
          BURGERS & FRIES
        </text>
        <text x="664" y="152" textAnchor="end" fill="#334155" fontFamily="Inter, sans-serif" fontSize="26" fontWeight="900">
          15¢
        </text>
        <rect x="116" y="168" width="548" height="38" rx="19" fill="#F1F5F9" />
        <rect x="116" y="168" width={friesW} height="38" rx="19" fill="#64748B" />

        {/* Row 2: Franchise Rent & Fees (~84¢) */}
        <text x="116" y="256" fill={BIZ_COLORS.burgundy} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">
          FRANCHISE RENT & FEES
        </text>
        <text x="664" y="256" textAnchor="end" fill={BIZ_COLORS.burgundy} fontFamily="Inter, sans-serif" fontSize="28" fontWeight="900">
          84¢
        </text>
        <rect x="116" y="272" width="548" height="44" rx="22" fill="#FDF2F8" />
        <rect x="116" y="272" width={rentW} height="44" rx="22" fill={BIZ_COLORS.burgundy} />
      </svg>
    </div>
  );
};

/** Scene 8: Closing Seal — Golden arches resting atop a prime real-estate deed (accent burgundy) */
export const EmpireSealHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 18], [0.92, 1], {
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const pulse = 1 + 0.025 * Math.sin(frame / 14);

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: `scale(${enter * pulse})`,
      }}
    >
      <svg width="780" height="410" viewBox="0 0 780 410" style={{ overflow: "visible" }}>
        <defs>
          <filter id="sealGoldGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow dx="0" dy="14" stdDeviation="24" floodColor={BIZ_COLORS.goldSoft} floodOpacity="0.34" />
          </filter>
        </defs>

        {/* Outer seal ring */}
        <circle cx="390" cy="196" r="152" fill={BIZ_COLORS.burgundyDeep} stroke={BIZ_COLORS.goldSoft} strokeWidth="6" filter="url(#sealGoldGlow)" />
        <circle cx="390" cy="196" r="134" fill="none" stroke="rgba(253,230,138,0.35)" strokeWidth="2.5" strokeDasharray="8 8" />

        {/* Corner lot diamond base */}
        <polygon points="390,210 478,244 390,278 302,244" fill={BIZ_COLORS.burgundy} stroke={BIZ_COLORS.goldSoft} strokeWidth="3.5" />

        {/* Glowing arches resting on top */}
        <path
          d="M 326 226 Q 358 102 390 220 Q 422 102 454 226"
          fill="none"
          stroke={BIZ_COLORS.goldSoft}
          strokeWidth="16"
          strokeLinecap="round"
        />

        {/* Bottom badge */}
        <rect x="252" y="324" width="276" height="52" rx="26" fill={BIZ_COLORS.goldSoft} />
        <text x="390" y="358" textAnchor="middle" fill={BIZ_COLORS.burgundyDeep} fontFamily="Inter, sans-serif" fontSize="21" fontWeight="900" letterSpacing="2">
          REAL-ESTATE EMPIRE
        </text>
      </svg>
    </div>
  );
};
