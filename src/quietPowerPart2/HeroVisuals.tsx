import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { COLORS } from "../kit/scene/types";

const easeOutQuint = Easing.out(Easing.poly(5));
const easeOutCubic = Easing.out(Easing.cubic);

const GOLD = "#F4C44E";
const SAPPHIRE = "#1E4E79";
const SAPPHIRE_DARK = "#0F2B46";
const MINT = "#10B981";

/** S1: Heavy shrinking "SORRY" speech tag dropping downward on a plumb line */
export const HookSorryHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 14], [0.94, 1], {
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const dropY = interpolate(frame, [40, 120], [0, 34], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutCubic,
  });
  const shrink = interpolate(frame, [130, 260], [1, 0.78], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutCubic,
  });
  const ringOpacity = interpolate(frame, [120, 240], [0.25, 0.7], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const floatY = Math.sin(frame / 18) * 4;

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", transform: `translateY(${floatY}px) scale(${enter})` }}>
      <svg width="680" height="360" viewBox="0 0 680 360" style={{ overflow: "visible" }}>
        {/* Contracting room boundary ring */}
        <circle cx="340" cy="180" r={150 * shrink + 16} fill="none" stroke={COLORS.darkCrimson} strokeWidth="2.5" strokeDasharray="10 10" opacity={ringOpacity} />
        <line x1="340" y1="24" x2="340" y2={92 + dropY} stroke="#555" strokeWidth="2" strokeDasharray="6 6" />
        {/* Shrinking shadow */}
        <ellipse cx="340" cy="306" rx={110 * shrink} ry="14" fill="#000" opacity="0.55" />
        {/* Heavy speech tag */}
        <g transform={`translate(340, ${168 + dropY}) scale(${shrink})`}>
          <rect x="-180" y="-66" width="360" height="122" rx="28" fill="#1C0E10" stroke={COLORS.darkCrimson} strokeWidth="4" />
          <polygon points="-18,56 18,56 0,84" fill="#1C0E10" stroke={COLORS.darkCrimson} strokeWidth="4" strokeLinejoin="round" />
          <rect x="-24" y="48" width="48" height="14" fill="#1C0E10" />
          <text x="0" y="-12" textAnchor="middle" fill="#FF8A8A" fontFamily="Inter, sans-serif" fontSize="18" fontWeight="800" letterSpacing="4">
            REFLEX TAG
          </text>
          <text x="0" y="34" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="46" fontWeight="900" letterSpacing="3">
            &ldquo;SORRY&rdquo;
          </text>
        </g>
      </svg>
    </div>
  );
};

/** S2: Three stacked everyday reflex trigger cards lighting up in sequence */
export const TinyReflexHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 14], [0.94, 1], {
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const triggers = [
    { label: "BEFORE A QUESTION", tag: "sorry...", at: 155 },
    { label: "BEFORE AN EMAIL", tag: "sorry...", at: 238 },
    { label: "SOMEONE BUMPS YOU", tag: "sorry!", at: 326 },
  ];

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${enter})` }}>
      <svg width="680" height="360" viewBox="0 0 680 360" style={{ overflow: "visible" }}>
        {triggers.map((item, idx) => {
          const y = 38 + idx * 102;
          const active = frame >= item.at;
          const pop = interpolate(frame, [item.at, item.at + 12], [0.92, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: easeOutQuint,
          });
          return (
            <g key={item.label} transform={`translate(340, ${y + 40}) scale(${active ? pop : 0.96})`} opacity={active ? 1 : 0.42}>
              <rect x="-296" y="-40" width="592" height="80" rx="22" fill={active ? "#FFFFFF" : "#EAE6DF"} stroke={active ? SAPPHIRE : "#C9C4BA"} strokeWidth={active ? 3.5 : 2} />
              <circle cx="-250" cy="0" r="18" fill={active ? SAPPHIRE : "#B8B2A6"} />
              <text x="-250" y="6" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="18" fontWeight="900">
                {idx + 1}
              </text>
              <text x="-208" y="8" textAnchor="start" fill="#191919" fontFamily="Inter, sans-serif" fontSize="24" fontWeight="800" letterSpacing="1">
                {item.label}
              </text>
              <rect x="134" y="-22" width="136" height="44" rx="22" fill={active ? "#FCE7E7" : "#DEDAD2"} stroke={active ? COLORS.darkCrimson : "transparent"} strokeWidth="2" />
              <text x="202" y="7" textAnchor="middle" fill={active ? "#B91C1C" : "#777"} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="800">
                {item.tag}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};

/** S3: Warmth & politeness shield validating the good intention */
export const TheCatchHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 14], [0.94, 1], {
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const pulse = 1 + 0.045 * Math.sin(frame / 14);
  const haloOp = interpolate(frame, [100, 220], [0.25, 0.72], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${enter})` }}>
      <svg width="680" height="360" viewBox="0 0 680 360" style={{ overflow: "visible" }}>
        <circle cx="340" cy="176" r={126 * pulse} fill="none" stroke={GOLD} strokeWidth="2.5" strokeDasharray="8 8" opacity={haloOp} />
        <circle cx="340" cy="176" r="96" fill={SAPPHIRE_DARK} stroke={GOLD} strokeWidth="4" />
        {/* Warm heart emblem */}
        <path
          d="M340 218 C340 218 286 184 286 149 C286 128 304 114 322 114 C332 114 338 120 340 126 C342 120 348 114 358 114 C376 114 394 128 394 149 C394 184 340 218 340 218 Z"
          fill={GOLD}
        />
        <rect x="200" y="290" width="280" height="48" rx="24" fill="rgba(255,255,255,0.14)" stroke="rgba(244,196,78,0.65)" strokeWidth="2" />
        <text x="340" y="321" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="21" fontWeight="800" letterSpacing="2">
          WARM &amp; POLITE
        </text>
      </svg>
    </div>
  );
};

/** S4: Overhead spotlight hunting an empty "NO FAULT" ring */
export const FlawSpotlightHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 14], [0.94, 1], {
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const sweepX = Math.sin(frame / 22) * 32;
  const focus = interpolate(frame, [150, 220], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const curX = sweepX * (1 - focus);

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${enter})` }}>
      <svg width="680" height="360" viewBox="0 0 680 360" style={{ overflow: "visible" }}>
        {/* Lamp head */}
        <rect x="292" y="18" width="96" height="24" rx="8" fill="#2A2A2A" stroke="#666" strokeWidth="2" />
        {/* Spotlight cone */}
        <polygon points={`308,42 372,42 ${490 + curX},280 ${190 + curX},280`} fill="rgba(239, 68, 68, 0.16)" />
        {/* Target empty flaw circle */}
        <ellipse cx={340 + curX} cy="276" rx="146" ry="38" fill="none" stroke={COLORS.darkCrimson} strokeWidth="3.5" strokeDasharray="12 10" />
        <text x={340 + curX} y="283" textAnchor="middle" fill="#FF8A8A" fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900" letterSpacing="4">
          NO REAL FAULT
        </text>
        {/* Crosshair dot */}
        <circle cx={340 + curX} cy="196" r="24" fill="none" stroke={COLORS.darkCrimson} strokeWidth="2.5" opacity={0.45 + 0.55 * focus} />
        <line x1={340 + curX - 36} y1="196" x2={340 + curX + 36} y2="196" stroke={COLORS.darkCrimson} strokeWidth="2" opacity={0.45 + 0.55 * focus} />
        <line x1={340 + curX} y1="160" x2={340 + curX} y2="232" stroke={COLORS.darkCrimson} strokeWidth="2" opacity={0.45 + 0.55 * focus} />
      </svg>
    </div>
  );
};

/** S5: Dual swap arrows keeping WARMTH and dropping GUILT */
export const TwoWordSwapHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 14], [0.94, 1], {
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const spin = interpolate(frame, [66, 130], [0, 180], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const dropGuilt = interpolate(frame, [244, 286], [0, 32], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutCubic,
  });

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${enter})` }}>
      <svg width="680" height="360" viewBox="0 0 680 360" style={{ overflow: "visible" }}>
        {/* Left Pill: Guilt drops */}
        <g transform={`translate(154, ${180 + dropGuilt})`} opacity={frame >= 244 ? 0.5 : 0.9}>
          <rect x="-126" y="-56" width="252" height="112" rx="28" fill="#F2ECE8" stroke="#D14343" strokeWidth="3.5" />
          <text x="0" y="-8" textAnchor="middle" fill="#B91C1C" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900" letterSpacing="2">
            GUILT
          </text>
          <text x="0" y="28" textAnchor="middle" fill="#666" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="700">
            drop it
          </text>
          {frame >= 244 && <line x1="-90" y1="-14" x2="90" y2="-14" stroke="#B91C1C" strokeWidth="5" strokeLinecap="round" />}
        </g>

        {/* Center rotating swap arrows */}
        <g transform={`translate(340, 180) rotate(${spin})`}>
          <circle cx="0" cy="0" r="46" fill={SAPPHIRE} />
          <path d="M-20 -10 L14 -10 L6 -20 M20 10 L-14 10 L-6 20" fill="none" stroke="#FFFFFF" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        {/* Right Pill: Warmth stays */}
        <g transform="translate(526, 180)">
          <rect x="-126" y="-56" width="252" height="112" rx="28" fill="#EBF4FC" stroke={SAPPHIRE} strokeWidth="4" />
          <text x="0" y="-8" textAnchor="middle" fill={SAPPHIRE} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900" letterSpacing="2">
            WARMTH
          </text>
          <text x="0" y="28" textAnchor="middle" fill="#1E4E79" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="800">
            keep it ✓
          </text>
        </g>
      </svg>
    </div>
  );
};

/** Reusable two-tier Swap Card SVG helper for S6, S7, S8 */
const SwapCardVisual: React.FC<{
  avoid: string;
  use: string;
  swapAt: number;
  cardBg: string;
  topBg: string;
  topStroke: string;
  topText: string;
  botBg: string;
  botStroke: string;
  botText: string;
  arrowColor: string;
}> = ({ avoid, use, swapAt, cardBg, topBg, topStroke, topText, botBg, botStroke, botText, arrowColor }) => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 14], [0.94, 1], {
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const flipped = frame >= swapAt;
  const glow = interpolate(frame, [swapAt, swapAt + 14], [0.92, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${enter})` }}>
      <svg width="680" height="360" viewBox="0 0 680 360" style={{ overflow: "visible" }}>
        <rect x="26" y="18" width="628" height="324" rx="34" fill={cardBg} stroke="rgba(255,255,255,0.16)" strokeWidth="2" />
        {/* Top: Avoid pill */}
        <g opacity={flipped ? 0.45 : 1}>
          <rect x="74" y="48" width="532" height="96" rx="24" fill={topBg} stroke={topStroke} strokeWidth="3" />
          <text x="340" y="106" textAnchor="middle" fill={topText} fontFamily="Inter, sans-serif" fontSize="30" fontWeight="800">
            {avoid}
          </text>
          {flipped && <line x1="120" y1="96" x2="560" y2="96" stroke="#EF4444" strokeWidth="5" strokeLinecap="round" />}
        </g>

        {/* Center swap arrow */}
        <circle cx="340" cy="180" r="28" fill={arrowColor} />
        <path d="M340 166 L340 194 M330 184 L340 194 L350 184" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />

        {/* Bottom: Use pill */}
        <g transform={`translate(340, 264) scale(${flipped ? glow : 0.96})`} opacity={flipped ? 1 : 0.5}>
          <rect x="-266" y="-48" width="532" height="96" rx="24" fill={botBg} stroke={botStroke} strokeWidth="4" />
          <text x="0" y="10" textAnchor="middle" fill={botText} fontFamily="Inter, sans-serif" fontSize="31" fontWeight="900">
            {use}
          </text>
        </g>
      </svg>
    </div>
  );
};

/** S6: Late -> Thanks for waiting */
export const SwapLateHero: React.FC = () => (
  <SwapCardVisual
    avoid="“Sorry I’m late”"
    use="“Thanks for waiting”"
    swapAt={146}
    cardBg={SAPPHIRE_DARK}
    topBg="rgba(255,255,255,0.08)"
    topStroke="rgba(255,138,138,0.65)"
    topText="#CBE1F4"
    botBg="#163B5D"
    botStroke={GOLD}
    botText={GOLD}
    arrowColor={GOLD}
  />
);

/** S7: Bother -> Thanks for your time */
export const SwapBotherHero: React.FC = () => (
  <SwapCardVisual
    avoid="“Sorry to bother you”"
    use="“Thanks for your time”"
    swapAt={122}
    cardBg="#121212"
    topBg="#1F1212"
    topStroke={COLORS.darkCrimson}
    topText="#B8B8B8"
    botBg="#0B2228"
    botStroke={COLORS.darkCyan}
    botText={COLORS.darkCyan}
    arrowColor={SAPPHIRE}
  />
);

/** S8: Slow reply -> Thanks for your patience */
export const SwapPatienceHero: React.FC = () => (
  <SwapCardVisual
    avoid="“Sorry for the slow reply”"
    use="“Thanks for your patience”"
    swapAt={170}
    cardBg="#EFECE6"
    topBg="#F8EFEF"
    topStroke="#D14343"
    topText="#666666"
    botBg="#E8F8F1"
    botStroke={MINT}
    botText="#065F46"
    arrowColor={MINT}
  />
);

/** S9: Trial vs Pedestal balance beam & rising respect meter */
export const TrialVsPedestalHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 14], [0.94, 1], {
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const tilt = interpolate(frame, [104, 300], [-11, 12], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutCubic,
  });
  const meterPct = interpolate(frame, [228, 390], [0.35, 0.94], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutCubic,
  });

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${enter})` }}>
      <svg width="680" height="360" viewBox="0 0 680 360" style={{ overflow: "visible" }}>
        {/* Pedestal pivot */}
        <polygon points="340,210 314,268 366,268" fill="#0B2238" stroke="#CBE1F4" strokeWidth="2.5" />
        <rect x="256" y="268" width="168" height="16" rx="8" fill="#0B2238" />

        {/* Tilting beam */}
        <g transform={`translate(340, 206) rotate(${-tilt})`}>
          <line x1="-210" y1="0" x2="210" y2="0" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" />
          {/* Left pan: Trial */}
          <g transform={`translate(-188, -42) rotate(${tilt})`}>
            <rect x="-92" y="-38" width="184" height="72" rx="20" fill="#2A1215" stroke="#FF8A8A" strokeWidth="3" />
            <text x="0" y="7" textAnchor="middle" fill="#FF8A8A" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900" letterSpacing="2">
              ON TRIAL
            </text>
          </g>
          {/* Right pan: Pedestal / Respect */}
          <g transform={`translate(188, -42) rotate(${tilt})`}>
            <rect x="-98" y="-38" width="196" height="72" rx="20" fill={SAPPHIRE_DARK} stroke={GOLD} strokeWidth="3.5" />
            <text x="0" y="7" textAnchor="middle" fill={GOLD} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900" letterSpacing="2">
              RESPECT
            </text>
          </g>
        </g>

        {/* Bottom Respect Gauge */}
        <text x="120" y="318" fill="#CBE1F4" fontFamily="Inter, sans-serif" fontSize="18" fontWeight="800" letterSpacing="2">
          RESPECT
        </text>
        <rect x="236" y="302" width="320" height="18" rx="9" fill="rgba(255,255,255,0.16)" />
        <rect x="236" y="302" width={320 * meterPct} height="18" rx="9" fill={GOLD} />
      </svg>
    </div>
  );
};

/** S10: Circular Loop Seal uniting Warmth + Respect around Gratitude */
export const LoopSealHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 14], [0.94, 1], {
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const orbit = (frame * 0.45) % 360;
  const breathe = 1 + 0.03 * Math.sin(frame / 16);

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${enter * breathe})` }}>
      <svg width="680" height="360" viewBox="0 0 680 360" style={{ overflow: "visible" }}>
        {/* Outer rotating orbit arcs */}
        <g transform={`translate(340, 180) rotate(${orbit})`}>
          <circle cx="0" cy="0" r="142" fill="none" stroke={COLORS.darkResolutionCyan} strokeWidth="3.5" strokeDasharray="190 100" strokeLinecap="round" opacity="0.85" />
          <circle cx="0" cy="0" r="142" fill="none" stroke={GOLD} strokeWidth="3.5" strokeDasharray="120 170" strokeDashoffset="145" strokeLinecap="round" opacity="0.85" />
        </g>

        {/* Inner seal */}
        <circle cx="340" cy="180" r="120" fill="#0B1926" stroke={COLORS.darkResolutionCyan} strokeWidth="3" />
        <text x="340" y="156" textAnchor="middle" fill="#CBE1F4" fontFamily="Inter, sans-serif" fontSize="14" fontWeight="800" letterSpacing="2.5">
          WARMTH + RESPECT
        </text>
        <text x="340" y="206" textAnchor="middle" fill={GOLD} fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900" letterSpacing="2">
          GRATITUDE
        </text>
      </svg>
    </div>
  );
};
