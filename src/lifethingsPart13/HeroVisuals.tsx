import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { COLORS } from "../kit/scene/types";

const easeOutQuint = Easing.out(Easing.poly(5));
const easeOutCubic = Easing.out(Easing.cubic);

const GOLD = "#F4C44E";
const SILVER = "#CBD5E1";
const SILVER_LIGHT = "#F1F5F9";
const BRONZE = "#D48B54";
const BRONZE_LIGHT = "#F0BA88";
const SAPPHIRE = "#1E4E79";
const SAPPHIRE_LIGHT = "#8EC5F0";
const MINT = "#22A06B";
const WARM_GLOW = "#FFF0BD";

const wrapStyle = (transform: string): React.CSSProperties => ({
  width: "100%",
  height: "100%",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  transform,
});

/** S1: Split medal comparison — Bronze grinning wide vs Silver looking down */
export const HookSmilesHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 14], [0.94, 1], {
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const floatY = Math.sin(frame / 18) * 5;
  const silverDim = frame >= 176 ? 1 : 0.72;
  const bronzePop = 1 + 0.04 * Math.sin(frame / 12);

  return (
    <div style={wrapStyle(`translateY(${floatY}px) scale(${enter})`)}>
      <svg width="700" height="380" viewBox="0 0 700 380" style={{ overflow: "visible" }}>
        {/* Left Card: Bronze #3 smiling wide */}
        <g transform={`translate(185, 190) scale(${bronzePop}) translate(-185, -190)`}>
          <rect x="30" y="42" width="300" height="296" rx="34" fill="#1C140F" stroke={BRONZE} strokeWidth="4" />
          {/* Ribbon */}
          <path d="M150 42 L170 112 L190 112 L210 42 Z" fill={SAPPHIRE} />
          {/* Medal */}
          <circle cx="180" cy="176" r="68" fill={BRONZE} stroke={BRONZE_LIGHT} strokeWidth="6" />
          {/* Wide happy face */}
          <circle cx="158" cy="162" r="6" fill="#2A170B" />
          <circle cx="202" cy="162" r="6" fill="#2A170B" />
          <path d="M148 184 Q180 222 212 184" fill="none" stroke="#2A170B" strokeWidth="7" strokeLinecap="round" />
          <rect x="112" y="266" width="136" height="44" rx="22" fill="rgba(212,139,84,0.22)" />
          <text x="180" y="295" textAnchor="middle" fill={BRONZE_LIGHT} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900" letterSpacing="2">
            #3 BRONZE
          </text>
        </g>

        {/* Right Card: Silver #2 drooping slightly */}
        <g opacity={silverDim}>
          <rect x="370" y="42" width="300" height="296" rx="34" fill="#14171D" stroke={SILVER} strokeWidth="3.5" />
          <path d="M490 42 L510 112 L530 112 L550 42 Z" fill="#475569" />
          <circle cx="520" cy="176" r="68" fill={SILVER} stroke={SILVER_LIGHT} strokeWidth="6" />
          {/* Mild frown */}
          <circle cx="498" cy="162" r="6" fill="#1E293B" />
          <circle cx="542" cy="162" r="6" fill="#1E293B" />
          <path d="M494 202 Q520 182 546 202" fill="none" stroke="#1E293B" strokeWidth="7" strokeLinecap="round" />
          <rect x="452" y="266" width="136" height="44" rx="22" fill="rgba(203,213,225,0.16)" />
          <text x="520" y="295" textAnchor="middle" fill={SILVER_LIGHT} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900" letterSpacing="2">
            #2 SILVER
          </text>
        </g>
      </svg>
    </div>
  );
};

/** S2: Stepped 1-2-3 Podium inside subtle dashed mind-halo */
export const PodiumParadoxHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 14], [0.93, 1], {
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const rise = interpolate(frame, [0, 26], [18, 0], {
    extrapolateRight: "clamp",
    easing: easeOutCubic,
  });
  const highlight2 = frame >= 155;

  return (
    <div style={wrapStyle(`scale(${enter})`)}>
      <svg width="700" height="390" viewBox="0 0 700 390" style={{ overflow: "visible" }}>
        {/* Mind halo */}
        <rect x="52" y="26" width="596" height="338" rx="46" fill="none" stroke={SAPPHIRE} strokeWidth="2.5" strokeDasharray="10 10" opacity="0.35" />

        <g transform={`translate(0, ${rise})`}>
          {/* Step 2 — Silver */}
          <rect x="112" y="168" width="150" height="156" rx="18" fill={highlight2 ? SAPPHIRE : "#CBD5E1"} />
          <text x="187" y="230" textAnchor="middle" fill={highlight2 ? "#FFFFFF" : "#1E293B"} fontFamily="Inter, sans-serif" fontSize="54" fontWeight="900">
            2
          </text>
          <circle cx="187" cy="126" r="28" fill={SILVER} stroke={highlight2 ? "#FFFFFF" : "#64748B"} strokeWidth="4" />

          {/* Step 1 — Gold */}
          <rect x="275" y="106" width="150" height="218" rx="18" fill="#1E293B" />
          <text x="350" y="182" textAnchor="middle" fill={GOLD} fontFamily="Inter, sans-serif" fontSize="62" fontWeight="900">
            1
          </text>
          <circle cx="350" cy="68" r="28" fill={GOLD} stroke="#FFFBEB" strokeWidth="4" />

          {/* Step 3 — Bronze */}
          <rect x="438" y="218" width="150" height="106" rx="18" fill="#94A3B8" />
          <text x="513" y="286" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="48" fontWeight="900">
            3
          </text>
          <circle cx="513" cy="178" r="26" fill={BRONZE} stroke={BRONZE_LIGHT} strokeWidth="4" />

          {/* Speed badge on #2 */}
          <g opacity={highlight2 ? 1 : 0.3}>
            <rect x="114" y="268" width="146" height="40" rx="20" fill="#FFFFFF" />
            <text x="187" y="294" textAnchor="middle" fill={SAPPHIRE} fontFamily="Inter, sans-serif" fontSize="19" fontWeight="900" letterSpacing="1">
              HIGHER SCORE
            </text>
          </g>
        </g>
      </svg>
    </div>
  );
};

/** S3: Heavy Silver sinking vs Joyful Bronze floating upward */
export const HeavyVsJoyHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 14], [0.94, 1], {
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const sinkY = interpolate(frame, [20, 120], [0, 46], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutCubic,
  });
  const liftY = interpolate(frame, [130, 220], [0, -42], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutCubic,
  });

  return (
    <div style={wrapStyle(`scale(${enter})`)}>
      <svg width="700" height="390" viewBox="0 0 700 390" style={{ overflow: "visible" }}>
        {/* Left: Heavy Silver */}
        <g transform={`translate(0, ${sinkY})`}>
          <rect x="64" y="74" width="256" height="214" rx="30" fill="#1A1012" stroke={COLORS.darkCrimson} strokeWidth="3.5" />
          <circle cx="192" cy="156" r="52" fill={SILVER} stroke={SILVER_LIGHT} strokeWidth="5" />
          <text x="192" y="168" textAnchor="middle" fill="#1E293B" fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900">
            #2
          </text>
          <path d="M192 222 L192 260 M176 244 L192 262 L208 244" fill="none" stroke={COLORS.darkCrimson} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        {/* Right: Light Joyful Bronze */}
        <g transform={`translate(0, ${liftY})`}>
          <rect x="380" y="102" width="256" height="214" rx="30" fill="#0D1F18" stroke={MINT} strokeWidth="3.5" />
          <circle cx="508" cy="184" r="52" fill={BRONZE} stroke={BRONZE_LIGHT} strokeWidth="5" />
          <text x="508" y="196" textAnchor="middle" fill="#2A170B" fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900">
            #3
          </text>
          <path d="M508 260 L508 226 M492 242 L508 224 L524 242" fill="none" stroke={MINT} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
};

/** S4: Sneaky brain trick — minimal lens prism shifting sightline */
export const SneakyTrickHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 12], [0.92, 1], {
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const tilt = Math.sin(frame / 10) * 14;

  return (
    <div style={wrapStyle(`scale(${enter})`)}>
      <svg width="680" height="340" viewBox="0 0 680 340" style={{ overflow: "visible" }}>
        <circle cx="340" cy="170" r="126" fill="rgba(255,255,255,0.10)" stroke="#CBE1F4" strokeWidth="3" strokeDasharray="10 8" />
        <g transform={`rotate(${tilt} 340 170)`}>
          <rect x="235" y="114" width="210" height="112" rx="28" fill="#0F2B46" stroke={GOLD} strokeWidth="5" />
          <circle cx="340" cy="170" r="36" fill="none" stroke="#FFFFFF" strokeWidth="6" />
          <circle cx="340" cy="170" r="14" fill={GOLD} />
        </g>
        {/* Left & Right arrow rays */}
        <path d="M96 170 L205 170 M116 150 L96 170 L116 190" fill="none" stroke="#CBE1F4" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M475 170 L584 170 M564 150 L584 170 L564 190" fill="none" stroke={GOLD} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
};

/** S5: Silver looks UP arrow toward Gold ("I almost lost") */
export const SilverUpHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 14], [0.94, 1], {
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const arrowDraw = interpolate(frame, [30, 100], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutCubic,
  });
  const showBubble = frame >= 280;

  return (
    <div style={wrapStyle(`scale(${enter})`)}>
      <svg width="700" height="400" viewBox="0 0 700 400" style={{ overflow: "visible" }}>
        {/* Podium 2 & 1 */}
        <rect x="118" y="218" width="166" height="142" rx="20" fill="#1E293B" stroke={SILVER} strokeWidth="4" />
        <text x="201" y="302" textAnchor="middle" fill={SILVER_LIGHT} fontFamily="Inter, sans-serif" fontSize="56" fontWeight="900">
          2
        </text>
        <circle cx="201" cy="176" r="32" fill={SILVER} stroke={SILVER_LIGHT} strokeWidth="4" />

        <rect x="330" y="136" width="166" height="224" rx="20" fill="#2A2414" stroke={GOLD} strokeWidth="4" />
        <text x="413" y="246" textAnchor="middle" fill={GOLD} fontFamily="Inter, sans-serif" fontSize="62" fontWeight="900">
          1
        </text>
        <circle cx="413" cy="96" r="32" fill={GOLD} stroke="#FFFBEB" strokeWidth="4" />

        {/* Dim #3 */}
        <rect x="520" y="274" width="110" height="86" rx="16" fill="#111827" opacity="0.35" />

        {/* Crimson curved UP comparison arrow */}
        <path
          d="M210 132 Q256 44 372 78"
          fill="none"
          stroke={COLORS.darkCrimson}
          strokeWidth="9"
          strokeLinecap="round"
          strokeDasharray="240"
          strokeDashoffset={240 * (1 - arrowDraw)}
        />
        {arrowDraw > 0.85 && (
          <path d="M352 62 L378 80 L348 92" fill="none" stroke={COLORS.darkCrimson} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
        )}

        {/* Thought bubble */}
        <g opacity={showBubble ? 1 : 0}>
          <rect x="82" y="28" width="234" height="62" rx="31" fill={COLORS.darkCrimson} />
          <text x="199" y="67" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="26" fontWeight="900">
            “almost lost”
          </text>
        </g>
      </svg>
    </div>
  );
};

/** S6: Bronze looks DOWN arrow toward dashed empty #4 ("I almost missed it") */
export const BronzeDownHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 14], [0.94, 1], {
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const arrowDraw = interpolate(frame, [40, 110], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutCubic,
  });
  const showBubble = frame >= 300;

  return (
    <div style={wrapStyle(`scale(${enter})`)}>
      <svg width="700" height="400" viewBox="0 0 700 400" style={{ overflow: "visible" }}>
        {/* Dim #1 & #2 */}
        <rect x="64" y="128" width="120" height="232" rx="18" fill="#CBD5E1" opacity="0.38" />
        <rect x="200" y="182" width="120" height="178" rx="18" fill="#CBD5E1" opacity="0.45" />

        {/* Highlighted #3 Bronze */}
        <rect x="336" y="226" width="154" height="134" rx="20" fill={SAPPHIRE} />
        <text x="413" y="308" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="54" fontWeight="900">
          3
        </text>
        <circle cx="413" cy="182" r="32" fill={BRONZE} stroke={BRONZE_LIGHT} strokeWidth="5" />

        {/* Empty dashed #4 slot */}
        <rect x="514" y="286" width="126" height="74" rx="16" fill="none" stroke="#64748B" strokeWidth="3.5" strokeDasharray="8 8" />
        <text x="577" y="334" textAnchor="middle" fill="#64748B" fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900">
          4th
        </text>
        <text x="577" y="272" textAnchor="middle" fill="#64748B" fontFamily="Inter, sans-serif" fontSize="18" fontWeight="800" letterSpacing="1">
          NO MEDAL
        </text>

        {/* Sapphire/Mint curved DOWN comparison arrow */}
        <path
          d="M446 184 Q534 176 566 244"
          fill="none"
          stroke={MINT}
          strokeWidth="9"
          strokeLinecap="round"
          strokeDasharray="220"
          strokeDashoffset={220 * (1 - arrowDraw)}
        />
        {arrowDraw > 0.85 && (
          <path d="M546 228 L568 250 L584 222" fill="none" stroke={MINT} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
        )}

        {/* Thought bubble */}
        <g opacity={showBubble ? 1 : 0}>
          <rect x="330" y="64" width="266" height="62" rx="31" fill={MINT} />
          <text x="463" y="103" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="25" fontWeight="900">
            “almost missed!”
          </text>
        </g>
      </svg>
    </div>
  );
};

/** S7: Symmetrical mirror podium — same shape, opposite arrows */
export const SamePodiumHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 12], [0.93, 1], {
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });

  return (
    <div style={wrapStyle(`scale(${enter})`)}>
      <svg width="700" height="350" viewBox="0 0 700 350" style={{ overflow: "visible" }}>
        {/* Identical podium base */}
        <rect x="130" y="178" width="136" height="122" rx="18" fill="#CBE1F4" opacity="0.28" />
        <rect x="282" y="122" width="136" height="178" rx="18" fill="#FFFFFF" opacity="0.92" />
        <rect x="434" y="218" width="136" height="82" rx="18" fill="#CBE1F4" opacity="0.28" />

        {/* Left UP arrow (red/gold) */}
        <path d="M198 156 L198 66 M174 92 L198 62 L222 92" fill="none" stroke="#FF7B7B" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
        <text x="198" y="42" textAnchor="middle" fill="#FF9E9E" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900" letterSpacing="2">
          UP
        </text>

        {/* Right DOWN arrow (gold/white) */}
        <path d="M502 124 L502 200 M478 174 L502 204 L526 174" fill="none" stroke={GOLD} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
        <text x="502" y="102" textAnchor="middle" fill={GOLD} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900" letterSpacing="2">
          DOWN
        </text>
      </svg>
    </div>
  );
};

/** S8: Everyday stings — 89% grade card & missed bus by 1 sec */
export const EverydayStingsHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 14], [0.94, 1], {
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const showBus = frame >= 248;

  return (
    <div style={wrapStyle(`scale(${enter})`)}>
      <svg width="700" height="360" viewBox="0 0 700 360" style={{ overflow: "visible" }}>
        {/* Left Card: 89% vs 90% A */}
        <g opacity={showBus ? 0.36 : 1}>
          <rect x="34" y="46" width="300" height="268" rx="30" fill="#181012" stroke={COLORS.darkCrimson} strokeWidth="3.5" />
          <text x="184" y="102" textAnchor="middle" fill="#B8B8B8" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="800" letterSpacing="2">
            TEST SCORE
          </text>
          <text x="184" y="196" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="84" fontWeight="900">
            89%
          </text>
          <rect x="94" y="230" width="180" height="46" rx="23" fill="rgba(211,47,47,0.22)" />
          <text x="184" y="261" textAnchor="middle" fill="#FF8A8A" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">
            1 pt shy of A
          </text>
        </g>

        {/* Right Card: Missed bus */}
        <g opacity={showBus ? 1 : 0.42}>
          <rect x="366" y="46" width="300" height="268" rx="30" fill="#181012" stroke={COLORS.darkCrimson} strokeWidth="3.5" />
          <text x="516" y="102" textAnchor="middle" fill="#B8B8B8" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="800" letterSpacing="2">
            THE BUS
          </text>
          {/* Minimal bus icon */}
          <rect x="444" y="138" width="144" height="72" rx="16" fill="#CBD5E1" />
          <rect x="458" y="152" width="44" height="28" rx="6" fill="#1E293B" />
          <rect x="510" y="152" width="64" height="28" rx="6" fill="#1E293B" />
          <circle cx="472" cy="210" r="14" fill="#334155" stroke="#94A3B8" strokeWidth="4" />
          <circle cx="560" cy="210" r="14" fill="#334155" stroke="#94A3B8" strokeWidth="4" />
          <rect x="426" y="236" width="180" height="46" rx="23" fill="rgba(211,47,47,0.22)" />
          <text x="516" y="267" textAnchor="middle" fill="#FF8A8A" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">
            missed by 1s
          </text>
        </g>
      </svg>
    </div>
  );
};

/** S9: Geometric mental camera tilting from UP to DOWN */
export const BrainCameraHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 14], [0.94, 1], {
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const tilt = interpolate(frame, [100, 220], [-18, 16], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutCubic,
  });

  return (
    <div style={wrapStyle(`scale(${enter})`)}>
      <svg width="700" height="360" viewBox="0 0 700 360" style={{ overflow: "visible" }}>
        {/* Viewfinder brackets */}
        <path d="M110 66 L76 66 L76 100 M590 66 L624 66 L624 100 M110 294 L76 294 L76 260 M590 294 L624 294 L624 260" fill="none" stroke={SAPPHIRE} strokeWidth="6" strokeLinecap="round" opacity="0.55" />

        <g transform={`rotate(${tilt} 350 180)`}>
          {/* Camera body */}
          <rect x="210" y="114" width="230" height="132" rx="28" fill={SAPPHIRE} />
          {/* Lens hood */}
          <path d="M440 144 L518 112 L518 248 L440 216 Z" fill="#0F2B46" />
          {/* Aperture ring */}
          <circle cx="325" cy="180" r="40" fill="#FFFFFF" />
          <circle cx="325" cy="180" r="22" fill={SAPPHIRE_LIGHT} />
          {/* Light beam cone */}
          <polygon points="518,112 630,68 630,292 518,248" fill={SAPPHIRE_LIGHT} opacity="0.24" />
        </g>
      </svg>
    </div>
  );
};

/** S10: Closing loop seal — UP arrow flips down, Silver gleams warmly */
export const FlipAndShineHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 16], [0.92, 1], {
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const flipDeg = interpolate(frame, [60, 175], [0, 180], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutCubic,
  });
  const shine = interpolate(frame, [260, 360], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pulse = 1 + 0.04 * Math.sin(frame / 14);

  return (
    <div style={wrapStyle(`scale(${enter * pulse})`)}>
      <svg width="700" height="390" viewBox="0 0 700 390" style={{ overflow: "visible" }}>
        {/* Warm glow halo behind medal */}
        <circle cx="350" cy="195" r={112 + shine * 38} fill={WARM_GLOW} opacity={0.08 + shine * 0.22} />

        {/* Outer rotating flip ring */}
        <circle cx="350" cy="195" r="136" fill="none" stroke={shine > 0.4 ? GOLD : SAPPHIRE_LIGHT} strokeWidth="3.5" strokeDasharray="14 10" opacity="0.6" />

        {/* Central gleaming silver medal */}
        <circle cx="350" cy="195" r="88" fill={SILVER} stroke={shine > 0.3 ? WARM_GLOW : SILVER_LIGHT} strokeWidth="8" />
        <text x="350" y="212" textAnchor="middle" fill="#0F172A" fontFamily="Inter, sans-serif" fontSize="54" fontWeight="900">
          #2
        </text>

        {/* Flipping arrow orbiting right */}
        <g transform={`translate(520, 195) rotate(${flipDeg})`}>
          <path d="M0 36 L0 -36 M-20 -16 L0 -38 L20 -16" fill="none" stroke={flipDeg > 90 ? MINT : COLORS.darkCrimson} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        {/* Starlight sparkles on shine */}
        <g opacity={shine}>
          <path d="M236 96 L244 114 L262 122 L244 130 L236 148 L228 130 L210 122 L228 114 Z" fill={WARM_GLOW} />
          <path d="M462 84 L468 98 L482 104 L468 110 L462 124 L456 110 L442 104 L456 98 Z" fill={GOLD} />
          <path d="M254 274 L260 286 L272 292 L260 298 L254 310 L248 298 L236 292 L248 286 Z" fill={WARM_GLOW} />
        </g>
      </svg>
    </div>
  );
};
