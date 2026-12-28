import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { TECHTHINGS_COLORS } from "./constants";

const boxStyle: React.CSSProperties = {
  width: 720,
  height: 440,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  position: "relative",
};

/** Scene 1: Phone feed cards flying past and freezing on a weird clip with pulse rings. */
export const FeedPauseHookHero: React.FC = () => {
  const frame = useCurrentFrame();
  const scrollY = interpolate(frame, [0, 32], [-95, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const pulse = ((frame % 60) / 60) * 1.0;
  const ringScale = 1 + pulse * 0.42;
  const ringOpacity = (1 - pulse) * 0.55;
  const drift = Math.sin(frame / 28) * 5;

  return (
    <div style={{ ...boxStyle, transform: `translateY(${drift}px)` }}>
      <svg width="460" height="420" viewBox="0 0 460 420">
        {/* Glow behind phone */}
        <circle cx="230" cy="210" r="150" fill={TECHTHINGS_COLORS.indigoGlow} opacity="0.14" />
        {/* Pause radar rings */}
        <circle
          cx="230"
          cy="210"
          r={118 * ringScale}
          fill="none"
          stroke={TECHTHINGS_COLORS.indigoGlow}
          strokeWidth="2.5"
          opacity={ringOpacity}
        />
        {/* Phone chassis */}
        <rect
          x="130"
          y="24"
          width="200"
          height="372"
          rx="34"
          fill="#12131A"
          stroke="#2E3248"
          strokeWidth="4"
        />
        {/* Clip mask for scrolling feed */}
        <defs>
          <clipPath id="feedScreenClip">
            <rect x="144" y="42" width="172" height="336" rx="24" />
          </clipPath>
        </defs>
        <g clipPath="url(#feedScreenClip)">
          <g transform={`translate(0, ${scrollY})`}>
            {/* Top card */}
            <rect x="158" y="-36" width="144" height="104" rx="16" fill="#232638" />
            <rect x="174" y="20" width="84" height="10" rx="5" fill="#464B6B" />
            {/* Active weird clip card */}
            <rect
              x="154"
              y="88"
              width="152"
              height="208"
              rx="20"
              fill={TECHTHINGS_COLORS.indigo}
              stroke={TECHTHINGS_COLORS.indigoGlow}
              strokeWidth="3.5"
            />
            {/* Stylized weird eyeball/spiral art inside card */}
            <circle cx="230" cy="176" r="40" fill="#1E1B4B" opacity="0.7" />
            <circle cx="230" cy="176" r="22" fill={TECHTHINGS_COLORS.indigoSoft} />
            <circle cx="230" cy="176" r="10" fill="#0F1020" />
            <circle cx="236" cy="170" r="3.5" fill="#FFFFFF" />
            {/* Pause bars badge */}
            <rect x="190" y="236" width="80" height="34" rx="17" fill="#0F1020" opacity="0.82" />
            <rect x="219" y="246" width="7" height="14" rx="2" fill="#FFFFFF" />
            <rect x="234" y="246" width="7" height="14" rx="2" fill="#FFFFFF" />
            {/* Bottom card */}
            <rect x="158" y="312" width="144" height="104" rx="16" fill="#232638" />
          </g>
        </g>
        {/* Top notch */}
        <rect x="198" y="50" width="64" height="10" rx="5" fill="#08080C" />
        {/* Floating PAUSED pill */}
        <rect
          x="306"
          y="78"
          width="126"
          height="46"
          rx="23"
          fill="#1B193D"
          stroke={TECHTHINGS_COLORS.indigoGlow}
          strokeWidth="2.5"
        />
        <text
          x="369"
          y="108"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="20"
          fontWeight="800"
          letterSpacing="0.08em"
          fontFamily="Inter, sans-serif"
        >
          PAUSED
        </text>
      </svg>
    </div>
  );
};

/** Scene 2: Heart icon and Follow button both struck through in crimson, while signal wave still pings. */
export const NoHeartNoFollowHero: React.FC = () => {
  const frame = useCurrentFrame();
  const strike1 = interpolate(frame, [42, 62], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const strike2 = interpolate(frame, [98, 118], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const drift = Math.sin(frame / 30) * 4;

  return (
    <div style={{ ...boxStyle, transform: `translateY(${drift}px)` }}>
      <svg width="640" height="360" viewBox="0 0 640 360">
        {/* Card 1: Heart */}
        <rect
          x="52"
          y="70"
          width="244"
          height="220"
          rx="28"
          fill="#FFFFFF"
          stroke="#D4D4D8"
          strokeWidth="3"
        />
        <path
          d="M174 218 C174 218 118 182 118 144 C118 124 134 110 151 110 C162 110 170 116 174 123 C178 116 186 110 197 110 C214 110 230 124 230 144 C230 182 174 218 174 218 Z"
          fill="#E4E4E7"
          stroke="#A1A1AA"
          strokeWidth="3"
        />
        <text
          x="174"
          y="258"
          textAnchor="middle"
          fill="#52525B"
          fontSize="24"
          fontWeight="700"
          fontFamily="Inter, sans-serif"
        >
          NO LIKE
        </text>
        <line
          x1="92"
          y1="96"
          x2={92 + 164 * strike1}
          y2={96 + 132 * strike1}
          stroke={TECHTHINGS_COLORS.crimson}
          strokeWidth="10"
          strokeLinecap="round"
        />

        {/* Card 2: Follow */}
        <rect
          x="344"
          y="70"
          width="244"
          height="220"
          rx="28"
          fill="#FFFFFF"
          stroke="#D4D4D8"
          strokeWidth="3"
        />
        <rect x="386" y="136" width="160" height="60" rx="30" fill="#E4E4E7" />
        <text
          x="466"
          y="174"
          textAnchor="middle"
          fill="#52525B"
          fontSize="24"
          fontWeight="800"
          letterSpacing="0.05em"
          fontFamily="Inter, sans-serif"
        >
          + FOLLOW
        </text>
        <text
          x="466"
          y="258"
          textAnchor="middle"
          fill="#52525B"
          fontSize="24"
          fontWeight="700"
          fontFamily="Inter, sans-serif"
        >
          NO FOLLOW
        </text>
        <line
          x1="384"
          y1="96"
          x2={384 + 164 * strike2}
          y2={96 + 132 * strike2}
          stroke={TECHTHINGS_COLORS.crimson}
          strokeWidth="10"
          strokeLinecap="round"
        />

        {/* Bottom signal badge */}
        <rect x="150" y="306" width="340" height="46" rx="23" fill={TECHTHINGS_COLORS.indigo} />
        <text
          x="320"
          y="336"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="19"
          fontWeight="800"
          letterSpacing="0.06em"
          fontFamily="Inter, sans-serif"
        >
          YET FEED STILL KNEW
        </text>
      </svg>
    </div>
  );
};

/** Scene 3: Minimal precision silent stopwatch with ticking sweep hand. */
export const SilentStopwatchHero: React.FC = () => {
  const frame = useCurrentFrame();
  const handAngle = (frame * 2.8) % 360;
  const glow = 0.22 + Math.sin(frame / 18) * 0.08;
  const drift = Math.sin(frame / 26) * 5;

  return (
    <div style={{ ...boxStyle, transform: `translateY(${drift}px)` }}>
      <svg width="420" height="420" viewBox="0 0 420 420">
        <circle cx="210" cy="222" r="158" fill={TECHTHINGS_COLORS.indigoGlow} opacity={glow} />
        {/* Crown button */}
        <rect x="184" y="38" width="52" height="22" rx="8" fill={TECHTHINGS_COLORS.indigoGlow} />
        <rect x="200" y="58" width="20" height="20" fill={TECHTHINGS_COLORS.indigoGlow} />
        {/* Side pusher */}
        <rect
          x="306"
          y="88"
          width="28"
          height="18"
          rx="6"
          fill={TECHTHINGS_COLORS.indigoSoft}
          transform="rotate(38 320 97)"
        />
        {/* Outer dial */}
        <circle
          cx="210"
          cy="222"
          r="134"
          fill="#101222"
          stroke={TECHTHINGS_COLORS.indigoGlow}
          strokeWidth="8"
        />
        <circle cx="210" cy="222" r="112" fill="none" stroke="#2D3154" strokeWidth="2.5" />
        {/* Tick marks */}
        {Array.from({ length: 12 }).map((_, i) => {
          const ang = (i * 30 * Math.PI) / 180;
          const x1 = 210 + Math.sin(ang) * 96;
          const y1 = 222 - Math.cos(ang) * 96;
          const x2 = 210 + Math.sin(ang) * 112;
          const y2 = 222 - Math.cos(ang) * 112;
          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={i % 3 === 0 ? "#FFFFFF" : "#6B729E"}
              strokeWidth={i % 3 === 0 ? "5" : "2.5"}
              strokeLinecap="round"
            />
          );
        })}
        {/* Sweep hand */}
        <g transform={`rotate(${handAngle} 210 222)`}>
          <line
            x1="210"
            y1="222"
            x2="210"
            y2="132"
            stroke={TECHTHINGS_COLORS.warm}
            strokeWidth="6"
            strokeLinecap="round"
          />
        </g>
        <circle cx="210" cy="222" r="12" fill="#FFFFFF" />
        <circle cx="210" cy="222" r="5" fill={TECHTHINGS_COLORS.indigo} />
      </svg>
    </div>
  );
};

/** Scene 4: Split comparison — 0.1s Flick Away vs 0.5s Thumb Freeze. */
export const FlickVsFreezeHero: React.FC = () => {
  const frame = useCurrentFrame();
  const isFreezePhase = frame > 255;
  const flickY = Math.sin(frame / 10) * 12;
  const pausePulse = 1 + Math.sin(frame / 12) * 0.05;

  return (
    <div style={boxStyle}>
      <svg width="680" height="400" viewBox="0 0 680 400">
        {/* Left card: FLICK */}
        <g transform={`translate(0, ${flickY})`} opacity={isFreezePhase ? 0.58 : 1}>
          <rect
            x="40"
            y="64"
            width="270"
            height="276"
            rx="28"
            fill="#1E1B4B"
            stroke={TECHTHINGS_COLORS.indigoSoft}
            strokeWidth="2.5"
          />
          {/* Speed lines */}
          <line x1="175" y1="96" x2="175" y2="128" stroke={TECHTHINGS_COLORS.indigoSoft} strokeWidth="4" strokeLinecap="round" opacity="0.5" />
          <line x1="145" y1="108" x2="145" y2="142" stroke={TECHTHINGS_COLORS.indigoSoft} strokeWidth="3" strokeLinecap="round" opacity="0.35" />
          <line x1="205" y1="108" x2="205" y2="142" stroke={TECHTHINGS_COLORS.indigoSoft} strokeWidth="3" strokeLinecap="round" opacity="0.35" />
          <path d="M175 186 L175 130 M153 152 L175 130 L197 152" fill="none" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          <text x="175" y="256" textAnchor="middle" fill="#FFFFFF" fontSize="34" fontWeight="900" fontFamily="Inter, sans-serif">
            0.1s FLICK
          </text>
          <text x="175" y="294" textAnchor="middle" fill={TECHTHINGS_COLORS.indigoSoft} fontSize="22" fontWeight="700" fontFamily="Inter, sans-serif">
            tossed aside
          </text>
        </g>

        {/* Right card: PAUSE */}
        <g transform={`translate(505, 202) scale(${isFreezePhase ? pausePulse : 0.96}) translate(-505, -202)`}>
          <rect
            x="370"
            y="64"
            width="270"
            height="276"
            rx="28"
            fill="#FFFFFF"
            stroke={TECHTHINGS_COLORS.warm}
            strokeWidth={isFreezePhase ? "6" : "3"}
          />
          <circle cx="505" cy="166" r="46" fill={TECHTHINGS_COLORS.indigo} />
          <rect x="492" y="148" width="9" height="36" rx="3" fill="#FFFFFF" />
          <rect x="510" y="148" width="9" height="36" rx="3" fill="#FFFFFF" />
          <text x="505" y="256" textAnchor="middle" fill={TECHTHINGS_COLORS.indigo} fontSize="34" fontWeight="900" fontFamily="Inter, sans-serif">
            0.5s PAUSE
          </text>
          <text x="505" y="294" textAnchor="middle" fill="#4338CA" fontSize="22" fontWeight="700" fontFamily="Inter, sans-serif">
            timer wakes up
          </text>
        </g>
      </svg>
    </div>
  );
};

/** Scene 5: Completion bar + 2x Loop ring + Eye > Like visual balance. */
export const FinishAndLoopHero: React.FC = () => {
  const frame = useCurrentFrame();
  const barPct = interpolate(frame, [0, 95], [0.22, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const rot = (frame * 2.4) % 360;

  return (
    <div style={boxStyle}>
      <svg width="660" height="380" viewBox="0 0 660 380">
        {/* Top card: Finish & Loop */}
        <rect x="60" y="34" width="540" height="148" rx="28" fill="#FFFFFF" stroke="#D4D4D8" strokeWidth="3" />
        <text x="104" y="88" fill="#18181B" fontSize="28" fontWeight="800" fontFamily="Inter, sans-serif">
          WATCH TO END
        </text>
        {/* Loop pill */}
        <rect x="424" y="58" width="142" height="44" rx="22" fill={TECHTHINGS_COLORS.indigo} />
        <text x="495" y="87" textAnchor="middle" fill="#FFFFFF" fontSize="20" fontWeight="800" fontFamily="Inter, sans-serif">
          2× LOOP
        </text>
        {/* Progress bar */}
        <rect x="104" y="122" width="462" height="24" rx="12" fill="#E4E4E7" />
        <rect x="104" y="122" width={462 * barPct} height="24" rx="12" fill={TECHTHINGS_COLORS.indigo} />

        {/* Bottom row: Eye > Like */}
        <g transform="translate(0, 14)">
          <rect x="92" y="208" width="210" height="126" rx="26" fill={TECHTHINGS_COLORS.indigo} />
          {/* Eye glyph */}
          <path d="M138 264 Q197 224 256 264 Q197 304 138 264 Z" fill="#FFFFFF" />
          <circle cx="197" cy="264" r="16" fill={TECHTHINGS_COLORS.indigo} />
          <circle cx="202" cy="259" r="5" fill="#FFFFFF" />
          <text x="197" y="318" textAnchor="middle" fill={TECHTHINGS_COLORS.indigoSoft} fontSize="19" fontWeight="800" fontFamily="Inter, sans-serif">
            STUCK EYES
          </text>

          <text x="332" y="284" textAnchor="middle" fill={TECHTHINGS_COLORS.indigo} fontSize="54" fontWeight="900" fontFamily="Inter, sans-serif">
            &gt;
          </text>

          <rect x="364" y="220" width="204" height="104" rx="24" fill="#F4F4F5" stroke="#D4D4D8" strokeWidth="3" />
          <g transform={`rotate(${rot * 0} 466 260)`}>
            <path
              d="M466 286 C466 286 442 270 442 254 C442 246 449 240 456 240 C461 240 464 242 466 246 C468 242 471 240 476 240 C483 240 490 246 490 254 C490 270 466 286 466 286 Z"
              fill="#A1A1AA"
            />
          </g>
          <text x="466" y="310" textAnchor="middle" fill="#71717A" fontSize="18" fontWeight="800" fontFamily="Inter, sans-serif">
            QUICK LIKE
          </text>
        </g>
      </svg>
    </div>
  );
};

/** Scene 6: Secret scoreboard bars (relative qualitative comparison — zero fake percentages). */
export const SecretScoreboardHero: React.FC = () => {
  const frame = useCurrentFrame();
  const grow = interpolate(frame, [0, 75], [0.2, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const rows = [
    { label: "REWATCH", width: 356, color: TECHTHINGS_COLORS.mint },
    { label: "FINISH", width: 318, color: TECHTHINGS_COLORS.indigoGlow },
    { label: "PAUSE", width: 274, color: TECHTHINGS_COLORS.indigoSoft },
    { label: "LIKE", width: 112, color: "#52525B" },
  ];

  return (
    <div style={boxStyle}>
      <svg width="650" height="390" viewBox="0 0 650 390">
        <rect
          x="35"
          y="24"
          width="580"
          height="340"
          rx="32"
          fill="#101220"
          stroke="#2E324E"
          strokeWidth="3"
        />
        <text
          x="74"
          y="78"
          fill={TECHTHINGS_COLORS.indigoSoft}
          fontSize="22"
          fontWeight="800"
          letterSpacing="0.14em"
          fontFamily="Inter, sans-serif"
        >
          HIDDEN SCOREBOARD
        </text>
        <line x1="74" y1="98" x2="576" y2="98" stroke="#252942" strokeWidth="2" />
        {rows.map((r, i) => {
          const y = 136 + i * 56;
          return (
            <g key={r.label}>
              <text
                x="74"
                y={y + 22}
                fill="#E4E4E7"
                fontSize="22"
                fontWeight="800"
                fontFamily="Inter, sans-serif"
              >
                {r.label}
              </text>
              <rect x="214" y={y} width="362" height="28" rx="14" fill="#1C1F33" />
              <rect x="214" y={y} width={r.width * grow} height="28" rx="14" fill={r.color} />
            </g>
          );
        })}
      </svg>
    </div>
  );
};

/** Scene 7: Magnetic funnel pulling matching clip cards into the next feed stack. */
export const MagneticFeedRefillHero: React.FC = () => {
  const frame = useCurrentFrame();
  const pull = (frame % 75) / 75;
  const cardOffset = (i: number) => ((pull + i * 0.33) % 1) * 145;

  return (
    <div style={boxStyle}>
      <svg width="620" height="400" viewBox="0 0 620 400">
        {/* Funnel outline */}
        <path
          d="M120 76 L500 76 L372 224 L372 346 L248 346 L248 224 Z"
          fill="#1E1B4B"
          opacity="0.55"
          stroke={TECHTHINGS_COLORS.indigoSoft}
          strokeWidth="3"
        />
        {/* Falling matching cards */}
        {[0, 1, 2].map((i) => {
          const y = 26 + cardOffset(i);
          const x = 190 + i * 76 + (1 - y / 220) * (i - 1) * 32;
          return (
            <rect
              key={i}
              x={x}
              y={y}
              width="74"
              height="54"
              rx="12"
              fill="#FFFFFF"
              stroke={TECHTHINGS_COLORS.warm}
              strokeWidth="3"
              opacity={y > 190 ? 0.35 : 0.96}
            />
          );
        })}
        {/* Refilled feed stack */}
        <rect x="234" y="256" width="152" height="106" rx="18" fill={TECHTHINGS_COLORS.warm} />
        <rect x="252" y="274" width="116" height="22" rx="11" fill={TECHTHINGS_COLORS.indigo} />
        <rect x="252" y="308" width="116" height="22" rx="11" fill={TECHTHINGS_COLORS.indigo} opacity="0.72" />
        <text
          x="310"
          y="386"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="22"
          fontWeight="800"
          letterSpacing="0.08em"
          fontFamily="Inter, sans-serif"
        >
          MATCHING COPIES
        </text>
      </svg>
    </div>
  );
};

/** Scene 8: Scroll fast resets (forgets) vs 3s freeze locks (remembers). */
export const ScrollResetShieldHero: React.FC = () => {
  const frame = useCurrentFrame();
  const isThreeSec = frame > 155;
  const barW = interpolate(frame, [155, 255], [0.15, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <div style={boxStyle}>
      <svg width="650" height="360" viewBox="0 0 650 360">
        {/* Top row: FAST SCROLL */}
        <rect x="48" y="36" width="554" height="122" rx="26" fill="#FFFFFF" stroke="#D4D4D8" strokeWidth="3" />
        <circle cx="118" cy="97" r="34" fill="#E4E4E7" />
        <path d="M108 109 L128 89 M114 87 L130 87 L130 103" fill="none" stroke="#52525B" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <text x="176" y="92" fill="#18181B" fontSize="28" fontWeight="900" fontFamily="Inter, sans-serif">
          SCROLL FAST
        </text>
        <text x="176" y="124" fill="#71717A" fontSize="22" fontWeight="600" fontFamily="Inter, sans-serif">
          Feed forgets it.
        </text>

        {/* Bottom row: 3s FREEZE */}
        <rect
          x="48"
          y="194"
          width="554"
          height="132"
          rx="26"
          fill={TECHTHINGS_COLORS.indigo}
          stroke={isThreeSec ? TECHTHINGS_COLORS.indigoGlow : "transparent"}
          strokeWidth="4"
        />
        <circle cx="118" cy="260" r="34" fill="#FFFFFF" opacity="0.16" />
        <text x="118" y="270" textAnchor="middle" fill="#FFFFFF" fontSize="26" fontWeight="900" fontFamily="Inter, sans-serif">
          3s
        </text>
        <text x="176" y="246" fill="#FFFFFF" fontSize="28" fontWeight="900" fontFamily="Inter, sans-serif">
          FREEZE 3 SECONDS
        </text>
        <rect x="176" y="268" width="376" height="22" rx="11" fill="#1E1B4B" />
        <rect x="176" y="268" width={376 * barW} height="22" rx="11" fill={TECHTHINGS_COLORS.warm} />
      </svg>
    </div>
  );
};

/** Scene 9: Calm final stopwatch + eye badge (PAUSE > LIKE). */
export const AttentionTakeawayHero: React.FC = () => {
  const frame = useCurrentFrame();
  const breath = Math.sin(frame / 30) * 5;

  return (
    <div style={{ ...boxStyle, transform: `translateY(${breath}px)` }}>
      <svg width="560" height="390" viewBox="0 0 560 390">
        {/* Warm subtle halo behind Indigo centerpiece */}
        <circle cx="280" cy="176" r="142" fill={TECHTHINGS_COLORS.warm} opacity="0.12" />
        <circle cx="280" cy="176" r="118" fill={TECHTHINGS_COLORS.indigo} opacity="0.34" />
        <circle
          cx="280"
          cy="176"
          r="98"
          fill="#101222"
          stroke={TECHTHINGS_COLORS.indigoGlow}
          strokeWidth="6"
        />
        {/* Pause glyph inside watch ring */}
        <rect x="254" y="138" width="18" height="76" rx="6" fill="#FFFFFF" />
        <rect x="288" y="138" width="18" height="76" rx="6" fill={TECHTHINGS_COLORS.indigoGlow} />
        {/* Bottom takeaway pill */}
        <rect
          x="128"
          y="308"
          width="304"
          height="58"
          rx="29"
          fill={TECHTHINGS_COLORS.indigo}
          stroke={TECHTHINGS_COLORS.indigoSoft}
          strokeWidth="2.5"
        />
        <text
          x="280"
          y="346"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="28"
          fontWeight="900"
          letterSpacing="0.08em"
          fontFamily="Inter, sans-serif"
        >
          PAUSE  &gt;  LIKE
        </text>
      </svg>
    </div>
  );
};
