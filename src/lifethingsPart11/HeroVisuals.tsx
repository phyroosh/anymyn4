import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { COLORS } from "../kit/scene/types";

const easeOutQuint = Easing.out(Easing.poly(5));
const easeOutCubic = Easing.out(Easing.cubic);

const GOLD = "#F4C44E";
const GOLD_DARK = "#C88A00";
const SAPPHIRE = "#1E4E79";
const SAPPHIRE_DARK = "#0F2B46";

/** S1: Dark cassette/track player with jagged waveform & crimson SKIP stamp */
export const SkipSongHero: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 14], [0.94, 1], {
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const skipPop = interpolate(frame, [108, 124], [0.7, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const skipAlpha = interpolate(frame, [104, 118], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const floatY = Math.sin(frame / 18) * 6;
  const barHeights = [26, 62, 18, 76, 32, 84, 22, 68, 40, 88, 28, 56, 38, 70, 20];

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
      <svg width="640" height="360" viewBox="0 0 640 360" style={{ overflow: "visible" }}>
        <defs>
          <filter id="ltSkipShadow" x="-20%" y="-20%" width="140%" height="150%">
            <feDropShadow dx="0" dy="22" stdDeviation="24" floodColor="#D32F2F" floodOpacity="0.26" />
          </filter>
        </defs>
        <g filter="url(#ltSkipShadow)">
          <rect x="40" y="34" width="560" height="292" rx="34" fill="#141414" stroke="#2F2F2F" strokeWidth="3" />
          {/* Play count pill */}
          <rect x="74" y="64" width="150" height="44" rx="22" fill="#2A1212" stroke={COLORS.darkCrimson} strokeWidth="2" />
          <text x="149" y="93" textAnchor="middle" fill="#FF6B6B" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="800" letterSpacing="2">
            PLAY 1×
          </text>
          {/* Timer pill */}
          <text x="562" y="94" textAnchor="end" fill="#8A8A8A" fontFamily="Inter, sans-serif" fontSize="26" fontWeight="700">
            0:02
          </text>

          {/* Jagged waveform bars */}
          {barHeights.map((h, i) => {
            const anim = 0.78 + 0.22 * Math.sin(frame / 6 + i * 1.3);
            const barH = h * anim;
            const x = 92 + i * 31;
            return (
              <rect
                key={i}
                x={x}
                y={192 - barH / 2}
                width="14"
                height={barH}
                rx="7"
                fill={i % 3 === 0 ? COLORS.darkCrimson : "#6B6B6B"}
              />
            );
          })}

          {/* Progress rail */}
          <rect x="86" y="268" width="468" height="10" rx="5" fill="#2B2B2B" />
          <rect x="86" y="268" width={interpolate(frame, [0, 120], [18, 92], { extrapolateRight: "clamp" })} height="10" rx="5" fill={COLORS.darkCrimson} />
        </g>

        {/* Crimson SKIP stamp */}
        <g opacity={skipAlpha} transform={`translate(432, 198) scale(${skipPop}) rotate(-8)`}>
          <rect x="-88" y="-36" width="176" height="72" rx="18" fill={COLORS.darkCrimson} />
          <text x="0" y="10" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900" letterSpacing="3">
            SKIP ⏭
          </text>
        </g>
      </svg>
    </div>
  );
};

/** S2: Light Studio player glowing mint at PLAY 10× with smooth musical wave & heart */
export const ShowerSongHero: React.FC = () => {
  const frame = useCurrentFrame();
  const floatY = Math.sin(frame / 19) * 6;
  const noteDrift = (frame * 1.2) % 60;
  const heartPulse = 1 + Math.sin(frame / 10) * 0.08;
  const smoothHeights = [30, 44, 58, 70, 78, 82, 76, 66, 72, 84, 78, 62, 50, 38, 28];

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
      <svg width="640" height="360" viewBox="0 0 640 360" style={{ overflow: "visible" }}>
        <defs>
          <filter id="ltLightCard" x="-15%" y="-15%" width="130%" height="140%">
            <feDropShadow dx="0" dy="20" stdDeviation="24" floodColor="#000000" floodOpacity="0.10" />
          </filter>
        </defs>
        <g filter="url(#ltLightCard)">
          <rect x="40" y="34" width="560" height="292" rx="34" fill="#FFFFFF" stroke="#DCDCDC" strokeWidth="2" />
          <rect x="74" y="64" width="174" height="44" rx="22" fill="#E6F6EF" stroke={COLORS.lightMint} strokeWidth="2" />
          <text x="161" y="93" textAnchor="middle" fill={COLORS.lightMint} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="800" letterSpacing="2">
            PLAY 10×
          </text>

          {/* Pulsing Heart */}
          <g transform={`translate(526, 86) scale(${heartPulse})`}>
            <path
              d="M0 18 C-18 4 -24 -10 -12 -18 C-4 -23 0 -14 0 -10 C0 -14 4 -23 12 -18 C24 -10 18 4 0 18 Z"
              fill={COLORS.lightMint}
            />
          </g>

          {/* Smooth harmonic wave */}
          {smoothHeights.map((h, i) => {
            const anim = 0.84 + 0.16 * Math.sin(frame / 9 + i * 0.55);
            const barH = h * anim;
            const x = 92 + i * 31;
            return (
              <rect
                key={i}
                x={x}
                y={192 - barH / 2}
                width="14"
                height={barH}
                rx="7"
                fill={COLORS.lightMint}
                fillOpacity={0.55 + (barH / 84) * 0.45}
              />
            );
          })}

          {/* Full progress bar */}
          <rect x="86" y="268" width="468" height="10" rx="5" fill="#E5E5E5" />
          <rect x="86" y="268" width={interpolate(frame, [0, 120], [180, 440], { extrapolateRight: "clamp" })} height="10" rx="5" fill={COLORS.lightMint} />
        </g>

        {/* Rising musical notes */}
        <text x="110" y={28 - noteDrift * 0.45} fontSize="42" fill={COLORS.lightMint} opacity={1 - noteDrift / 70}>♪</text>
        <text x="515" y={34 - ((noteDrift + 24) % 60) * 0.45} fontSize="38" fill={COLORS.lightMint} opacity={0.85 - (((noteDrift + 24) % 60) / 70)}>♫</text>
      </svg>
    </div>
  );
};

/** S3: Flipping Vinyl Disc shifting from crimson '?' to glowing cyan heart */
export const HowFlipHero: React.FC = () => {
  const frame = useCurrentFrame();
  const flipProgress = interpolate(frame, [78, 122], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutCubic,
  });
  const scaleX = Math.max(0.08, Math.abs(Math.cos(flipProgress * Math.PI)));
  const isCyan = flipProgress >= 0.5;
  const accent = isCyan ? COLORS.darkCyan : COLORS.darkCrimson;
  const spin = frame * 1.1;

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="460" height="400" viewBox="0 0 460 400" style={{ overflow: "visible" }}>
        {/* Orbit ring */}
        <circle cx="230" cy="200" r="168" fill="none" stroke={accent} strokeOpacity="0.22" strokeWidth="2.5" strokeDasharray="10 10" />
        {/* Flipping vinyl */}
        <g transform={`translate(230, 200) scale(${scaleX}, 1)`}>
          <circle cx="0" cy="0" r="136" fill="#141414" stroke={accent} strokeWidth="5" />
          <circle cx="0" cy="0" r="110" fill="none" stroke="#2D2D2D" strokeWidth="2" />
          <circle cx="0" cy="0" r="88" fill="none" stroke="#2D2D2D" strokeWidth="2" />
          <g transform={`rotate(${spin})`}>
            <path d="M-104 0 A104 104 0 0 1 -68 -78" fill="none" stroke="#FFFFFF" strokeOpacity="0.16" strokeWidth="6" strokeLinecap="round" />
            <path d="M104 0 A104 104 0 0 1 68 78" fill="none" stroke="#FFFFFF" strokeOpacity="0.12" strokeWidth="6" strokeLinecap="round" />
          </g>
          {/* Label */}
          <circle cx="0" cy="0" r="56" fill={isCyan ? "#0B2930" : "#2D1111"} stroke={accent} strokeWidth="4" />
          {!isCyan ? (
            <text x="0" y="20" textAnchor="middle" fill={accent} fontFamily="Georgia, serif" fontSize="68" fontWeight="700">
              ?
            </text>
          ) : (
            <path
              d="M0 24 C-24 6 -32 -14 -16 -24 C-6 -30 0 -18 0 -12 C0 -18 6 -30 16 -24 C32 -14 24 6 0 24 Z"
              fill={COLORS.darkCyan}
            />
          )}
        </g>
      </svg>
    </div>
  );
};

/** S4: Sapphire canvas — Music stays identical while Brain takes a golden shortcut arc */
export const BrainShortcutHero: React.FC = () => {
  const frame = useCurrentFrame();
  const arc = interpolate(frame, [96, 178], [0.15, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutCubic,
  });
  const floatY = Math.sin(frame / 20) * 5;

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", transform: `translateY(${floatY}px)` }}>
      <svg width="640" height="360" viewBox="0 0 640 360" style={{ overflow: "visible" }}>
        {/* Back track card */}
        <rect x="44" y="42" width="552" height="276" rx="34" fill={SAPPHIRE_DARK} stroke="#4C82B0" strokeOpacity="0.45" strokeWidth="2.5" />
        {/* Long bumpy path (MUSIC) */}
        <path
          d="M112 220 C160 110, 230 290, 320 170 C400 70, 460 280, 528 220"
          fill="none"
          stroke="#7FA9CC"
          strokeOpacity="0.45"
          strokeWidth="6"
          strokeDasharray="10 10"
        />
        {/* Direct Golden Shortcut Arc */}
        <path
          d="M112 220 Q320 36 528 220"
          fill="none"
          stroke={GOLD}
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={520}
          strokeDashoffset={520 * (1 - arc)}
        />
        {/* Start node: NEW */}
        <circle cx="112" cy="220" r="36" fill="#FFFFFF" />
        <text x="112" y="227" textAnchor="middle" fill={SAPPHIRE} fontFamily="Inter, sans-serif" fontSize="18" fontWeight="900">
          NEW
        </text>
        {/* End node: LIKE */}
        <circle cx="528" cy="220" r="36" fill={GOLD} />
        <text x="528" y="227" textAnchor="middle" fill={SAPPHIRE_DARK} fontFamily="Inter, sans-serif" fontSize="18" fontWeight="900">
          LIKE
        </text>
        {/* Floating label */}
        <rect x="228" y="108" width="184" height="44" rx="22" fill={GOLD} />
        <text x="320" y="137" textAnchor="middle" fill={SAPPHIRE_DARK} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900" letterSpacing="2">
          SHORTCUT
        </text>
      </svg>
    </div>
  );
};

/** S5: Light Studio — Unrolling spool of gleaming gold "SAFE!" stickers */
export const GoldStickersHero: React.FC = () => {
  const frame = useCurrentFrame();
  const stripLen = interpolate(frame, [0, 150], [180, 410], {
    extrapolateRight: "clamp",
    easing: easeOutCubic,
  });
  const stampPop = interpolate(frame, [328, 348], [0.78, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });
  const rollSpin = frame * 1.6;

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="650" height="360" viewBox="0 0 650 360" style={{ overflow: "visible" }}>
        {/* Unrolled sticker tape */}
        <rect x="180" y="136" width={stripLen + 48} height="106" rx="18" fill="#FFF7DF" stroke={GOLD_DARK} strokeWidth="3" />
        {/* Individual gold SAFE! stickers */}
        {[0, 1, 2].map((i) => {
          const sx = 326 + i * 108;
          const visible = stripLen > 75 + i * 100;
          return (
            <g key={i} opacity={visible ? 1 : 0.15} transform={`translate(${sx}, 189) scale(${i === 2 && frame >= 328 ? stampPop * 1.12 : 1})`}>
              <circle cx="0" cy="0" r="42" fill={GOLD} stroke={GOLD_DARK} strokeWidth="4" />
              <text x="0" y="7" textAnchor="middle" fill="#191919" fontFamily="Inter, sans-serif" fontSize="18" fontWeight="900" letterSpacing="1">
                SAFE!
              </text>
            </g>
          );
        })}

        {/* Main sticker roll cylinder */}
        <g transform="translate(148, 189)">
          <circle cx="0" cy="0" r="108" fill={GOLD} stroke={GOLD_DARK} strokeWidth="6" />
          <g transform={`rotate(${rollSpin})`}>
            <circle cx="0" cy="0" r="82" fill="none" stroke={GOLD_DARK} strokeOpacity="0.4" strokeWidth="3" strokeDasharray="14 12" />
            <circle cx="0" cy="0" r="60" fill="none" stroke={GOLD_DARK} strokeOpacity="0.3" strokeWidth="2" strokeDasharray="10 10" />
          </g>
          <circle cx="0" cy="0" r="34" fill="#FFFFFF" stroke={GOLD_DARK} strokeWidth="4" />
        </g>
      </svg>
    </div>
  );
};

/** S6: Dark Void — New beat card with 0 STICKERS & pulsing crimson warning triangle */
export const ZeroWarningHero: React.FC = () => {
  const frame = useCurrentFrame();
  const warnAlpha = interpolate(frame, [200, 260], [0.28, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const warnPulse = 1 + Math.sin(frame / 8) * 0.05;
  const floatY = Math.sin(frame / 19) * 5;

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", transform: `translateY(${floatY}px)` }}>
      <svg width="600" height="360" viewBox="0 0 600 360" style={{ overflow: "visible" }}>
        <rect x="64" y="42" width="472" height="276" rx="32" fill="#141414" stroke="#363636" strokeWidth="3" />
        {/* Empty sticker outline slots */}
        {[178, 300, 422].map((cx, i) => (
          <circle key={i} cx={cx} cy="136" r="42" fill="none" stroke="#525252" strokeWidth="3" strokeDasharray="10 8" />
        ))}
        <text x="300" y="143" textAnchor="middle" fill="#6E6E6E" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="800" letterSpacing="2">
          0
        </text>
        {/* Warning triangle */}
        <g transform={`translate(300, 246) scale(${warnPulse})`} opacity={warnAlpha}>
          <polygon points="0,-54 56,42 -56,42" fill="#2A0E0E" stroke={COLORS.darkCrimson} strokeWidth="6" strokeLinejoin="round" />
          <text x="0" y="28" textAnchor="middle" fill={COLORS.darkCrimson} fontFamily="Inter, sans-serif" fontSize="54" fontWeight="900">
            !
          </text>
        </g>
      </svg>
    </div>
  );
};

/** S7: Sapphire — Triple Rapid Sticker Stamp (CAR / STORE / FRIEND) */
export const TripleStickerHero: React.FC = () => {
  const frame = useCurrentFrame();
  const cards = [
    { label: "CAR", icon: "🚗", stampAt: 108 },
    { label: "STORE", icon: "🛒", stampAt: 192 },
    { label: "FRIEND", icon: "👋", stampAt: 288 },
  ];

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: 32 }}>
      {cards.map((c, idx) => {
        const stamped = frame >= c.stampAt;
        const pop = interpolate(frame, [c.stampAt, c.stampAt + 14], [0.5, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: easeOutQuint,
        });
        const float = Math.sin(frame / 18 + idx * 1.4) * 5;
        return (
          <div
            key={c.label}
            style={{
              width: 240,
              height: 280,
              borderRadius: 30,
              backgroundColor: SAPPHIRE_DARK,
              border: `3px solid ${stamped ? GOLD : "#4D83B0"}`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
              transform: `translateY(${float}px)`,
              boxShadow: stamped ? `0 18px 40px rgba(244,196,78,0.22)` : "0 14px 28px rgba(0,0,0,0.22)",
            }}
          >
            <div style={{ fontSize: 66, marginBottom: 14 }}>{c.icon}</div>
            <div style={{ fontFamily: "Inter, sans-serif", fontWeight: 800, fontSize: 24, letterSpacing: 3, color: "#CBE1F4" }}>
              {c.label}
            </div>
            {stamped && (
              <div
                style={{
                  position: "absolute",
                  top: -22,
                  right: -18,
                  width: 92,
                  height: 92,
                  borderRadius: "50%",
                  backgroundColor: GOLD,
                  border: `4px solid ${GOLD_DARK}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "Inter, sans-serif",
                  fontWeight: 900,
                  fontSize: 19,
                  color: SAPPHIRE_DARK,
                  transform: `scale(${pop}) rotate(12deg)`,
                  boxShadow: "0 10px 22px rgba(0,0,0,0.28)",
                }}
              >
                SAFE!
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

/** S8: Light Studio — Surging stack of gold stickers + mint SAFE meter */
export const SlappingFasterHero: React.FC = () => {
  const frame = useCurrentFrame();
  const fill = interpolate(frame, [0, 190], [0.22, 0.94], {
    extrapolateRight: "clamp",
    easing: easeOutCubic,
  });
  const count = Math.min(5, Math.max(1, Math.floor(fill * 5.2)));

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="640" height="360" viewBox="0 0 640 360" style={{ overflow: "visible" }}>
        <rect x="44" y="42" width="552" height="276" rx="34" fill="#FFFFFF" stroke="#DCDCDC" strokeWidth="2" />
        <text x="320" y="98" textAnchor="middle" fill={COLORS.lightMint} fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900" letterSpacing="4">
          ZERO HARM ✓
        </text>
        {/* 5 sticker slots lighting up */}
        {[0, 1, 2, 3, 4].map((i) => {
          const on = i < count;
          const cx = 136 + i * 92;
          return (
            <g key={i} transform={`translate(${cx}, 182)`}>
              <circle cx="0" cy="0" r="36" fill={on ? GOLD : "#EFEFEF"} stroke={on ? GOLD_DARK : "#CCCCCC"} strokeWidth="4" />
              <text x="0" y="6" textAnchor="middle" fill={on ? "#191919" : "#999999"} fontFamily="Inter, sans-serif" fontSize="14" fontWeight="900">
                SAFE
              </text>
            </g>
          );
        })}
        {/* Trust meter */}
        <rect x="96" y="254" width="448" height="22" rx="11" fill="#E8E8E8" />
        <rect x="96" y="254" width={448 * fill} height="22" rx="11" fill={COLORS.lightMint} />
      </svg>
    </div>
  );
};

/** S9: Dark Void — Brain Shortcut Loop: SEEN OFTEN -> FEELS SAFE -> = GOOD? */
export const FamiliarGoodHero: React.FC = () => {
  const frame = useCurrentFrame();
  const s1 = interpolate(frame, [0, 30], [0.85, 1], { extrapolateRight: "clamp" });
  const s2 = interpolate(frame, [80, 120], [0.4, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const s3 = interpolate(frame, [175, 205], [0.25, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const floatY = Math.sin(frame / 18) * 5;

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", transform: `translateY(${floatY}px)` }}>
      <svg width="700" height="320" viewBox="0 0 700 320" style={{ overflow: "visible" }}>
        {/* Node 1: SEEN OFTEN */}
        <g opacity={s1}>
          <rect x="20" y="96" width="190" height="128" rx="28" fill="#141414" stroke="#6E6E6E" strokeWidth="3" />
          <text x="115" y="152" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">SEEN</text>
          <text x="115" y="184" textAnchor="middle" fill="#B8B8B8" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="700">OFTEN</text>
        </g>
        {/* Arrow 1 */}
        <path d="M216 160 L248 160" stroke={COLORS.darkCyan} strokeWidth="6" strokeLinecap="round" opacity={s2} />
        {/* Node 2: FEELS SAFE */}
        <g opacity={s2}>
          <rect x="255" y="96" width="190" height="128" rx="28" fill="#141414" stroke={GOLD} strokeWidth="4" />
          <text x="350" y="152" textAnchor="middle" fill={GOLD} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">FEELS</text>
          <text x="350" y="184" textAnchor="middle" fill={GOLD} fontFamily="Inter, sans-serif" fontSize="26" fontWeight="900">SAFE</text>
        </g>
        {/* Arrow 2 */}
        <path d="M451 160 L483 160" stroke={COLORS.darkCyan} strokeWidth="6" strokeLinecap="round" opacity={s3} />
        {/* Node 3: = GOOD? */}
        <g opacity={s3}>
          <rect x="490" y="84" width="190" height="152" rx="30" fill="#0B2930" stroke={COLORS.darkCyan} strokeWidth="5" />
          <text x="585" y="152" textAnchor="middle" fill={COLORS.darkCyan} fontFamily="Inter, sans-serif" fontSize="26" fontWeight="900">MUST BE</text>
          <text x="585" y="196" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900">GOOD?</text>
        </g>
      </svg>
    </div>
  );
};

/** S10: Light Studio — 3 Real-World Panels: LOGO / FACE / SNACK AISLE */
export const NotJustSongsHero: React.FC = () => {
  const frame = useCurrentFrame();
  const active = frame < 224 ? 0 : frame < 364 ? 1 : 2;
  const items = [
    { title: "LOGO", sub: "Clean!", icon: "◈" },
    { title: "FACE", sub: "Friendly!", icon: "☺" },
    { title: "SNACK", sub: "Same Pick", icon: "🍿" },
  ];

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: 30 }}>
      {items.map((it, i) => {
        const isActive = i === active;
        const scale = isActive ? 1.07 : 0.92;
        const opacity = isActive ? 1 : 0.42;
        return (
          <div
            key={it.title}
            style={{
              width: 245,
              height: 290,
              borderRadius: 32,
              backgroundColor: isActive ? "#FFFFFF" : "#E1E1E1",
              border: `4px solid ${isActive ? SAPPHIRE : "#CFCFCF"}`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              transform: `scale(${scale})`,
              opacity,
              boxShadow: isActive ? "0 20px 44px rgba(30,78,121,0.18)" : "none",
              position: "relative",
            }}
          >
            <div style={{ fontSize: 64, color: SAPPHIRE, marginBottom: 14 }}>{it.icon}</div>
            <div style={{ fontFamily: "Inter, sans-serif", fontSize: 28, fontWeight: 900, letterSpacing: 2, color: "#191919" }}>
              {it.title}
            </div>
            <div style={{ fontFamily: "Inter, sans-serif", fontSize: 20, fontWeight: 700, color: SAPPHIRE, marginTop: 8 }}>
              {it.sub}
            </div>
          </div>
        );
      })}
    </div>
  );
};

/** S11: Dark Void — Calm Pause Button -> Mirror Question: LOVE IT? vs SEEN 5×? */
export const FiveTimesCheckHero: React.FC = () => {
  const frame = useCurrentFrame();
  const showQuestion = frame >= 336;
  const qOpacity = interpolate(frame, [332, 358], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pauseOpacity = interpolate(frame, [320, 344], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const breath = 1 + Math.sin(frame / 22) * 0.03;

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
      <svg width="640" height="380" viewBox="0 0 640 380" style={{ overflow: "visible" }}>
        <defs>
          <radialGradient id="ltEndGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={COLORS.darkResolutionCyan} stopOpacity="0.28" />
            <stop offset="70%" stopColor={COLORS.darkResolutionCyan} stopOpacity="0.05" />
            <stop offset="100%" stopColor="#080808" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="320" cy="190" r={190 * breath} fill="url(#ltEndGlow)" />

        {/* Phase 1: Glowing Pause button */}
        <g opacity={pauseOpacity} transform={`translate(320, 190) scale(${breath})`}>
          <circle cx="0" cy="0" r="102" fill="#0B2228" stroke={COLORS.darkMonitorGlow} strokeWidth="5" />
          <rect x="-32" y="-42" width="22" height="84" rx="11" fill={COLORS.darkMonitorGlow} />
          <rect x="10" y="-42" width="22" height="84" rx="11" fill={COLORS.darkMonitorGlow} />
        </g>

        {/* Phase 2: Two Mirror Cards */}
        <g opacity={qOpacity}>
          <rect x="44" y="84" width="252" height="212" rx="30" fill="#18160E" stroke={COLORS.darkMonitorGlow} strokeWidth="4" />
          <text x="170" y="176" textAnchor="middle" fill={COLORS.darkMonitorGlow} fontFamily="Georgia, serif" fontSize="42" fontWeight="700">
            LOVE IT?
          </text>
          <text x="170" y="232" textAnchor="middle" fill="#D5CCB0" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="700" letterSpacing="2">
            REAL TASTE
          </text>

          <rect x="344" y="84" width="252" height="212" rx="30" fill="#0A262B" stroke={COLORS.darkResolutionCyan} strokeWidth="4" />
          <text x="470" y="176" textAnchor="middle" fill={COLORS.darkResolutionCyan} fontFamily="Inter, sans-serif" fontSize="48" fontWeight="900">
            SEEN 5×?
          </text>
          <text x="470" y="232" textAnchor="middle" fill="#B6E9EC" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="700" letterSpacing="2">
            GOLD STICKER
          </text>
        </g>
      </svg>
      {showQuestion && null}
    </div>
  );
};
