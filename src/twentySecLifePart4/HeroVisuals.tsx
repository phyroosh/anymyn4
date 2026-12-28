import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";

const easeOutQuint = Easing.out(Easing.poly(5));
const easeInOutCubic = Easing.inOut(Easing.cubic);

const GOLD = "#F4C44E";
const SAPPHIRE = "#1E4E79";
const CYAN = "#00E5FF";
const CRIMSON = "#D32F2F";
const RES_CYAN = "#38E1E5";

/** Scene 1: Twin silhouettes leaning back in sync on Dark Void (visible at frame 0) */
export const TwinLeanHookHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 16], [0.94, 1], {
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const floatY = Math.sin(frame / 22) * 5;
  const leanDeg = interpolate(frame, [45, 118, 195, 280], [0, -14, -14, -10], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeInOutCubic,
  });
  const pulse = interpolate(frame, [160, 210, 260], [0.25, 1, 0.45], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ringR = 88 + (frame % 75) * 1.45;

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
          <radialGradient id="twinGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={CYAN} stopOpacity="0.28" />
            <stop offset="100%" stopColor="#080808" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="280" cy="200" r="175" fill="url(#twinGlow)" />
        {/* Expanding sync echo ring */}
        <circle
          cx="280"
          cy="196"
          r={ringR}
          fill="none"
          stroke={CYAN}
          strokeWidth="2.5"
          strokeOpacity={pulse * 0.45 * (1 - (frame % 75) / 75)}
        />
        <circle
          cx="280"
          cy="196"
          r="98"
          fill="none"
          stroke={CYAN}
          strokeWidth="2"
          strokeDasharray="6 10"
          strokeOpacity={0.35 + pulse * 0.3}
        />

        {/* Shared table line */}
        <rect x="234" y="254" width="92" height="10" rx="5" fill="#1C2B3A" stroke={CYAN} strokeOpacity="0.45" strokeWidth="2" />
        <rect x="275" y="264" width="10" height="72" rx="4" fill="#1C2B3A" />

        {/* Left silhouette leaning back */}
        <g transform={`translate(174, 310) rotate(${leanDeg})`}>
          <circle cx="0" cy="-164" r="32" fill="#0F2233" stroke={CYAN} strokeWidth="4" />
          <path d="M-40 -52 C-40 -114 40 -114 40 -52 L44 0 L-44 0 Z" fill="#16324A" stroke={CYAN} strokeWidth="3.5" />
        </g>

        {/* Right silhouette mirroring lean back */}
        <g transform={`translate(386, 310) rotate(${-leanDeg})`}>
          <circle cx="0" cy="-164" r="32" fill="#0F2233" stroke={CYAN} strokeWidth="4" />
          <path d="M-40 -52 C-40 -114 40 -114 40 -52 L44 0 L-44 0 Z" fill="#16324A" stroke={CYAN} strokeWidth="3.5" />
        </g>

        {/* Sync badge pill with generous padding */}
        <g transform="translate(198, 28)">
          <rect width="164" height="52" rx="26" fill="#0C1F30" stroke={CYAN} strokeWidth="2.5" />
          <text
            x="82"
            y="34"
            textAnchor="middle"
            fill={CYAN}
            fontFamily="Inter, sans-serif"
            fontSize="20"
            fontWeight="800"
            letterSpacing="2"
          >
            IN SYNC
          </text>
        </g>
      </svg>
    </div>
  );
};

/** Scene 2: Paired rhythm waveforms gliding into phase alignment (light, sapphire) */
export const MirrorWaveHero: React.FC = () => {
  const frame = useCurrentFrame();
  const phaseGap = interpolate(frame, [0, 75, 220], [1.9, 0.22, 0.14], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeInOutCubic,
  });
  const scroll = frame * 0.09;

  const buildWave = (offsetY: number, phase: number, amp: number) => {
    const pts: string[] = [];
    for (let x = 56; x <= 504; x += 12) {
      const t = (x - 56) * 0.026;
      const y = offsetY + Math.sin(t + scroll + phase) * amp;
      pts.push(`${x},${y.toFixed(1)}`);
    }
    return `M ${pts.join(" L ")}`;
  };

  const pacePop = interpolate(frame, [190, 218], [0.4, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const postPop = interpolate(frame, [224, 250], [0.4, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="390" viewBox="0 0 560 390" style={{ overflow: "visible" }}>
        <rect x="28" y="34" width="504" height="320" rx="28" fill="#FFFFFF" stroke="#D5DCE4" strokeWidth="3" />

        {/* Subtle gridlines */}
        <line x1="56" y1="154" x2="504" y2="154" stroke="#E4E9F0" strokeWidth="2" strokeDasharray="6 8" />
        <line x1="56" y1="226" x2="504" y2="226" stroke="#E4E9F0" strokeWidth="2" strokeDasharray="6 8" />

        {/* Lead wave */}
        <path d={buildWave(154, 0, 32)} fill="none" stroke="#191919" strokeWidth="6" strokeLinecap="round" />
        {/* Mirror echo wave */}
        <path d={buildWave(226, phaseGap, 28)} fill="none" stroke={SAPPHIRE} strokeWidth="6" strokeLinecap="round" />

        {/* Bottom pills with generous padding */}
        <g transform="translate(88, 286)" opacity={pacePop}>
          <rect width="168" height="46" rx="23" fill="#EDF3F9" stroke={SAPPHIRE} strokeWidth="2" />
          <text x="84" y="30" textAnchor="middle" fill={SAPPHIRE} fontFamily="Inter, sans-serif" fontSize="19" fontWeight="800" letterSpacing="1.5">
            PACE
          </text>
        </g>
        <g transform="translate(304, 286)" opacity={postPop}>
          <rect width="168" height="46" rx="23" fill="#EDF3F9" stroke={SAPPHIRE} strokeWidth="2" />
          <text x="84" y="30" textAnchor="middle" fill={SAPPHIRE} fontFamily="Inter, sans-serif" fontSize="19" fontWeight="800" letterSpacing="1.5">
            POSTURE
          </text>
        </g>

        {/* Top header tag */}
        <text x="280" y="84" textAnchor="middle" fill="#64748B" fontFamily="Inter, sans-serif" fontSize="18" fontWeight="700" letterSpacing="2.4">
          QUIET RHYTHM LOCK
        </text>
      </svg>
    </div>
  );
};

/** Scene 3: Semicircular 30% calibration dial (accent Sapphire, gold) */
export const ThirtyDialHero: React.FC = () => {
  const frame = useCurrentFrame();
  const needlePct = interpolate(frame, [0, 120, 175, 240], [12, 68, 30, 30], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeInOutCubic,
  });
  const angleRad = Math.PI - (needlePct / 100) * Math.PI;
  const cx = 280;
  const cy = 278;
  const r = 152;
  const nx = cx + Math.cos(angleRad) * (r - 18);
  const ny = cy - Math.sin(angleRad) * (r - 18);

  const lockGlow = interpolate(frame, [165, 195], [0.25, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="390" viewBox="0 0 560 390" style={{ overflow: "visible" }}>
        {/* Backplate card */}
        <rect x="44" y="34" width="472" height="320" rx="30" fill="#102F4C" stroke="#4D7BA3" strokeWidth="2.5" />

        {/* Base track arc */}
        <path
          d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`}
          fill="none"
          stroke="#2A5378"
          strokeWidth="28"
          strokeLinecap="round"
        />

        {/* Sweet spot 30% gold arc (15%–42%) */}
        <path
          d={`M ${cx - r * Math.cos(0.15 * Math.PI)} ${cy - r * Math.sin(0.15 * Math.PI)} A ${r} ${r} 0 0 1 ${cx - r * Math.cos(0.42 * Math.PI)} ${cy - r * Math.sin(0.42 * Math.PI)}`}
          fill="none"
          stroke={GOLD}
          strokeWidth="28"
          strokeLinecap="round"
          strokeOpacity={0.75 + lockGlow * 0.25}
        />

        {/* Too-much high arc indicator */}
        <path
          d={`M ${cx + r * Math.cos(0.28 * Math.PI)} ${cy - r * Math.sin(0.28 * Math.PI)} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`}
          fill="none"
          stroke="#D32F2F"
          strokeOpacity="0.45"
          strokeWidth="18"
          strokeLinecap="round"
          strokeDasharray="10 10"
        />

        {/* Needle */}
        <line x1={cx} y1={cy} x2={nx} y2={ny} stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" />
        <circle cx={cx} cy={cy} r="18" fill={GOLD} stroke="#FFFFFF" strokeWidth="5" />

        {/* Value pill */}
        <g transform="translate(146, 294)">
          <rect width="268" height="46" rx="23" fill="#0B2237" stroke={GOLD} strokeWidth="2" />
          <text x="134" y="30" textAnchor="middle" fill={GOLD} fontFamily="Inter, sans-serif" fontSize="18" fontWeight="900" letterSpacing="1.6">
            {`${Math.round(needlePct)}% SWEET SPOT`}
          </text>
        </g>

        {/* Endpoint labels */}
        <text x="104" y="324" textAnchor="middle" fill="#CBE1F4" fontFamily="Inter, sans-serif" fontSize="18" fontWeight="700">
          0%
        </text>
        <text x="456" y="324" textAnchor="middle" fill="#CBE1F4" fontFamily="Inter, sans-serif" fontSize="18" fontWeight="700">
          100%
        </text>
      </svg>
    </div>
  );
};

/** Scene 4: Two clean tactile cues — Slow Down & Wait a Beat (dark, cyan) */
export const TwoMovesHero: React.FC = () => {
  const frame = useCurrentFrame();
  const row1Active = interpolate(frame, [20, 90], [0.45, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const row2Active = interpolate(frame, [160, 210], [0.32, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const timerFill = interpolate(frame, [210, 275], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeInOutCubic,
  });
  const arrowSlide = interpolate(frame, [265, 310], [0, 32], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const circ = 2 * Math.PI * 28;

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="580" height="390" viewBox="0 0 580 390" style={{ overflow: "visible" }}>
        {/* Row 1: Slow Breath */}
        <g transform="translate(36, 48)" opacity={row1Active}>
          <rect width="508" height="126" rx="26" fill="#0E1D2B" stroke={CYAN} strokeWidth="2.5" strokeOpacity="0.65" />
          <text x="34" y="50" fill="#B8B8B8" fontFamily="Inter, sans-serif" fontSize="18" fontWeight="700" letterSpacing="2">
            CUE 01 · BREATHE SLOWER
          </text>
          <path
            d="M34 90 Q110 56, 186 90 T338 90 T472 90"
            fill="none"
            stroke={CYAN}
            strokeWidth="5"
            strokeLinecap="round"
          />
        </g>

        {/* Row 2: Wait 1 Beat, Then Lean */}
        <g transform="translate(36, 206)" opacity={row2Active}>
          <rect width="508" height="136" rx="26" fill="#0E1D2B" stroke={CYAN} strokeWidth="2.5" strokeOpacity="0.85" />
          <text x="34" y="50" fill="#B8B8B8" fontFamily="Inter, sans-serif" fontSize="18" fontWeight="700" letterSpacing="2">
            CUE 02 · WAIT A BEAT
          </text>

          {/* Timer ring */}
          <g transform="translate(88, 92)">
            <circle r="28" fill="none" stroke="#1E354B" strokeWidth="7" />
            <circle
              r="28"
              fill="none"
              stroke={CYAN}
              strokeWidth="7"
              strokeLinecap="round"
              strokeDasharray={circ}
              strokeDashoffset={circ * (1 - timerFill)}
              transform="rotate(-90)"
            />
            <text y="6" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="18" fontWeight="900">
              1s
            </text>
          </g>

          {/* Follow arrow */}
          <g transform={`translate(${188 + arrowSlide}, 92)`}>
            <line x1="0" y1="0" x2="112" y2="0" stroke={CYAN} strokeWidth="6" strokeLinecap="round" />
            <path d="M98 -14 L118 0 L98 14" fill="none" stroke={CYAN} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          </g>

          <g transform="translate(342, 69)">
            <rect width="136" height="46" rx="23" fill="#13314A" stroke={CYAN} strokeWidth="2" />
            <text x="68" y="30" textAnchor="middle" fill={CYAN} fontFamily="Inter, sans-serif" fontSize="18" fontWeight="800" letterSpacing="1.5">
              FOLLOW
            </text>
          </g>
        </g>
      </svg>
    </div>
  );
};

/** Scene 5: Stiff robot copy warning crossed out with crimson X (light, crimson) */
export const RobotWarningHero: React.FC = () => {
  const frame = useCurrentFrame();
  const shakeX = frame >= 56 && frame <= 84 ? Math.sin(frame * 2.4) * 6 : 0;
  const strikeProg = interpolate(frame, [96, 122], [0, 1], {
    extrapolateLeft: "clamp",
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
        transform: `translateX(${shakeX}px)`,
      }}
    >
      <svg width="560" height="390" viewBox="0 0 560 390" style={{ overflow: "visible" }}>
        <rect x="48" y="34" width="464" height="320" rx="30" fill="#FFFFFF" stroke="#E5CACA" strokeWidth="3" />

        {/* Two stiff robot blocks */}
        <g transform="translate(132, 108)">
          <rect width="92" height="92" rx="14" fill="#F8ECEC" stroke="#191919" strokeWidth="4" />
          <circle cx="30" cy="38" r="7" fill="#191919" />
          <circle cx="62" cy="38" r="7" fill="#191919" />
          <rect x="24" y="60" width="44" height="10" rx="3" fill="#191919" />
        </g>
        <g transform="translate(336, 108)">
          <rect width="92" height="92" rx="14" fill="#FEECEC" stroke={CRIMSON} strokeWidth="4" />
          <circle cx="30" cy="38" r="7" fill={CRIMSON} />
          <circle cx="62" cy="38" r="7" fill={CRIMSON} />
          <rect x="24" y="60" width="44" height="10" rx="3" fill={CRIMSON} />
        </g>

        {/* Jagged sawtooth link */}
        <path
          d="M236 154 L254 134 L272 174 L290 134 L308 174 L324 154"
          fill="none"
          stroke={CRIMSON}
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Big pill */}
        <g transform="translate(154, 246)">
          <rect width="252" height="58" rx="29" fill="#FEECEC" stroke={CRIMSON} strokeWidth="2.5" />
          <text x="126" y="37" textAnchor="middle" fill={CRIMSON} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900" letterSpacing="2">
            100% ROBOT COPY
          </text>
        </g>

        {/* Animated Crimson X Strike */}
        <line
          x1="150"
          y1="92"
          x2={150 + 260 * strikeProg}
          y2={92 + 190 * strikeProg}
          stroke={CRIMSON}
          strokeWidth="12"
          strokeLinecap="round"
          strokeOpacity="0.9"
        />
        <line
          x1="410"
          y1="92"
          x2={410 - 260 * strikeProg}
          y2={92 + 190 * strikeProg}
          stroke={CRIMSON}
          strokeWidth="12"
          strokeLinecap="round"
          strokeOpacity="0.9"
        />
      </svg>
    </div>
  );
};

/** Scene 6: Cozy golden shield ring cradling twin harmonious waves (accent Sapphire, gold) */
export const SafeRhythmHero: React.FC = () => {
  const frame = useCurrentFrame();
  const breath = 1 + Math.sin(frame / 28) * 0.035;
  const scroll = frame * 0.05;

  const wave = (offsetY: number, phase: number) => {
    const pts: string[] = [];
    for (let x = 152; x <= 408; x += 12) {
      const y = offsetY + Math.sin((x - 152) * 0.03 + scroll + phase) * 18;
      pts.push(`${x},${y.toFixed(1)}`);
    }
    return `M ${pts.join(" L ")}`;
  };

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="390" viewBox="0 0 560 390" style={{ overflow: "visible" }}>
        <defs>
          <radialGradient id="safeGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={GOLD} stopOpacity="0.30" />
            <stop offset="100%" stopColor={SAPPHIRE} stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="280" cy="195" r="175" fill="url(#safeGlow)" />

        <g transform={`translate(280, 195) scale(${breath}) translate(-280, -195)`}>
          <circle cx="280" cy="195" r="138" fill="#102F4C" stroke={GOLD} strokeWidth="5" />
          <circle cx="280" cy="195" r="118" fill="none" stroke="#CBE1F4" strokeOpacity="0.28" strokeWidth="2" strokeDasharray="6 8" />

          <path d={wave(178, 0)} fill="none" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />
          <path d={wave(212, 0.25)} fill="none" stroke={GOLD} strokeWidth="6" strokeLinecap="round" />
        </g>

        <g transform="translate(186, 326)">
          <rect width="188" height="44" rx="22" fill="#0B2237" stroke={GOLD} strokeWidth="2" />
          <text x="94" y="29" textAnchor="middle" fill={GOLD} fontFamily="Inter, sans-serif" fontSize="19" fontWeight="800" letterSpacing="2">
            FEELS SAFE
          </text>
        </g>
      </svg>
    </div>
  );
};

/** Scene 7: Loop seal — returns to opening twin silhouettes inside glowing cyan ring */
export const LoopSealHero: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 1 + Math.sin(frame / 18) * 0.03;

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="390" viewBox="0 0 560 390" style={{ overflow: "visible" }}>
        <defs>
          <radialGradient id="sealGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={RES_CYAN} stopOpacity="0.28" />
            <stop offset="100%" stopColor="#080808" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="280" cy="195" r="170" fill="url(#sealGlow)" />
        <g transform={`translate(280, 195) scale(${pulse}) translate(-280, -195)`}>
          <circle cx="280" cy="195" r="126" fill="#0B1B28" stroke={RES_CYAN} strokeWidth="4" />

          {/* Left mini twin */}
          <g transform="translate(220, 250) rotate(-10)">
            <circle cx="0" cy="-98" r="22" fill="#132D42" stroke={RES_CYAN} strokeWidth="3.5" />
            <path d="M-28 -32 C-28 -72 28 -72 28 -32 L30 0 L-30 0 Z" fill="#173852" stroke={RES_CYAN} strokeWidth="3" />
          </g>

          {/* Right mini twin */}
          <g transform="translate(340, 250) rotate(10)">
            <circle cx="0" cy="-98" r="22" fill="#132D42" stroke={RES_CYAN} strokeWidth="3.5" />
            <path d="M-28 -32 C-28 -72 28 -72 28 -32 L30 0 L-30 0 Z" fill="#173852" stroke={RES_CYAN} strokeWidth="3" />
          </g>
        </g>
      </svg>
    </div>
  );
};
