import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BURGUNDY, ROSE_HIGHLIGHT, ROSE_SOFT } from "./constants";

const HeroWrap: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 120 },
  });
  const floatY = Math.sin(frame * 0.055) * 6;
  const opacity = interpolate(enter, [0, 1], [0.88, 1]);
  const scale = interpolate(enter, [0, 1], [0.94, 1]);
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity,
        transform: `translateY(${floatY}px) scale(${scale})`,
      }}
    >
      {children}
    </div>
  );
};

// S1: Climbing price bars (1985 -> 2025)
export const RisingPricesHero: React.FC = () => {
  const frame = useCurrentFrame();
  const growth = interpolate(frame, [0, 120], [0.42, 1], { extrapolateRight: "clamp" });
  const bars = [
    { x: 110, h: 120, label: "85", c: "#404040" },
    { x: 205, h: 165, label: "95", c: "#525252" },
    { x: 300, h: 210, label: "05", c: "#737373" },
    { x: 395, h: 265, label: "15", c: "#BE123C" },
    { x: 490, h: 335, label: "25", c: ROSE_HIGHLIGHT },
  ];
  return (
    <HeroWrap>
      <svg width="680" height="440" viewBox="0 0 680 440">
        <line x1="70" y1="370" x2="610" y2="370" stroke="#525252" strokeWidth="4" />
        {bars.map((b, i) => {
          const local = interpolate(growth, [i * 0.14, 0.35 + i * 0.14], [0.35, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const bh = b.h * local;
          return (
            <g key={b.label}>
              <rect
                x={b.x}
                y={370 - bh}
                width="64"
                height={bh}
                rx="10"
                fill={b.c}
              />
              <text
                x={b.x + 32}
                y="406"
                fill="#B8B8B8"
                fontSize="24"
                fontWeight="700"
                textAnchor="middle"
                fontFamily="Inter, sans-serif"
              >
                &apos;{b.label}
              </text>
            </g>
          );
        })}
        <path
          d="M 135 235 Q 340 165 520 55"
          fill="none"
          stroke={ROSE_SOFT}
          strokeWidth="6"
          strokeLinecap="round"
        />
        <polygon points="535,45 498,52 522,82" fill={ROSE_SOFT} />
        <rect x="78" y="34" width="180" height="58" rx="29" fill={BURGUNDY} />
        <text
          x="168"
          y="72"
          fill="#FFFFFF"
          fontSize="28"
          fontWeight="800"
          textAnchor="middle"
          fontFamily="Inter, sans-serif"
        >
          +199% CPI
        </text>
      </svg>
    </HeroWrap>
  );
};

// S2: Iconic Hot Dog + Soda + $1.50 Price Tag
export const StillBuckFiftyHero: React.FC = () => {
  const frame = useCurrentFrame();
  const tagTilt = Math.sin(frame * 0.08) * 3 - 5;
  return (
    <HeroWrap>
      <svg width="700" height="440" viewBox="0 0 700 440">
        {/* Soft shadow */}
        <ellipse cx="330" cy="368" rx="220" ry="20" fill="rgba(0,0,0,0.12)" />
        {/* Soda Cup */}
        <g transform="translate(405, 92)">
          <line x1="68" y1="-25" x2="54" y2="55" stroke={BURGUNDY} strokeWidth="10" strokeLinecap="round" />
          <polygon points="18,62 104,62 90,262 32,262" fill="#FFFFFF" stroke="#191919" strokeWidth="6" strokeLinejoin="round" />
          <rect x="10" y="42" width="102" height="26" rx="8" fill={BURGUNDY} />
          <rect x="24" y="135" width="74" height="58" fill={ROSE_HIGHLIGHT} />
          <text x="61" y="173" fill="#FFFFFF" fontSize="24" fontWeight="900" textAnchor="middle" fontFamily="Inter, sans-serif">
            SODA
          </text>
        </g>
        {/* Hot Dog */}
        <g transform="translate(105, 195) rotate(-8)">
          <rect x="0" y="48" width="295" height="92" rx="46" fill="#E6A962" stroke="#191919" strokeWidth="6" />
          <rect x="-18" y="64" width="330" height="44" rx="22" fill="#B43B2E" stroke="#191919" strokeWidth="5" />
          <path
            d="M 12 86 Q 42 64 72 86 T 132 86 T 192 86 T 252 86 T 288 86"
            fill="none"
            stroke="#FACC15"
            strokeWidth="9"
            strokeLinecap="round"
          />
          <rect x="18" y="96" width="260" height="44" rx="22" fill="#F0B975" stroke="#191919" strokeWidth="5" />
        </g>
        {/* Crisp $1.50 Price Tag */}
        <g transform={`translate(245, 72) rotate(${tagTilt})`}>
          <rect x="0" y="0" width="225" height="96" rx="18" fill={BURGUNDY} stroke="#191919" strokeWidth="5" />
          <circle cx="28" cy="48" r="10" fill="#EBEBEB" />
          <text x="128" y="66" fill="#FFFFFF" fontSize="52" fontWeight="900" textAnchor="middle" fontFamily="Bebas Neue, Inter, sans-serif" letterSpacing="2">
            $1.50
          </text>
        </g>
      </svg>
    </HeroWrap>
  );
};

// S3: Inflation Thermometer climbing from $1.50 -> ~$4.50
export const InflationThermometerHero: React.FC = () => {
  const frame = useCurrentFrame();
  const rise = interpolate(frame, [0, 210], [0.28, 0.90], {
    extrapolateRight: "clamp",
  });
  const barH = 270 * rise;
  return (
    <HeroWrap>
      <svg width="680" height="450" viewBox="0 0 680 450">
        {/* Glass Tube */}
        <rect x="295" y="42" width="68" height="295" rx="34" fill="rgba(255,255,255,0.16)" stroke="#FFFFFF" strokeWidth="5" />
        {/* Bulb */}
        <circle cx="329" cy="362" r="56" fill={ROSE_HIGHLIGHT} stroke="#FFFFFF" strokeWidth="6" />
        {/* Liquid column */}
        <rect x="309" y={345 - barH} width="40" height={barH + 18} rx="20" fill={ROSE_HIGHLIGHT} />
        {/* Ticks */}
        <g fontFamily="Inter, sans-serif" fontWeight="800">
          <line x1="210" y1="278" x2="290" y2="278" stroke={ROSE_SOFT} strokeWidth="4" strokeDasharray="8 6" />
          <text x="195" y="287" fill={ROSE_SOFT} fontSize="34" textAnchor="end">$1.50</text>
          <text x="195" y="314" fill="rgba(255,255,255,0.75)" fontSize="18" textAnchor="end">1985</text>

          <line x1="368" y1="102" x2="455" y2="102" stroke="#FFFFFF" strokeWidth="5" />
          <text x="470" y="114" fill="#FFFFFF" fontSize="42">$4.49</text>
          <text x="470" y="144" fill={ROSE_SOFT} fontSize="19">2025 CPI</text>
        </g>
        <rect x="462" y="182" width="160" height="50" rx="25" fill="#FFFFFF" />
        <text x="542" y="216" fill={BURGUNDY} fontSize="24" fontWeight="900" textAnchor="middle" fontFamily="Inter, sans-serif">
          NEARLY 3×
        </text>
      </svg>
    </HeroWrap>
  );
};

// S4: Frozen $1.50 Price Tag in Ice
export const FrozenTagHero: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 1 + Math.sin(frame * 0.1) * 0.025;
  return (
    <HeroWrap>
      <svg width="680" height="440" viewBox="0 0 680 440">
        <g transform={`translate(340, 220) scale(${pulse}) translate(-340, -220)`}>
          {/* Ice block outer facets */}
          <polygon
            points="145,86 525,70 570,220 530,362 155,372 108,225"
            fill="#BAE6FD"
            stroke="#0284C7"
            strokeWidth="6"
            opacity="0.88"
          />
          <polygon points="145,86 300,76 210,368 155,372 108,225" fill="rgba(255,255,255,0.45)" />
          {/* Locked Burgundy tag inside */}
          <rect x="195" y="145" width="290" height="146" rx="22" fill={BURGUNDY} stroke="#191919" strokeWidth="6" />
          <circle cx="232" cy="218" r="14" fill="#E0F2FE" />
          <text
            x="362"
            y="246"
            fill="#FFFFFF"
            fontSize="84"
            fontWeight="900"
            textAnchor="middle"
            fontFamily="Bebas Neue, Inter, sans-serif"
            letterSpacing="3"
          >
            $1.50
          </text>
          {/* Lock badge */}
          <g transform="translate(465, 92)">
            <path d="M 18 32 V 16 A 18 18 0 0 1 54 16 V 32" fill="none" stroke="#191919" strokeWidth="7" />
            <rect x="6" y="30" width="60" height="46" rx="10" fill="#191919" />
            <circle cx="36" cy="52" r="7" fill={ROSE_HIGHLIGHT} />
          </g>
          {/* Snowflakes */}
          <text x="148" y="138" fill="#0284C7" fontSize="38" fontWeight="900">❄</text>
          <text x="515" y="330" fill="#0284C7" fontSize="32" fontWeight="900">❄</text>
        </g>
      </svg>
    </HeroWrap>
  );
};

// S5: Giant Door Magnet pulling shopping carts
export const DoorMagnetHero: React.FC = () => {
  const frame = useCurrentFrame();
  const pull = interpolate(Math.sin(frame * 0.11), [-1, 1], [-12, 12]);
  return (
    <HeroWrap>
      <svg width="720" height="440" viewBox="0 0 720 440">
        {/* Horseshoe Magnet */}
        <g transform="translate(105, 85)">
          <path
            d="M 140 20 H 65 C 15 20 15 245 65 245 H 140"
            fill="none"
            stroke={BURGUNDY}
            strokeWidth="58"
            strokeLinecap="round"
          />
          <rect x="118" y="-9" width="48" height="58" rx="6" fill="#FFFFFF" />
          <rect x="118" y="216" width="48" height="58" rx="6" fill="#FFFFFF" />
          <text x="48" y="148" fill="#FFFFFF" fontSize="32" fontWeight="900" textAnchor="middle" fontFamily="Inter, sans-serif">
            $1.50
          </text>
        </g>
        {/* Magnetic field waves */}
        <g stroke={ROSE_HIGHLIGHT} strokeWidth="5" fill="none" strokeLinecap="round" opacity="0.88">
          <path d="M 305 145 Q 332 215 305 285" />
          <path d="M 340 120 Q 378 215 340 310" />
          <path d="M 378 95 Q 428 215 378 335" />
        </g>
        {/* Pulled Shopping Cart */}
        <g transform={`translate(${445 + pull}, 130)`}>
          <path d="M 10 35 H 42 L 66 155 H 188 L 210 62 H 50" fill="none" stroke="#FFFFFF" strokeWidth="8" strokeLinejoin="round" strokeLinecap="round" />
          <rect x="75" y="72" width="110" height="72" rx="8" fill={ROSE_HIGHLIGHT} opacity="0.85" />
          <circle cx="86" cy="186" r="18" fill="#FFFFFF" />
          <circle cx="174" cy="186" r="18" fill="#FFFFFF" />
          <text x="130" y="120" fill="#FFFFFF" fontSize="22" fontWeight="900" textAnchor="middle" fontFamily="Inter, sans-serif">
            BULK
          </text>
        </g>
      </svg>
    </HeroWrap>
  );
};

// S6: $65 Yearly Membership Card
export const TrustCardHero: React.FC = () => {
  const frame = useCurrentFrame();
  const shineX = interpolate(frame % 160, [0, 120], [-180, 560], { extrapolateRight: "clamp" });
  return (
    <HeroWrap>
      <svg width="700" height="440" viewBox="0 0 700 440">
        <defs>
          <clipPath id="cardClip">
            <rect x="125" y="96" width="450" height="260" rx="26" />
          </clipPath>
        </defs>
        <rect x="138" y="112" width="450" height="260" rx="26" fill="rgba(0,0,0,0.16)" />
        <rect x="125" y="96" width="450" height="260" rx="26" fill={BURGUNDY} stroke="#191919" strokeWidth="6" />
        {/* Shine sweep */}
        <g clipPath="url(#cardClip)">
          <polygon points={`${shineX},70 ${shineX + 80},70 ${shineX - 20},380 ${shineX - 100},380`} fill="rgba(255,255,255,0.18)" />
        </g>
        {/* Top strip */}
        <rect x="125" y="96" width="450" height="62" rx="0" fill="#5B0C25" clipPath="url(#cardClip)" />
        <text x="165" y="136" fill={ROSE_SOFT} fontSize="22" fontWeight="800" fontFamily="Inter, sans-serif" letterSpacing="3">
          GOLD STAR MEMBER
        </text>
        <rect x="165" y="192" width="68" height="48" rx="10" fill="#FACC15" />
        <text x="165" y="295" fill="#FFFFFF" fontSize="66" fontWeight="900" fontFamily="Bebas Neue, Inter, sans-serif" letterSpacing="2">
          $65 / YEAR
        </text>
        <text x="530" y="318" fill={ROSE_SOFT} fontSize="20" fontWeight="700" textAnchor="end" fontFamily="Inter, sans-serif">
          FY 2025 US
        </text>
      </svg>
    </HeroWrap>
  );
};

// S7: FY2025 10-K Profit Split Bar (51.3% Membership Cards)
export const ProfitSplitHero: React.FC = () => {
  const frame = useCurrentFrame();
  const fill = interpolate(frame, [0, 85], [0.22, 1], { extrapolateRight: "clamp" });
  const wTotal = 540;
  const wMem = wTotal * 0.513 * fill;
  const wRest = wTotal * 0.487 * fill;
  return (
    <HeroWrap>
      <svg width="680" height="430" viewBox="0 0 680 430">
        <text x="340" y="88" fill={ROSE_SOFT} fontSize="24" fontWeight="800" textAnchor="middle" fontFamily="Inter, sans-serif" letterSpacing="3">
          FY2025 OPERATING INCOME ($10.38B)
        </text>
        {/* Track */}
        <rect x="70" y="135" width={wTotal} height="118" rx="22" fill="rgba(255,255,255,0.16)" stroke="#FFFFFF" strokeWidth="4" />
        {/* Membership share */}
        <rect x="70" y="135" width={Math.max(40, wMem)} height="118" rx="22" fill="#FFFFFF" />
        {/* Product margin share */}
        <rect x={70 + wMem + 6} y="135" width={Math.max(30, wRest - 6)} height="118" rx="18" fill="rgba(254,205,211,0.38)" />
        <text x="208" y="208" fill={BURGUNDY} fontSize="54" fontWeight="900" textAnchor="middle" fontFamily="Bebas Neue, Inter, sans-serif">
          51.3%
        </text>
        <text x="480" y="205" fill="#FFFFFF" fontSize="36" fontWeight="800" textAnchor="middle" fontFamily="Bebas Neue, Inter, sans-serif">
          48.7%
        </text>
        {/* Labels */}
        <text x="208" y="298" fill="#FFFFFF" fontSize="24" fontWeight="800" textAnchor="middle" fontFamily="Inter, sans-serif">
          CARD FEES ($5.32B)
        </text>
        <text x="480" y="298" fill={ROSE_SOFT} fontSize="22" fontWeight="700" textAnchor="middle" fontFamily="Inter, sans-serif">
          ALL STORE SALES
        </text>
        <line x1="347" y1="115" x2="347" y2="275" stroke="#FACC15" strokeWidth="4" strokeDasharray="8 6" />
      </svg>
    </HeroWrap>
  );
};

// S8: Giant Overflowing Bulk Cart
export const FullCartHero: React.FC = () => {
  const frame = useCurrentFrame();
  const roll = interpolate(Math.sin(frame * 0.09), [-1, 1], [-14, 14]);
  return (
    <HeroWrap>
      <svg width="700" height="440" viewBox="0 0 700 440">
        <g transform={`translate(${145 + roll}, 88)`}>
          {/* Bulk items piled high */}
          <rect x="115" y="18" width="110" height="110" rx="12" fill={ROSE_SOFT} />
          <rect x="230" y="34" width="105" height="94" rx="12" fill="#FACC15" />
          <rect x="155" y="72" width="135" height="72" rx="10" fill={ROSE_HIGHLIGHT} />
          {/* Cart body */}
          <path d="M 15 62 H 68 L 104 242 H 352 L 386 112 H 82" fill="none" stroke="#FFFFFF" strokeWidth="12" strokeLinejoin="round" strokeLinecap="round" />
          <line x1="94" y1="172" x2="368" y2="172" stroke="rgba(255,255,255,0.6)" strokeWidth="5" />
          <circle cx="145" cy="292" r="28" fill={ROSE_HIGHLIGHT} stroke="#FFFFFF" strokeWidth="6" />
          <circle cx="315" cy="292" r="28" fill={ROSE_HIGHLIGHT} stroke="#FFFFFF" strokeWidth="6" />
          <text x="170" y="80" fill={BURGUNDY} fontSize="22" fontWeight="900" textAnchor="middle" fontFamily="Inter, sans-serif">
            24×
          </text>
          <text x="282" y="88" fill="#191919" fontSize="22" fontWeight="900" textAnchor="middle" fontFamily="Inter, sans-serif">
            BULK
          </text>
        </g>
      </svg>
    </HeroWrap>
  );
};

// S9: 1-Second Deal Spotter Badge
export const SpotterBadgeHero: React.FC = () => {
  const frame = useCurrentFrame();
  const rot = frame * 0.25;
  return (
    <HeroWrap>
      <svg width="640" height="440" viewBox="0 0 640 440">
        <g transform={`translate(320, 220) rotate(${rot}) translate(-320, -220)`}>
          <circle cx="320" cy="220" r="158" fill="none" stroke={BURGUNDY} strokeWidth="6" strokeDasharray="16 14" />
        </g>
        <circle cx="320" cy="220" r="132" fill={BURGUNDY} stroke="#191919" strokeWidth="6" />
        {/* Stylized eye */}
        <path d="M 220 220 Q 320 132 420 220 Q 320 308 220 220 Z" fill="#FFFFFF" />
        <circle cx="320" cy="220" r="44" fill={ROSE_HIGHLIGHT} />
        <circle cx="320" cy="220" r="20" fill="#191919" />
        <circle cx="332" cy="208" r="7" fill="#FFFFFF" />
        <rect x="218" y="346" width="204" height="46" rx="23" fill="#191919" />
        <text x="320" y="377" fill="#FFFFFF" fontSize="21" fontWeight="800" textAnchor="middle" fontFamily="Inter, sans-serif" letterSpacing="2">
          DEAL SPOTTER
        </text>
      </svg>
    </HeroWrap>
  );
};

// S10: Resolution Lockup ($1.50 -> $65 Card + Full Cart)
export const TakeawayResolutionHero: React.FC = () => {
  return (
    <HeroWrap>
      <svg width="700" height="420" viewBox="0 0 700 420">
        {/* Step 1: $1.50 Bait */}
        <rect x="52" y="135" width="168" height="118" rx="22" fill="#1A1A1A" stroke={ROSE_HIGHLIGHT} strokeWidth="5" />
        <text x="136" y="198" fill={ROSE_HIGHLIGHT} fontSize="48" fontWeight="900" textAnchor="middle" fontFamily="Bebas Neue, Inter, sans-serif">
          $1.50
        </text>
        <text x="136" y="232" fill="#B8B8B8" fontSize="18" fontWeight="700" textAnchor="middle" fontFamily="Inter, sans-serif">
          TRUST HOOK
        </text>
        {/* Arrow 1 */}
        <path d="M 232 194 H 264" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />
        <polygon points="274,194 256,182 256,206" fill="#FFFFFF" />
        {/* Step 2: $65 Card */}
        <rect x="282" y="112" width="192" height="164" rx="24" fill={BURGUNDY} stroke="#FFFFFF" strokeWidth="5" />
        <text x="378" y="196" fill="#FFFFFF" fontSize="54" fontWeight="900" textAnchor="middle" fontFamily="Bebas Neue, Inter, sans-serif">
          $65
        </text>
        <text x="378" y="234" fill={ROSE_SOFT} fontSize="19" fontWeight="800" textAnchor="middle" fontFamily="Inter, sans-serif">
          51.3% PROFIT
        </text>
        {/* Arrow 2 */}
        <path d="M 486 194 H 516" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />
        <polygon points="526,194 508,182 508,206" fill="#FFFFFF" />
        {/* Step 3: Full Cart */}
        <rect x="534" y="135" width="128" height="118" rx="22" fill="#1A1A1A" stroke="#FFFFFF" strokeWidth="4" />
        <text x="598" y="194" fill="#FFFFFF" fontSize="34" fontWeight="900" textAnchor="middle" fontFamily="Bebas Neue, Inter, sans-serif">
          CART
        </text>
        <text x="598" y="228" fill="#B8B8B8" fontSize="17" fontWeight="700" textAnchor="middle" fontFamily="Inter, sans-serif">
          BULK $$
        </text>
      </svg>
    </HeroWrap>
  );
};
