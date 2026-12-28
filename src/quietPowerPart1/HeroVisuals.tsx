import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { COLORS } from "../kit/scene/types";

const easeOutQuint = Easing.out(Easing.poly(5));
const easeOutCubic = Easing.out(Easing.cubic);

const GOLD = "#F4C44E";
const SAPPHIRE = "#1E4E79";
const SAPPHIRE_DARK = "#0F2B46";

/** S1: Split frantic crimson rush wave vs calm 3-second sapphire ring */
export const HookRushHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 14], [0.94, 1], {
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const calmActive = frame >= 142;
  const calmProg = interpolate(frame, [142, 320], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const floatY = Math.sin(frame / 18) * 5;
  const spikeBars = [38, 72, 26, 86, 48, 78, 30, 82, 54, 70];

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", transform: `translateY(${floatY}px) scale(${enter})` }}>
      <svg width="680" height="360" viewBox="0 0 680 360" style={{ overflow: "visible" }}>
        {/* Left Card: Rushing */}
        <g opacity={calmActive ? 0.36 : 1}>
          <rect x="28" y="46" width="290" height="268" rx="30" fill="#170E0E" stroke={COLORS.darkCrimson} strokeWidth="3" />
          <text x="173" y="96" textAnchor="middle" fill="#FF7373" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900" letterSpacing="3">
            RUSH
          </text>
          {spikeBars.map((h, i) => {
            const anim = 0.72 + 0.28 * Math.sin(frame / 4 + i * 1.4);
            const bh = h * anim;
            return (
              <rect
                key={i}
                x={62 + i * 22}
                y={192 - bh / 2}
                width="12"
                height={bh}
                rx="6"
                fill={COLORS.darkCrimson}
              />
            );
          })}
          <text x="173" y="278" textAnchor="middle" fill="#B8B8B8" fontFamily="Inter, sans-serif" fontSize="19" fontWeight="700">
            0.2s panic
          </text>
        </g>

        {/* Right Card: Calm 3s Pause */}
        <g opacity={calmActive ? 1 : 0.45}>
          <rect x="362" y="46" width="290" height="268" rx="30" fill="#0B1926" stroke={SAPPHIRE} strokeWidth="4" />
          <text x="507" y="96" textAnchor="middle" fill="#8EC5F0" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900" letterSpacing="3">
            PAUSE
          </text>
          <circle cx="507" cy="182" r="56" fill="none" stroke="#1E3B57" strokeWidth="10" />
          <circle
            cx="507"
            cy="182"
            r="56"
            fill="none"
            stroke="#59A8EB"
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={352}
            strokeDashoffset={352 * (1 - calmProg)}
            transform="rotate(-90 507 182)"
          />
          <text x="507" y="196" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="42" fontWeight="900">
            3s
          </text>
          <text x="507" y="278" textAnchor="middle" fill="#CBE1F4" fontFamily="Inter, sans-serif" fontSize="19" fontWeight="700">
            calm control
          </text>
        </g>
      </svg>
    </div>
  );
};

/** S2: Three stacked everyday pressure cards (BOSS / FRIEND / GUILT) */
export const ThreePressuresHero: React.FC = () => {
  const frame = useCurrentFrame();
  const active = frame < 144 ? 0 : frame < 268 ? 1 : 2;
  const items = [
    { tag: "BOSS", title: "Deadline", sub: "Need it today", icon: "⏱" },
    { tag: "FRIEND", title: "Big Favor", sub: "Right now?", icon: "🙋" },
    { tag: "GUILT", title: "Pressure", sub: "Say yes fast", icon: "⚡" },
  ];

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: 26 }}>
      {items.map((it, i) => {
        const isOn = i === active;
        const float = Math.sin(frame / 18 + i * 1.2) * 4;
        return (
          <div
            key={it.tag}
            style={{
              width: 248,
              height: 292,
              borderRadius: 30,
              backgroundColor: isOn ? "#FFFFFF" : "#E0E0E0",
              border: `4px solid ${isOn ? SAPPHIRE : "#CACACA"}`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              transform: `translateY(${float}px) scale(${isOn ? 1.06 : 0.92})`,
              opacity: isOn ? 1 : 0.48,
              boxShadow: isOn ? "0 20px 44px rgba(30,78,121,0.18)" : "none",
            }}
          >
            <div style={{ fontSize: 56, marginBottom: 14 }}>{it.icon}</div>
            <div style={{ fontFamily: "Inter, sans-serif", fontSize: 18, fontWeight: 900, letterSpacing: 3, color: SAPPHIRE }}>
              {it.tag}
            </div>
            <div style={{ fontFamily: "Georgia, serif", fontSize: 30, fontWeight: 700, color: "#191919", marginTop: 8 }}>
              {it.title}
            </div>
            <div style={{ fontFamily: "Inter, sans-serif", fontSize: 18, fontWeight: 600, color: "#606060", marginTop: 6 }}>
              {it.sub}
            </div>
          </div>
        );
      })}
    </div>
  );
};

/** S3: Dark Void — Panicked rushing waveform vs calm steady sapphire line */
export const RushVsPauseHero: React.FC = () => {
  const frame = useCurrentFrame();
  const rushCount = 16;
  const calmY = 238;
  const pulse = Math.sin(frame / 10) * 3;

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="680" height="360" viewBox="0 0 680 360" style={{ overflow: "visible" }}>
        <rect x="34" y="32" width="612" height="296" rx="32" fill="#121212" stroke="#2D2D2D" strokeWidth="3" />
        {/* Top half: Panicked rushing bars */}
        <text x="72" y="78" fill={COLORS.darkCrimson} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900" letterSpacing="3">
          PANIC RUSH
        </text>
        {Array.from({ length: rushCount }).map((_, i) => {
          const h = 24 + 44 * Math.abs(Math.sin(frame / 4.2 + i * 0.9));
          return (
            <rect
              key={i}
              x={72 + i * 34}
              y={132 - h / 2}
              width="16"
              height={h}
              rx="8"
              fill={COLORS.darkCrimson}
              opacity="0.88"
            />
          );
        })}

        {/* Divider */}
        <line x1="68" y1="184" x2="612" y2="184" stroke="#2B2B2B" strokeWidth="2" strokeDasharray="8 8" />

        {/* Bottom half: Calm 3s silence wave */}
        <text x="72" y="218" fill="#59A8EB" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900" letterSpacing="3">
          3-SEC SILENCE
        </text>
        <path
          d={`M72 ${calmY + pulse} Q200 ${calmY - pulse} 340 ${calmY} T608 ${calmY + pulse * 0.5}`}
          fill="none"
          stroke="#59A8EB"
          strokeWidth="8"
          strokeLinecap="round"
        />
        <circle cx={72 + ((frame * 2.2) % 536)} cy={calmY} r="9" fill="#FFFFFF" />
        <text x="608" y="294" textAnchor="end" fill="#8C8C8C" fontFamily="Inter, sans-serif" fontSize="18" fontWeight="700">
          steady breath · zero excuses
        </text>
      </svg>
    </div>
  );
};

/** S4: Sapphire canvas — Power gauge draining away when rushing */
export const HandsAwayPowerHero: React.FC = () => {
  const frame = useCurrentFrame();
  const level = interpolate(frame, [0, 145], [0.92, 0.22], {
    extrapolateRight: "clamp",
    easing: easeOutCubic,
  });
  const floatY = Math.sin(frame / 18) * 5;

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", transform: `translateY(${floatY}px)` }}>
      <svg width="620" height="340" viewBox="0 0 620 340" style={{ overflow: "visible" }}>
        <rect x="44" y="42" width="532" height="256" rx="34" fill={SAPPHIRE_DARK} stroke="#4C82B0" strokeOpacity="0.5" strokeWidth="2.5" />
        <text x="310" y="98" textAnchor="middle" fill="#CBE1F4" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900" letterSpacing="4">
          YOUR POWER
        </text>
        {/* Rail */}
        <rect x="92" y="140" width="436" height="58" rx="29" fill="#0A1D30" stroke="#36628A" strokeWidth="2" />
        {/* Draining Gold Bar */}
        <rect x="98" y="146" width={424 * level} height="46" rx="23" fill={level > 0.45 ? GOLD : "#E05A5A"} />
        <text x="310" y="252" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="28" fontWeight="900" letterSpacing="2">
          {Math.round(level * 100)}%
        </text>
      </svg>
    </div>
  );
};

/** S5: Light Studio — Pressure-transfer seesaw with heavy ball rolling back */
export const HeavyBallHero: React.FC = () => {
  const frame = useCurrentFrame();
  // 0-220: ball sits near YOU; 220-344: YOU catch it (tilt left); 344-520: calm silence rolls ball RIGHT back to THEM!
  const rollBack = interpolate(frame, [360, 495], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutCubic,
  });
  const tiltDeg = interpolate(rollBack, [0, 1], [-10, 10]);
  const ballX = interpolate(rollBack, [0, 1], [-150, 150]);
  const ballSpin = rollBack * 360;

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="680" height="360" viewBox="0 0 680 360" style={{ overflow: "visible" }}>
        {/* Labels */}
        <text x="148" y="92" textAnchor="middle" fill="#525252" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900" letterSpacing="3">
          YOU
        </text>
        <text x="532" y="92" textAnchor="middle" fill={SAPPHIRE} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900" letterSpacing="3">
          THEM
        </text>

        {/* Fulcrum triangle */}
        <polygon points="340,224 292,312 388,312" fill={SAPPHIRE} />

        {/* Tilting beam */}
        <g transform={`translate(340, 224) rotate(${tiltDeg})`}>
          <rect x="-250" y="-12" width="500" height="24" rx="12" fill="#2A2A2A" />
          {/* Heavy Ball */}
          <g transform={`translate(${ballX}, -58) rotate(${ballSpin})`}>
            <circle cx="0" cy="0" r="46" fill={SAPPHIRE} stroke="#0F2B46" strokeWidth="4" />
            <text x="0" y="7" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="14" fontWeight="900" letterSpacing="1">
              PRESSURE
            </text>
          </g>
        </g>

        {/* Return arrow cue */}
        <path
          d="M230 120 Q340 62 450 120"
          fill="none"
          stroke={SAPPHIRE}
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray="10 8"
          opacity={interpolate(frame, [355, 410], [0.15, 0.9], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
        />
      </svg>
    </div>
  );
};

/** S6: Sapphire — Animated 3-2-1 pulse countdown meter synced to exact VO frames (113, 149, 218) */
export const Countdown321Hero: React.FC = () => {
  const frame = useCurrentFrame();
  const activeStep = frame < 113 ? 0 : frame < 149 ? 1 : frame < 218 ? 2 : 3;
  const ringProg = interpolate(frame, [95, 250], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pop = activeStep === 0 ? 1 : interpolate(
    frame,
    activeStep === 1 ? [113, 128] : activeStep === 2 ? [149, 164] : [218, 234],
    [1.18, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutQuint }
  );

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="420" height="380" viewBox="0 0 420 380" style={{ overflow: "visible" }}>
        <circle cx="210" cy="190" r="136" fill={SAPPHIRE_DARK} stroke="#36648D" strokeWidth="4" />
        {/* Progress Arc */}
        <circle
          cx="210"
          cy="190"
          r="156"
          fill="none"
          stroke={GOLD}
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={980}
          strokeDashoffset={980 * (1 - ringProg)}
          transform="rotate(-90 210 190)"
        />
        {/* 3 Step Dots */}
        {[1, 2, 3].map((n, i) => (
          <circle
            key={n}
            cx={162 + i * 48}
            cy="272"
            r="9"
            fill={activeStep >= n ? GOLD : "#2D557A"}
          />
        ))}
        {/* Main Counter Digit */}
        <g transform={`translate(210, 198) scale(${pop})`}>
          <text
            x="0"
            y="18"
            textAnchor="middle"
            fill={activeStep === 3 ? GOLD : "#FFFFFF"}
            fontFamily="Inter, sans-serif"
            fontSize="132"
            fontWeight="900"
          >
            {activeStep === 0 ? "3s" : activeStep}
          </text>
        </g>
      </svg>
    </div>
  );
};

/** S7: Dark Void — Calm posture checks (No Sighing / No Grin / Steady Eyes) */
export const CalmPostureHero: React.FC = () => {
  const frame = useCurrentFrame();
  const eyesOn = frame >= 148;
  const breath = 1 + Math.sin(frame / 18) * 0.04;

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="640" height="340" viewBox="0 0 640 340" style={{ overflow: "visible" }}>
        <rect x="44" y="40" width="552" height="260" rx="34" fill="#10181B" stroke={COLORS.darkCyan} strokeOpacity="0.45" strokeWidth="3" />
        {/* Calm eye symbol */}
        <g transform={`translate(320, 152) scale(${breath})`}>
          <path
            d="M-128 0 Q0 -88 128 0 Q0 88 -128 0 Z"
            fill="#0A2329"
            stroke={eyesOn ? COLORS.darkCyan : "#5F7880"}
            strokeWidth="6"
          />
          <circle cx="0" cy="0" r="36" fill={eyesOn ? COLORS.darkCyan : "#4D646B"} />
          <circle cx="0" cy="0" r="14" fill="#081214" />
        </g>
        {/* 3 mini status pills */}
        {[
          { x: 146, label: "NO SIGH", on: frame >= 10 },
          { x: 320, label: "NO GRIN", on: frame >= 82 },
          { x: 494, label: "STEADY", on: frame >= 148 },
        ].map((p) => (
          <g key={p.label}>
            <rect x={p.x - 74} y="238" width="148" height="40" rx="20" fill={p.on ? "#0E343D" : "#181E20"} stroke={p.on ? COLORS.darkCyan : "#384447"} strokeWidth="2" />
            <text x={p.x} y="264" textAnchor="middle" fill={p.on ? COLORS.darkCyan : "#6B7B80"} fontFamily="Inter, sans-serif" fontSize="16" fontWeight="900" letterSpacing="2">
              {p.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
};

/** S8: Light Studio — Pressure gauge dropping smoothly to mint SMALLER ASK */
export const WatchShiftHero: React.FC = () => {
  const frame = useCurrentFrame();
  const drop = interpolate(frame, [40, 350], [0.92, 0.32], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutCubic,
  });
  const isMint = drop < 0.56;
  const barColor = isMint ? COLORS.lightMint : "#D65A5A";

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="640" height="350" viewBox="0 0 640 350" style={{ overflow: "visible" }}>
        <rect x="44" y="40" width="552" height="270" rx="34" fill="#FFFFFF" stroke="#DCDCDC" strokeWidth="2" />
        <text x="320" y="96" textAnchor="middle" fill="#525252" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900" letterSpacing="3">
          THEIR PRESSURE
        </text>
        <rect x="96" y="138" width="448" height="48" rx="24" fill="#EBEBEB" />
        <rect x="96" y="138" width={448 * drop} height="48" rx="24" fill={barColor} />
        <text x="320" y="250" textAnchor="middle" fill={barColor} fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900" letterSpacing="2">
          {isMint ? "SOFTENED ✓" : "SCRAMBLING..."}
        </text>
      </svg>
    </div>
  );
};

/** S9: Sapphire — Clean screenshot-worthy word-for-word boundary script card */
export const ScriptCardHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 18], [0.94, 1], {
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const floatY = Math.sin(frame / 20) * 4;

  return (
    <div
      style={{
        width: 820,
        minHeight: 310,
        borderRadius: 34,
        backgroundColor: "#FFFFFF",
        border: `5px solid ${GOLD}`,
        boxShadow: "0 24px 60px rgba(0,0,0,0.34)",
        padding: "36px 46px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        transform: `translateY(${floatY}px) scale(${enter})`,
      }}
    >
      <div
        style={{
          fontFamily: "Inter, sans-serif",
          fontSize: 20,
          fontWeight: 900,
          letterSpacing: 4,
          color: SAPPHIRE,
          marginBottom: 20,
        }}
      >
        SAY THIS WORD-FOR-WORD
      </div>
      <div
        style={{
          fontFamily: "Georgia, serif",
          fontSize: 44,
          fontWeight: 700,
          lineHeight: 1.28,
          color: "#112233",
          textAlign: "center",
        }}
      >
        “Let me think about that, and I’ll get back to you tomorrow.”
      </div>
    </div>
  );
};

/** S10: Dark Void — Calm breathing shield & compass resolving hold */
export const ClosingShieldHero: React.FC = () => {
  const frame = useCurrentFrame();
  const breath = 1 + Math.sin(frame / 22) * 0.035;

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="460" height="380" viewBox="0 0 460 380" style={{ overflow: "visible" }}>
        <defs>
          <radialGradient id="qpEndGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={COLORS.darkResolutionCyan} stopOpacity="0.30" />
            <stop offset="70%" stopColor={COLORS.darkResolutionCyan} stopOpacity="0.06" />
            <stop offset="100%" stopColor="#080808" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="230" cy="190" r={185 * breath} fill="url(#qpEndGlow)" />
        <g transform={`translate(230, 190) scale(${breath})`}>
          <path
            d="M0 -116 L96 -74 V14 C96 76 52 120 0 140 C-52 120 -96 76 -96 14 V-74 Z"
            fill="#0A2026"
            stroke={COLORS.darkResolutionCyan}
            strokeWidth="6"
            strokeLinejoin="round"
          />
          <circle cx="0" cy="0" r="46" fill="none" stroke={COLORS.darkMonitorGlow} strokeWidth="4" />
          <text x="0" y="16" textAnchor="middle" fill={COLORS.darkMonitorGlow} fontFamily="Inter, sans-serif" fontSize="48" fontWeight="900">
            3s
          </text>
        </g>
      </svg>
    </div>
  );
};
