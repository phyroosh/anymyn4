import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { BIZ_COLORS } from "./constants";

const easeOutQuint = Easing.out(Easing.poly(5));
const easeOutCubic = Easing.out(Easing.cubic);

/** Scene 1: $50 printer box vs. tiny $60 ink refill pack (dark, rose) */
export const PriceShockHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 14], [0.94, 1], {
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const inkPop = interpolate(frame, [160, 215], [0.92, 1.08], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutCubic,
  });
  const floatY = Math.sin(frame / 20) * 5;
  const glow = 0.25 + 0.12 * Math.sin(frame / 8);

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
      <svg width="760" height="390" viewBox="0 0 760 390" style={{ overflow: "visible" }}>
        <defs>
          <filter id="roseGlow" x="-25%" y="-25%" width="150%" height="150%">
            <feDropShadow dx="0" dy="18" stdDeviation="24" floodColor={BIZ_COLORS.rose} floodOpacity={glow} />
          </filter>
        </defs>

        {/* Left: Entry Inkjet Printer Box ($50) */}
        <g transform="translate(24, 52)">
          <rect x="0" y="76" width="300" height="148" rx="22" fill="#18181B" stroke="#3F3F46" strokeWidth="3" />
          {/* Paper tray top */}
          <path d="M 68 76 L 86 24 L 214 24 L 232 76 Z" fill="#27272A" stroke="#52525B" strokeWidth="3" />
          <rect x="104" y="36" width="92" height="40" rx="6" fill="#E4E4E7" />
          {/* Output slot */}
          <rect x="44" y="168" width="212" height="24" rx="8" fill="#09090B" />
          <rect x="74" y="176" width="152" height="40" rx="6" fill="#F4F4F5" />
          {/* Power dot */}
          <circle cx="256" cy="112" r="7" fill="#A1A1AA" />
          {/* Price pill */}
          <rect x="78" y="246" width="144" height="58" rx="29" fill="#27272A" stroke="#52525B" strokeWidth="2.5" />
          <text x="150" y="286" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900">
            $50
          </text>
          <text x="150" y="330" textAnchor="middle" fill="#A1A1AA" fontFamily="Inter, sans-serif" fontSize="18" fontWeight="700" letterSpacing="2">
            WHOLE BOX
          </text>
        </g>

        {/* VS divider */}
        <text x="380" y="210" textAnchor="middle" fill="#71717A" fontFamily="Inter, sans-serif" fontSize="28" fontWeight="900" letterSpacing="3">
          VS
        </text>

        {/* Right: Tiny Ink Refill Pack ($60) */}
        <g transform={`translate(566, 200) scale(${inkPop}) translate(-566, -200)`} filter="url(#roseGlow)">
          <rect x="478" y="96" width="176" height="148" rx="26" fill={BIZ_COLORS.burgundy} stroke={BIZ_COLORS.rose} strokeWidth="3.5" />
          {/* Ink droplet emblem */}
          <path
            d="M 566 122 C 566 122 528 170 528 194 C 528 215 545 230 566 230 C 587 230 604 215 604 194 C 604 170 566 122 566 122 Z"
            fill="#FFFFFF"
          />
          <circle cx="556" cy="188" r="7" fill={BIZ_COLORS.rose} opacity="0.55" />
          {/* Price pill */}
          <rect x="494" y="266" width="144" height="58" rx="29" fill={BIZ_COLORS.rose} />
          <text x="566" y="306" textAnchor="middle" fill="#18181B" fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900">
            $60
          </text>
          <text x="566" y="350" textAnchor="middle" fill={BIZ_COLORS.blush} fontFamily="Inter, sans-serif" fontSize="18" fontWeight="800" letterSpacing="2">
            TINY INK
          </text>
        </g>
      </svg>
    </div>
  );
};

/** Scene 2: Tilted balance scale — tiny $60 drop outweighs $50 printer (light, burgundy) */
export const HowMathHero: React.FC = () => {
  const frame = useCurrentFrame();
  const tilt = interpolate(frame, [0, 26], [-2, 11], {
    extrapolateRight: "clamp",
    easing: easeOutCubic,
  });
  const floatY = Math.sin(frame / 18) * 5;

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
      <svg width="700" height="380" viewBox="0 0 700 380" style={{ overflow: "visible" }}>
        {/* Center fulcrum */}
        <polygon points="350,200 310,330 390,330" fill="#18181B" />
        <rect x="260" y="324" width="180" height="22" rx="11" fill="#18181B" />

        {/* Question badge */}
        <g transform="translate(350, 74)">
          <circle cx="0" cy="0" r="44" fill={BIZ_COLORS.burgundy} />
          <text x="0" y="18" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="54" fontWeight="900">
            ?
          </text>
        </g>

        {/* Tilted beam */}
        <g transform={`translate(350, 200) rotate(${tilt})`}>
          <rect x="-250" y="-9" width="500" height="18" rx="9" fill="#18181B" />
          {/* Left pan: Big $50 box (lifted high) */}
          <g transform="translate(-210, -84)">
            <rect x="-72" y="-12" width="144" height="86" rx="16" fill="#FFFFFF" stroke="#18181B" strokeWidth="4" />
            <text x="0" y="42" textAnchor="middle" fill="#18181B" fontFamily="Inter, sans-serif" fontSize="38" fontWeight="900">
              $50
            </text>
          </g>
          {/* Right pan: Tiny $60 drop (heavy!) */}
          <g transform="translate(210, -90)">
            <path
              d="M 0 -22 C 0 -22 -42 30 -42 58 C -42 82 -23 98 0 98 C 23 98 42 82 42 58 C 42 30 0 -22 0 -22 Z"
              fill={BIZ_COLORS.burgundy}
            />
            <text x="0" y="68" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="28" fontWeight="900">
              $60
            </text>
          </g>
        </g>
        <circle cx="350" cy="200" r="14" fill={BIZ_COLORS.burgundy} stroke="#EBEBEB" strokeWidth="4" />
      </svg>
    </div>
  );
};

/** Scene 3: Cheap ticket booth printer + razor-thin $0.10 coin (dark, rose) */
export const TicketBoothHero: React.FC = () => {
  const frame = useCurrentFrame();
  const ticketSlide = interpolate(frame, [20, 120], [0, 34], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutCubic,
  });
  const coinDrop = interpolate(frame, [180, 224], [-40, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const showCoin = interpolate(frame, [180, 200], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="680" height="390" viewBox="0 0 680 390" style={{ overflow: "visible" }}>
        {/* Ticket Booth Printer */}
        <g transform="translate(150, 34)">
          {/* Striped awning */}
          <rect x="0" y="0" width="380" height="58" rx="14" fill={BIZ_COLORS.burgundy} />
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x={i * 76 + 10} y="0" width="32" height="58" fill="#FFFFFF" opacity="0.22" />
          ))}
          {/* Booth window / printer face */}
          <rect x="20" y="58" width="340" height="178" rx="18" fill="#18181B" stroke="#3F3F46" strokeWidth="3.5" />
          <rect x="58" y="88" width="264" height="72" rx="12" fill="#09090B" stroke={BIZ_COLORS.rose} strokeWidth="2.5" />
          <text x="190" y="135" textAnchor="middle" fill={BIZ_COLORS.blush} fontFamily="Inter, sans-serif" fontSize="28" fontWeight="900" letterSpacing="4">
            TICKETS
          </text>
          {/* Output ticket slot */}
          <rect x="110" y="196" width="160" height="14" rx="7" fill="#09090B" />
          <g transform={`translate(0, ${ticketSlide})`}>
            <rect x="128" y="200" width="124" height="70" rx="8" fill="#FDE68A" stroke="#18181B" strokeWidth="3" />
            <text x="190" y="242" textAnchor="middle" fill="#18181B" fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900">
              ENTRY
            </text>
          </g>
        </g>

        {/* Tiny $0.10 coin margin reveal */}
        <g opacity={showCoin} transform={`translate(560, ${255 + coinDrop})`}>
          <circle cx="0" cy="0" r="56" fill="#27272A" stroke={BIZ_COLORS.rose} strokeWidth="4" />
          <text x="0" y="10" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="30" fontWeight="900">
            10¢
          </text>
          <text x="0" y="84" textAnchor="middle" fill={BIZ_COLORS.blush} fontFamily="Inter, sans-serif" fontSize="16" fontWeight="800" letterSpacing="2">
            MARGIN
          </text>
        </g>
      </svg>
    </div>
  );
};

/** Scene 4: Locked printer bay holding the tiny glowing ink cartridge (accent #881337) */
export const LockedTankHero: React.FC = () => {
  const frame = useCurrentFrame();
  const lockClose = interpolate(frame, [105, 148], [26, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const pulse = 0.85 + 0.15 * Math.sin(frame / 10);

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="640" height="390" viewBox="0 0 640 390" style={{ overflow: "visible" }}>
        {/* Bay frame */}
        <rect x="90" y="34" width="460" height="316" rx="34" fill="#4C0519" stroke={BIZ_COLORS.blush} strokeWidth="3.5" opacity="0.95" />
        {/* Inner glowing cartridge */}
        <g transform="translate(230, 86)">
          <rect x="0" y="0" width="180" height="212" rx="26" fill="#FFFFFF" opacity={pulse} />
          <path
            d="M 90 36 C 90 36 46 92 46 122 C 46 147 66 166 90 166 C 114 166 134 147 134 122 C 134 92 90 36 90 36 Z"
            fill={BIZ_COLORS.burgundy}
          />
          <text x="90" y="196" textAnchor="middle" fill={BIZ_COLORS.burgundy} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900" letterSpacing="2">
            12 mL
          </text>
        </g>

        {/* Left mechanical clamp claw */}
        <g transform={`translate(${-lockClose}, 0)`}>
          <rect x="128" y="148" width="96" height="88" rx="14" fill="#18181B" stroke="#FFFFFF" strokeWidth="3" />
          <rect x="206" y="172" width="32" height="40" rx="6" fill={BIZ_COLORS.blush} />
        </g>

        {/* Right mechanical clamp claw */}
        <g transform={`translate(${lockClose}, 0)`}>
          <rect x="416" y="148" width="96" height="88" rx="14" fill="#18181B" stroke="#FFFFFF" strokeWidth="3" />
          <rect x="402" y="172" width="32" height="40" rx="6" fill={BIZ_COLORS.blush} />
        </g>

        {/* Padlock icon badge */}
        <g transform="translate(320, 32)">
          <circle cx="0" cy="0" r="34" fill="#FFFFFF" />
          <path d="M -10 -2 V -10 A 10 10 0 0 1 10 -10 V -2" fill="none" stroke={BIZ_COLORS.burgundy} strokeWidth="5" strokeLinecap="round" />
          <rect x="-15" y="-2" width="30" height="22" rx="5" fill={BIZ_COLORS.burgundy} />
        </g>
      </svg>
    </div>
  );
};

/** Scene 5: Tiny 12 mL vial vs. giant $9,463/GAL liquid jug (light, burgundy) */
export const GallonShockHero: React.FC = () => {
  const frame = useCurrentFrame();
  const fillP = interpolate(frame, [95, 195], [0.18, 0.88], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutCubic,
  });
  const priceRoll = Math.round(
    interpolate(frame, [105, 195], [30, 9463], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: easeOutCubic,
    })
  );
  const liquidTop = 304 - fillP * 190;

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="740" height="390" viewBox="0 0 740 390" style={{ overflow: "visible" }}>
        {/* Left: Tiny 12 mL vial */}
        <g transform="translate(88, 178)">
          <rect x="0" y="0" width="94" height="126" rx="18" fill="#FFFFFF" stroke="#18181B" strokeWidth="4" />
          <rect x="8" y="42" width="78" height="76" rx="12" fill={BIZ_COLORS.burgundy} />
          <rect x="26" y="-22" width="42" height="22" rx="6" fill="#18181B" />
          <text x="47" y="158" textAnchor="middle" fill="#18181B" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">
            12 mL
          </text>
          <text x="47" y="186" textAnchor="middle" fill={BIZ_COLORS.burgundy} fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900">
            $30
          </text>
        </g>

        {/* Arrow */}
        <path d="M 218 242 H 294 M 274 224 L 296 242 L 274 260" fill="none" stroke={BIZ_COLORS.burgundy} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />

        {/* Right: Giant US Gallon Jug */}
        <g transform="translate(332, 34)">
          <defs>
            <clipPath id="jugClip">
              <rect x="10" y="64" width="290" height="240" rx="34" />
            </clipPath>
          </defs>
          {/* Jug handle & spout */}
          <rect x="118" y="14" width="74" height="52" rx="12" fill="#18181B" />
          <path d="M 300 108 H 340 Q 360 108 360 132 V 206 Q 360 228 340 228 H 300" fill="none" stroke="#18181B" strokeWidth="14" strokeLinecap="round" />
          {/* Jug body */}
          <rect x="10" y="64" width="290" height="240" rx="34" fill="#FFFFFF" stroke="#18181B" strokeWidth="5" />
          {/* Rising burgundy ink level */}
          <g clipPath="url(#jugClip)">
            <rect x="10" y={liquidTop} width="290" height="320" fill={BIZ_COLORS.burgundy} />
          </g>
          {/* Price overlay */}
          <text x="155" y="198" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="54" fontWeight="900">
            ${priceRoll.toLocaleString("en-US")}
          </text>
          <text x="155" y="236" textAnchor="middle" fill={BIZ_COLORS.blush} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="800" letterSpacing="3">
            PER GALLON*
          </text>
          <text x="155" y="338" textAnchor="middle" fill="#525252" fontFamily="Inter, sans-serif" fontSize="15" fontWeight="700">
            *Illustrative US retail benchmark
          </text>
        </g>
      </svg>
    </div>
  );
};

/** Scene 6: Razor-and-blade recurring refill bars ($50 box vs 4x $60 refills) (dark, rose) */
export const RazorBladeHero: React.FC = () => {
  const frame = useCurrentFrame();
  const bars = [
    { label: "BOX", val: 50, h: 58, delay: 20, color: "#52525B" },
    { label: "#1", val: 60, h: 96, delay: 145, color: BIZ_COLORS.burgundy },
    { label: "#2", val: 120, h: 150, delay: 162, color: "#9F1239" },
    { label: "#3", val: 180, h: 206, delay: 179, color: "#BE123C" },
    { label: "#4", val: 240, h: 258, delay: 196, color: BIZ_COLORS.rose },
  ];

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="740" height="390" viewBox="0 0 740 390" style={{ overflow: "visible" }}>
        {/* Baseline */}
        <line x1="60" y1="322" x2="680" y2="322" stroke="#3F3F46" strokeWidth="4" strokeLinecap="round" />

        {/* Subtle label */}
        <text x="64" y="42" fill="#A1A1AA" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="800" letterSpacing="3">
          CUMULATIVE REFILLS (83% OF SPEND)
        </text>

        {bars.map((b, i) => {
          const p = interpolate(frame, [b.delay, b.delay + 26], [0.15, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: easeOutQuint,
          });
          const x = 90 + i * 116;
          const curH = b.h * p;
          const y = 322 - curH;
          return (
            <g key={b.label}>
              <rect x={x} y={y} width="78" height={curH} rx="14" fill={b.color} />
              <text x={x + 39} y={y - 14} textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900">
                ${b.val}
              </text>
              <text x={x + 39} y="356" textAnchor="middle" fill={i === 0 ? "#A1A1AA" : BIZ_COLORS.blush} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="800">
                {b.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};

/** Scene 7: Circular Burgundy "PRICE THE REFILL" seal stamp (accent #881337) */
export const PriceRefillSealHero: React.FC = () => {
  const frame = useCurrentFrame();
  const stamp = interpolate(frame, [0, 18], [1.18, 1], {
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const floatY = Math.sin(frame / 22) * 4;

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: `translateY(${floatY}px) scale(${stamp})`,
      }}
    >
      <svg width="420" height="420" viewBox="0 0 420 420" style={{ overflow: "visible" }}>
        <circle cx="210" cy="210" r="176" fill="#4C0519" stroke="#FFFFFF" strokeWidth="6" />
        <circle cx="210" cy="210" r="154" fill="none" stroke={BIZ_COLORS.blush} strokeWidth="3" strokeDasharray="10 10" />
        {/* Clean droplet mark */}
        <path
          d="M 210 92 C 210 92 174 138 174 162 C 174 182 190 198 210 198 C 230 198 246 182 246 162 C 246 138 210 92 210 92 Z"
          fill="#FFFFFF"
        />
        <text x="210" y="252" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900" letterSpacing="4">
          PRICE
        </text>
        <text x="210" y="294" textAnchor="middle" fill={BIZ_COLORS.blush} fontFamily="Inter, sans-serif" fontSize="28" fontWeight="900" letterSpacing="4">
          THE REFILL
        </text>
      </svg>
    </div>
  );
};
