import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { TECHTHINGS_COLORS } from "./constants";

const easeOutQuint = Easing.out(Easing.poly(5));
const easeOutCubic = Easing.out(Easing.cubic);

/** Scene 1: Sleek dark-mode AI typing chat window with glowing indigo cursor & THINKS? chip */
export const TypingHookHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 18], [0.95, 1], {
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const floatY = Math.sin(frame / 20) * 6;
  const cursorOn = Math.floor(frame / 16) % 2 === 0;
  const w1 = interpolate(frame, [0, 48], [160, 420], { extrapolateRight: "clamp", easing: easeOutCubic });
  const w2 = interpolate(frame, [28, 92], [60, 350], { extrapolateRight: "clamp", easing: easeOutCubic });
  const w3 = interpolate(frame, [72, 145], [0, 290], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutCubic });
  const chipPop = interpolate(frame, [215, 240], [0.7, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const chipOpacity = interpolate(frame, [210, 232], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", transform: `translateY(${floatY}px) scale(${enter})` }}>
      <svg width="640" height="390" viewBox="0 0 640 390" style={{ overflow: "visible" }}>
        <defs>
          <filter id="indigoGlow" x="-25%" y="-25%" width="150%" height="150%">
            <feDropShadow dx="0" dy="20" stdDeviation="24" floodColor="#818CF8" floodOpacity="0.28" />
          </filter>
        </defs>

        {/* Main dark-mode chat window */}
        <g filter="url(#indigoGlow)">
          <rect x="40" y="34" width="560" height="312" rx="26" fill="#11111D" stroke="#818CF8" strokeOpacity="0.5" strokeWidth="2.5" />
          {/* Header dots */}
          <circle cx="80" cy="70" r="7" fill="#FF5F56" />
          <circle cx="104" cy="70" r="7" fill="#FFBD2E" />
          <circle cx="128" cy="70" r="7" fill="#27C93F" />
          <text x="560" y="76" textAnchor="end" fill="#818CF8" fontFamily="Inter, sans-serif" fontSize="16" fontWeight="700" letterSpacing="2">
            AI · LIVE
          </text>
          <line x1="68" y1="98" x2="572" y2="98" stroke="#FFFFFF" strokeOpacity="0.08" strokeWidth="2" />

          {/* User prompt pill */}
          <rect x="280" y="122" width="290" height="44" rx="22" fill="#3730A3" />
          <text x="425" y="150" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="19" fontWeight="700">
            Write a joke + code
          </text>

          {/* AI streaming lines */}
          <rect x="74" y="196" width={w1} height="18" rx="9" fill="#C7D2FE" fillOpacity="0.88" />
          <rect x="74" y="232" width={w2} height="18" rx="9" fill="#818CF8" fillOpacity="0.72" />
          <rect x="74" y="268" width={Math.max(24, w3)} height="18" rx="9" fill="#22A06B" fillOpacity="0.85" />
          {cursorOn && (
            <rect x={82 + Math.max(24, w3)} y="264" width="6" height="26" rx="3" fill="#FFF0BD" />
          )}
        </g>

        {/* Floating "THINKS?" pill appearing on beat 2 */}
        <g opacity={chipOpacity} transform={`translate(370, 294) scale(${chipPop}) rotate(-3)`}>
          <rect x="0" y="0" width="214" height="58" rx="29" fill="#FFF0BD" stroke="#1E1B4B" strokeWidth="3" />
          <text x="107" y="38" textAnchor="middle" fill="#1E1B4B" fontFamily="Inter, sans-serif" fontSize="26" fontWeight="900" letterSpacing="2">
            THINKS?
          </text>
        </g>
      </svg>
    </div>
  );
};

/** Scene 2: Light studio card with word-slot spinner stamping GUESS */
export const GuessingGameHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 14], [0.94, 1], { extrapolateRight: "clamp", easing: easeOutQuint });
  const words = ["CAT?", "DOG?", "MOON?", "MAT?", "GUESS"];
  const idx = frame < 85 ? Math.floor(frame / 14) % 4 : 4;
  const nopeScale = interpolate(frame, [4, 18], [1.4, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutQuint });

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${enter})` }}>
      <svg width="620" height="360" viewBox="0 0 620 360" style={{ overflow: "visible" }}>
        {/* Clean studio card */}
        <rect x="60" y="42" width="500" height="276" rx="34" fill="#FFFFFF" stroke="#191919" strokeOpacity="0.12" strokeWidth="3" />
        {/* Inner game slot */}
        <rect x="116" y="114" width="388" height="132" rx="22" fill="#1E1B4B" stroke={TECHTHINGS_COLORS.indigoGlow} strokeWidth="4" />
        <text
          x="310"
          y="198"
          textAnchor="middle"
          fill={idx === 4 ? TECHTHINGS_COLORS.warm : "#FFFFFF"}
          fontFamily="Inter, sans-serif"
          fontSize="58"
          fontWeight="900"
          letterSpacing="6"
        >
          {words[idx]}
        </text>
        <text x="310" y="90" textAnchor="middle" fill="#525252" fontFamily="Inter, sans-serif" fontSize="18" fontWeight="800" letterSpacing="4">
          NEXT-WORD SLOT
        </text>

        {/* Crimson NOPE badge top-right */}
        <g transform={`translate(454, 48) scale(${nopeScale}) rotate(8)`}>
          <rect x="-74" y="-26" width="148" height="52" rx="26" fill={TECHTHINGS_COLORS.crimson} />
          <text x="0" y="9" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900" letterSpacing="2">
            NOPE
          </text>
        </g>
      </svg>
    </div>
  );
};

/** Scene 3: Phone autocomplete bar glowing into supercharged AI bar */
export const PhoneAutocompleteHero: React.FC = () => {
  const frame = useCurrentFrame();
  const boost = interpolate(frame, [289, 360], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutCubic });
  const barScale = 1 + boost * 0.14;
  const pillGlow = 0.25 + boost * 0.65;
  const pills = ["home", "soon", "work"];

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="640" height="400" viewBox="0 0 640 400" style={{ overflow: "visible" }}>
        <defs>
          <filter id="superGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow dx="0" dy="0" stdDeviation={12 + boost * 22} floodColor="#818CF8" floodOpacity={pillGlow} />
          </filter>
        </defs>

        {/* Phone body */}
        <rect x="150" y="24" width="340" height="350" rx="40" fill="#121220" stroke="#475569" strokeWidth="4" />
        <rect x="260" y="42" width="120" height="12" rx="6" fill="#334155" />

        {/* Message field */}
        <rect x="178" y="84" width="284" height="58" rx="16" fill="#1E293B" />
        <text x="200" y="122" fill="#E2E8F0" fontFamily="Inter, sans-serif" fontSize="24" fontWeight="600">
          See you at ___
        </text>

        {/* Keyboard grid silhouettes */}
        {[0, 1, 2].map((row) =>
          [0, 1, 2, 3, 4, 5].map((col) => (
            <rect
              key={`${row}-${col}`}
              x={182 + col * 46}
              y={248 + row * 36}
              width="38"
              height="26"
              rx="6"
              fill="#1E293B"
              opacity={1 - boost * 0.4}
            />
          ))
        )}

        {/* Autocomplete bar — expands and glows on "SUPERCHARGED" */}
        <g transform={`translate(320, 194) scale(${barScale}) translate(-320, -194)`} filter="url(#superGlow)">
          <rect x="122" y="160" width="396" height="68" rx="22" fill={boost > 0.35 ? "#3730A3" : "#1E1B4B"} stroke={boost > 0.35 ? "#FFF0BD" : "#818CF8"} strokeWidth="3" />
          {pills.map((label, i) => (
            <g key={label} transform={`translate(${138 + i * 124}, 172)`}>
              <rect
                width="112"
                height="44"
                rx="14"
                fill={i === 1 ? (boost > 0.35 ? "#FFF0BD" : "#818CF8") : "#27235C"}
              />
              <text
                x="56"
                y="29"
                textAnchor="middle"
                fill={i === 1 ? "#1E1B4B" : "#C7D2FE"}
                fontFamily="Inter, sans-serif"
                fontSize="20"
                fontWeight="800"
              >
                {label}
              </text>
            </g>
          ))}
        </g>

        {/* Tiny label */}
        <text x="320" y="394" textAnchor="middle" fill={boost > 0.35 ? "#FFF0BD" : "#818CF8"} fontFamily="Inter, sans-serif" fontSize="18" fontWeight="800" letterSpacing="3">
          {boost > 0.35 ? "SUPERCHARGED AUTOCOMPLETE" : "PHONE AUTOCOMPLETE"}
        </text>
      </svg>
    </div>
  );
};

/** Scene 4: Sentence slicing into glowing separated token tiles */
export const TokenSplitterHero: React.FC = () => {
  const frame = useCurrentFrame();
  const split = interpolate(frame, [30, 125], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const tokens = [
    { txt: "The", id: "464", w: 96 },
    { txt: "cat", id: "3797", w: 96 },
    { txt: "sat", id: "3332", w: 96 },
    { txt: "on", id: "319", w: 80 },
    { txt: "the", id: "262", w: 96 },
  ];
  const gap = 8 + split * 22;
  const totalW = tokens.reduce((s, t) => s + t.w, 0) + gap * (tokens.length - 1);
  let curX = 320 - totalW / 2;

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="640" height="360" viewBox="0 0 640 360" style={{ overflow: "visible" }}>
        <text x="320" y="72" textAnchor="middle" fill={TECHTHINGS_COLORS.indigoSoft} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="800" letterSpacing="4">
          SENTENCE → TOKEN PIECES
        </text>

        {tokens.map((tk, i) => {
          const x = curX;
          curX += tk.w + gap;
          const dy = Math.sin(frame / 16 + i * 0.9) * (3 + split * 5);
          return (
            <g key={tk.txt + i} transform={`translate(${x}, ${140 + dy})`}>
              <rect
                width={tk.w}
                height="96"
                rx="20"
                fill={i === 1 ? TECHTHINGS_COLORS.warm : "#1E1B4B"}
                stroke={i === 1 ? "#FFFFFF" : TECHTHINGS_COLORS.indigoSoft}
                strokeWidth="3"
              />
              <text
                x={tk.w / 2}
                y="58"
                textAnchor="middle"
                fill={i === 1 ? "#1E1B4B" : "#FFFFFF"}
                fontFamily="Inter, sans-serif"
                fontSize="30"
                fontWeight="800"
              >
                {tk.txt}
              </text>
              <text
                x={tk.w / 2}
                y="126"
                textAnchor="middle"
                fill={TECHTHINGS_COLORS.indigoSoft}
                fontFamily="monospace"
                fontSize="16"
                fontWeight="700"
                opacity={0.45 + split * 0.55}
              >
                #{tk.id}
              </text>
            </g>
          );
        })}

        {/* Micro footnote */}
        <text x="320" y="324" textAnchor="middle" fill="#FFFFFF" fillOpacity="0.8" fontFamily="Inter, sans-serif" fontSize="19" fontWeight="700" letterSpacing="1.5">
          {frame >= 202 ? "NOT IDEAS · JUST CHUNKS" : "CHOPPED ONE PIECE AT A TIME"}
        </text>
      </svg>
    </div>
  );
};

/** Scene 5: Light editorial prompt card "The cat sat on the ___" */
export const CatPromptHero: React.FC = () => {
  const frame = useCurrentFrame();
  const modeScore = interpolate(frame, [163, 195], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutCubic });
  const cursorOn = Math.floor(frame / 18) % 2 === 0;

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="640" height="360" viewBox="0 0 640 360" style={{ overflow: "visible" }}>
        <rect x="44" y="42" width="552" height="276" rx="32" fill="#FFFFFF" stroke="#191919" strokeOpacity="0.14" strokeWidth="3" />
        <text x="86" y="96" fill={TECHTHINGS_COLORS.indigo} fontFamily="Inter, sans-serif" fontSize="18" fontWeight="800" letterSpacing="3">
          PROMPT
        </text>
        <text x="86" y="162" fill="#191919" fontFamily="Georgia, serif" fontSize="42" fontWeight="700">
          The cat sat on the
        </text>

        {/* Blank slot */}
        <rect x="86" y="192" width="236" height="72" rx="16" fill="#EEF2FF" stroke={TECHTHINGS_COLORS.indigo} strokeWidth="3.5" strokeDasharray="10 8" />
        <text x="204" y="238" textAnchor="middle" fill={TECHTHINGS_COLORS.indigo} fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900" letterSpacing="3">
          ? ? ?
        </text>
        {cursorOn && <rect x="336" y="206" width="6" height="44" rx="3" fill={TECHTHINGS_COLORS.indigo} />}

        {/* Mini score bars lighting up on right */}
        <g opacity={0.3 + modeScore * 0.7} transform="translate(382, 192)">
          <rect x="0" y="6" width={160 * (0.3 + modeScore * 0.7)} height="14" rx="7" fill={TECHTHINGS_COLORS.mint} />
          <rect x="0" y="30" width={92 * (0.3 + modeScore * 0.7)} height="14" rx="7" fill={TECHTHINGS_COLORS.indigo} />
          <rect x="0" y="54" width={36 * (0.3 + modeScore * 0.7)} height="14" rx="7" fill="#D97706" />
        </g>
      </svg>
    </div>
  );
};

/** Scene 6: Signature Hero — Animated probability bars (mat 62% / couch 21% / moon 1%) */
export const ProbabilityBarsHero: React.FC = () => {
  const frame = useCurrentFrame();
  const matP = interpolate(frame, [20, 74], [0.18, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutQuint });
  const couchP = interpolate(frame, [112, 178], [0.12, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutQuint });
  const moonP = interpolate(frame, [224, 272], [0.15, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutQuint });

  const bars = [
    { label: "mat", pct: 62, fillW: 360 * 0.88 * matP, color: "#22A06B", txtColor: "#E8FBF2" },
    { label: "couch", pct: 21, fillW: 360 * 0.40 * couchP, color: "#818CF8", txtColor: "#EEF2FF" },
    { label: "moon", pct: 1, fillW: Math.max(18, 360 * 0.05 * moonP), color: "#FFF0BD", txtColor: "#FFF0BD" },
  ];

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="660" height="400" viewBox="0 0 660 400" style={{ overflow: "visible" }}>
        <rect x="26" y="18" width="608" height="360" rx="30" fill="#10101D" stroke="#818CF8" strokeOpacity="0.45" strokeWidth="2.5" />
        <text x="64" y="68" fill="#C7D2FE" fontFamily="Georgia, serif" fontSize="28" fontWeight="700">
          “The cat sat on the ___”
        </text>
        <line x1="64" y1="88" x2="596" y2="88" stroke="#FFFFFF" strokeOpacity="0.1" strokeWidth="2" />

        {bars.map((b, i) => {
          const y = 120 + i * 74;
          return (
            <g key={b.label} transform={`translate(64, ${y})`}>
              <text x="0" y="34" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="28" fontWeight="800">
                {b.label}
              </text>
              {/* Track */}
              <rect x="116" y="8" width="332" height="38" rx="14" fill="#1E2035" />
              {/* Live bar */}
              <rect x="116" y="8" width={b.fillW} height="38" rx="14" fill={b.color} />
              <text x="466" y="36" fill={b.txtColor} fontFamily="Inter, sans-serif" fontSize="30" fontWeight="900">
                {b.pct}%
              </text>
            </g>
          );
        })}

        <text x="330" y="356" textAnchor="middle" fill="#94A3B8" fontFamily="Inter, sans-serif" fontSize="16" fontWeight="700" letterSpacing="2">
          ILLUSTRATIVE SCORES · OTHER WORDS 16%
        </text>
      </svg>
    </div>
  );
};

/** Scene 7: Circular autoregressive loop gluing [mat] onto the sentence */
export const GlueLoopHero: React.FC = () => {
  const frame = useCurrentFrame();
  const rot = frame * 1.1;
  const glueSnap = interpolate(frame, [62, 108], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutQuint });
  const tileX = interpolate(glueSnap, [0, 1], [380, 420]);
  const tileY = interpolate(glueSnap, [0, 1], [96, 198]);

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="640" height="390" viewBox="0 0 640 390" style={{ overflow: "visible" }}>
        {/* Orbiting loop ring */}
        <circle cx="320" cy="198" r="154" fill="none" stroke="#C7D2FE" strokeOpacity="0.22" strokeWidth="6" strokeDasharray="16 14" />
        <g transform={`rotate(${rot} 320 198)`}>
          <circle cx="320" cy="44" r="10" fill={TECHTHINGS_COLORS.warm} />
          <circle cx="320" cy="352" r="8" fill={TECHTHINGS_COLORS.mint} />
        </g>

        {/* Sentence bar */}
        <rect x="64" y="160" width="512" height="76" rx="22" fill="#1E1B4B" stroke="#C7D2FE" strokeOpacity="0.55" strokeWidth="3" />
        <text x="96" y="208" fill="#FFFFFF" fontFamily="Georgia, serif" fontSize="30" fontWeight="700">
          The cat sat on the
        </text>

        {/* Gluing token tile */}
        <g transform={`translate(${tileX}, ${tileY - 28})`}>
          <rect x="0" y="0" width="118" height="56" rx="16" fill={TECHTHINGS_COLORS.mint} stroke="#FFFFFF" strokeWidth="3" />
          <text x="59" y="37" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="28" fontWeight="900">
            mat
          </text>
        </g>

        {/* Micro pills top/bottom */}
        <text x="320" y="64" textAnchor="middle" fill={TECHTHINGS_COLORS.warm} fontFamily="Inter, sans-serif" fontSize="18" fontWeight="800" letterSpacing="3">
          1. SCORE → 2. GLUE → 3. REPEAT
        </text>
        <text x="320" y="366" textAnchor="middle" fill="#FFFFFF" fillOpacity="0.85" fontFamily="Inter, sans-serif" fontSize="19" fontWeight="700" letterSpacing="2">
          ONE PIECE AT A TIME
        </text>
      </svg>
    </div>
  );
};

/** Scene 8: Light studio split comparison — REAL? (X) vs SOUNDS RIGHT? (✓) */
export const TheTrapHero: React.FC = () => {
  const frame = useCurrentFrame();
  const xDraw = interpolate(frame, [134, 158], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutCubic });
  const cDraw = interpolate(frame, [202, 230], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutCubic });

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: 36 }}>
      {/* REAL? Card */}
      <div style={{ width: 290, height: 290, borderRadius: 34, backgroundColor: "#FFFFFF", boxShadow: "0 18px 46px rgba(0,0,0,0.08)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 18 }}>
        <svg width="110" height="110" viewBox="0 0 110 110">
          <circle cx="55" cy="55" r="46" fill="#FEE2E2" />
          <line x1="34" y1="34" x2="76" y2="76" stroke="#D32F2F" strokeWidth="10" strokeLinecap="round" strokeDasharray={60} strokeDashoffset={60 * (1 - xDraw)} />
          <line x1="76" y1="34" x2="34" y2="76" stroke="#D32F2F" strokeWidth="10" strokeLinecap="round" strokeDasharray={60} strokeDashoffset={60 * (1 - xDraw)} />
        </svg>
        <div style={{ fontFamily: "Inter, sans-serif", fontSize: 28, fontWeight: 900, color: "#191919", letterSpacing: 1 }}>REAL?</div>
      </div>

      {/* SOUNDS RIGHT? Card */}
      <div style={{ width: 290, height: 290, borderRadius: 34, backgroundColor: "#1E1B4B", boxShadow: "0 18px 46px rgba(55,48,163,0.22)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 18 }}>
        <svg width="110" height="110" viewBox="0 0 110 110">
          <circle cx="55" cy="55" r="46" fill="#3730A3" />
          <path d="M32 56 L48 72 L78 38" fill="none" stroke="#FFF0BD" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={80} strokeDashoffset={80 * (1 - cDraw)} />
        </svg>
        <div style={{ fontFamily: "Inter, sans-serif", fontSize: 23, fontWeight: 900, color: "#FFFFFF", letterSpacing: 0.5, textAlign: "center" }}>SOUNDS RIGHT</div>
      </div>
    </div>
  );
};

/** Scene 9: Confident-wrong AI bubble stamped by crimson HALLUCINATION flag */
export const FakeConfidenceHero: React.FC = () => {
  const frame = useCurrentFrame();
  const stamp = interpolate(frame, [96, 118], [1.45, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutQuint });
  const stampOp = interpolate(frame, [90, 108], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="640" height="360" viewBox="0 0 640 360" style={{ overflow: "visible" }}>
        <rect x="64" y="54" width="512" height="248" rx="30" fill="#141422" stroke="#818CF8" strokeOpacity="0.45" strokeWidth="2.5" />
        {/* 100% SURE badge */}
        <rect x="96" y="88" width="166" height="40" rx="20" fill="#22A06B" />
        <text x="179" y="114" textAnchor="middle" fill="#080808" fontFamily="Inter, sans-serif" fontSize="18" fontWeight="900" letterSpacing="1.5">
          100% SURE
        </text>
        <text x="96" y="182" fill="#FFFFFF" fontFamily="Georgia, serif" fontSize="34" fontWeight="700">
          “Abraham Lincoln flew
        </text>
        <text x="96" y="226" fill="#FFFFFF" fontFamily="Georgia, serif" fontSize="34" fontWeight="700">
          to Mars in 1892.”
        </text>

        {/* Crimson Warning Stamp */}
        <g opacity={stampOp} transform={`translate(340, 178) rotate(-11) scale(${stamp})`}>
          <rect x="-152" y="-36" width="304" height="72" rx="14" fill="#D32F2F" stroke="#FFF0BD" strokeWidth="4" />
          <text x="0" y="11" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="29" fontWeight="900" letterSpacing="3">
            FAKE FACT
          </text>
        </g>
      </svg>
    </div>
  );
};

/** Scene 10: Luminous Magnifying-Glass Verify Badge */
export const DoubleCheckTakeawayHero: React.FC = () => {
  const frame = useCurrentFrame();
  const breath = 1 + Math.sin(frame / 20) * 0.03;
  const check = interpolate(frame, [242, 274], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutCubic });

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="390" viewBox="0 0 560 390" style={{ overflow: "visible" }}>
        <defs>
          <radialGradient id="verifyGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF0BD" stopOpacity="0.30" />
            <stop offset="70%" stopColor="#818CF8" stopOpacity="0.10" />
            <stop offset="100%" stopColor="#3730A3" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="280" cy="195" r={180 * breath} fill="url(#verifyGlow)" />

        {/* Document card */}
        <rect x="130" y="62" width="260" height="260" rx="28" fill="#1E1B4B" stroke="#C7D2FE" strokeOpacity="0.6" strokeWidth="3" />
        <rect x="166" y="106" width="160" height="16" rx="8" fill="#C7D2FE" fillOpacity="0.6" />
        <rect x="166" y="140" width="188" height="16" rx="8" fill="#C7D2FE" fillOpacity="0.4" />
        <rect x="166" y="174" width="128" height="16" rx="8" fill="#C7D2FE" fillOpacity="0.35" />

        {/* Magnifying glass */}
        <g transform={`translate(324, 212) scale(${breath})`}>
          <line x1="54" y1="54" x2="108" y2="108" stroke="#FFF0BD" strokeWidth="18" strokeLinecap="round" />
          <circle cx="0" cy="0" r="76" fill="#3730A3" stroke="#FFF0BD" strokeWidth="8" />
          <path
            d="M-30 2 L-8 24 L32 -20"
            fill="none"
            stroke="#FFF0BD"
            strokeWidth="12"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray={96}
            strokeDashoffset={96 * (1 - check)}
          />
        </g>
      </svg>
    </div>
  );
};
