import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { COLORS } from "../kit/scene/types";
import { INDIGO, INDIGO_BRIGHT, INDIGO_SOFT } from "./constants";

const easeOutQuint = Easing.out(Easing.poly(5));
const easeOutCubic = Easing.out(Easing.cubic);

const CRIMSON = COLORS.darkCrimson;
const MINT = COLORS.darkMint;

/** S1: Shield Phone App cracking open and leaking red browsing dots */
export const HookVpnHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 14], [0.94, 1], { extrapolateRight: "clamp", easing: easeOutQuint });
  const floatY = Math.sin(frame / 18) * 6;
  const leakProgress = interpolate(frame, [130, 315], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const flapAngle = interpolate(frame, [145, 220], [0, -34], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutCubic });

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", transform: `translateY(${floatY}px) scale(${enter})` }}>
      <svg width="640" height="390" viewBox="0 0 640 390" style={{ overflow: "visible" }}>
        <defs>
          <filter id="hptShadow1" x="-25%" y="-25%" width="150%" height="150%">
            <feDropShadow dx="0" dy="20" stdDeviation="24" floodColor={INDIGO} floodOpacity="0.45" />
          </filter>
        </defs>

        {/* Phone Body */}
        <g filter="url(#hptShadow1)">
          <rect x="205" y="20" width="230" height="350" rx="34" fill="#12121A" stroke="#2D2D42" strokeWidth="4" />
          <rect x="285" y="34" width="70" height="8" rx="4" fill="#2D2D42" />
          {/* Inner Screen */}
          <rect x="220" y="54" width="200" height="292" rx="22" fill="#0B0B12" />
          {/* Status badge */}
          <rect x="242" y="72" width="156" height="34" rx="17" fill="#1E1B4B" stroke={INDIGO_BRIGHT} strokeWidth="2" />
          <text x="320" y="95" textAnchor="middle" fill={INDIGO_SOFT} fontFamily="Inter, sans-serif" fontSize="16" fontWeight="800" letterSpacing="1.8">
            FREE VPN
          </text>
          {/* Connected Green dot -> turns Crimson */}
          <circle cx="262" cy="89" r="5" fill={leakProgress > 0.35 ? CRIMSON : MINT} />

          {/* Shield Base */}
          <path
            d="M320 132 L386 158 V218 C386 266 356 298 320 314 C284 298 254 266 254 218 V158 Z"
            fill={INDIGO}
            fillOpacity="0.28"
            stroke={leakProgress > 0.4 ? CRIMSON : INDIGO_BRIGHT}
            strokeWidth="3.5"
          />
          {/* Hinged Shield Flap */}
          <g transform={`translate(254, 158) rotate(${flapAngle}) translate(-254, -158)`}>
            <path
              d="M320 132 L386 158 V218 C386 266 356 298 320 314 C284 298 254 266 254 218 V158 Z"
              fill={INDIGO}
              fillOpacity="0.92"
              stroke={INDIGO_BRIGHT}
              strokeWidth="2.5"
            />
            <rect x="304" y="210" width="32" height="28" rx="6" fill="#FFFFFF" />
            <path d="M310 210 V198 C310 191 330 191 330 198 V210" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
          </g>
        </g>

        {/* Animated leaking data arrows & dots shooting right to STRANGER */}
        {[0, 1, 2, 3].map((i) => {
          const phase = ((frame * 0.032 + i * 0.25) % 1);
          const tx = 365 + phase * 185;
          const ty = 195 + (i - 1.5) * 32 + Math.sin(phase * Math.PI) * -10;
          const op = leakProgress * (1 - phase * 0.35);
          return (
            <g key={i} opacity={op}>
              <line x1={tx - 24} y1={ty} x2={tx} y2={ty} stroke={CRIMSON} strokeWidth="3.5" strokeLinecap="round" />
              <circle cx={tx + 4} cy={ty} r="6.5" fill={CRIMSON} />
            </g>
          );
        })}

        {/* Stranger pill */}
        <g opacity={interpolate(frame, [260, 310], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} transform="translate(505, 195)">
          <rect x="-58" y="-38" width="116" height="76" rx="18" fill="#2A1215" stroke={CRIMSON} strokeWidth="2.5" />
          <circle cx="0" cy="-10" r="11" fill={CRIMSON} />
          <path d="M-18 18 C-18 6 18 6 18 18" fill={CRIMSON} />
        </g>
      </svg>
    </div>
  );
};

/** S2: Light Studio Free Taxi Card with $0.00 Fare Meter */
export const FreeTaxiHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 14], [0.94, 1], { extrapolateRight: "clamp", easing: easeOutQuint });
  const floatY = Math.sin(frame / 19) * 6;
  const wheelRot = (frame * 4.5) % 360;

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", transform: `translateY(${floatY}px) scale(${enter})` }}>
      <svg width="650" height="360" viewBox="0 0 650 360" style={{ overflow: "visible" }}>
        <defs>
          <filter id="hptLightCard" x="-15%" y="-15%" width="130%" height="140%">
            <feDropShadow dx="0" dy="20" stdDeviation="24" floodColor="#1E1B4B" floodOpacity="0.12" />
          </filter>
        </defs>
        <g filter="url(#hptLightCard)">
          <rect x="35" y="28" width="580" height="304" rx="34" fill="#FFFFFF" stroke="#DCDDE6" strokeWidth="2.5" />

          {/* $0.00 Fare Meter Badge */}
          <rect x="68" y="56" width="196" height="58" rx="16" fill={INDIGO} />
          <text x="166" y="95" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="30" fontWeight="900" letterSpacing="1">
            $0.00 FARE
          </text>

          {/* Top pill */}
          <rect x="430" y="64" width="152" height="42" rx="21" fill="#EEF2FF" stroke={INDIGO} strokeWidth="2" />
          <text x="506" y="92" textAnchor="middle" fill={INDIGO} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="800" letterSpacing="1.4">
            FREE RIDE
          </text>

          {/* Sleek Minimal Taxi */}
          <g transform="translate(155, 162)">
            {/* Roof sign */}
            <rect x="128" y="-16" width="84" height="24" rx="6" fill={INDIGO} />
            <text x="170" y="2" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="14" fontWeight="900" letterSpacing="2">
              TAXI
            </text>
            {/* Body */}
            <path d="M22 52 L66 10 H248 L296 52 H338 C350 52 358 60 358 72 V102 H0 V72 C0 60 10 52 22 52 Z" fill="#18181B" />
            {/* Windows */}
            <path d="M76 20 H156 V50 H48 Z" fill="#C7D2FE" />
            <path d="M172 20 H240 L276 50 H172 Z" fill="#C7D2FE" />
            {/* Wheels */}
            {[82, 272].map((cx, idx) => (
              <g key={idx} transform={`translate(${cx}, 104) rotate(${wheelRot})`}>
                <circle r="28" fill="#111114" stroke="#52525B" strokeWidth="6" />
                <line x1="-14" y1="0" x2="14" y2="0" stroke={INDIGO_BRIGHT} strokeWidth="4" strokeLinecap="round" />
              </g>
            ))}
          </g>

          {/* Road line */}
          <line x1="72" y1="296" x2="578" y2="296" stroke="#E4E4EE" strokeWidth="6" strokeLinecap="round" strokeDasharray="24 18" />
        </g>
      </svg>
    </div>
  );
};

/** S3: Dark Gas Meter draining to empty with Crimson Warning */
export const BurnsGasHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 14], [0.94, 1], { extrapolateRight: "clamp", easing: easeOutQuint });
  const needle = interpolate(frame, [10, 130], [-58, 62], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutCubic });
  const fuelLevel = interpolate(frame, [10, 130], [0.88, 0.14], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${enter})` }}>
      <svg width="620" height="360" viewBox="0 0 620 360" style={{ overflow: "visible" }}>
        <rect x="46" y="28" width="528" height="304" rx="34" fill="#111118" stroke="#2D2D42" strokeWidth="3" />

        {/* Arc Gauge */}
        <g transform="translate(310, 224)">
          <path d="M-155 0 A155 155 0 0 1 155 0" fill="none" stroke="#232334" strokeWidth="26" strokeLinecap="round" />
          <path d="M-155 0 A155 155 0 0 1 -75 -135" fill="none" stroke={CRIMSON} strokeWidth="26" strokeLinecap="round" />
          <path d="M-65 -140 A155 155 0 0 1 155 0" fill="none" stroke={INDIGO_BRIGHT} strokeWidth="26" strokeLinecap="round" strokeOpacity="0.35" />

          {/* Needle */}
          <g transform={`rotate(${-needle})`}>
            <line x1="0" y1="0" x2="0" y2="-130" stroke={fuelLevel < 0.3 ? CRIMSON : "#FFFFFF"} strokeWidth="9" strokeLinecap="round" />
          </g>
          <circle cx="0" cy="0" r="18" fill={fuelLevel < 0.3 ? CRIMSON : INDIGO_BRIGHT} />
          <text x="-155" y="42" textAnchor="middle" fill={CRIMSON} fontFamily="Inter, sans-serif" fontSize="28" fontWeight="900">E</text>
          <text x="155" y="42" textAnchor="middle" fill="#A1A1AA" fontFamily="Inter, sans-serif" fontSize="28" fontWeight="900">F</text>
        </g>

        {/* Unpaid Gas Bill Pill */}
        <rect x="200" y="264" width="220" height="44" rx="22" fill="#2A1215" stroke={CRIMSON} strokeWidth="2" />
        <text x="310" y="293" textAnchor="middle" fill="#FCA5A5" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="800" letterSpacing="1.6">
          GAS STILL COSTS $
        </text>
      </svg>
    </div>
  );
};

/** S4: Indigo Accent Taxi Back-Window Leak — Trip Lists flying out back */
export const BackWindowHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 14], [0.94, 1], { extrapolateRight: "clamp", easing: easeOutQuint });
  const floatY = Math.sin(frame / 18) * 5;

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", transform: `translateY(${floatY}px) scale(${enter})` }}>
      <svg width="680" height="360" viewBox="0 0 680 360" style={{ overflow: "visible" }}>
        {/* Left Taxi Window Frame */}
        <rect x="44" y="48" width="260" height="248" rx="30" fill="#1E1B4B" stroke="#FFFFFF" strokeWidth="4" />
        <rect x="70" y="76" width="208" height="140" rx="18" fill="#312E81" stroke={INDIGO_SOFT} strokeWidth="2.5" />
        <text x="174" y="138" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900" letterSpacing="1.2">
          BACK
        </text>
        <text x="174" y="168" textAnchor="middle" fill={INDIGO_SOFT} fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900" letterSpacing="1.2">
          WINDOW
        </text>
        <text x="174" y="264" textAnchor="middle" fill={INDIGO_SOFT} fontFamily="Inter, sans-serif" fontSize="18" fontWeight="700" letterSpacing="1.5">
          FRONT DOOR: $0
        </text>

        {/* Flying Trip List Cards leaking out */}
        {[0, 1, 2].map((i) => {
          const p = ((frame * 0.018 + i * 0.33) % 1);
          const x = 270 + p * 280;
          const y = 100 + i * 52 - Math.sin(p * Math.PI) * 18;
          const rot = -8 + p * 16;
          return (
            <g key={i} opacity={1 - p * 0.2} transform={`translate(${x}, ${y}) rotate(${rot})`}>
              <rect x="0" y="0" width="136" height="44" rx="12" fill="#FFFFFF" />
              <circle cx="20" cy="22" r="7" fill={CRIMSON} />
              <rect x="36" y="15" width="76" height="6" rx="3" fill={INDIGO} />
              <rect x="36" y="26" width="52" height="5" rx="2.5" fill="#94A3B8" />
            </g>
          );
        })}

        {/* Buyer Tag on Right */}
        <g transform="translate(556, 174)">
          <rect x="-66" y="-56" width="132" height="112" rx="24" fill="#FFFFFF" />
          <text x="0" y="-12" textAnchor="middle" fill={INDIGO} fontFamily="Inter, sans-serif" fontSize="42" fontWeight="900">
            $$$
          </text>
          <text x="0" y="24" textAnchor="middle" fill={CRIMSON} fontFamily="Inter, sans-serif" fontSize="19" fontWeight="900" letterSpacing="1.4">
            SOLD
          </text>
        </g>
      </svg>
    </div>
  );
};

/** S5: Light Studio Server Rack + Monthly Cost Meter ($5-$12/mo) */
export const ServerBillsHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 14], [0.94, 1], { extrapolateRight: "clamp", easing: easeOutQuint });
  const cost = interpolate(frame, [30, 220], [5, 12], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }).toFixed(0);
  const pulse = (i: number) => 0.45 + 0.55 * Math.abs(Math.sin(frame / 10 + i * 1.1));

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${enter})` }}>
      <svg width="640" height="360" viewBox="0 0 640 360" style={{ overflow: "visible" }}>
        <rect x="44" y="28" width="552" height="304" rx="34" fill="#FFFFFF" stroke="#DCDDE6" strokeWidth="2.5" />

        {/* 3 Stacked Server Blades */}
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(82, ${66 + i * 76})`}>
            <rect width="276" height="58" rx="14" fill="#18181B" />
            <circle cx="30" cy="29" r="7" fill={INDIGO_BRIGHT} opacity={pulse(i)} />
            <circle cx="54" cy="29" r="7" fill={MINT} opacity={pulse(i + 2)} />
            <rect x="86" y="22" width="160" height="14" rx="7" fill="#2E2E3A" />
          </g>
        ))}

        {/* Monthly Bill Card */}
        <g transform="translate(392, 66)">
          <rect width="168" height="210" rx="22" fill="#EEF2FF" stroke={INDIGO} strokeWidth="2.5" />
          <text x="84" y="42" textAnchor="middle" fill={INDIGO} fontFamily="Inter, sans-serif" fontSize="18" fontWeight="800" letterSpacing="1.5">
            MONTHLY BILL
          </text>
          <text x="84" y="112" textAnchor="middle" fill={INDIGO} fontFamily="Inter, sans-serif" fontSize="54" fontWeight="900">
            ${cost}
          </text>
          <text x="84" y="142" textAnchor="middle" fill="#52525B" fontFamily="Inter, sans-serif" fontSize="18" fontWeight="700">
            per user / mo
          </text>
          <rect x="24" y="162" width="120" height="28" rx="14" fill={INDIGO} />
          <text x="84" y="181" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="14" fontWeight="800" letterSpacing="1.2">
            REAL COST
          </text>
        </g>
      </svg>
    </div>
  );
};

/** S6: Dark Magnifying Spy Lens exposing red tracker dots */
export const HiddenTrackersHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 14], [0.94, 1], { extrapolateRight: "clamp", easing: easeOutQuint });
  const scanX = Math.sin(frame / 22) * 34;

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${enter})` }}>
      <svg width="620" height="360" viewBox="0 0 620 360" style={{ overflow: "visible" }}>
        <rect x="64" y="42" width="492" height="276" rx="34" fill="#12121A" stroke="#2D2D42" strokeWidth="3" />
        {/* App code lines */}
        {[0, 1, 2, 3, 4].map((row) => (
          <rect key={row} x="112" y={88 + row * 40} width={row % 2 === 0 ? 300 : 220} height="12" rx="6" fill="#232334" />
        ))}
        {/* Hidden tracker nodes pulsing crimson */}
        {[[220, 134], [324, 174], [268, 214], [362, 118]].map(([cx, cy], idx) => (
          <circle key={idx} cx={cx} cy={cy} r={10 + Math.sin(frame / 6 + idx) * 2.5} fill={CRIMSON} />
        ))}

        {/* Magnifying Lens */}
        <g transform={`translate(${310 + scanX}, 178)`}>
          <circle r="92" fill="#D32F2F" fillOpacity="0.14" stroke={INDIGO_BRIGHT} strokeWidth="7" />
          <line x1="65" y1="65" x2="128" y2="128" stroke={INDIGO_BRIGHT} strokeWidth="14" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
};

/** S7: Accent Indigo 10-Shield Grid — 7 of 10 glow crimson */
export const SevenOfTenHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 14], [0.94, 1], { extrapolateRight: "clamp", easing: easeOutQuint });

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${enter})` }}>
      <svg width="680" height="360" viewBox="0 0 680 360" style={{ overflow: "visible" }}>
        {Array.from({ length: 10 }).map((_, i) => {
          const col = i % 5;
          const row = Math.floor(i / 5);
          const x = 90 + col * 112;
          const y = 76 + row * 124;
          const isBad = i < 7;
          const revealFrame = 18 + i * 11;
          const hit = isBad && frame >= revealFrame;
          const pop = hit ? interpolate(frame, [revealFrame, revealFrame + 10], [1.14, 1], { extrapolateRight: "clamp", easing: easeOutQuint }) : 1;
          return (
            <g key={i} transform={`translate(${x}, ${y}) scale(${pop})`}>
              <path
                d="M0 -42 L38 -26 V12 C38 36 20 52 0 60 C-20 52 -38 36 -38 12 V-26 Z"
                fill={hit ? CRIMSON : "#1E1B4B"}
                stroke={hit ? "#FCA5A5" : INDIGO_SOFT}
                strokeWidth="3"
              />
              {hit ? (
                <g>
                  <line x1="-12" y1="-2" x2="12" y2="22" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
                  <line x1="12" y1="-2" x2="-12" y2="22" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
                </g>
              ) : (
                <path d="M-12 10 L-3 20 L14 -2" fill="none" stroke={MINT} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
              )}
            </g>
          );
        })}
        <text x="340" y="330" textAnchor="middle" fill={INDIGO_SOFT} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="800" letterSpacing="2">
          7 OF 10 CARRY TRACKERS
        </text>
      </svg>
    </div>
  );
};

/** S8: Light Studio Data Arrow Funnel to $ AD BUYERS */
export const AdBuyersHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 14], [0.94, 1], { extrapolateRight: "clamp", easing: easeOutQuint });

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${enter})` }}>
      <svg width="660" height="360" viewBox="0 0 660 360" style={{ overflow: "visible" }}>
        <rect x="34" y="36" width="592" height="288" rx="34" fill="#FFFFFF" stroke="#DCDDE6" strokeWidth="2.5" />

        {/* Left: Phone Log */}
        <rect x="74" y="76" width="166" height="208" rx="22" fill="#18181B" />
        <text x="157" y="114" textAnchor="middle" fill={INDIGO_BRIGHT} fontFamily="Inter, sans-serif" fontSize="16" fontWeight="800" letterSpacing="1.4">
          YOUR LOG
        </text>
        {[0, 1, 2, 3].map((r) => (
          <rect key={r} x="98" y={136 + r * 30} width="118" height="14" rx="7" fill="#323244" />
        ))}

        {/* Moving red data pills */}
        {[0, 1, 2].map((i) => {
          const p = ((frame * 0.025 + i * 0.33) % 1);
          const cx = 250 + p * 155;
          const cy = 180 + (i - 1) * 38;
          return <circle key={i} cx={cx} cy={cy} r="10" fill={CRIMSON} />;
        })}

        {/* Right: AD BUYERS Tag */}
        <g transform="translate(422, 108)">
          <rect width="168" height="144" rx="26" fill={CRIMSON} />
          <text x="84" y="64" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="42" fontWeight="900">
            $
          </text>
          <text x="84" y="102" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900" letterSpacing="1.4">
            AD BUYERS
          </text>
        </g>
      </svg>
    </div>
  );
};

/** S9: Dark Bandwidth Split Tunnel sharing phone speed */
export const ShareSpeedHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 14], [0.94, 1], { extrapolateRight: "clamp", easing: easeOutQuint });
  const dash = -(frame * 3.5);

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${enter})` }}>
      <svg width="660" height="360" viewBox="0 0 660 360" style={{ overflow: "visible" }}>
        <rect x="40" y="34" width="580" height="292" rx="34" fill="#12121A" stroke="#2D2D42" strokeWidth="3" />

        {/* Your Phone */}
        <rect x="82" y="108" width="110" height="148" rx="20" fill={INDIGO} stroke={INDIGO_BRIGHT} strokeWidth="3" />
        <text x="137" y="186" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="18" fontWeight="900">
          YOU
        </text>

        {/* Split Tunnel Pipes */}
        <path d="M192 182 H320 L460 112" fill="none" stroke={INDIGO_BRIGHT} strokeWidth="10" strokeDasharray="16 14" strokeDashoffset={dash} strokeLinecap="round" />
        <path d="M320 182 L460 250" fill="none" stroke={CRIMSON} strokeWidth="10" strokeDasharray="16 14" strokeDashoffset={dash} strokeLinecap="round" />

        {/* Nodes */}
        <circle cx="486" cy="112" r="34" fill="#1E1B4B" stroke={INDIGO_BRIGHT} strokeWidth="3" />
        <text x="486" y="118" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="15" fontWeight="800">WEB</text>

        <circle cx="486" cy="250" r="34" fill="#2A1215" stroke={CRIMSON} strokeWidth="3" />
        <text x="486" y="256" textAnchor="middle" fill="#FCA5A5" fontFamily="Inter, sans-serif" fontSize="13" fontWeight="900">STRANGER</text>
      </svg>
    </div>
  );
};

/** S10: Light Studio 3-Icon Clean Checklist (HTTPS, Private DNS, Permissions) */
export const OneTapFixHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 14], [0.94, 1], { extrapolateRight: "clamp", easing: easeOutQuint });
  const items = [
    { label: "HTTPS LOCKED", sub: "built into browsers", onAt: 20, color: COLORS.lightMint },
    { label: "PRIVATE DNS", sub: "1-tap phone setting", onAt: 340, color: INDIGO },
    { label: "PERMISSIONS", sub: "block contacts & SMS", onAt: 450, color: COLORS.lightMint },
  ];

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${enter})` }}>
      <svg width="640" height="360" viewBox="0 0 640 360" style={{ overflow: "visible" }}>
        <rect x="44" y="26" width="552" height="308" rx="34" fill="#FFFFFF" stroke="#DCDDE6" strokeWidth="2.5" />
        {items.map((item, idx) => {
          const y = 62 + idx * 84;
          const active = frame >= item.onAt;
          const toggleX = interpolate(frame, [item.onAt, item.onAt + 14], [0, 26], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutQuint });
          return (
            <g key={item.label} transform={`translate(76, ${y})`}>
              <rect width="488" height="68" rx="18" fill={active ? "#F4F6FF" : "#F5F5F7"} stroke={active ? item.color : "#E2E2E8"} strokeWidth="2.5" />
              {/* Check circle */}
              <circle cx="38" cy="34" r="17" fill={active ? item.color : "#D4D4D8"} />
              <path d="M30 34 L36 40 L47 28" fill="none" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
              <text x="72" y="31" fill="#18181B" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900" letterSpacing="0.8">
                {item.label}
              </text>
              <text x="72" y="53" fill="#64748B" fontFamily="Inter, sans-serif" fontSize="15" fontWeight="600">
                {item.sub}
              </text>
              {/* Toggle pill */}
              <rect x="404" y="19" width="60" height="30" rx="15" fill={active ? item.color : "#CBD5E1"} />
              <circle cx={419 + toggleX} cy="34" r="11" fill="#FFFFFF" />
            </g>
          );
        })}
      </svg>
    </div>
  );
};

/** S11: Dark Indigo Glow Shield + 3-Icon Bill Check Card */
export const CheckTheBillHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 14], [0.94, 1], { extrapolateRight: "clamp", easing: easeOutQuint });
  const glow = 0.25 + 0.1 * Math.sin(frame / 14);

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${enter})` }}>
      <svg width="640" height="360" viewBox="0 0 640 360" style={{ overflow: "visible" }}>
        {/* Soft Indigo Ambient Halo */}
        <circle cx="320" cy="180" r="145" fill={INDIGO} fillOpacity={glow} />

        {/* Shield Emblem */}
        <path
          d="M320 42 L416 78 V158 C416 232 374 282 320 306 C266 282 224 232 224 158 V78 Z"
          fill={INDIGO}
          stroke={INDIGO_BRIGHT}
          strokeWidth="5"
        />
        <text x="320" y="152" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900" letterSpacing="2">
          CHECK
        </text>
        <text x="320" y="186" textAnchor="middle" fill={INDIGO_SOFT} fontFamily="Inter, sans-serif" fontSize="26" fontWeight="900" letterSpacing="1.6">
          THE BILL
        </text>
        <path d="M292 224 L312 244 L350 206" fill="none" stroke={MINT} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />

        {/* 3 Flanking Micro Pills */}
        {[
          { x: 96, y: 120, txt: "ADS?" },
          { x: 96, y: 210, txt: "DATA?" },
          { x: 544, y: 165, txt: "AUDIT ✓" },
        ].map((p) => (
          <g key={p.txt} transform={`translate(${p.x}, ${p.y})`}>
            <rect x="-56" y="-24" width="112" height="48" rx="24" fill="#141422" stroke={INDIGO_BRIGHT} strokeWidth="2.5" />
            <text x="0" y="7" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="17" fontWeight="800" letterSpacing="1.2">
              {p.txt}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
};
