import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { TECH_INDIGO, TECH_INDIGO_LIGHT, TECH_INDIGO_SOFT } from "./constants";

const easeOutQuint = Easing.out(Easing.poly(5));
const easeOutCubic = Easing.out(Easing.cubic);

const ShieldGlyph: React.FC<{ x: number; y: number; scale?: number; fill?: string; stroke?: string }> = ({
  x,
  y,
  scale = 1,
  fill = "#22A06B",
  stroke = "#FFFFFF",
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <path
      d="M 0 -38 L 30 -24 V 2 C 30 22 16 36 0 42 C -16 36 -30 22 -30 2 V -24 Z"
      fill={fill}
      stroke={stroke}
      strokeWidth="3.5"
    />
    <path d="M -11 1 L -3 10 L 14 -10" fill="none" stroke="#FFFFFF" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

const BoltGlyph: React.FC<{ x: number; y: number; scale?: number; color?: string }> = ({
  x,
  y,
  scale = 1,
  color = "#D32F2F",
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <path d="M 4 -26 L -14 2 H 0 L -5 26 L 15 -4 H 1 Z" fill={color} />
  </g>
);

/** Scene 1: Oversized phone battery stuck at 100%, then plummets quickly to 90% (dark) */
export const BatteryStuck100Hero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 14], [0.94, 1], { extrapolateRight: "clamp", easing: easeOutQuint });
  const floatY = Math.sin(frame / 20) * 5;
  const dropProgress = interpolate(frame, [175, 225], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutCubic });
  const pct = Math.round(100 - dropProgress * 10);
  const fillWidth = interpolate(dropProgress, [0, 1], [236, 198]);
  const accentColor = dropProgress > 0.25 ? "#D32F2F" : TECH_INDIGO_LIGHT;

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", transform: `translateY(${floatY}px) scale(${enter})` }}>
      <svg width="680" height="400" viewBox="0 0 680 400" style={{ overflow: "visible" }}>
        <defs>
          <filter id="s1Glow" x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow dx="0" dy="18" stdDeviation="24" floodColor={accentColor} floodOpacity="0.32" />
          </filter>
        </defs>

        {/* Outer pulsing ring */}
        <circle cx="340" cy="184" r={138 + Math.sin(frame / 8) * 6} fill="none" stroke={accentColor} strokeOpacity="0.22" strokeWidth="4" />

        {/* Oversized battery shell */}
        <g filter="url(#s1Glow)">
          <rect x="200" y="114" width="268" height="140" rx="28" fill="#14141A" stroke={accentColor} strokeWidth="6" />
          <rect x="476" y="154" width="18" height="60" rx="7" fill={accentColor} />
        </g>

        {/* Battery fill bar */}
        <rect x="216" y="130" width={fillWidth} height="108" rx="18" fill={dropProgress > 0.25 ? "#D32F2F" : "#22A06B"} opacity={0.92} />

        {/* Percentage inside battery */}
        <text x="334" y="204" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="62" fontWeight="900">
          {pct}%
        </text>

        {/* Status pill below with generous padding */}
        <g transform="translate(216, 286)">
          <rect x="0" y="0" width="248" height="54" rx="27" fill="#1A1A22" stroke={accentColor} strokeWidth="3" />
          <text x="124" y="34" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="800" letterSpacing="1.8">
            {dropProgress > 0.25 ? "DROPS TO 90%" : "STUCK ON 100%"}
          </text>
        </g>

        {/* Drop arrow indicator */}
        {dropProgress > 0.05 && (
          <g transform={`translate(534, ${142 + dropProgress * 44})`} opacity={dropProgress}>
            <path d="M 0 -22 V 22 M -16 6 L 0 24 L 16 6" fill="none" stroke="#D32F2F" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        )}
      </svg>
    </div>
  );
};

/** Scene 2: Real liquid tank crossed out vs Smart Smooth Guess gauge (light) */
export const NotARealTankHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 14], [0.94, 1], { extrapolateRight: "clamp", easing: easeOutQuint });
  const floatY = Math.sin(frame / 22) * 5;
  const switchPhase = interpolate(frame, [112, 148], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutCubic });
  const needleDeg = -55 + Math.sin(frame / 14) * 18 + switchPhase * 42;

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", transform: `translateY(${floatY}px) scale(${enter})` }}>
      <svg width="680" height="400" viewBox="0 0 680 400" style={{ overflow: "visible" }}>
        <defs>
          <filter id="s2Shadow" x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow dx="0" dy="16" stdDeviation="16" floodColor="#18181B" floodOpacity="0.16" />
          </filter>
        </defs>

        {/* Left: Real Liquid Tank (fades slightly & X'd out) */}
        <g transform="translate(88, 72)" opacity={1 - switchPhase * 0.35} filter="url(#s2Shadow)">
          <rect x="0" y="0" width="196" height="236" rx="28" fill="#FFFFFF" stroke="#D4D4D8" strokeWidth="4" />
          <rect x="26" y="72" width="144" height="122" rx="18" fill="#E0E7FF" />
          <path d="M 26 112 Q 62 98 98 112 T 170 112 V 176 A 18 18 0 0 1 152 194 H 44 A 18 18 0 0 1 26 176 Z" fill="#94A3B8" opacity="0.65" />
          <text x="98" y="44" textAnchor="middle" fill="#525252" fontFamily="Inter, sans-serif" fontSize="16" fontWeight="800" letterSpacing="1.6">
            REAL TANK
          </text>
          {/* Crisp red X */}
          <path d="M 48 64 L 148 184 M 148 64 L 48 184" stroke="#D32F2F" strokeWidth="10" strokeLinecap="round" opacity={0.85} />
        </g>

        {/* Arrow between */}
        <g transform="translate(324, 190)">
          <path d="M -20 0 H 22 M 8 -14 L 24 0 L 8 14" fill="none" stroke={TECH_INDIGO} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        {/* Right: Smart Smooth Guess Gauge */}
        <g transform="translate(384, 72)" filter="url(#s2Shadow)">
          <rect x="0" y="0" width="212" height="236" rx="28" fill="#14141A" stroke={TECH_INDIGO} strokeWidth="5" />
          <path d="M 38 158 A 68 68 0 0 1 174 158" fill="none" stroke="#3F3F46" strokeWidth="14" strokeLinecap="round" />
          <path d="M 38 158 A 68 68 0 0 1 152 104" fill="none" stroke={TECH_INDIGO_LIGHT} strokeWidth="14" strokeLinecap="round" />
          <g transform={`translate(106, 158) rotate(${needleDeg})`}>
            <line x1="0" y1="0" x2="0" y2="-54" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />
          </g>
          <circle cx="106" cy="158" r="10" fill={TECH_INDIGO_LIGHT} />
          <rect x="26" y="182" width="160" height="36" rx="18" fill={TECH_INDIGO} />
          <text x="106" y="206" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="14" fontWeight="800" letterSpacing="1.2">
            SMART GUESS
          </text>
          <text x="106" y="44" textAnchor="middle" fill={TECH_INDIGO_SOFT} fontFamily="Inter, sans-serif" fontSize="15" fontWeight="800" letterSpacing="1.6">
            ESTIMATOR
          </text>
        </g>
      </svg>
    </div>
  );
};

/** Scene 3: Jagged bumpy cyan voltage curve vs smooth white estimate line (dark) */
export const BumpyVoltsCurveHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 14], [0.94, 1], { extrapolateRight: "clamp", easing: easeOutQuint });
  const draw = interpolate(frame, [0, 84], [0, 1], { extrapolateRight: "clamp", easing: easeOutCubic });
  const jitter = Math.sin(frame / 4) * 3;

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${enter})` }}>
      <svg width="680" height="400" viewBox="0 0 680 400" style={{ overflow: "visible" }}>
        {/* Graph card */}
        <rect x="74" y="64" width="532" height="272" rx="30" fill="#101318" stroke="#00E5FF" strokeOpacity="0.45" strokeWidth="3.5" />

        {/* Subtle grid lines */}
        {[128, 198, 268].map((y) => (
          <line key={y} x1="112" y1={y} x2="568" y2={y} stroke="#27272A" strokeWidth="2" strokeDasharray="8 8" />
        ))}

        {/* Jagged bumpy voltage waveform */}
        <path
          d={`M 116 184 L 154 ${146 + jitter} L 188 ${222 - jitter} L 226 ${164 + jitter} L 266 ${236 - jitter} L 310 ${152 + jitter} L 352 ${224 - jitter} L 396 ${168 + jitter} L 440 ${234 - jitter} L 486 ${162 + jitter} L 530 ${208 - jitter} L 566 196`}
          fill="none"
          stroke="#00E5FF"
          strokeWidth="6.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={1}
          strokeDasharray="1"
          strokeDashoffset={1 - draw}
        />

        {/* Smooth white estimate line overlay */}
        <path
          d="M 116 186 Q 230 182 340 192 T 566 202"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="4.5"
          strokeDasharray="12 10"
          opacity={0.92}
        />

        {/* Legend pills with generous padding */}
        <g transform="translate(116, 286)">
          <rect x="0" y="0" width="194" height="36" rx="18" fill="#0A2A33" stroke="#00E5FF" strokeWidth="2" />
          <text x="97" y="24" textAnchor="middle" fill="#00E5FF" fontFamily="Inter, sans-serif" fontSize="14" fontWeight="800" letterSpacing="1.2">
            BUMPY VOLTS
          </text>
        </g>
        <g transform="translate(332, 286)">
          <rect x="0" y="0" width="218" height="36" rx="18" fill="#1F242D" stroke="#FFFFFF" strokeWidth="2" />
          <text x="109" y="24" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="14" fontWeight="800" letterSpacing="1.2">
            SMOOTHED READOUT
          </text>
        </g>
      </svg>
    </div>
  );
};

/** Scene 4: Tall battery chamber with glowing soft top safety cushion (accent Indigo) */
export const SoftTopCushionHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 14], [0.94, 1], { extrapolateRight: "clamp", easing: easeOutQuint });
  const floatY = Math.sin(frame / 18) * 5;
  const puff = 1 + Math.sin(frame / 10) * 0.04;

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", transform: `translateY(${floatY}px) scale(${enter})` }}>
      <svg width="680" height="400" viewBox="0 0 680 400" style={{ overflow: "visible" }}>
        <defs>
          <filter id="s4Glow" x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow dx="0" dy="14" stdDeviation="22" floodColor="#C7D2FE" floodOpacity="0.4" />
          </filter>
        </defs>

        {/* Tall battery chamber */}
        <rect x="256" y="42" width="168" height="296" rx="34" fill="#1E1B4B" stroke="#FFFFFF" strokeWidth="5.5" />
        <rect x="308" y="20" width="64" height="18" rx="8" fill="#FFFFFF" />

        {/* Lower steady charge zone */}
        <rect x="274" y="156" width="132" height="164" rx="20" fill="#6366F1" opacity="0.88" />
        <text x="340" y="250" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900">
          FULL
        </text>

        {/* Soft plush Top Safety Cushion */}
        <g transform={`translate(340, 102) scale(${puff}, ${2 - puff})`} filter="url(#s4Glow)">
          <rect x="-66" y="-42" width="132" height="84" rx="24" fill="#FFFFFF" />
          <path d="M -38 -14 Q 0 -30 38 -14" fill="none" stroke={TECH_INDIGO} strokeWidth="5" strokeLinecap="round" opacity="0.5" />
          <path d="M -38 14 Q 0 30 38 14" fill="none" stroke={TECH_INDIGO} strokeWidth="5" strokeLinecap="round" opacity="0.5" />
          <text x="0" y="7" textAnchor="middle" fill={TECH_INDIGO} fontFamily="Inter, sans-serif" fontSize="18" fontWeight="900" letterSpacing="1.2">
            CUSHION
          </text>
        </g>

        {/* Callout badge right */}
        <g transform="translate(454, 76)">
          <line x1="-26" y1="26" x2="8" y2="26" stroke="#C7D2FE" strokeWidth="4" strokeLinecap="round" />
          <rect x="8" y="2" width="176" height="48" rx="24" fill="#FFFFFF" />
          <text x="96" y="32" textAnchor="middle" fill={TECH_INDIGO} fontFamily="Inter, sans-serif" fontSize="16" fontWeight="900" letterSpacing="1.2">
            TOP BUFFER
          </text>
        </g>
      </svg>
    </div>
  );
};

/** Scene 5: Shielded lithium cell deflecting overcharge surge (light) */
export const GuardLithiumCellHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 14], [0.94, 1], { extrapolateRight: "clamp", easing: easeOutQuint });
  const floatY = Math.sin(frame / 20) * 5;
  const boltBounce = Math.sin(frame / 6) * 8;

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", transform: `translateY(${floatY}px) scale(${enter})` }}>
      <svg width="680" height="400" viewBox="0 0 680 400" style={{ overflow: "visible" }}>
        <defs>
          <filter id="s5Shadow" x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow dx="0" dy="18" stdDeviation="20" floodColor="#22A06B" floodOpacity="0.22" />
          </filter>
        </defs>

        {/* Incoming red overcharge bolt deflected away */}
        <g transform={`translate(${144 + boltBounce}, 164)`}>
          <circle cx="0" cy="0" r="40" fill="#FEE2E2" stroke="#D32F2F" strokeWidth="3.5" />
          <BoltGlyph x={0} y={0} scale={0.95} color="#D32F2F" />
        </g>
        <path d="M 196 142 Q 228 112 246 84" fill="none" stroke="#D32F2F" strokeWidth="5" strokeLinecap="round" strokeDasharray="8 8" />

        {/* Protected Lithium Cell */}
        <g transform="translate(260, 62)" filter="url(#s5Shadow)">
          <rect x="0" y="0" width="166" height="264" rx="30" fill="#FFFFFF" stroke="#22A06B" strokeWidth="6" />
          <rect x="52" y="-18" width="62" height="16" rx="6" fill="#22A06B" />
          <rect x="18" y="64" width="130" height="182" rx="18" fill="#DCFCE7" />
          <rect x="18" y="106" width="130" height="140" rx="18" fill="#22A06B" />
          <ShieldGlyph x={83} y={142} scale={1.15} fill="#15803D" stroke="#FFFFFF" />
        </g>

        {/* Safe status pill on right */}
        <g transform="translate(454, 152)">
          <rect x="0" y="0" width="176" height="60" rx="30" fill="#22A06B" />
          <text x="88" y="37" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="18" fontWeight="900" letterSpacing="1.3">
            FULL LONGER
          </text>
        </g>
      </svg>
    </div>
  );
};

/** Scene 6: Battery bottom cutaway revealing glowing Indigo safety floor near 1% (dark) */
export const BottomSafetyFloorHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 14], [0.94, 1], { extrapolateRight: "clamp", easing: easeOutQuint });
  const floatY = Math.sin(frame / 22) * 4;
  const glow = 0.72 + Math.sin(frame / 8) * 0.25;

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", transform: `translateY(${floatY}px) scale(${enter})` }}>
      <svg width="680" height="400" viewBox="0 0 680 400" style={{ overflow: "visible" }}>
        {/* Battery body */}
        <rect x="252" y="42" width="176" height="298" rx="34" fill="#12121A" stroke="#3F3F46" strokeWidth="5" />
        <rect x="308" y="20" width="64" height="18" rx="8" fill="#52525B" />

        {/* Thin 1% sliver above floor */}
        <rect x="272" y="220" width="136" height="30" rx="10" fill="#D32F2F" />
        <text x="340" y="198" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="48" fontWeight="900">
          1%
        </text>

        {/* Glowing Indigo Safety Floor cushion */}
        <rect x="272" y="262" width="136" height="60" rx="18" fill={TECH_INDIGO_LIGHT} opacity={glow} />
        <text x="340" y="299" textAnchor="middle" fill="#0F172A" fontFamily="Inter, sans-serif" fontSize="17" fontWeight="900" letterSpacing="1.4">
          FLOOR
        </text>

        {/* Side badge with generous padding */}
        <g transform="translate(454, 266)">
          <line x1="-26" y1="26" x2="8" y2="26" stroke={TECH_INDIGO_LIGHT} strokeWidth="4" strokeLinecap="round" />
          <rect x="8" y="0" width="194" height="52" rx="26" fill="#1E1B4B" stroke={TECH_INDIGO_LIGHT} strokeWidth="3" />
          <text x="105" y="32" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="16" fontWeight="800" letterSpacing="1.2">
            SAFETY FLOOR
          </text>
        </g>
      </svg>
    </div>
  );
};

/** Scene 7: Calm 100% badge with concentric Indigo ripples (light) */
export const HangsAt100RelaxHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 14], [0.94, 1], { extrapolateRight: "clamp", easing: easeOutQuint });
  const ripple = (frame % 75) / 75;

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${enter})` }}>
      <svg width="680" height="400" viewBox="0 0 680 400" style={{ overflow: "visible" }}>
        {/* Calm expanding ripples */}
        <circle cx="340" cy="176" r={104 + ripple * 72} fill="none" stroke={TECH_INDIGO} strokeWidth="4" opacity={0.45 * (1 - ripple)} />
        <circle cx="340" cy="176" r={126} fill="none" stroke={TECH_INDIGO_SOFT} strokeWidth="3" opacity="0.7" />

        {/* Central rounded badge */}
        <circle cx="340" cy="176" r="102" fill={TECH_INDIGO} />
        <text x="340" y="196" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="58" fontWeight="900">
          100%
        </text>

        {/* Bottom calm pill */}
        <g transform="translate(216, 304)">
          <rect x="0" y="0" width="248" height="52" rx="26" fill="#FFFFFF" stroke={TECH_INDIGO} strokeWidth="3" />
          <text x="124" y="32" textAnchor="middle" fill={TECH_INDIGO} fontFamily="Inter, sans-serif" fontSize="18" fontWeight="900" letterSpacing="1.6">
            TOTALLY NORMAL
          </text>
        </g>
      </svg>
    </div>
  );
};

/** Scene 8: Closing circular battery-shield seal uniting top cushion + bottom floor (dark) */
export const HealthyShieldLoopHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 14], [0.94, 1], { extrapolateRight: "clamp", easing: easeOutQuint });
  const floatY = Math.sin(frame / 22) * 5;
  const ringPulse = 1 + Math.sin(frame / 10) * 0.03;

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", transform: `translateY(${floatY}px) scale(${enter})` }}>
      <svg width="680" height="400" viewBox="0 0 680 400" style={{ overflow: "visible" }}>
        <g transform={`translate(340, 178) scale(${ringPulse})`}>
          <circle cx="0" cy="0" r="130" fill="#0B1F16" stroke="#22A06B" strokeWidth="7" />
          <circle cx="0" cy="0" r="108" fill="none" stroke={TECH_INDIGO_LIGHT} strokeWidth="3" strokeDasharray="10 10" opacity="0.65" />

          {/* Mini protected battery inside seal */}
          <rect x="-46" y="-66" width="92" height="132" rx="20" fill="#14141A" stroke="#FFFFFF" strokeWidth="4" />
          <rect x="-18" y="-78" width="36" height="10" rx="4" fill="#FFFFFF" />
          {/* Top cushion bar */}
          <rect x="-34" y="-54" width="68" height="22" rx="8" fill={TECH_INDIGO_SOFT} />
          {/* Healthy green core */}
          <rect x="-34" y="-26" width="68" height="54" rx="10" fill="#22A06B" />
          {/* Bottom floor bar */}
          <rect x="-34" y="34" width="68" height="20" rx="7" fill={TECH_INDIGO_LIGHT} />
          <ShieldGlyph x={0} y={1} scale={0.56} fill="#15803D" stroke="#FFFFFF" />
        </g>

        {/* Bottom seal pill */}
        <g transform="translate(216, 326)">
          <rect x="0" y="0" width="248" height="48" rx="24" fill="#22A06B" />
          <text x="124" y="30" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="17" fontWeight="900" letterSpacing="1.6">
            BATTERY HEALTHY
          </text>
        </g>
      </svg>
    </div>
  );
};
