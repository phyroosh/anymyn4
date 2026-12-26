import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { COLORS } from "../kit/scene/types";

const easeOutQuint = Easing.out(Easing.poly(5));
const easeOutCubic = Easing.out(Easing.cubic);

/** Scene 1: One-click BUY button tapped -> wallet meter drains -$26K */
export const HookTapHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 16], [0.92, 1], { extrapolateRight: "clamp", easing: easeOutQuint });
  const press = interpolate(frame, [40, 48, 60], [1, 0.91, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ripple = interpolate(frame, [44, 92], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutCubic,
  });
  const drain = interpolate(frame, [185, 290], [1, 0.14], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutCubic,
  });
  const floatY = Math.sin(frame / 20) * 6;

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", transform: `translateY(${floatY}px) scale(${enter})` }}>
      <svg width="640" height="400" viewBox="0 0 640 400" style={{ overflow: "visible" }}>
        <defs>
          <filter id="buyGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow dx="0" dy="18" stdDeviation="24" floodColor="#D32F2F" floodOpacity="0.45" />
          </filter>
        </defs>

        {/* Ripple ring on tap */}
        <circle
          cx="320"
          cy="146"
          r={88 + ripple * 115}
          fill="none"
          stroke={COLORS.darkCrimson}
          strokeWidth={4 * (1 - ripple)}
          opacity={ripple > 0 && ripple < 1 ? 0.75 * (1 - ripple) : 0}
        />

        {/* Glowing One-Click BUY pill button */}
        <g transform={`translate(320, 146) scale(${press})`} filter="url(#buyGlow)">
          <rect x="-195" y="-58" width="390" height="116" rx="58" fill="#D32F2F" />
          <rect x="-185" y="-48" width="370" height="96" rx="48" fill="none" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="2.5" />
          <text x="0" y="14" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="42" fontWeight="900" letterSpacing="4">
            BUY NOW
          </text>
        </g>

        {/* Stylized cursor finger tapping */}
        <g transform={`translate(${410 - ripple * 14}, ${180 + (press < 0.96 ? 12 : 0)})`}>
          <circle cx="0" cy="0" r="22" fill="#FFFFFF" opacity="0.92" />
          <circle cx="0" cy="0" r="10" fill="#080808" opacity="0.22" />
        </g>

        {/* Future Wallet Drain bar */}
        <g transform="translate(110, 272)">
          <rect x="0" y="0" width="420" height="72" rx="18" fill="#141414" stroke="#333333" strokeWidth="2.5" />
          <rect x="12" y="14" width={396 * drain} height="44" rx="10" fill={drain < 0.5 ? COLORS.darkCrimson : COLORS.darkMint} />
          <text x="210" y="45" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="26" fontWeight="800" letterSpacing="2">
            {drain < 0.5 ? "-$26,000 FUTURE" : "YOUR WALLET"}
          </text>
        </g>
      </svg>
    </div>
  );
};

/** Scene 2: Checkout phone card showing TAP (ok), WALLET (X), PAUSE (X) */
export const MagicCheckoutHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 14], [0.92, 1], { extrapolateRight: "clamp", easing: easeOutQuint });
  const wX = interpolate(frame, [268, 286], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutCubic });
  const pX = interpolate(frame, [316, 334], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutCubic });
  const floatY = Math.sin(frame / 22) * 5;

  const cards = [
    { label: "TAP", x: 0, crossed: 0, badge: "#22A06B", sub: "1 CLICK" },
    { label: "WALLET", x: 230, crossed: wX, badge: "#D32F2F", sub: "HIDDEN" },
    { label: "PAUSE", x: 460, crossed: pX, badge: "#D32F2F", sub: "GONE" },
  ];

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: 28, transform: `translateY(${floatY}px) scale(${enter})` }}>
      {cards.map((c, idx) => (
        <div
          key={c.label}
          style={{
            width: 210,
            height: 270,
            borderRadius: 32,
            backgroundColor: "#FFFFFF",
            boxShadow: "0 20px 44px rgba(0,0,0,0.09)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 14,
            position: "relative",
            transform: `translateY(${Math.sin((frame + idx * 18) / 20) * 4}px)`,
          }}
        >
          <svg width="110" height="110" viewBox="0 0 110 110">
            <circle cx="55" cy="55" r="46" fill={idx === 0 ? "#E6F5EE" : "#FBEAEA"} />
            {idx === 0 && (
              <path d="M35 56 L49 70 L76 40" fill="none" stroke="#22A06B" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
            )}
            {idx === 1 && (
              <>
                <rect x="28" y="37" width="54" height="36" rx="8" fill="#191919" />
                <circle cx="70" cy="55" r="5" fill="#EBEBEB" />
              </>
            )}
            {idx === 2 && (
              <>
                <rect x="36" y="34" width="13" height="42" rx="4" fill="#191919" />
                <rect x="61" y="34" width="13" height="42" rx="4" fill="#191919" />
              </>
            )}
            {c.crossed > 0 && (
              <>
                <line x1="20" y1="20" x2="90" y2="90" stroke={COLORS.lightCrimson} strokeWidth="12" strokeLinecap="round" strokeDasharray="100" strokeDashoffset={100 * (1 - c.crossed)} />
                <line x1="90" y1="20" x2="20" y2="90" stroke={COLORS.lightCrimson} strokeWidth="12" strokeLinecap="round" strokeDasharray="100" strokeDashoffset={100 * (1 - c.crossed)} />
              </>
            )}
          </svg>
          <div style={{ fontFamily: "Inter, sans-serif", fontWeight: 900, fontSize: 28, color: "#191919", letterSpacing: 1 }}>
            {c.label}
          </div>
          <div style={{ fontFamily: "Inter, sans-serif", fontWeight: 800, fontSize: 16, color: c.badge, letterSpacing: 2 }}>
            {c.sub}
          </div>
        </div>
      ))}
    </div>
  );
};

/** Scene 3: Brain spark dome firing cyan pulse rings */
export const BrainSparkHero: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 1 + Math.sin(frame / 7) * 0.09;
  const ring = (frame % 48) / 48;

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="460" height="400" viewBox="0 0 460 400" style={{ overflow: "visible" }}>
        <circle cx="230" cy="200" r={88 + ring * 115} fill="none" stroke={COLORS.darkCyan} strokeWidth="3.5" opacity={(1 - ring) * 0.65} />
        <circle cx="230" cy="200" r={126 * pulse} fill="none" stroke={COLORS.darkCyan} strokeOpacity="0.28" strokeWidth="2.5" strokeDasharray="10 8" />

        {/* Stylized brain cloud */}
        <g transform={`translate(230, 200) scale(${pulse})`}>
          <circle cx="-46" cy="-12" r="46" fill="#0B2229" stroke={COLORS.darkCyan} strokeWidth="4" />
          <circle cx="46" cy="-12" r="46" fill="#0B2229" stroke={COLORS.darkCyan} strokeWidth="4" />
          <circle cx="-18" cy="-42" r="44" fill="#0B2229" stroke={COLORS.darkCyan} strokeWidth="4" />
          <circle cx="22" cy="-38" r="42" fill="#0B2229" stroke={COLORS.darkCyan} strokeWidth="4" />
          <rect x="-74" y="-34" width="148" height="62" rx="30" fill="#0B2229" />
          {/* Lightning spark bolt */}
          <polygon points="8,-52 -24,6 4,6 -10,58 32,-8 4,-8" fill={COLORS.darkCyan} />
        </g>
      </svg>
    </div>
  );
};

/** Scene 4: Porch delivery box landing & lid popping open */
export const PorchDeliveryHero: React.FC = () => {
  const frame = useCurrentFrame();
  const dropY = interpolate(frame, [0, 32, 42], [-28, 0, -4], { extrapolateRight: "clamp", easing: easeOutCubic });
  const lidOpen = interpolate(frame, [160, 210], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutQuint });
  const floatY = Math.sin(frame / 22) * 4;

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", transform: `translateY(${dropY + floatY}px)` }}>
      <svg width="520" height="390" viewBox="0 0 520 390" style={{ overflow: "visible" }}>
        {/* Warm glow emerging when opened */}
        <circle cx="260" cy="175" r={100 + lidOpen * 70} fill={COLORS.darkMonitorGlow} opacity={0.18 + lidOpen * 0.28} />

        {/* Porch shadow */}
        <ellipse cx="260" cy="322" rx="145" ry="18" fill="#043A24" opacity="0.55" />

        {/* Box flaps opening */}
        <polygon
          points={`148,176 ${108 - lidOpen * 32},${176 - 56 * lidOpen} ${258 - lidOpen * 18},${130 - 30 * lidOpen} 260,176`}
          fill="#E5B97E"
          stroke="#8C6239"
          strokeWidth="3"
        />
        <polygon
          points={`372,176 ${412 + lidOpen * 32},${176 - 56 * lidOpen} ${262 + lidOpen * 18},${130 - 30 * lidOpen} 260,176`}
          fill="#D4A366"
          stroke="#8C6239"
          strokeWidth="3"
        />

        {/* Cardboard parcel body */}
        <rect x="148" y="176" width="224" height="140" rx="12" fill="#C69355" stroke="#8C6239" strokeWidth="4" />
        <rect x="242" y="176" width="36" height="140" fill="#E8C99B" opacity="0.65" />
        <text x="260" y="256" textAnchor="middle" fill="#4A3219" fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900" letterSpacing="3">
          DELIVERED
        </text>

        {/* Happy sparkle star popping up */}
        <g transform={`translate(260, ${135 - lidOpen * 38}) scale(${0.7 + lidOpen * 0.4})`} opacity={0.35 + lidOpen * 0.65}>
          <path d="M0,-34 L9,-9 L34,0 L9,9 L0,34 L-9,9 L-34,0 L-9,-9 Z" fill={COLORS.darkMonitorGlow} />
        </g>
      </svg>
    </div>
  );
};

/** Scene 5: Hype spike graph crashing down by Tuesday */
export const TuesdayCrashHero: React.FC = () => {
  const frame = useCurrentFrame();
  const draw = interpolate(frame, [0, 120], [0.25, 1], { extrapolateRight: "clamp", easing: easeOutCubic });
  const totalLen = 680;

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="680" height="390" viewBox="0 0 680 390" style={{ overflow: "visible" }}>
        <rect x="40" y="34" width="600" height="320" rx="34" fill="#FFFFFF" filter="drop-shadow(0 20px 40px rgba(0,0,0,0.08))" />

        {/* Subtle grid lines */}
        <line x1="90" y1="116" x2="590" y2="116" stroke="#EBEBEB" strokeWidth="2.5" strokeDasharray="8 8" />
        <line x1="90" y1="196" x2="590" y2="196" stroke="#EBEBEB" strokeWidth="2.5" strokeDasharray="8 8" />
        <line x1="90" y1="276" x2="590" y2="276" stroke="#191919" strokeOpacity="0.18" strokeWidth="3" />

        {/* Hype Curve crashing */}
        <path
          d="M 105 265 C 145 255, 165 88, 225 90 C 285 92, 310 245, 425 264 L 568 272"
          fill="none"
          stroke={COLORS.lightCrimson}
          strokeWidth="11"
          strokeLinecap="round"
          strokeDasharray={totalLen}
          strokeDashoffset={totalLen * (1 - draw)}
        />

        {/* Peak dot: DAY 1 */}
        <circle cx="225" cy="90" r="13" fill="#191919" />
        <text x="225" y="68" textAnchor="middle" fill="#191919" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900" letterSpacing="1.5">
          DAY 1
        </text>

        {/* Flat dot: TUESDAY */}
        <circle cx="520" cy="270" r="15" fill={COLORS.lightCrimson} opacity={draw > 0.72 ? 1 : 0.25} />
        <text x="520" y="318" textAnchor="middle" fill={COLORS.lightCrimson} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900" letterSpacing="2">
          TUESDAY
        </text>

        <text x="340" y="338" textAnchor="middle" fill="#525252" fontFamily="Inter, sans-serif" fontSize="16" fontWeight="800" letterSpacing="3">
          EXCITEMENT LEVEL
        </text>
      </svg>
    </div>
  );
};

/** Scene 6: Deflection shield turning impulse arrow into a clever curve-back */
export const DontFightHero: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 1 + Math.sin(frame / 16) * 0.04;
  const arc = interpolate(frame, [0, 140], [0.35, 1], { extrapolateRight: "clamp", easing: easeOutCubic });

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="390" viewBox="0 0 560 390" style={{ overflow: "visible" }}>
        {/* Incoming impulse arrow (Crimson) */}
        <line x1="60" y1="195" x2="225" y2="195" stroke={COLORS.darkCrimson} strokeWidth="10" strokeLinecap="round" strokeDasharray="16 10" />
        <polygon points="236,195 206,178 206,212" fill={COLORS.darkCrimson} />

        {/* Clever curve-back deflection arc (Cyan) */}
        <path
          d="M 282 140 C 370 72, 472 118, 472 195 C 472 272, 370 318, 282 250"
          fill="none"
          stroke={COLORS.darkCyan}
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray="460"
          strokeDashoffset={460 * (1 - arc)}
        />
        <polygon points="274,242 298,244 282,268" fill={COLORS.darkCyan} opacity={arc > 0.78 ? 1 : 0.3} />

        {/* Center smart shield */}
        <g transform={`translate(260, 195) scale(${pulse})`}>
          <circle cx="0" cy="0" r="66" fill="#0B2229" stroke={COLORS.darkCyan} strokeWidth="5" />
          <text x="0" y="10" textAnchor="middle" fill={COLORS.darkCyan} fontFamily="Inter, sans-serif" fontSize="26" fontWeight="900" letterSpacing="2">
            PAUSE
          </text>
        </g>
      </svg>
    </div>
  );
};

/** Scene 7: Hero Cardboard 72-Hour Waiting Box with Animated Countdown Dial */
export const CardboardBoxHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 16], [0.93, 1], { extrapolateRight: "clamp", easing: easeOutQuint });
  const itemDrop = interpolate(frame, [190, 240], [-70, 56], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutCubic });
  const ringProg = interpolate(frame, [356, 440], [1, 0.28], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutCubic });
  const floatY = Math.sin(frame / 22) * 5;
  const displayHrs = Math.max(0, Math.round(72 * interpolate(frame, [356, 450], [1, 1], { extrapolateRight: "clamp" })));
  const circ = 2 * Math.PI * 66;

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", transform: `translateY(${floatY}px) scale(${enter})` }}>
      <svg width="640" height="410" viewBox="0 0 640 410" style={{ overflow: "visible" }}>
        {/* Ground shadow */}
        <ellipse cx="265" cy="348" rx="165" ry="20" fill="#191919" opacity="0.12" />

        {/* Shiny Impulse Item dropping into box */}
        <g transform={`translate(265, ${108 + Math.min(itemDrop, 48)})`} opacity={frame < 245 ? 1 : 0.45}>
          <rect x="-48" y="-26" width="96" height="52" rx="18" fill="#191919" />
          <path d="M-28,6 Q0,-22 28,6" fill="none" stroke="#22A06B" strokeWidth="6" strokeLinecap="round" />
        </g>

        {/* Cardboard Waiting Box Body */}
        <g transform="translate(115, 160)">
          <polygon points="0,0 44,-34 256,-34 300,0" fill="#DFB880" stroke="#8C6239" strokeWidth="3.5" />
          <rect x="0" y="0" width="300" height="178" rx="14" fill="#C9985A" stroke="#8C6239" strokeWidth="4" />
          <rect x="128" y="0" width="44" height="178" fill="#EAD0A8" opacity="0.65" />
          <rect x="46" y="64" width="208" height="62" rx="12" fill="#FFFFFF" stroke="#8C6239" strokeWidth="2.5" />
          <text x="150" y="105" textAnchor="middle" fill="#191919" fontFamily="Inter, sans-serif" fontSize="26" fontWeight="900" letterSpacing="3">
            WAIT BOX
          </text>
        </g>

        {/* Big 72H Countdown Radial Dial */}
        <g transform="translate(495, 185)">
          <circle cx="0" cy="0" r="82" fill="#FFFFFF" filter="drop-shadow(0 18px 34px rgba(0,0,0,0.12))" />
          <circle cx="0" cy="0" r="66" fill="none" stroke="#EBEBEB" strokeWidth="12" />
          <circle
            cx="0"
            cy="0"
            r="66"
            fill="none"
            stroke={COLORS.lightMint}
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={`${circ * ringProg} ${circ}`}
            transform="rotate(-90)"
          />
          <text x="0" y="8" textAnchor="middle" fill="#191919" fontFamily="Inter, sans-serif" fontSize="42" fontWeight="900">
            {displayHrs}h
          </text>
          <text x="0" y="34" textAnchor="middle" fill={COLORS.lightMint} fontFamily="Inter, sans-serif" fontSize="14" fontWeight="800" letterSpacing="2">
            PAUSE
          </text>
        </g>
      </svg>
    </div>
  );
};

/** Scene 8: Clock hits 00:00 — shiny toy visibly shrinks down tiny */
export const TimerZeroHero: React.FC = () => {
  const frame = useCurrentFrame();
  const shrink = interpolate(frame, [160, 260], [1, 0.28], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutCubic });
  const check = interpolate(frame, [260, 296], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutCubic });

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="390" viewBox="0 0 560 390" style={{ overflow: "visible" }}>
        {/* 00:00 Pill Badge */}
        <g transform="translate(280, 62)">
          <rect x="-105" y="-34" width="210" height="68" rx="34" fill={COLORS.darkMonitorGlow} />
          <text x="0" y="12" textAnchor="middle" fill="#085B3A" fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900" letterSpacing="4">
            00:00
          </text>
        </g>

        {/* Shrinking toy box / shoe icon */}
        <g transform={`translate(280, 232) scale(${shrink})`}>
          <rect x="-112" y="-92" width="224" height="184" rx="36" fill="#F9F6EE" stroke="#FFF0BD" strokeWidth="6" />
          <path d="M-58,28 Q0,-56 58,28 Z" fill="#D32F2F" />
          <text x="0" y="64" textAnchor="middle" fill="#085B3A" fontFamily="Inter, sans-serif" fontSize="26" fontWeight="900">
            WANT?
          </text>
        </g>

        {/* Victory Checkmark Seal appearing as toy shrinks */}
        <g transform={`translate(280, 232) scale(${0.75 + check * 0.25})`} opacity={check}>
          <circle cx="0" cy="0" r="88" fill="#085B3A" stroke={COLORS.darkMonitorGlow} strokeWidth="7" />
          <path d="M-32,2 L-9,26 L38,-24" fill="none" stroke={COLORS.darkMonitorGlow} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
};

/** Scene 9: Gold USD coins stacking into glowing vault ($150/mo) */
export const ParkCashHero: React.FC = () => {
  const frame = useCurrentFrame();
  const stackCount = Math.min(5, 2 + Math.floor(interpolate(frame, [0, 180], [0, 3.6], { extrapolateRight: "clamp" })));
  const pulse = 1 + Math.sin(frame / 16) * 0.03;

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="390" viewBox="0 0 560 390" style={{ overflow: "visible" }}>
        {/* Glowing vault ring */}
        <circle cx="280" cy="200" r={148 * pulse} fill="#22A06B" fillOpacity="0.1" stroke={COLORS.darkMint} strokeOpacity="0.35" strokeWidth="3" strokeDasharray="10 8" />

        {/* Coin stack on left */}
        <g transform="translate(152, 290)">
          {Array.from({ length: stackCount }).map((_, idx) => (
            <g key={idx} transform={`translate(0, ${-idx * 28})`}>
              <ellipse cx="0" cy="0" rx="58" ry="18" fill="#18774E" />
              <ellipse cx="0" cy="-10" rx="58" ry="18" fill="#22A06B" stroke="#C8E6D9" strokeWidth="2.5" />
              <text x="0" y="-4" textAnchor="middle" fill="#080808" fontFamily="Inter, sans-serif" fontSize="18" fontWeight="900">
                $
              </text>
            </g>
          ))}
        </g>

        {/* Flow arrow */}
        <path d="M 228 202 L 304 202" fill="none" stroke={COLORS.darkMint} strokeWidth="9" strokeLinecap="round" />
        <polygon points="318,202 290,185 290,219" fill={COLORS.darkMint} />

        {/* Sleek Savings Vault Card */}
        <g transform="translate(330, 128)">
          <rect x="0" y="0" width="176" height="156" rx="28" fill="#0D2B1F" stroke={COLORS.darkMint} strokeWidth="4" />
          <text x="88" y="68" textAnchor="middle" fill={COLORS.darkMint} fontFamily="Georgia, serif" fontSize="48" fontWeight="700">
            $150
          </text>
          <text x="88" y="106" textAnchor="middle" fill="#C8E6D9" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="800" letterSpacing="2">
            / MONTH
          </text>
          <text x="88" y="132" textAnchor="middle" fill="#74D9AA" fontFamily="Inter, sans-serif" fontSize="13" fontWeight="700" letterSpacing="2">
            GROWING
          </text>
        </g>
      </svg>
    </div>
  );
};

/** Scene 10: 10-Year Compounding Bar Chart climbing to ~$26,000 */
export const GrowthClimbHero: React.FC = () => {
  const frame = useCurrentFrame();
  const grow = interpolate(frame, [0, 230], [0.22, 1], { extrapolateRight: "clamp", easing: easeOutCubic });

  const bars = [
    { lbl: "Y1", h: 36, color: "#191919" },
    { lbl: "Y3", h: 86, color: "#191919" },
    { lbl: "Y5", h: 138, color: "#22A06B" },
    { lbl: "Y7", h: 196, color: "#22A06B" },
    { lbl: "Y10", h: 256, color: "#085B3A" },
  ];

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="660" height="400" viewBox="0 0 660 400" style={{ overflow: "visible" }}>
        <rect x="44" y="26" width="572" height="340" rx="34" fill="#FFFFFF" filter="drop-shadow(0 20px 44px rgba(0,0,0,0.09))" />

        {/* Baseline */}
        <line x1="92" y1="308" x2="568" y2="308" stroke="#191919" strokeOpacity="0.16" strokeWidth="3" />

        {/* Bars */}
        {bars.map((b, idx) => {
          const localG = Math.min(1, Math.max(0.18, grow * 1.15 - idx * 0.1));
          const bh = b.h * localG;
          const x = 112 + idx * 96;
          return (
            <g key={b.lbl}>
              <rect x={x} y={308 - bh} width="64" height={bh} rx="14" fill={b.color} />
              <text x={x + 32} y="340" textAnchor="middle" fill="#525252" fontFamily="Inter, sans-serif" fontSize="19" fontWeight="800">
                {b.lbl}
              </text>
              {idx === 4 && (
                <text x={x + 32} y={308 - bh - 16} textAnchor="middle" fill="#085B3A" fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900">
                  $26K
                </text>
              )}
            </g>
          );
        })}

        {/* Legend pill */}
        <g transform="translate(88, 52)">
          <rect x="0" y="0" width="236" height="40" rx="20" fill="#E6F5EE" />
          <text x="118" y="26" textAnchor="middle" fill="#085B3A" fontFamily="Inter, sans-serif" fontSize="16" fontWeight="900" letterSpacing="1.5">
            $18K IN + ~$8K GROWTH
          </text>
        </g>
      </svg>
    </div>
  );
};

/** Scene 11: Resolution 3-badge crest: BOX · 72H · $26K */
export const ResolutionRuleHero: React.FC = () => {
  const frame = useCurrentFrame();
  const breath = 1 + Math.sin(frame / 20) * 0.035;
  const badges = [
    { top: "STEP 1", val: "BOX", activeAt: 0 },
    { top: "STEP 2", val: "72H", activeAt: 100 },
    { top: "RESULT", val: "$26K", activeAt: 180 },
  ];

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: 26, transform: `scale(${breath})` }}>
      {badges.map((b, idx) => {
        const lit = frame >= b.activeAt;
        const border = idx === 2 ? COLORS.darkResolutionCyan : lit ? COLORS.darkMonitorGlow : "#2A2A2A";
        return (
          <div
            key={b.val}
            style={{
              width: 215,
              height: 215,
              borderRadius: 42,
              backgroundColor: idx === 2 && lit ? "#0A282B" : "#111111",
              border: `4px solid ${border}`,
              boxShadow: idx === 2 && lit ? "0 0 42px rgba(56,225,229,0.28)" : "none",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 10,
              opacity: lit ? 1 : 0.72,
            }}
          >
            <div style={{ fontFamily: "Inter, sans-serif", fontWeight: 800, fontSize: 18, color: "#B8B8B8", letterSpacing: 3 }}>
              {b.top}
            </div>
            <div style={{ fontFamily: "Inter, sans-serif", fontWeight: 900, fontSize: 56, color: idx === 2 ? COLORS.darkResolutionCyan : lit ? COLORS.darkMonitorGlow : "#FFFFFF", letterSpacing: 2 }}>
              {b.val}
            </div>
          </div>
        );
      })}
    </div>
  );
};
