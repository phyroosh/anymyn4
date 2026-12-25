import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { COLORS } from "../kit/scene/types";

const easeOutQuint = Easing.out(Easing.poly(5));
const easeOutCubic = Easing.out(Easing.cubic);

/** Scene 1: Split emblem — MANY (constellation ring) vs ONE (monolith crown) on Dark Void */
export const HookVsHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 18], [0.92, 1], {
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const floatY = Math.sin(frame / 19) * 6;
  const ringRot = frame * 0.45;
  const pulse = 1 + Math.sin(frame / 14) * 0.04;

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
      <svg width="680" height="360" viewBox="0 0 680 360" style={{ overflow: "visible" }}>
        <defs>
          <radialGradient id="manyGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={COLORS.darkMint} stopOpacity="0.34" />
            <stop offset="100%" stopColor="#080808" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Left Side: DEMOCRACY (Ring of Many) */}
        <g transform="translate(175, 180)">
          <circle cx="0" cy="0" r={130 * pulse} fill="url(#manyGlow)" />
          <circle
            cx="0"
            cy="0"
            r="96"
            fill="none"
            stroke={COLORS.darkMint}
            strokeOpacity="0.38"
            strokeWidth="2.5"
            strokeDasharray="8 8"
          />
          <g transform={`rotate(${ringRot})`}>
            {[0, 60, 120, 180, 240, 300].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              return (
                <circle
                  key={deg}
                  cx={Math.cos(rad) * 96}
                  cy={Math.sin(rad) * 96}
                  r="14"
                  fill="#0B2D20"
                  stroke={COLORS.darkMint}
                  strokeWidth="3.5"
                />
              );
            })}
          </g>
          <circle cx="0" cy="0" r="24" fill={COLORS.darkMint} />
          <path
            d="M-9 1 L-2 8 L10 -6"
            fill="none"
            stroke="#080808"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text
            x="0"
            y="148"
            textAnchor="middle"
            fill={COLORS.darkMint}
            fontFamily="Inter, sans-serif"
            fontSize="20"
            fontWeight="800"
            letterSpacing="3.5"
          >
            MANY
          </text>
        </g>

        {/* Center VS Divider */}
        <line
          x1="340"
          y1="62"
          x2="340"
          y2="298"
          stroke="#FFFFFF"
          strokeOpacity="0.16"
          strokeWidth="2"
          strokeDasharray="6 6"
        />
        <g transform="translate(340, 180)">
          <circle cx="0" cy="0" r="28" fill="#141414" stroke="#FFFFFF" strokeOpacity="0.28" strokeWidth="2" />
          <text
            x="0"
            y="7"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="Inter, sans-serif"
            fontSize="18"
            fontWeight="800"
            letterSpacing="1.5"
          >
            VS
          </text>
        </g>

        {/* Right Side: DICTATORSHIP (Single Crown Monolith) */}
        <g transform="translate(505, 180)">
          <rect
            x="-76"
            y="-76"
            width="152"
            height="152"
            rx="28"
            fill="#141414"
            stroke="#FFFFFF"
            strokeOpacity="0.22"
            strokeWidth="2.5"
          />
          {/* Minimalist Crown */}
          <path
            d="M-44 26 L-52 -24 L-18 0 L0 -36 L18 0 L52 -24 L44 26 Z"
            fill="#FFFFFF"
          />
          <rect x="-44" y="34" width="88" height="12" rx="6" fill="#FFFFFF" fillOpacity="0.7" />
          <text
            x="0"
            y="148"
            textAnchor="middle"
            fill="#B8B8B8"
            fontFamily="Inter, sans-serif"
            fontSize="20"
            fontWeight="800"
            letterSpacing="3.5"
          >
            ONE
          </text>
        </g>
      </svg>
    </div>
  );
};

/** Scene 2: Ballot Box & Dropping Vote Ticket on Light Studio */
export const DemocracyVoteHero: React.FC = () => {
  const frame = useCurrentFrame();
  const dropY = interpolate(frame, [28, 66], [-96, 18], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutCubic,
  });
  const checkDraw = interpolate(frame, [72, 98], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutCubic,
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
        transform: `translateY(${floatY}px)`,
      }}
    >
      <svg width="560" height="400" viewBox="0 0 560 400" style={{ overflow: "visible" }}>
        <defs>
          <filter id="boxShadow" x="-20%" y="-20%" width="140%" height="150%">
            <feDropShadow dx="0" dy="22" stdDeviation="20" floodColor="#000000" floodOpacity="0.12" />
          </filter>
          <clipPath id="slotClip">
            <rect x="0" y="0" width="560" height="202" />
          </clipPath>
        </defs>

        {/* Falling Ballot Card (clipped at slot line) */}
        <g clipPath="url(#slotClip)">
          <g transform={`translate(280, ${138 + dropY}) rotate(-5)`}>
            <rect
              x="-72"
              y="-54"
              width="144"
              height="112"
              rx="14"
              fill="#FFFFFF"
              stroke={COLORS.lightMint}
              strokeWidth="4"
            />
            <line x1="-42" y1="-22" x2="42" y2="-22" stroke="#191919" strokeOpacity="0.18" strokeWidth="6" strokeLinecap="round" />
            <circle cx="-26" cy="14" r="14" fill="none" stroke={COLORS.lightMint} strokeWidth="3.5" />
            <path d="M-32 14 L-27 19 L-19 10" fill="none" stroke={COLORS.lightMint} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            <line x1="2" y1="14" x2="42" y2="14" stroke="#191919" strokeOpacity="0.22" strokeWidth="6" strokeLinecap="round" />
          </g>
        </g>

        {/* Ballot Box Body */}
        <g filter="url(#boxShadow)">
          <rect x="112" y="182" width="336" height="176" rx="28" fill="#FFFFFF" stroke="#191919" strokeWidth="4" />
          {/* Dark slot */}
          <rect x="176" y="198" width="208" height="16" rx="8" fill="#191919" />
          {/* Front emerald emblem */}
          <circle cx="280" cy="284" r="44" fill={COLORS.lightMint} />
          <path
            d="M261 284 L274 297 L300 269"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="9"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray={70}
            strokeDashoffset={70 * (1 - checkDraw)}
          />
          {/* Subtle people badges flanking */}
          <circle cx="172" cy="284" r="14" fill="#EBEBEB" stroke="#191919" strokeOpacity="0.2" strokeWidth="2" />
          <circle cx="388" cy="284" r="14" fill="#EBEBEB" stroke="#191919" strokeOpacity="0.2" strokeWidth="2" />
        </g>

        {/* Minimal Tag */}
        <g transform="translate(362, 62) rotate(4)">
          <rect width="144" height="44" rx="22" fill={COLORS.lightMint} />
          <text
            x="72"
            y="29"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="Inter, sans-serif"
            fontSize="19"
            fontWeight="800"
            letterSpacing="2"
          >
            1 VOTE
          </text>
        </g>
      </svg>
    </div>
  );
};

/** Scene 3: One Iron Crown holding all power over locked rings on Dark Void (Crimson) */
export const DictatorshipCrownHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 16], [0.9, 1], {
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const pulse = 1 + Math.sin(frame / 10) * 0.05;
  const ringExpand = interpolate(frame, [20, 80], [0.82, 1], {
    extrapolateLeft: "clamp",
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
        transform: `scale(${enter})`,
      }}
    >
      <svg width="520" height="400" viewBox="0 0 520 400" style={{ overflow: "visible" }}>
        <defs>
          <radialGradient id="crimsonGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={COLORS.darkCrimson} stopOpacity="0.36" />
            <stop offset="70%" stopColor={COLORS.darkCrimson} stopOpacity="0.06" />
            <stop offset="100%" stopColor="#080808" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="260" cy="200" r={190 * pulse} fill="url(#crimsonGlow)" />

        {/* Rigid containment rings */}
        <circle
          cx="260"
          cy="200"
          r={154 * ringExpand}
          fill="none"
          stroke={COLORS.darkCrimson}
          strokeOpacity="0.32"
          strokeWidth="3"
        />
        <circle
          cx="260"
          cy="200"
          r={112 * ringExpand}
          fill="none"
          stroke={COLORS.darkCrimson}
          strokeOpacity="0.58"
          strokeWidth="2.5"
          strokeDasharray="10 6"
        />

        {/* Muted citizen dots pushed outward */}
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
          const rad = (deg * Math.PI) / 180;
          return (
            <circle
              key={deg}
              cx={260 + Math.cos(rad) * 154 * ringExpand}
              cy={200 + Math.sin(rad) * 154 * ringExpand}
              r="9"
              fill="#3A3A3A"
              stroke={COLORS.darkCrimson}
              strokeOpacity="0.5"
              strokeWidth="2"
            />
          );
        })}

        {/* Central monolithic crimson crown shield */}
        <g transform="translate(260, 200)">
          <circle cx="0" cy="0" r="76" fill="#1C0909" stroke={COLORS.darkCrimson} strokeWidth="4.5" />
          <path
            d="M-36 16 L-44 -26 L-14 -4 L0 -36 L14 -4 L44 -26 L36 16 Z"
            fill={COLORS.darkCrimson}
          />
          <rect x="-36" y="24" width="72" height="10" rx="5" fill="#FFFFFF" fillOpacity="0.88" />
        </g>
      </svg>
    </div>
  );
};

/** Scene 4: Balanced Law Scale & Shared Control Certificate on Emerald Accent Canvas */
export const LawsShareControlHero: React.FC = () => {
  const frame = useCurrentFrame();
  const tilt = Math.sin(frame / 18) * 3.5;
  const floatY = Math.sin(frame / 22) * 5;
  const glowScale = interpolate(frame, [0, 30], [0.92, 1], {
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: `translateY(${floatY}px) scale(${glowScale})`,
      }}
    >
      <svg width="560" height="380" viewBox="0 0 560 380" style={{ overflow: "visible" }}>
        <defs>
          <filter id="warmGlow" x="-25%" y="-25%" width="150%" height="150%">
            <feDropShadow dx="0" dy="18" stdDeviation="24" floodColor="#FFF0BD" floodOpacity="0.28" />
          </filter>
        </defs>

        {/* Parchment Law Card */}
        <rect
          x="74"
          y="34"
          width="412"
          height="304"
          rx="28"
          fill="#F9F6EE"
          stroke={COLORS.darkMonitorGlow}
          strokeWidth="4"
        />

        {/* Balance Scale Graphic */}
        <g transform="translate(280, 174)" filter="url(#warmGlow)">
          {/* Center pillar */}
          <rect x="-6" y="-66" width="12" height="134" rx="6" fill="#085B3A" />
          <rect x="-64" y="64" width="128" height="16" rx="8" fill="#085B3A" />
          <circle cx="0" cy="-66" r="14" fill={COLORS.darkMonitorGlow} stroke="#085B3A" strokeWidth="4" />

          {/* Tilting beam */}
          <g transform={`translate(0, -60) rotate(${tilt})`}>
            <rect x="-118" y="-5" width="236" height="10" rx="5" fill="#085B3A" />

            {/* Left pan */}
            <g transform={`translate(-108, 0) rotate(${-tilt})`}>
              <line x1="0" y1="0" x2="-28" y2="54" stroke="#085B3A" strokeWidth="3" />
              <line x1="0" y1="0" x2="28" y2="54" stroke="#085B3A" strokeWidth="3" />
              <path d="M-38 54 Q0 80 38 54 Z" fill="#085B3A" />
            </g>

            {/* Right pan */}
            <g transform={`translate(108, 0) rotate(${-tilt})`}>
              <line x1="0" y1="0" x2="-28" y2="54" stroke="#085B3A" strokeWidth="3" />
              <line x1="0" y1="0" x2="28" y2="54" stroke="#085B3A" strokeWidth="3" />
              <path d="M-38 54 Q0 80 38 54 Z" fill="#085B3A" />
            </g>
          </g>
        </g>

        <text
          x="280"
          y="296"
          textAnchor="middle"
          fill="#085B3A"
          fontFamily="Inter, sans-serif"
          fontSize="22"
          fontWeight="800"
          letterSpacing="4"
        >
          CHECKS & LAWS
        </text>
      </svg>
    </div>
  );
};

/** Scene 5: Silence critics (speech muted) + No term limits (endless clock) on Light Studio */
export const SilenceCriticsHero: React.FC = () => {
  const frame = useCurrentFrame();
  const slash1 = interpolate(frame, [16, 36], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutCubic,
  });
  const clockSpin = frame * 4.2;
  const floatLeft = Math.sin(frame / 18) * 5;
  const floatRight = Math.cos(frame / 20) * 5;
  const dash = 210;

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 44,
      }}
    >
      {/* Left Card: Speech bubble silenced with Crimson X */}
      <div
        style={{
          width: 310,
          height: 310,
          borderRadius: 36,
          backgroundColor: "#FFFFFF",
          boxShadow: "0 20px 50px rgba(0,0,0,0.08)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: `translateY(${floatLeft}px)`,
        }}
      >
        <svg width="210" height="210" viewBox="0 0 210 210">
          <path
            d="M34 52 Q34 34 52 34 L158 34 Q176 34 176 52 L176 128 Q176 146 158 146 L94 146 L58 180 L58 146 L52 146 Q34 146 34 128 Z"
            fill="#EBEBEB"
            stroke="#191919"
            strokeWidth="5"
          />
          <line x1="64" y1="78" x2="146" y2="78" stroke="#525252" strokeWidth="8" strokeLinecap="round" />
          <line x1="64" y1="108" x2="122" y2="108" stroke="#525252" strokeWidth="8" strokeLinecap="round" />
          {/* Crimson X */}
          <line
            x1="36"
            y1="36"
            x2="174"
            y2="174"
            stroke={COLORS.lightCrimson}
            strokeWidth="16"
            strokeLinecap="round"
            strokeDasharray={dash}
            strokeDashoffset={dash * (1 - slash1)}
          />
          <line
            x1="174"
            y1="36"
            x2="36"
            y2="174"
            stroke={COLORS.lightCrimson}
            strokeWidth="16"
            strokeLinecap="round"
            strokeDasharray={dash}
            strokeDashoffset={dash * (1 - slash1)}
          />
        </svg>
      </div>

      {/* Right Card: Spinning endless clock (no term limit) */}
      <div
        style={{
          width: 310,
          height: 310,
          borderRadius: 36,
          backgroundColor: "#FFFFFF",
          boxShadow: "0 20px 50px rgba(0,0,0,0.08)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: `translateY(${floatRight}px)`,
        }}
      >
        <svg width="210" height="210" viewBox="0 0 210 210">
          <circle cx="105" cy="105" r="76" fill="#EBEBEB" stroke={COLORS.lightCrimson} strokeWidth="10" />
          <g transform={`rotate(${clockSpin} 105 105)`}>
            <line x1="105" y1="105" x2="105" y2="48" stroke="#191919" strokeWidth="9" strokeLinecap="round" />
          </g>
          <g transform={`rotate(${clockSpin * 0.12} 105 105)`}>
            <line x1="105" y1="105" x2="146" y2="105" stroke={COLORS.lightCrimson} strokeWidth="9" strokeLinecap="round" />
          </g>
          <circle cx="105" cy="105" r="9" fill="#191919" />
          <text
            x="105"
            y="162"
            textAnchor="middle"
            fill={COLORS.lightCrimson}
            fontFamily="Inter, sans-serif"
            fontSize="24"
            fontWeight="900"
          >
            ∞
          </text>
        </svg>
      </div>
    </div>
  );
};

/** Scene 6: Resolution — MANY glowing cyan nodes vs fading ONE node on Dark Void */
export const ManyVsOneHero: React.FC = () => {
  const frame = useCurrentFrame();
  const breath = 1 + Math.sin(frame / 18) * 0.04;
  const ringRot = frame * 0.35;
  const oneFade = interpolate(frame, [40, 120], [1, 0.38], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutCubic,
  });

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="620" height="360" viewBox="0 0 620 360" style={{ overflow: "visible" }}>
        <defs>
          <radialGradient id="resCyanGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={COLORS.darkResolutionCyan} stopOpacity="0.34" />
            <stop offset="70%" stopColor={COLORS.darkResolutionCyan} stopOpacity="0.06" />
            <stop offset="100%" stopColor="#080808" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Left: MANY (Luminous Cyan Constellation) */}
        <g transform={`translate(186, 180) scale(${breath})`}>
          <circle cx="0" cy="0" r="144" fill="url(#resCyanGlow)" />
          <circle cx="0" cy="0" r="96" fill="none" stroke={COLORS.darkResolutionCyan} strokeOpacity="0.45" strokeWidth="3" />
          <g transform={`rotate(${ringRot})`}>
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              return (
                <circle
                  key={deg}
                  cx={Math.cos(rad) * 96}
                  cy={Math.sin(rad) * 96}
                  r="11"
                  fill={COLORS.darkMonitorGlow}
                />
              );
            })}
          </g>
          <circle cx="0" cy="0" r="36" fill="#0A282B" stroke={COLORS.darkResolutionCyan} strokeWidth="4" />
          <text
            x="0"
            y="8"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="Inter, sans-serif"
            fontSize="18"
            fontWeight="800"
            letterSpacing="1.6"
          >
            MANY
          </text>
        </g>

        {/* Right: ONE (Isolated lone dot) */}
        <g transform="translate(466, 180)" opacity={oneFade}>
          <circle cx="0" cy="0" r="76" fill="none" stroke="#525252" strokeOpacity="0.45" strokeWidth="2.5" strokeDasharray="8 8" />
          <circle cx="0" cy="0" r="24" fill="#FFFFFF" />
          <text
            x="0"
            y="124"
            textAnchor="middle"
            fill="#B8B8B8"
            fontFamily="Inter, sans-serif"
            fontSize="18"
            fontWeight="800"
            letterSpacing="3"
          >
            ONE
          </text>
        </g>
      </svg>
    </div>
  );
};
