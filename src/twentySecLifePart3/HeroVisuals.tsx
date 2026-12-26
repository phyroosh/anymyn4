import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { COLORS } from "../kit/scene/types";

const easeOutQuint = Easing.out(Easing.poly(5));
const easeOutCubic = Easing.out(Easing.cubic);
const easeInOutCubic = Easing.inOut(Easing.cubic);

/** Scene 1: Stylized glowing doorway swinging ajar on Dark Void (visible at frame 0) */
export const GiantDoorHookHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 18], [0.93, 1], {
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const floatY = Math.sin(frame / 22) * 6;
  const doorSwing = interpolate(frame, [0, 140, 260, 380], [0.16, 0.35, 0.14, 0.08], {
    extrapolateRight: "clamp",
    easing: easeInOutCubic,
  });
  const hugePop = interpolate(frame, [175, 200], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const doorWidth = 178 * (1 - doorSwing * 0.55);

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
      <svg width="520" height="420" viewBox="0 0 520 420" style={{ overflow: "visible" }}>
        <defs>
          <radialGradient id="doorGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.30" />
            <stop offset="100%" stopColor="#080808" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="panelGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1E4E79" />
            <stop offset="100%" stopColor="#0B2239" />
          </linearGradient>
        </defs>

        <circle cx="260" cy="210" r={180 + hugePop * 24} fill="url(#doorGlow)" />

        {/* Floor shadow */}
        <ellipse cx="260" cy="368" rx="145" ry="18" fill="#00E5FF" fillOpacity="0.14" />

        {/* Outer doorframe */}
        <rect
          x="160"
          y="46"
          width="200"
          height="316"
          rx="14"
          fill="#07121E"
          stroke="#00E5FF"
          strokeOpacity="0.72"
          strokeWidth="4"
        />

        {/* Warm interior sliver light */}
        <rect
          x="170"
          y="56"
          width="180"
          height="298"
          rx="8"
          fill="#00E5FF"
          fillOpacity={0.14 + doorSwing * 0.25}
        />

        {/* Swinging door panel */}
        <polygon
          points={`170,56 ${170 + doorWidth},${56 + doorSwing * 18} ${170 + doorWidth},${354 - doorSwing * 14} 170,354`}
          fill="url(#panelGrad)"
          stroke="#56C8E8"
          strokeWidth="3"
        />

        {/* Handle knob */}
        <circle
          cx={170 + doorWidth - 26}
          cy={212}
          r="9"
          fill={COLORS.darkMonitorGlow}
        />

        {/* Badge popping on "huge" */}
        <g opacity={hugePop} transform={`translate(310, ${28 - hugePop * 6}) rotate(5)`}>
          <rect width="152" height="50" rx="25" fill="#00E5FF" />
          <text
            x="76"
            y="33"
            textAnchor="middle"
            fill="#080808"
            fontFamily="Inter, sans-serif"
            fontSize="21"
            fontWeight="900"
            letterSpacing="1.6"
          >
            HUGE ASK
          </text>
        </g>

        {/* Small friendly pill dot on the left */}
        <g transform="translate(80, 210)">
          <circle cx="0" cy="0" r="24" fill="#0B2239" stroke="#00E5FF" strokeWidth="2.5" strokeOpacity="0.65" />
          <path d="M-8 1 L-2 8 L10 -6" fill="none" stroke="#00E5FF" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
};

/** Scene 2: Monolithic 2-YEARS Calendar Card + Crimson NO Stamp */
export const TwoYearsStampHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 16], [0.92, 1], {
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const stamp = interpolate(frame, [320, 336], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const stampScale = interpolate(frame, [320, 336], [1.7, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const floatY = Math.sin(frame / 20) * 5;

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
      <svg width="560" height="400" viewBox="0 0 560 400" style={{ overflow: "visible" }}>
        <defs>
          <filter id="cardDrop" x="-15%" y="-15%" width="130%" height="140%">
            <feDropShadow dx="0" dy="22" stdDeviation="20" floodColor="#000000" floodOpacity="0.12" />
          </filter>
        </defs>

        {/* Stacked paper depth sheets */}
        <rect x="134" y="42" width="320" height="316" rx="26" fill="#D5D5D5" />
        <rect x="126" y="34" width="320" height="316" rx="26" fill="#E3E3E3" />

        {/* Main Calendar Monolith */}
        <g filter="url(#cardDrop)">
          <rect x="118" y="26" width="320" height="316" rx="26" fill="#FFFFFF" stroke="#191919" strokeWidth="4" />
          {/* Top bar */}
          <path d="M118 52 Q118 26 144 26 L412 26 Q438 26 438 52 L438 106 L118 106 Z" fill="#191919" />
          {/* Binding rings */}
          <rect x="178" y="10" width="16" height="34" rx="8" fill="#525252" />
          <rect x="362" y="10" width="16" height="34" rx="8" fill="#525252" />

          <text
            x="278"
            y="78"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="Inter, sans-serif"
            fontSize="26"
            fontWeight="800"
            letterSpacing="3"
          >
            2 HRS / WEEK
          </text>

          <text
            x="278"
            y="224"
            textAnchor="middle"
            fill="#191919"
            fontFamily="Georgia, serif"
            fontSize="118"
            fontWeight="700"
          >
            2
          </text>
          <text
            x="278"
            y="286"
            textAnchor="middle"
            fill="#525252"
            fontFamily="Inter, sans-serif"
            fontSize="38"
            fontWeight="900"
            letterSpacing="6"
          >
            YEARS
          </text>

          {/* Subtle progress grid bars */}
          <g opacity="0.22">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <rect key={i} x={156 + i * 42} y="308" width="30" height="10" rx="5" fill="#191919" />
            ))}
          </g>
        </g>

        {/* Bold Crimson NO Rubber Stamp */}
        <g
          opacity={stamp}
          transform={`translate(278, 198) rotate(-14) scale(${stampScale})`}
        >
          <rect
            x="-122"
            y="-58"
            width="244"
            height="116"
            rx="14"
            fill="rgba(255,255,255,0.92)"
            stroke={COLORS.lightCrimson}
            strokeWidth="10"
          />
          <text
            x="0"
            y="28"
            textAnchor="middle"
            fill={COLORS.lightCrimson}
            fontFamily="Inter, sans-serif"
            fontSize="86"
            fontWeight="900"
            letterSpacing="8"
          >
            NO
          </text>
        </g>
      </svg>
    </div>
  );
};

/** Scene 3: Giant 2-YEARS monolith smoothly shrinking into a friendly 2-HOURS Zoo Trip ticket */
export const ShrinkTicketHero: React.FC = () => {
  const frame = useCurrentFrame();
  const shrink = interpolate(frame, [74, 152], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeInOutCubic,
  });
  const checkDraw = interpolate(frame, [215, 250], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutCubic,
  });
  const floatY = Math.sin(frame / 20) * 5;

  const ghostScale = interpolate(shrink, [0, 1], [1, 0.56]);
  const ghostOpacity = interpolate(shrink, [0, 0.7, 1], [0.95, 0.25, 0.10]);
  const ticketScale = interpolate(shrink, [0, 1], [0.68, 1.0]);
  const ticketOpacity = interpolate(shrink, [0, 0.4, 1], [0.85, 0.96, 1.0]);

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
      <svg width="620" height="390" viewBox="0 0 620 390" style={{ overflow: "visible" }}>
        {/* Ghosted giant 2 YEARS outline shrinking inward */}
        <g
          transform={`translate(310, 195) scale(${ghostScale})`}
          opacity={ghostOpacity}
        >
          <rect
            x="-210"
            y="-148"
            width="420"
            height="296"
            rx="28"
            fill="none"
            stroke="#CFE2F3"
            strokeWidth="4"
            strokeDasharray="12 10"
          />
          <text
            x="0"
            y="-108"
            textAnchor="middle"
            fill="#CFE2F3"
            fontFamily="Inter, sans-serif"
            fontSize="24"
            fontWeight="800"
            letterSpacing="4"
          >
            2 YEARS
          </text>
        </g>

        {/* Cream Zoo Trip Ticket Stub */}
        <g
          transform={`translate(310, 195) scale(${ticketScale})`}
          opacity={ticketOpacity}
        >
          <defs>
            <filter id="ticketGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="20" stdDeviation="24" floodColor="#0A1E30" floodOpacity="0.45" />
            </filter>
          </defs>
          <g filter="url(#ticketGlow)">
            <rect
              x="-215"
              y="-92"
              width="430"
              height="184"
              rx="24"
              fill="#FAF5E6"
              stroke={COLORS.darkMonitorGlow}
              strokeWidth="4"
            />
            {/* Ticket side notches */}
            <circle cx="-215" cy="0" r="22" fill="#1E4E79" />
            <circle cx="215" cy="0" r="22" fill="#1E4E79" />
            {/* Perforation line */}
            <line
              x1="108"
              y1="-72"
              x2="108"
              y2="72"
              stroke="#1E4E79"
              strokeOpacity="0.28"
              strokeWidth="3"
              strokeDasharray="8 8"
            />

            {/* Main ticket text */}
            <text
              x="-54"
              y="-22"
              textAnchor="middle"
              fill="#1E4E79"
              fontFamily="Inter, sans-serif"
              fontSize="22"
              fontWeight="800"
              letterSpacing="4"
            >
              ZOO TRIP
            </text>
            <text
              x="-54"
              y="46"
              textAnchor="middle"
              fill="#1E4E79"
              fontFamily="Georgia, serif"
              fontSize="64"
              fontWeight="700"
            >
              2 HRS
            </text>

            {/* Right stub check seal */}
            <circle cx="158" cy="0" r="32" fill="#1E4E79" />
            <path
              d="M144 1 L154 11 L174 -11"
              fill="none"
              stroke={COLORS.darkMonitorGlow}
              strokeWidth="6.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray={60}
              strokeDashoffset={60 * (1 - checkDraw)}
            />
          </g>
        </g>
      </svg>
    </div>
  );
};

/** Scene 4: 100-dot grid + bar lighting up reluctantly to 17% */
export const DirectAskMeterHero: React.FC = () => {
  const frame = useCurrentFrame();
  const fillCount = Math.round(
    interpolate(frame, [0, 118], [5, 17], {
      extrapolateRight: "clamp",
      easing: easeOutCubic,
    })
  );
  const barPct = interpolate(frame, [0, 118], [0.05, 0.17], {
    extrapolateRight: "clamp",
    easing: easeOutCubic,
  });

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          width: 680,
          padding: "36px 40px",
          borderRadius: 32,
          backgroundColor: "#FFFFFF",
          boxShadow: "0 24px 60px rgba(0,0,0,0.08)",
          display: "flex",
          flexDirection: "column",
          gap: 26,
        }}
      >
        {/* 20-column x 5-row = 100 people dots */}
        <svg width="600" height="168" viewBox="0 0 600 168">
          {Array.from({ length: 100 }).map((_, idx) => {
            const col = idx % 20;
            const row = Math.floor(idx / 20);
            const lit = idx < fillCount;
            return (
              <circle
                key={idx}
                cx={15 + col * 30}
                cy={16 + row * 34}
                r={lit ? 10 : 8}
                fill={lit ? COLORS.lightCrimson : "#DCDCDC"}
              />
            );
          })}
        </svg>

        {/* Horizontal comparison track */}
        <div
          style={{
            width: "100%",
            height: 26,
            borderRadius: 13,
            backgroundColor: "#ECECEC",
            overflow: "hidden",
            position: "relative",
          }}
        >
          <div
            style={{
              width: `${(barPct * 100).toFixed(1)}%`,
              height: "100%",
              borderRadius: 13,
              backgroundColor: COLORS.lightCrimson,
            }}
          />
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontFamily: "Inter, sans-serif",
            fontSize: 22,
            fontWeight: 800,
            color: "#525252",
            letterSpacing: "0.08em",
          }}
        >
          <span style={{ color: COLORS.lightCrimson }}>{fillCount} / 100 YES</span>
          <span>DIRECT ASK</span>
        </div>
      </div>
    </div>
  );
};

/** Scene 5: Dual live bar chart leaping from 17% to 50% (3x!) */
export const ThreeXCompareHero: React.FC = () => {
  const frame = useCurrentFrame();
  const rightHeight = interpolate(frame, [20, 148], [60, 260], {
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const badgePop = interpolate(frame, [272, 294], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const displayPct = Math.round(
    interpolate(frame, [20, 148], [17, 50], {
      extrapolateRight: "clamp",
      easing: easeOutCubic,
    })
  );

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="620" height="410" viewBox="0 0 620 410" style={{ overflow: "visible" }}>
        {/* Baseline */}
        <line x1="70" y1="340" x2="550" y2="340" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="3" />

        {/* Left bar: 17% Direct Ask */}
        <rect x="130" y="252" width="136" height="88" rx="16" fill="#2A2A2A" stroke="#7A7A7A" strokeWidth="2.5" />
        <text
          x="198"
          y="232"
          textAnchor="middle"
          fill="#B8B8B8"
          fontFamily="Inter, sans-serif"
          fontSize="36"
          fontWeight="800"
        >
          17%
        </text>
        <text
          x="198"
          y="376"
          textAnchor="middle"
          fill="#8C8C8C"
          fontFamily="Inter, sans-serif"
          fontSize="20"
          fontWeight="700"
          letterSpacing="2"
        >
          DIRECT
        </text>

        {/* Right bar: 50% Step-Down Ask */}
        <defs>
          <linearGradient id="cyanBar" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#38E1E5" />
            <stop offset="100%" stopColor="#1E4E79" />
          </linearGradient>
          <filter id="barGlow" x="-30%" y="-20%" width="160%" height="150%">
            <feDropShadow dx="0" dy="0" stdDeviation="18" floodColor="#38E1E5" floodOpacity="0.45" />
          </filter>
        </defs>
        <g filter="url(#barGlow)">
          <rect
            x="354"
            y={340 - rightHeight}
            width="136"
            height={rightHeight}
            rx="16"
            fill="url(#cyanBar)"
          />
        </g>
        <text
          x="422"
          y={340 - rightHeight - 20}
          textAnchor="middle"
          fill="#38E1E5"
          fontFamily="Inter, sans-serif"
          fontSize="44"
          fontWeight="900"
        >
          {displayPct}%
        </text>
        <text
          x="422"
          y="376"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="Inter, sans-serif"
          fontSize="20"
          fontWeight="800"
          letterSpacing="2"
        >
          STEP-DOWN
        </text>

        {/* Rising arc arrow from 17% to 50% */}
        <path
          d="M220 202 Q305 110 385 110"
          fill="none"
          stroke={COLORS.darkMonitorGlow}
          strokeWidth="4"
          strokeDasharray="8 8"
          opacity={0.45 + badgePop * 0.55}
        />

        {/* Crisp 3x Multiplier Pill */}
        <g
          transform={`translate(308, 92) scale(${0.75 + badgePop * 0.25})`}
          opacity={badgePop}
        >
          <rect x="-56" y="-32" width="112" height="64" rx="32" fill={COLORS.darkMonitorGlow} />
          <text
            x="0"
            y="12"
            textAnchor="middle"
            fill="#080808"
            fontFamily="Inter, sans-serif"
            fontSize="38"
            fontWeight="900"
          >
            3×
          </text>
        </g>
      </svg>
    </div>
  );
};

/** Scene 6: Balanced reciprocity arrows meeting at the center */
export const ReciprocityBridgeHero: React.FC = () => {
  const frame = useCurrentFrame();
  const slide = interpolate(frame, [0, 145], [0.2, 1], {
    extrapolateRight: "clamp",
    easing: easeOutCubic,
  });
  const leftX = interpolate(slide, [0, 1], [68, 178]);
  const rightX = interpolate(slide, [0, 1], [592, 482]);

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="660" height="340" viewBox="0 0 660 340" style={{ overflow: "visible" }}>
        {/* Balanced rail */}
        <line x1="60" y1="170" x2="600" y2="170" stroke="#191919" strokeOpacity="0.14" strokeWidth="6" strokeLinecap="round" />

        {/* Center meeting point ring */}
        <circle cx="330" cy="170" r={34 + slide * 10} fill="none" stroke="#1E4E79" strokeOpacity={0.2 + slide * 0.45} strokeWidth="4" />
        <circle cx="330" cy="170" r="14" fill="#1E4E79" />

        {/* Left Actor: YOU STEP BACK */}
        <g transform={`translate(${leftX}, 170)`}>
          <rect x="-112" y="-42" width="208" height="84" rx="42" fill="#191919" />
          <text
            x="-8"
            y="-4"
            textAnchor="middle"
            fill="#CFCFCF"
            fontFamily="Inter, sans-serif"
            fontSize="16"
            fontWeight="700"
            letterSpacing="2"
          >
            YOU
          </text>
          <text
            x="-8"
            y="22"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="Inter, sans-serif"
            fontSize="21"
            fontWeight="900"
          >
            STEP BACK
          </text>
          <path d="M108 -14 L128 0 L108 14" fill="none" stroke="#191919" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        {/* Right Actor: THEY STEP IN */}
        <g transform={`translate(${rightX}, 170)`}>
          <rect x="-96" y="-42" width="208" height="84" rx="42" fill="#1E4E79" />
          <text
            x="8"
            y="-4"
            textAnchor="middle"
            fill="#CFE2F3"
            fontFamily="Inter, sans-serif"
            fontSize="16"
            fontWeight="700"
            letterSpacing="2"
          >
            THEY
          </text>
          <text
            x="8"
            y="22"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="Inter, sans-serif"
            fontSize="21"
            fontWeight="900"
          >
            STEP IN
          </text>
          <path d="M-108 -14 L-128 0 L-108 14" fill="none" stroke="#1E4E79" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
};

/** Scene 7: Clean balanced Trust Compass seal (resolution) */
export const FairTrustCompassHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 20], [0.88, 1], {
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const breath = 1 + Math.sin(frame / 22) * 0.03;
  const rot = interpolate(frame, [0, 120], [-14, 0], {
    extrapolateRight: "clamp",
    easing: easeOutCubic,
  });

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="460" height="400" viewBox="0 0 460 400" style={{ overflow: "visible" }}>
        <defs>
          <radialGradient id="compassGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#38E1E5" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#080808" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="230" cy="200" r={175 * breath} fill="url(#compassGlow)" />

        <g transform={`translate(230, 200) scale(${enter * breath})`}>
          <circle cx="0" cy="0" r="128" fill="none" stroke="#38E1E5" strokeOpacity="0.38" strokeWidth="3" strokeDasharray="10 10" />
          <circle cx="0" cy="0" r="100" fill="#0B2230" stroke="#38E1E5" strokeWidth="4.5" />

          {/* Cardinal ticks */}
          {[0, 90, 180, 270].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            return (
              <circle
                key={deg}
                cx={Math.cos(rad) * 128}
                cy={Math.sin(rad) * 128}
                r="6"
                fill={COLORS.darkMonitorGlow}
              />
            );
          })}

          {/* Balanced diamond compass needle */}
          <g transform={`rotate(${rot})`}>
            <polygon points="0,-72 24,0 0,72 -24,0" fill="#38E1E5" />
            <polygon points="0,-72 24,0 0,0" fill={COLORS.darkMonitorGlow} />
            <circle cx="0" cy="0" r="10" fill="#080808" stroke={COLORS.darkMonitorGlow} strokeWidth="3" />
          </g>
        </g>
      </svg>
    </div>
  );
};
