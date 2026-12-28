import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { BIZ_COLORS } from "./constants";

const easeOutQuint = Easing.out(Easing.poly(5));
const easeOutCubic = Easing.out(Easing.cubic);

/** Scene 1: One tiny lamp vs overflowing cart of candles (dark, rose) */
export const LampToCartHero: React.FC = () => {
  const frame = useCurrentFrame();
  const cartX = interpolate(frame, [175, 250], [180, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutQuint });
  const cartOp = interpolate(frame, [175, 215], [0.2, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="780" height="400" viewBox="0 0 780 400" style={{ overflow: "visible" }}>
        {/* Left: Tiny planned lamp */}
        <g transform="translate(88, 72)">
          <rect x="64" y="138" width="92" height="16" rx="8" fill="#52525B" />
          <rect x="103" y="84" width="14" height="58" rx="6" fill="#A1A1AA" />
          <polygon points="56,84 164,84 142,22 78,22" fill={BIZ_COLORS.goldSoft} />
          <ellipse cx="110" cy="84" rx="46" ry="10" fill={BIZ_COLORS.goldRich} opacity="0.55" />
          <rect x="28" y="186" width="164" height="52" rx="26" fill="#18181B" stroke={BIZ_COLORS.goldSoft} strokeWidth="2.5" />
          <text x="110" y="220" textAnchor="middle" fill={BIZ_COLORS.goldSoft} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">1 LAMP</text>
        </g>

        <text x="355" y="182" textAnchor="middle" fill="#71717A" fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900">→</text>

        {/* Right: Overflowing candle cart */}
        <g transform={`translate(${410 + cartX}, 54)`} opacity={cartOp}>
          {/* Candles */}
          <rect x="70" y="54" width="32" height="58" rx="8" fill={BIZ_COLORS.rose} />
          <rect x="112" y="34" width="36" height="78" rx="8" fill="#FECDD3" />
          <rect x="158" y="48" width="34" height="64" rx="8" fill={BIZ_COLORS.goldSoft} />
          <rect x="202" y="64" width="28" height="48" rx="8" fill="#FB7185" />
          {/* Cart basket */}
          <path d="M 44 112 L 246 112 L 224 190 L 66 190 Z" fill={BIZ_COLORS.burgundy} stroke={BIZ_COLORS.rose} strokeWidth="4" />
          <circle cx="96" cy="216" r="16" fill="#E4E4E7" />
          <circle cx="196" cy="216" r="16" fill="#E4E4E7" />
          <rect x="52" y="252" width="188" height="52" rx="26" fill={BIZ_COLORS.rose} />
          <text x="146" y="286" textAnchor="middle" fill="#18181B" fontFamily="Inter, sans-serif" fontSize="21" fontWeight="900">FULL CART</text>
        </g>
      </svg>
    </div>
  );
};

/** Scene 2: Winding maze with crisp Burgundy X (light, burgundy) */
export const NotMistakeHero: React.FC = () => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [40, 74], [1.6, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutQuint });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="780" height="400" viewBox="0 0 780 400">
        <rect x="190" y="46" width="400" height="308" rx="30" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="3" />
        <path d="M 250 118 H 520 V 176 H 266 V 234 H 520 V 292 H 310" fill="none" stroke={BIZ_COLORS.burgundy} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
        <g transform={`translate(390, 200) scale(${scale}) translate(-390, -200)`}>
          <circle cx="390" cy="200" r="68" fill="rgba(136,19,55,0.14)" stroke={BIZ_COLORS.burgundy} strokeWidth="8" />
          <line x1="358" y1="168" x2="422" y2="232" stroke={BIZ_COLORS.burgundy} strokeWidth="12" strokeLinecap="round" />
          <line x1="422" y1="168" x2="358" y2="232" stroke={BIZ_COLORS.burgundy} strokeWidth="12" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
};

/** Scene 3: Gruen Effect badge (accent burgundy) */
export const GruenTrapHero: React.FC = () => {
  const frame = useCurrentFrame();
  const dash = interpolate(frame, [0, 120], [500, 0], { extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="780" height="400" viewBox="0 0 780 400">
        <rect x="128" y="64" width="524" height="272" rx="30" fill={BIZ_COLORS.burgundyDeep} stroke={BIZ_COLORS.goldSoft} strokeWidth="4" />
        <path d="M 192 224 C 260 118, 350 288, 430 154 C 490 92, 548 190, 588 156" fill="none" stroke={BIZ_COLORS.goldSoft} strokeWidth="10" strokeLinecap="round" strokeDasharray="500" strokeDashoffset={dash} />
        <circle cx="192" cy="224" r="14" fill={BIZ_COLORS.goldSoft} />
        <circle cx="588" cy="156" r="16" fill={BIZ_COLORS.rose} />
        <rect x="242" y="264" width="296" height="48" rx="24" fill={BIZ_COLORS.goldSoft} />
        <text x="390" y="296" textAnchor="middle" fill={BIZ_COLORS.burgundyDeep} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900" letterSpacing="2">BY DESIGN · 1956</text>
      </svg>
    </div>
  );
};

/** Scene 4: One curving arrow winding cleanly through aisles between cozy rooms (dark, rose) */
export const CurvingPathHero: React.FC = () => {
  const frame = useCurrentFrame();
  const offset = -(frame * 3.5) % 40;
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="780" height="400" viewBox="0 0 780 400">
        <rect x="86" y="42" width="608" height="316" rx="30" fill="#18181B" stroke="#3F3F46" strokeWidth="3" />
        {/* 4 Mini Rooms with crisp center aisle */}
        {[
          { x: 118, y: 74, label: "SOFAS" },
          { x: 422, y: 74, label: "KITCHEN" },
          { x: 118, y: 218, label: "BEDS" },
          { x: 422, y: 218, label: "CANDLES" },
        ].map((rm) => (
          <g key={rm.label}>
            <rect x={rm.x} y={rm.y} width="240" height="106" rx="18" fill="#27272A" stroke="#52525B" strokeWidth="2.5" />
            <text x={rm.x + 120} y={rm.y + 61} textAnchor="middle" fill={BIZ_COLORS.blush} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900" letterSpacing="2">{rm.label}</text>
          </g>
        ))}
        {/* Winding animated path routed strictly inside the aisle gaps */}
        <path
          d="M 102 199 H 390 V 64 H 676 V 199 H 390 V 338 H 676"
          fill="none"
          stroke={BIZ_COLORS.rose}
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="20 20"
          strokeDashoffset={offset}
        />
      </svg>
    </div>
  );
};

/** Scene 5: Dwell time meter triggering brain impulse clicks (light, burgundy) */
export const BrainClicksHero: React.FC = () => {
  const frame = useCurrentFrame();
  const barW = interpolate(frame, [0, 170], [44, 496], { extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="780" height="400" viewBox="0 0 780 400">
        <rect x="86" y="62" width="608" height="276" rx="30" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="3" />
        <text x="134" y="122" fill={BIZ_COLORS.muted} fontFamily="Inter, sans-serif" fontSize="19" fontWeight="800" letterSpacing="2">TIME INSIDE STORE</text>
        <rect x="134" y="148" width="512" height="42" rx="21" fill="#F1F5F9" />
        <rect x="134" y="148" width={barW} height="42" rx="21" fill={BIZ_COLORS.burgundy} />
        <g transform="translate(134, 224)">
          <rect x="0" y="0" width="236" height="62" rx="31" fill="#FDF2F8" stroke={BIZ_COLORS.burgundy} strokeWidth="2.5" />
          <text x="118" y="39" textAnchor="middle" fill={BIZ_COLORS.burgundy} fontFamily="Inter, sans-serif" fontSize="21" fontWeight="900">+1 CANDLE</text>
        </g>
        <g transform="translate(410, 224)">
          <rect x="0" y="0" width="236" height="62" rx="31" fill={BIZ_COLORS.burgundy} />
          <text x="118" y="39" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="21" fontWeight="900">+1 PILLOW</text>
        </g>
      </svg>
    </div>
  );
};

/** Scene 6: Golden secret shortcut door straight past the maze (accent burgundy) */
export const ShortcutSealHero: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 1 + 0.03 * Math.sin(frame / 12);
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${pulse})` }}>
      <svg width="780" height="400" viewBox="0 0 780 400">
        <circle cx="390" cy="192" r="144" fill={BIZ_COLORS.burgundyDeep} stroke={BIZ_COLORS.goldSoft} strokeWidth="6" />
        {/* Shortcut arrow slicing straight through */}
        <path d="M 276 192 H 496" stroke={BIZ_COLORS.goldSoft} strokeWidth="14" strokeLinecap="round" />
        <polygon points="482,158 532,192 482,226" fill={BIZ_COLORS.goldSoft} />
        <rect x="242" y="316" width="296" height="52" rx="26" fill={BIZ_COLORS.goldSoft} />
        <text x="390" y="350" textAnchor="middle" fill={BIZ_COLORS.burgundyDeep} fontFamily="Inter, sans-serif" fontSize="21" fontWeight="900" letterSpacing="2">SKIP THE MAZE</text>
      </svg>
    </div>
  );
};
