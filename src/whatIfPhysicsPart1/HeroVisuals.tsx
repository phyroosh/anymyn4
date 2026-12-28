import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { COLORS } from "../kit/scene/types";
import { VIOLET_DEEP, VIOLET_GLOW, VIOLET_LIGHT } from "./constants";

const BOX_STYLE: React.CSSProperties = {
  width: 900,
  height: 480,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  overflow: "visible",
};

/**
 * 1. HookGlobeHero (dark) — Spinning Earth with glowing #A78BFA equator vector
 *    and 1,037 MPH badge. Visible from localFrame = 0.
 */
export const HookGlobeHero: React.FC = () => {
  const frame = useCurrentFrame();
  const spinOffset = (frame * 1.8) % 140;
  const pulse = 1 + Math.sin(frame * 0.08) * 0.04;
  const arrowPush = interpolate(frame, [0, 320, 372], [0, 12, 34], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const pauseFlash = interpolate(frame, [180, 210, 260, 290], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div style={BOX_STYLE}>
      <svg width="860" height="460" viewBox="0 0 860 460" fill="none">
        <defs>
          <radialGradient id="earthGlow1" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor={VIOLET_DEEP} stopOpacity="0.55" />
            <stop offset="65%" stopColor={VIOLET_DEEP} stopOpacity="0.12" />
            <stop offset="100%" stopColor="#080808" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="globeGrad1" cx="38%" cy="32%" r="68%">
            <stop offset="0%" stopColor="#7C3AED" />
            <stop offset="52%" stopColor="#3B0764" />
            <stop offset="100%" stopColor="#120524" />
          </radialGradient>
          <clipPath id="globeClip1">
            <circle cx="430" cy="230" r="145" />
          </clipPath>
        </defs>

        {/* Ambient violet halo */}
        <circle cx="430" cy="230" r={195 * pulse} fill="url(#earthGlow1)" />

        {/* Orbital dashed ring */}
        <ellipse
          cx="430"
          cy="230"
          rx="235"
          ry="66"
          stroke={VIOLET_LIGHT}
          strokeOpacity="0.28"
          strokeWidth="2.5"
          strokeDasharray="10 10"
          transform="rotate(-8 430 230)"
        />

        {/* Earth body */}
        <circle cx="430" cy="230" r="145" fill="url(#globeGrad1)" stroke={VIOLET_GLOW} strokeWidth="3.5" />

        {/* Spinning longitude meridians */}
        <g clipPath="url(#globeClip1)" opacity="0.45">
          {[-140, -70, 0, 70, 140].map((offset, i) => {
            const x = 430 + offset + (spinOffset - 70) * 0.65;
            return (
              <ellipse
                key={i}
                cx={x}
                cy="230"
                rx="46"
                ry="145"
                stroke={VIOLET_LIGHT}
                strokeWidth="2"
                fill="none"
              />
            );
          })}
          {/* Stylized continent silhouettes */}
          <path
            d={`M ${345 + spinOffset * 0.4} 170 q 35 -18 65 8 q 28 24 -8 48 q -36 10 -57 -22 z`}
            fill="#A78BFA"
            fillOpacity="0.32"
          />
          <path
            d={`M ${435 + spinOffset * 0.4 - 60} 255 q 42 -14 58 20 q 10 38 -32 45 q -35 -10 -26 -65 z`}
            fill="#A78BFA"
            fillOpacity="0.28"
          />
        </g>

        {/* Equator band */}
        <path
          d="M 285 230 Q 430 278 575 230"
          stroke={VIOLET_GLOW}
          strokeWidth="5"
          strokeLinecap="round"
        />

        {/* East velocity vector */}
        <g transform={`translate(${arrowPush}, 0)`}>
          <line
            x1="545"
            y1="230"
            x2="725"
            y2="230"
            stroke="#38E1E5"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <polygon points="720,202 778,230 720,258" fill="#38E1E5" />
        </g>

        {/* Speed badge */}
        <g transform="translate(592, 138)">
          <rect width="194" height="58" rx="14" fill="#1E1038" stroke={VIOLET_GLOW} strokeWidth="2.5" />
          <text
            x="97"
            y="38"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="Inter, sans-serif"
            fontWeight="800"
            fontSize="28"
            letterSpacing="0.04em"
          >
            1,037 MPH
          </text>
        </g>

        {/* Pause indicator badge */}
        <g opacity={pauseFlash} transform="translate(388, 38)">
          <rect width="84" height="44" rx="10" fill={COLORS.darkCrimson} />
          <rect x="27" y="12" width="10" height="20" rx="2" fill="#FFFFFF" />
          <rect x="47" y="12" width="10" height="20" rx="2" fill="#FFFFFF" />
        </g>

        {/* Axis line */}
        <line x1="430" y1="58" x2="430" y2="85" stroke={VIOLET_LIGHT} strokeWidth="3.5" strokeLinecap="round" />
        <line x1="430" y1="375" x2="430" y2="402" stroke={VIOLET_LIGHT} strokeWidth="3.5" strokeLinecap="round" />
        <text
          x="148"
          y="238"
          fill={VIOLET_LIGHT}
          fontFamily="Inter, sans-serif"
          fontWeight="700"
          fontSize="24"
          letterSpacing="0.14em"
        >
          EAST →
        </text>
      </svg>
    </div>
  );
};

/**
 * 2. SmoothBusHero (light) — Highway bus gliding smoothly with calm passenger.
 */
export const SmoothBusHero: React.FC = () => {
  const frame = useCurrentFrame();
  const roadDash = (frame * 14) % 90;
  const bob = Math.sin(frame * 0.14) * 3.5;

  return (
    <div style={BOX_STYLE}>
      <svg width="860" height="460" viewBox="0 0 860 460" fill="none">
        {/* Soft studio floor shadow */}
        <ellipse cx="430" cy="368" rx="295" ry="22" fill="#191919" opacity="0.12" />

        {/* Highway */}
        <rect x="55" y="346" width="750" height="16" rx="8" fill="#191919" />
        <g transform={`translate(${-roadDash}, 0)`}>
          {Array.from({ length: 10 }).map((_, i) => (
            <rect key={i} x={90 + i * 90} y="352" width="44" height="4" rx="2" fill="#EBEBEB" />
          ))}
        </g>

        {/* Speed breeze lines */}
        {[120, 175, 240].map((y, idx) => (
          <line
            key={y}
            x1={75 + ((frame * 7 + idx * 45) % 80)}
            y1={y}
            x2={145 + ((frame * 7 + idx * 45) % 80)}
            y2={y}
            stroke={VIOLET_DEEP}
            strokeOpacity="0.32"
            strokeWidth="4"
            strokeLinecap="round"
          />
        ))}

        {/* Bus body */}
        <g transform={`translate(0, ${bob})`}>
          <rect x="180" y="138" width="500" height="186" rx="34" fill={VIOLET_DEEP} />
          <rect x="180" y="252" width="500" height="22" fill={VIOLET_GLOW} opacity="0.55" />

          {/* Windows */}
          {[215, 315, 415, 515].map((x) => (
            <rect key={x} x={x} y="168" width="80" height="68" rx="12" fill="#EDE9FE" />
          ))}

          {/* Calm passenger inside window 2 */}
          <circle cx="355" cy="196" r="14" fill="#191919" />
          <path d="M 337 236 C 337 216 373 216 373 236" fill="#191919" />

          {/* Front windshield */}
          <rect x="615" y="166" width="54" height="72" rx="10" fill="#38E1E5" fillOpacity="0.78" />
          {/* Headlight */}
          <rect x="668" y="282" width="16" height="18" rx="4" fill="#FFF0BD" />

          {/* Wheels */}
          <circle cx="290" cy="328" r="38" fill="#191919" />
          <circle cx="290" cy="328" r="16" fill="#EBEBEB" />
          <circle cx="570" cy="328" r="38" fill="#191919" />
          <circle cx="570" cy="328" r="16" fill="#EBEBEB" />
        </g>

        {/* Smooth label pill */}
        <rect x="330" y="62" width="200" height="46" rx="23" fill="#FFFFFF" stroke={VIOLET_DEEP} strokeWidth="2.5" />
        <text x="430" y="92" textAnchor="middle" fill={VIOLET_DEEP} fontFamily="Inter, sans-serif" fontWeight="800" fontSize="22" letterSpacing="0.08em">
          SMOOTH RIDE
        </text>
      </svg>
    </div>
  );
};

/**
 * 3. BusBrakesHero (dark) — Crimson brake slam + rider lunging forward!
 */
export const BusBrakesHero: React.FC = () => {
  const frame = useCurrentFrame();
  const slam = interpolate(frame, [40, 62, 95], [0, 1, 0.85], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const tilt = -4 * slam;
  const riderShift = 58 * slam;

  return (
    <div style={BOX_STYLE}>
      <svg width="860" height="460" viewBox="0 0 860 460" fill="none">
        {/* Road */}
        <rect x="55" y="352" width="750" height="14" rx="7" fill="#2A2A2A" />

        {/* Crimson skid marks */}
        <line x1="160" y1="358" x2={290 + slam * 20} y2="358" stroke={COLORS.darkCrimson} strokeWidth="10" strokeLinecap="round" opacity={0.45 + 0.55 * slam} />
        <line x1="420" y1="358" x2={550 + slam * 20} y2="358" stroke={COLORS.darkCrimson} strokeWidth="10" strokeLinecap="round" opacity={0.45 + 0.55 * slam} />

        {/* Bus jolting forward */}
        <g transform={`rotate(${tilt} 560 328)`}>
          <rect x="175" y="135" width="490" height="186" rx="34" fill="#1F1033" stroke={VIOLET_GLOW} strokeWidth="3.5" />
          {/* Brake lights blazing */}
          <rect x="165" y="255" width="18" height="44" rx="6" fill={COLORS.darkCrimson} />
          <circle cx="160" cy="276" r={28 + slam * 28} fill={COLORS.darkCrimson} opacity={0.22 + slam * 0.25} />

          {/* Windows */}
          {[215, 320, 425, 530].map((x) => (
            <rect key={x} x={x} y="166" width="84" height="68" rx="12" fill="#0B0614" stroke={VIOLET_LIGHT} strokeOpacity="0.35" strokeWidth="2" />
          ))}

          {/* Passenger lunging forward (inertia!) */}
          <g transform={`translate(${riderShift}, ${-6 * slam}) rotate(${26 * slam} 355 215)`}>
            <circle cx="355" cy="196" r="15" fill={COLORS.darkCrimson} />
            <path d="M 335 236 C 335 215 375 215 375 236" fill={COLORS.darkCrimson} />
          </g>

          {/* Wheels */}
          <circle cx="290" cy="328" r="38" fill="#080808" stroke={COLORS.darkCrimson} strokeWidth="5" />
          <circle cx="560" cy="328" r="38" fill="#080808" stroke={COLORS.darkCrimson} strokeWidth="5" />
        </g>

        {/* Forward inertia arrow */}
        <g transform={`translate(${slam * 35}, 0)`}>
          <line x1="650" y1="210" x2="758" y2="210" stroke={COLORS.darkCrimson} strokeWidth="11" strokeLinecap="round" />
          <polygon points="750,185 802,210 750,235" fill={COLORS.darkCrimson} />
        </g>

        {/* Spark lines */}
        {[0, 1, 2].map((i) => (
          <line
            key={i}
            x1={295}
            y1={352}
            x2={235 - i * 28}
            y2={326 - i * 16}
            stroke="#FFF0BD"
            strokeWidth="4"
            strokeLinecap="round"
            opacity={slam}
          />
        ))}

        {/* Badge */}
        <rect x="330" y="54" width="200" height="46" rx="23" fill={COLORS.darkCrimson} />
        <text x="430" y="84" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontWeight="800" fontSize="22" letterSpacing="0.08em">
          INERTIA!
        </text>
      </svg>
    </div>
  );
};

/**
 * 4. EarthBusHero (accent #5B21B6) — Earth wrapped in an orbital bus track.
 */
export const EarthBusHero: React.FC = () => {
  const frame = useCurrentFrame();
  const trackShift = (frame * 5) % 120;

  return (
    <div style={BOX_STYLE}>
      <svg width="860" height="460" viewBox="0 0 860 460" fill="none">
        {/* Soft inner glow on violet canvas */}
        <circle cx="430" cy="230" r="190" fill="#7C3AED" opacity="0.35" />
        {/* Earth sphere */}
        <circle cx="430" cy="230" r="138" fill="#2E1065" stroke="#FFFFFF" strokeWidth="4" />
        <path d="M 340 165 Q 395 140 445 178 Q 465 215 415 245 Q 360 250 340 165 Z" fill="#DDD6FE" opacity="0.28" />
        <path d="M 465 240 Q 520 230 538 282 Q 510 330 465 312 Q 445 278 465 240 Z" fill="#DDD6FE" opacity="0.25" />

        {/* Orbital highway loop around equator */}
        <ellipse
          cx="430"
          cy="230"
          rx="275"
          ry="74"
          stroke="#FFFFFF"
          strokeWidth="12"
          strokeOpacity="0.9"
          fill="none"
          transform="rotate(-6 430 230)"
        />
        <ellipse
          cx="430"
          cy="230"
          rx="275"
          ry="74"
          stroke={VIOLET_DEEP}
          strokeWidth="4"
          strokeDasharray="18 22"
          strokeDashoffset={-trackShift}
          fill="none"
          transform="rotate(-6 430 230)"
        />

        {/* Mini bus cruising east along equator track */}
        <g transform={`translate(${430 + Math.cos(frame * 0.05) * 235}, ${222 + Math.sin(frame * 0.05) * 58})`}>
          <rect x="-42" y="-20" width="84" height="36" rx="10" fill="#38E1E5" stroke="#FFFFFF" strokeWidth="3" />
          <rect x="-30" y="-12" width="16" height="12" rx="3" fill="#2E1065" />
          <rect x="-8" y="-12" width="16" height="12" rx="3" fill="#2E1065" />
          <rect x="14" y="-12" width="16" height="12" rx="3" fill="#2E1065" />
        </g>

        {/* Speed readout */}
        <text x="430" y="68" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontWeight="800" fontSize="28" letterSpacing="0.12em">
          EQUATOR: 1,037 MPH →
        </text>
      </svg>
    </div>
  );
};

/**
 * 5. RockStopsHero (dark) — Locked solid Earth vs air & oceans ripping east.
 */
export const RockStopsHero: React.FC = () => {
  const frame = useCurrentFrame();
  const stream = (frame * 12) % 160;
  const lockPulse = 1 + Math.sin(frame * 0.12) * 0.04;

  return (
    <div style={BOX_STYLE}>
      <svg width="860" height="460" viewBox="0 0 860 460" fill="none">
        {/* Solid bedrock slab (stopped) */}
        <rect x="100" y="295" width="660" height="105" rx="22" fill="#1F1033" stroke={COLORS.darkCrimson} strokeWidth="4" />
        <text x="454" y="360" textAnchor="middle" fill={COLORS.darkCrimson} fontFamily="Inter, sans-serif" fontWeight="900" fontSize="32" letterSpacing="0.10em">
          BEDROCK: 0 MPH (STOPPED)
        </text>

        {/* Lock badge */}
        <g transform={`translate(130, 326) scale(${lockPulse})`}>
          <rect x="0" y="14" width="32" height="26" rx="6" fill={COLORS.darkCrimson} />
          <path d="M 6 14 V 8 A 10 10 0 0 1 26 8 V 14" stroke={COLORS.darkCrimson} strokeWidth="5" fill="none" />
        </g>

        {/* Ocean wave layer flying east */}
        <g opacity="0.92">
          <path
            d={`M ${60 + stream * 0.3} 238 Q 160 198 260 238 T 460 238 T 660 238 T 820 238`}
            stroke="#38E1E5"
            strokeWidth="12"
            strokeLinecap="round"
            fill="none"
          />
          <text x="150" y="198" fill="#38E1E5" fontFamily="Inter, sans-serif" fontWeight="800" fontSize="22" letterSpacing="0.08em">
            OCEANS →
          </text>
        </g>

        {/* Air stream arrows ripping east */}
        {[95, 145].map((y, idx) => {
          const dx = ((frame * 11 + idx * 70) % 140) - 40;
          return (
            <g key={y} transform={`translate(${dx}, 0)`}>
              <line x1="160" y1={y} x2="650" y2={y} stroke={VIOLET_GLOW} strokeWidth="10" strokeLinecap="round" />
              <polygon points={`640,${y - 18} 695,${y} 640,${y + 18}`} fill={VIOLET_GLOW} />
            </g>
          );
        })}
        <text x="150" y="72" fill={VIOLET_LIGHT} fontFamily="Inter, sans-serif" fontWeight="800" fontSize="22" letterSpacing="0.08em">
          AIR: 1,037 MPH →
        </text>
      </svg>
    </div>
  );
};

/**
 * 6. JetRaceHero (light) — Live speed bar race: Commercial Jet (575 MPH) vs Earth (1,037 MPH).
 */
export const JetRaceHero: React.FC = () => {
  const frame = useCurrentFrame();
  const fillP = interpolate(frame, [0, 75], [0.22, 1], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const jetW = 355 * fillP; // 575 / 1037 ratio
  const earthW = 640 * fillP;

  return (
    <div style={BOX_STYLE}>
      <svg width="860" height="460" viewBox="0 0 860 460" fill="none">
        {/* Card base */}
        <rect x="70" y="64" width="720" height="332" rx="28" fill="#FFFFFF" stroke="#D4D4D4" strokeWidth="2.5" />

        {/* Row 1: Commercial Jet */}
        <text x="115" y="138" fill="#525252" fontFamily="Inter, sans-serif" fontWeight="800" fontSize="24" letterSpacing="0.08em">
          COMMERCIAL JET
        </text>
        <rect x="115" y="158" width="635" height="58" rx="14" fill="#F0F0F0" />
        <rect x="115" y="158" width={jetW} height="58" rx="14" fill="#71717A" />
        <text x={115 + jetW + 18} y="196" fill="#191919" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="28">
          575 MPH
        </text>

        {/* Row 2: Earth's Equator */}
        <text x="115" y="274" fill={VIOLET_DEEP} fontFamily="Inter, sans-serif" fontWeight="800" fontSize="24" letterSpacing="0.08em">
          EARTH EQUATOR
        </text>
        <rect x="115" y="294" width="635" height="64" rx="14" fill="#EDE9FE" />
        <rect x="115" y="294" width={earthW} height="64" rx="14" fill={VIOLET_DEEP} />
        <text x={Math.min(115 + earthW - 18, 725)} y="336" textAnchor="end" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="30">
          1,037 MPH (1.8×)
        </text>
      </svg>
    </div>
  );
};

/**
 * 7. FiveFieldsHero (accent #5B21B6) — 5 US football fields swept in 1 second!
 */
export const FiveFieldsHero: React.FC = () => {
  const frame = useCurrentFrame();
  const sweep = interpolate(frame, [0, 120], [0.18, 1], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const activeFields = sweep * 5;

  return (
    <div style={BOX_STYLE}>
      <svg width="860" height="460" viewBox="0 0 860 460" fill="none">
        <text x="430" y="96" textAnchor="middle" fill="#DDD6FE" fontFamily="Inter, sans-serif" fontWeight="800" fontSize="26" letterSpacing="0.14em">
          DISTANCE IN 1.0 SECOND
        </text>

        {/* 5 Football fields */}
        {[0, 1, 2, 3, 4].map((i) => {
          const x = 66 + i * 148;
          const lit = activeFields > i;
          return (
            <g key={i}>
              <rect
                x={x}
                y="150"
                width="136"
                height="168"
                rx="14"
                fill={lit ? "#22A06B" : "#2E1065"}
                stroke="#FFFFFF"
                strokeWidth="3.5"
                opacity={lit ? 1 : 0.45}
              />
              {/* Yard lines */}
              {[34, 68, 102].map((dy) => (
                <line key={dy} x1={x + dy} y1="154" x2={x + dy} y2="314" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="2" />
              ))}
              {/* End zone bars */}
              <rect x={x + 6} y="156" width="14" height="156" rx="4" fill="#FFFFFF" fillOpacity="0.28" />
              <rect x={x + 116} y="156" width="14" height="156" rx="4" fill="#FFFFFF" fillOpacity="0.28" />
              <text x={x + 68} y="246" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="34">
                {i + 1}
              </text>
            </g>
          );
        })}

        {/* Bottom total beam */}
        <line x1="66" y1="366" x2={66 + 728 * sweep} y2="366" stroke="#38E1E5" strokeWidth="10" strokeLinecap="round" />
        <text x="430" y="418" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="30" letterSpacing="0.08em">
          1,526 FEET ≈ 5 FOOTBALL FIELDS
        </text>
      </svg>
    </div>
  );
};

/**
 * 8. MonsterWindHero (dark) — Supersonic Mach 1.36 wind streaks blasting east.
 */
export const MonsterWindHero: React.FC = () => {
  const frame = useCurrentFrame();
  const lines = [85, 138, 196, 254, 312, 368];

  return (
    <div style={BOX_STYLE}>
      <svg width="860" height="460" viewBox="0 0 860 460" fill="none">
        {lines.map((y, idx) => {
          const speed = 18 + (idx % 3) * 8;
          const x = ((frame * speed + idx * 130) % 960) - 180;
          const color = idx % 2 === 0 ? VIOLET_GLOW : "#38E1E5";
          return (
            <line
              key={y}
              x1={x}
              y1={y}
              x2={x + 260 + (idx % 2) * 80}
              y2={y}
              stroke={color}
              strokeWidth={idx % 3 === 0 ? 12 : 7}
              strokeLinecap="round"
              opacity={0.75}
            />
          );
        })}

        {/* Central Mach shock cone */}
        <g transform="translate(430, 230)">
          <path d="M 120 0 L -150 -128 M 120 0 L -150 128" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" opacity="0.88" />
          <circle cx="120" cy="0" r="24" fill={COLORS.darkCrimson} />
          <rect x="-108" y="-34" width="216" height="68" rx="16" fill="#180A2E" stroke={VIOLET_GLOW} strokeWidth="3.5" />
          <text x="0" y="11" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="34" letterSpacing="0.08em">
            MACH 1.36
          </text>
        </g>
      </svg>
    </div>
  );
};

/**
 * 9. PolesTwistHero (light) — Equator (1,037 MPH) vs North/South Poles (0 MPH).
 */
export const PolesTwistHero: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 1 + Math.sin(frame * 0.09) * 0.05;

  return (
    <div style={BOX_STYLE}>
      <svg width="860" height="460" viewBox="0 0 860 460" fill="none">
        {/* Globe */}
        <circle cx="430" cy="230" r="158" fill="#1F1033" stroke={VIOLET_DEEP} strokeWidth="5" />
        {/* Equator storm band */}
        <rect x="272" y="206" width="316" height="48" rx="24" fill={COLORS.darkCrimson} opacity="0.92" />
        <text x="430" y="239" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="24" letterSpacing="0.06em">
          EQUATOR: 1,037 MPH
        </text>

        {/* North Pole calm marker */}
        <circle cx="430" cy="74" r={22 * pulse} fill={COLORS.lightMint} stroke="#FFFFFF" strokeWidth="4" />
        <line x1="452" y1="74" x2="600" y2="74" stroke={COLORS.lightMint} strokeWidth="4" />
        <rect x="600" y="48" width="186" height="52" rx="14" fill={COLORS.lightMint} />
        <text x="693" y="83" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="24">
          POLE: 0 MPH
        </text>

        {/* South Pole calm marker */}
        <circle cx="430" cy="386" r={22 * pulse} fill={COLORS.lightMint} stroke="#FFFFFF" strokeWidth="4" />
        <line x1="408" y1="386" x2="260" y2="386" stroke={COLORS.lightMint} strokeWidth="4" />
        <rect x="74" y="360" width="186" height="52" rx="14" fill={COLORS.lightMint} />
        <text x="167" y="395" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="24">
          POLE: 0 MPH
        </text>
      </svg>
    </div>
  );
};

/**
 * 10. InertiaSealHero (dark) — Closing orbital inertia seal (#A78BFA + #38E1E5).
 */
export const InertiaSealHero: React.FC = () => {
  const frame = useCurrentFrame();
  const rot = frame * 0.45;
  const glow = 0.85 + Math.sin(frame * 0.06) * 0.15;

  return (
    <div style={BOX_STYLE}>
      <svg width="860" height="460" viewBox="0 0 860 460" fill="none">
        <defs>
          <radialGradient id="sealGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={VIOLET_GLOW} stopOpacity="0.45" />
            <stop offset="60%" stopColor="#38E1E5" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#080808" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="430" cy="230" r="210" fill="url(#sealGlow)" opacity={glow} />

        {/* Outer rotating ring */}
        <g transform={`rotate(${rot} 430 230)`}>
          <circle cx="430" cy="230" r="154" stroke="#38E1E5" strokeWidth="3.5" strokeDasharray="16 14" opacity="0.8" />
          <circle cx="584" cy="230" r="11" fill="#38E1E5" />
        </g>

        {/* Inner counter-rotating ring */}
        <g transform={`rotate(${-rot * 1.4} 430 230)`}>
          <circle cx="430" cy="230" r="112" stroke={VIOLET_GLOW} strokeWidth="5" strokeDasharray="28 18" />
          <circle cx="318" cy="230" r="9" fill={VIOLET_GLOW} />
        </g>

        {/* Core Earth disc */}
        <circle cx="430" cy="230" r="68" fill={VIOLET_DEEP} stroke="#FFFFFF" strokeWidth="4" />
        <text x="430" y="226" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="22" letterSpacing="0.08em">
          1,037
        </text>
        <text x="430" y="254" textAnchor="middle" fill={VIOLET_LIGHT} fontFamily="Inter, sans-serif" fontWeight="800" fontSize="18" letterSpacing="0.14em">
          MPH
        </text>
      </svg>
    </div>
  );
};
