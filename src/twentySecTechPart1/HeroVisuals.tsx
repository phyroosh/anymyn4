import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { TECH_INDIGO, TECH_INDIGO_LIGHT, TECH_INDIGO_SOFT } from "./constants";

const easeOutQuint = Easing.out(Easing.poly(5));
const easeOutCubic = Easing.out(Easing.cubic);

const AirplaneGlyph: React.FC<{ x: number; y: number; scale?: number; color?: string }> = ({
  x,
  y,
  scale = 1,
  color = "#FFFFFF",
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <path
      d="M 28 0 L 18 -6 L 4 -24 L -3 -24 L 4 -6 L -14 -5 L -22 -14 L -27 -14 L -22 0 L -27 14 L -22 14 L -14 5 L 4 6 L -3 24 L 4 24 L 18 6 Z"
      fill={color}
    />
  </g>
);

const BoltGlyph: React.FC<{ x: number; y: number; scale?: number; color?: string }> = ({
  x,
  y,
  scale = 1,
  color = "#22A06B",
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <path d="M 4 -26 L -14 2 H 0 L -5 26 L 15 -4 H 1 Z" fill={color} />
  </g>
);

/** Scene 1: Low-battery dark-mode phone plugged in, crimson 14% rush ring (dark) */
export const LowBatteryRushHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 14], [0.94, 1], { extrapolateRight: "clamp", easing: easeOutQuint });
  const floatY = Math.sin(frame / 20) * 6;
  const pulse = 0.65 + Math.sin(frame / 6) * 0.35;
  const pct = Math.min(20, Math.round(14 + interpolate(frame, [0, 220], [0, 4], { extrapolateRight: "clamp" })));
  const switchGlow = interpolate(frame, [160, 240], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", transform: `translateY(${floatY}px) scale(${enter})` }}>
      <svg width="680" height="400" viewBox="0 0 680 400" style={{ overflow: "visible" }}>
        <defs>
          <filter id="s1Glow" x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow dx="0" dy="18" stdDeviation="24" floodColor="#D32F2F" floodOpacity="0.32" />
          </filter>
        </defs>

        {/* Charging cable */}
        <path d="M 340 318 C 340 362, 430 356, 470 388" fill="none" stroke="#525252" strokeWidth="10" strokeLinecap="round" />
        <rect x="326" y="302" width="28" height="22" rx="6" fill="#737373" />

        {/* Pulsing low-battery halo */}
        <circle cx="340" cy="176" r={128 + pulse * 14} fill="none" stroke="#D32F2F" strokeOpacity={0.22 * pulse} strokeWidth="4" />

        {/* Phone shell */}
        <g filter="url(#s1Glow)">
          <rect x="244" y="38" width="192" height="270" rx="34" fill="#141418" stroke="#3F3F46" strokeWidth="4" />
          <rect x="308" y="52" width="64" height="14" rx="7" fill="#080808" />
        </g>

        {/* Battery graphic */}
        <rect x="282" y="138" width="110" height="58" rx="12" fill="#1F1F24" stroke="#D32F2F" strokeWidth="4" />
        <rect x="394" y="156" width="8" height="22" rx="3" fill="#D32F2F" />
        <rect x="290" y="146" width={24} height="42" rx="7" fill="#D32F2F" opacity={0.7 + pulse * 0.3} />

        {/* Percentage readout */}
        <text x="340" y="242" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="42" fontWeight="900">
          {pct}%
        </text>
        <text x="340" y="269" textAnchor="middle" fill="#D32F2F" fontFamily="Inter, sans-serif" fontSize="16" fontWeight="800" letterSpacing="2">
          NEED 20% FAST
        </text>

        {/* Teaser tiny switch pill floating in right */}
        <g opacity={0.35 + switchGlow * 0.65} transform={`translate(${492}, ${156 - switchGlow * 8})`}>
          <rect x="0" y="0" width="122" height="58" rx="29" fill={switchGlow > 0.3 ? TECH_INDIGO : "#27272A"} stroke={TECH_INDIGO_LIGHT} strokeWidth="2.5" />
          <circle cx={30 + switchGlow * 62} cy="29" r="21" fill="#FFFFFF" />
          <AirplaneGlyph x={30 + switchGlow * 62} y={29} scale={0.44} color={TECH_INDIGO} />
        </g>
      </svg>
    </div>
  );
};

/** Scene 2: Locked dark-mode phone still running hidden background dots (light) */
export const LockedScreenBusyHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 14], [0.94, 1], { extrapolateRight: "clamp", easing: easeOutQuint });
  const floatY = Math.sin(frame / 22) * 5;
  const spin = (frame * 2.4) % 360;

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", transform: `translateY(${floatY}px) scale(${enter})` }}>
      <svg width="680" height="400" viewBox="0 0 680 400" style={{ overflow: "visible" }}>
        <defs>
          <filter id="s2Shadow" x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow dx="0" dy="22" stdDeviation="20" floodColor="#18181B" floodOpacity="0.22" />
          </filter>
        </defs>

        {/* Dark-mode phone on Light Studio */}
        <g filter="url(#s2Shadow)">
          <rect x="242" y="34" width="196" height="316" rx="36" fill="#121216" stroke="#2D2D36" strokeWidth="4" />
          <rect x="308" y="48" width="64" height="14" rx="7" fill="#050507" />
        </g>

        {/* Lock icon */}
        <g transform="translate(340, 134)">
          <rect x="-24" y="-8" width="48" height="38" rx="10" fill={TECH_INDIGO} />
          <path d="M -14 -8 V -22 A 14 14 0 0 1 14 -22 V -8" fill="none" stroke={TECH_INDIGO_LIGHT} strokeWidth="6" strokeLinecap="round" />
          <circle cx="0" cy="11" r="4.5" fill="#FFFFFF" />
        </g>

        {/* Hidden busy activity rings */}
        <g transform="translate(340, 238)">
          <circle cx="0" cy="0" r="42" fill="none" stroke={TECH_INDIGO_SOFT} strokeOpacity="0.22" strokeWidth="6" />
          <g transform={`rotate(${spin})`}>
            <path d="M 0 -42 A 42 42 0 0 1 42 0" fill="none" stroke={TECH_INDIGO_LIGHT} strokeWidth="6" strokeLinecap="round" />
          </g>
          <circle cx="0" cy="0" r="24" fill="none" stroke="#22A06B" strokeOpacity="0.25" strokeWidth="5" />
          <g transform={`rotate(${-spin * 1.4})`}>
            <path d="M 0 -24 A 24 24 0 0 1 24 0" fill="none" stroke="#22A06B" strokeWidth="5" strokeLinecap="round" />
          </g>
          <text x="0" y="74" textAnchor="middle" fill="#C7D2FE" fontFamily="Inter, sans-serif" fontSize="15" fontWeight="800" letterSpacing="2">
            ACTIVE
          </text>
        </g>

        {/* Floating background pings outside phone */}
        {[0, 1, 2].map((i) => {
          const p = ((frame * 0.03 + i * 0.33) % 1);
          const x = i % 2 === 0 ? 150 - p * 35 : 530 + p * 35;
          const y = 110 + i * 70;
          return (
            <g key={i} opacity={1 - p * 0.5}>
              <circle cx={x} cy={y} r={10 + p * 18} fill="none" stroke={TECH_INDIGO} strokeWidth="3" />
              <circle cx={x} cy={y} r="5" fill={TECH_INDIGO} />
            </g>
          );
        })}
      </svg>
    </div>
  );
};

/** Scene 3: Phone pulsing signal waves across to distant cell tower (dark, cyan) */
export const TowerHuntWavesHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 14], [0.94, 1], { extrapolateRight: "clamp", easing: easeOutQuint });
  const floatY = Math.sin(frame / 20) * 5;

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", transform: `translateY(${floatY}px) scale(${enter})` }}>
      <svg width="680" height="400" viewBox="0 0 680 400" style={{ overflow: "visible" }}>
        {/* Expanding radar rings from phone */}
        {[0, 1, 2].map((i) => {
          const t = (frame * 0.022 + i * 0.33) % 1;
          return (
            <path
              key={i}
              d={`M ${215 + t * 210} ${128 - t * 68} A ${95 + t * 140} ${95 + t * 140} 0 0 1 ${215 + t * 210} ${252 + t * 68}`}
              fill="none"
              stroke="#00E5FF"
              strokeWidth="4.5"
              strokeLinecap="round"
              opacity={(1 - t) * 0.85}
            />
          );
        })}

        {/* Phone on left */}
        <rect x="76" y="76" width="132" height="224" rx="26" fill="#141418" stroke="#3F3F46" strokeWidth="4" />
        <rect x="120" y="90" width="44" height="10" rx="5" fill="#080808" />
        {/* Wi-Fi & BT mini pills inside phone */}
        <rect x="98" y="138" width="88" height="34" rx="17" fill="#0E3440" stroke="#00E5FF" strokeWidth="2" />
        <text x="142" y="160" textAnchor="middle" fill="#00E5FF" fontFamily="Inter, sans-serif" fontSize="14" fontWeight="800">
          WI-FI
        </text>
        <rect x="98" y="186" width="88" height="34" rx="17" fill="#1E2140" stroke={TECH_INDIGO_LIGHT} strokeWidth="2" />
        <text x="142" y="208" textAnchor="middle" fill={TECH_INDIGO_SOFT} fontFamily="Inter, sans-serif" fontSize="13" fontWeight="800">
          BT ON
        </text>
        <circle cx="142" cy="258" r="10" fill="#00E5FF" opacity={0.7 + Math.sin(frame / 5) * 0.3} />

        {/* Distant cell tower on right */}
        <g transform="translate(556, 70)">
          <line x1="0" y1="22" x2="-38" y2="236" stroke="#71717A" strokeWidth="6" strokeLinecap="round" />
          <line x1="0" y1="22" x2="38" y2="236" stroke="#71717A" strokeWidth="6" strokeLinecap="round" />
          <line x1="-18" y1="120" x2="18" y2="120" stroke="#71717A" strokeWidth="5" />
          <line x1="-28" y1="180" x2="28" y2="180" stroke="#71717A" strokeWidth="5" />
          <line x1="-16" y1="120" x2="26" y2="180" stroke="#52525B" strokeWidth="3.5" />
          <line x1="16" y1="120" x2="-26" y2="180" stroke="#52525B" strokeWidth="3.5" />
          <circle cx="0" cy="18" r="12" fill="#00E5FF" opacity={0.6 + Math.sin(frame / 6) * 0.4} />
          <circle cx="0" cy="18" r="24" fill="none" stroke="#00E5FF" strokeWidth="3" opacity={0.35} />
          <text x="0" y="270" textAnchor="middle" fill="#B8B8B8" fontFamily="Inter, sans-serif" fontSize="14" fontWeight="800" letterSpacing="2">
            CELL TOWER
          </text>
        </g>
      </svg>
    </div>
  );
};

/** Scene 4: 1-bar weak signal flaring red, shouting jagged waves (light) */
export const WeakSignalYellHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 14], [0.94, 1], { extrapolateRight: "clamp", easing: easeOutQuint });
  const shakeX = frame > 110 && frame < 155 ? Math.sin(frame * 1.9) * 5 : 0;
  const barPulse = 0.55 + Math.sin(frame / 5) * 0.45;

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", transform: `translateX(${shakeX}px) scale(${enter})` }}>
      <svg width="680" height="400" viewBox="0 0 680 400" style={{ overflow: "visible" }}>
        {/* Signal strength card */}
        <rect x="110" y="54" width="460" height="284" rx="34" fill="#141418" />

        {/* 4 Signal Bars — only 1 glowing red! */}
        <g transform="translate(222, 232)">
          <rect x="0" y="-36" width="38" height="36" rx="8" fill="#D32F2F" opacity={0.7 + barPulse * 0.3} />
          <rect x="64" y="-76" width="38" height="76" rx="8" fill="#2D2D36" />
          <rect x="128" y="-116" width="38" height="116" rx="8" fill="#2D2D36" />
          <rect x="192" y="-156" width="38" height="156" rx="8" fill="#2D2D36" />
        </g>

        {/* Radiating red shout arcs */}
        {[0, 1, 2].map((i) => {
          const t = (frame * 0.032 + i * 0.33) % 1;
          return (
            <circle
              key={i}
              cx="241"
              cy="214"
              r={36 + t * 145}
              fill="none"
              stroke="#D32F2F"
              strokeWidth="5"
              opacity={(1 - t) * 0.72}
            />
          );
        })}

        {/* Status label */}
        <rect x="234" y="274" width="212" height="40" rx="20" fill="#D32F2F" />
        <text x="340" y="300" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="18" fontWeight="900" letterSpacing="2">
          1 BAR · HIGH POWER
        </text>
      </svg>
    </div>
  );
};

/** Scene 5: Wall power splitting — red leak diverted away from battery tank (dark) */
export const WastedWallPowerHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 14], [0.94, 1], { extrapolateRight: "clamp", easing: easeOutQuint });
  const leakP = interpolate(frame, [10, 110], [0.25, 1], { extrapolateRight: "clamp", easing: easeOutCubic });
  const dashOffset = -(frame * 4.5);

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${enter})` }}>
      <svg width="680" height="400" viewBox="0 0 680 400" style={{ overflow: "visible" }}>
        {/* Wall plug source on left */}
        <rect x="46" y="138" width="96" height="96" rx="22" fill="#18181D" stroke="#52525B" strokeWidth="4" />
        <BoltGlyph x={94} y={186} scale={1.1} color="#FFFFFF" />
        <text x="94" y="268" textAnchor="middle" fill="#B8B8B8" fontFamily="Inter, sans-serif" fontSize="14" fontWeight="800" letterSpacing="2">
          WALL
        </text>

        {/* Main line splitting */}
        <path d="M 142 186 L 285 186" stroke="#22A06B" strokeWidth="10" strokeLinecap="round" strokeDasharray="18 14" strokeDashoffset={dashOffset} />

        {/* Good reduced stream to battery */}
        <path d="M 285 186 C 350 186, 380 236, 470 236" fill="none" stroke="#22A06B" strokeWidth="7" strokeLinecap="round" strokeDasharray="14 14" strokeDashoffset={dashOffset * 0.8} />

        {/* Red waste arc diverted upward to radio tower leak */}
        <path d="M 285 186 C 345 186, 360 98, 478 98" fill="none" stroke="#D32F2F" strokeWidth="10" strokeLinecap="round" strokeDasharray="16 12" strokeDashoffset={dashOffset * 1.2} opacity={leakP} />
        <g transform="translate(534, 98)">
          <rect x="-56" y="-28" width="112" height="56" rx="28" fill="#3A1215" stroke="#D32F2F" strokeWidth="3.5" />
          <text x="0" y="7" textAnchor="middle" fill="#FCA5A5" fontFamily="Inter, sans-serif" fontSize="17" fontWeight="900">
            RADIOS
          </text>
        </g>

        {/* Battery tank receiving less */}
        <g transform="translate(476, 198)">
          <rect x="0" y="0" width="128" height="76" rx="16" fill="#141418" stroke="#22A06B" strokeWidth="4" />
          <rect x="130" y="24" width="10" height="28" rx="4" fill="#22A06B" />
          <rect x="10" y="10" width={46} height="56" rx="9" fill="#22A06B" opacity="0.85" />
          <text x="64" y="108" textAnchor="middle" fill="#B8B8B8" fontFamily="Inter, sans-serif" fontSize="14" fontWeight="800" letterSpacing="2">
            BATTERY
          </text>
        </g>
      </svg>
    </div>
  );
};

/** Scene 6: HERO PIVOT — Sleek Indigo Airplane Mode toggle sliding ON (accent #3730A3) */
export const AirplaneToggleOnHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 14], [0.92, 1], { extrapolateRight: "clamp", easing: easeOutQuint });
  const toggleP = interpolate(frame, [26, 62], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutQuint });
  const knobX = 192 + toggleP * 296;
  const ringFade = interpolate(frame, [45, 95], [0.65, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${enter})` }}>
      <svg width="680" height="400" viewBox="0 0 680 400" style={{ overflow: "visible" }}>
        <defs>
          <filter id="s6Glow" x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow dx="0" dy="20" stdDeviation="28" floodColor="#FFFFFF" floodOpacity={0.22 + toggleP * 0.25} />
          </filter>
        </defs>

        {/* Silenced radio rings fading out */}
        <circle cx="340" cy="186" r={190 + (1 - ringFade) * 40} fill="none" stroke="#C7D2FE" strokeWidth="3" opacity={ringFade * 0.5} />

        {/* Oversized tactile switch track */}
        <g filter="url(#s6Glow)">
          <rect
            x="92"
            y="88"
            width="496"
            height="196"
            rx="98"
            fill={toggleP > 0.45 ? "#22A06B" : "#1E1B4B"}
            stroke="#FFFFFF"
            strokeWidth="6"
          />
        </g>

        {/* Status text inside track */}
        <text
          x={toggleP > 0.45 ? 250 : 425}
          y="200"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="Inter, sans-serif"
          fontSize="44"
          fontWeight="900"
          letterSpacing="4"
          opacity="0.92"
        >
          {toggleP > 0.45 ? "ON" : "OFF"}
        </text>

        {/* Sliding knob with jet icon */}
        <circle cx={knobX} cy="186" r="82" fill="#FFFFFF" />
        <AirplaneGlyph x={knobX} y={186} scale={1.9} color={toggleP > 0.45 ? "#22A06B" : TECH_INDIGO} />

        {/* Quiet pill */}
        <g opacity={interpolate(frame, [90, 120], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}>
          <rect x="218" y="316" width="244" height="44" rx="22" fill="#1E1B4B" fillOpacity="0.85" stroke={TECH_INDIGO_SOFT} strokeWidth="2.5" />
          <text x="340" y="344" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="17" fontWeight="800" letterSpacing="2">
            RADIOS MUTED
          </text>
        </g>
      </svg>
    </div>
  );
};

/** Scene 7: Unbroken green charging stream filling battery bar straight up (light) */
export const DirectGreenFillHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 14], [0.94, 1], { extrapolateRight: "clamp", easing: easeOutQuint });
  const fillP = interpolate(frame, [0, 140], [0.28, 0.88], { extrapolateRight: "clamp", easing: easeOutCubic });
  const floatY = Math.sin(frame / 18) * 5;

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", transform: `translateY(${floatY}px) scale(${enter})` }}>
      <svg width="680" height="400" viewBox="0 0 680 400" style={{ overflow: "visible" }}>
        {/* Energy drops pouring down */}
        {[0, 1, 2].map((i) => {
          const t = (frame * 0.045 + i * 0.33) % 1;
          return <circle key={i} cx="340" cy={26 + t * 88} r={9 - t * 2} fill="#22A06B" opacity={1 - t * 0.3} />;
        })}

        {/* Sleek dark battery vessel */}
        <rect x="148" y="120" width="360" height="168" rx="34" fill="#141418" stroke="#22A06B" strokeWidth="6" />
        <rect x="514" y="170" width="22" height="68" rx="9" fill="#22A06B" />

        {/* Smooth green fill bar */}
        <rect x="168" y="140" width={Math.max(24, 320 * fillP)} height="128" rx="22" fill="#22A06B" />

        {/* Lightning bolt centered */}
        <BoltGlyph x={328} y={204} scale={1.85} color="#FFFFFF" />

        <text x="328" y="340" textAnchor="middle" fill="#191919" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900" letterSpacing="2">
          DIRECT FLOW · {Math.round(fillP * 100)}%
        </text>
      </svg>
    </div>
  );
};

/** Scene 8: Honest caveat comparison card — modest boost, biggest in weak signal (dark) */
export const HonestMinutesBadgeHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 14], [0.94, 1], { extrapolateRight: "clamp", easing: easeOutQuint });
  const bar1 = interpolate(frame, [10, 80], [0.18, 0.42], { extrapolateRight: "clamp", easing: easeOutCubic });
  const bar2 = interpolate(frame, [30, 110], [0.22, 0.84], { extrapolateRight: "clamp", easing: easeOutCubic });

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${enter})` }}>
      <svg width="680" height="400" viewBox="0 0 680 400" style={{ overflow: "visible" }}>
        <rect x="58" y="54" width="564" height="292" rx="34" fill="#141418" stroke="#2D2D36" strokeWidth="4" />

        <text x="104" y="112" fill="#B8B8B8" fontFamily="Inter, sans-serif" fontSize="18" fontWeight="800" letterSpacing="3">
          TIME SAVED
        </text>

        {/* Good signal bar */}
        <text x="104" y="168" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="24" fontWeight="800">
          Strong Signal
        </text>
        <rect x="104" y="182" width="468" height="28" rx="14" fill="#27272A" />
        <rect x="104" y="182" width={468 * bar1} height="28" rx="14" fill="#52525B" />

        {/* Weak signal bar */}
        <text x="104" y="256" fill="#22A06B" fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900">
          Weak Signal
        </text>
        <rect x="104" y="270" width="468" height="28" rx="14" fill="#27272A" />
        <rect x="104" y="270" width={468 * bar2} height="28" rx="14" fill="#22A06B" />

        {/* Honest pill */}
        <rect x="404" y="84" width="168" height="44" rx="22" fill="#0B3B28" stroke="#22A06B" strokeWidth="2.5" />
        <text x="488" y="112" textAnchor="middle" fill="#6EE7B7" fontFamily="Inter, sans-serif" fontSize="17" fontWeight="900">
          FEW MINS
        </text>
      </svg>
    </div>
  );
};

/** Scene 9: Calm fast-fill closing badge echoing Hook (light, indigo #3730A3) */
export const FlipLittlePlaneLoopHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 14], [0.94, 1], { extrapolateRight: "clamp", easing: easeOutQuint });
  const floatY = Math.sin(frame / 20) * 6;
  const fillP = interpolate(frame, [0, 150], [0.6, 1.0], { extrapolateRight: "clamp", easing: easeOutCubic });

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", transform: `translateY(${floatY}px) scale(${enter})` }}>
      <svg width="680" height="400" viewBox="0 0 680 400" style={{ overflow: "visible" }}>
        <defs>
          <filter id="s9Shadow" x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow dx="0" dy="22" stdDeviation="24" floodColor={TECH_INDIGO} floodOpacity="0.28" />
          </filter>
        </defs>

        <g filter="url(#s9Shadow)">
          <rect x="118" y="70" width="444" height="256" rx="44" fill={TECH_INDIGO} />
        </g>

        {/* Little plane pill */}
        <circle cx="242" cy="198" r="68" fill="#FFFFFF" />
        <AirplaneGlyph x={242} y={198} scale={1.55} color={TECH_INDIGO} />

        {/* Calm fast-fill green battery */}
        <rect x="348" y="158" width="150" height="80" rx="18" fill="#1E1B4B" stroke="#FFFFFF" strokeWidth="4" />
        <rect x="502" y="182" width="12" height="32" rx="5" fill="#FFFFFF" />
        <rect x="360" y="170" width={Math.max(20, 126 * fillP)} height="56" rx="11" fill="#22A06B" />
        <BoltGlyph x={423} y={198} scale={0.95} color="#FFFFFF" />
      </svg>
    </div>
  );
};
