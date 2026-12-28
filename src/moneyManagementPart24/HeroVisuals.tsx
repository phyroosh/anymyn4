import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

const MINT = "#22A06B";
const EMERALD = "#085B3A";
const CRIMSON = "#D32F2F";
const DARK_INK = "#191919";
const OFF_WHITE = "#F5F7F6";

/** S1 — Rent bill warning + 3-day payday countdown bar */
export const HookRentEmptyHero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 150 } });
  const drain = interpolate(frame, [20, 210], [0.82, 0.14], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pulse = 1 + 0.03 * Math.sin(frame * 0.22);

  return (
    <svg viewBox="0 0 900 460" style={{ width: "100%", height: "100%" }}>
      <g transform={`translate(450 230) scale(${0.92 + 0.08 * pop}) translate(-450 -230)`}>
        {/* Main dark card */}
        <rect x="130" y="62" width="640" height="336" rx="34" fill="#131514" stroke="#2D3330" strokeWidth="4" />
        {/* Top label */}
        <text x="182" y="132" fill="#B8B8B8" fontSize="28" fontWeight="700" fontFamily="Inter, sans-serif" letterSpacing="4">
          CHECKING BALANCE
        </text>
        <circle cx="712" cy="122" r="14" fill={CRIMSON} opacity={0.75 + 0.25 * Math.sin(frame * 0.28)} />
        {/* Balance bar */}
        <rect x="182" y="168" width="536" height="58" rx="18" fill="#1F2422" />
        <rect x="182" y="168" width={536 * drain} height="58" rx="18" fill={drain < 0.35 ? CRIMSON : MINT} />
        {/* Rent due line marker */}
        <line x1="480" y1="154" x2="480" y2="240" stroke="#FFFFFF" strokeWidth="5" strokeDasharray="8 6" />
        <text x="480" y="274" textAnchor="middle" fill="#FFFFFF" fontSize="24" fontWeight="800" fontFamily="Inter, sans-serif">
          RENT DUE
        </text>
        {/* Payday badge */}
        <g transform={`translate(450 336) scale(${pulse}) translate(-450 -336)`}>
          <rect x="275" y="302" width="350" height="62" rx="31" fill={CRIMSON} />
          <text x="450" y="343" textAnchor="middle" fill="#FFFFFF" fontSize="30" fontWeight="900" fontFamily="Inter, sans-serif" letterSpacing="2">
            3 DAYS TO PAYDAY
          </text>
        </g>
      </g>
    </svg>
  );
};

/** S2 — Tangled single glass jar holding everything */
export const OneMessyPotHero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const wobble = Math.sin(frame * 0.14) * 3.5;
  const pop = spring({ frame, fps, config: { damping: 12, stiffness: 140 } });

  const tags = [
    { label: "RENT", x: 380, y: 205, rot: -11, fill: CRIMSON },
    { label: "GAS", x: 515, y: 222, rot: 14, fill: DARK_INK },
    { label: "PHONE", x: 405, y: 295, rot: 8, fill: DARK_INK },
    { label: "SNACKS", x: 505, y: 318, rot: -9, fill: MINT },
  ];

  return (
    <svg viewBox="0 0 900 460" style={{ width: "100%", height: "100%" }}>
      <g transform={`translate(450 240) rotate(${wobble}) scale(${0.92 + 0.08 * pop}) translate(-450 -240)`}>
        {/* Jar lid */}
        <rect x="330" y="54" width="240" height="36" rx="12" fill={DARK_INK} />
        <rect x="315" y="84" width="270" height="18" rx="9" fill="#3A3A3A" />
        {/* Jar body */}
        <rect x="280" y="102" width="340" height="304" rx="52" fill="#FFFFFF" stroke={DARK_INK} strokeWidth="9" />
        {/* Sloshing liquid */}
        <path
          d={`M288 188 Q 450 ${170 + Math.sin(frame * 0.18) * 14} 612 188 L 612 356 Q 612 398 570 398 L 330 398 Q 288 398 288 356 Z`}
          fill="#F9DADA"
        />
        {/* Messy mixed pills */}
        {tags.map((t, i) => (
          <g key={t.label} transform={`translate(${t.x} ${t.y + Math.sin(frame * 0.12 + i) * 5}) rotate(${t.rot})`}>
            <rect x="-74" y="-26" width="148" height="52" rx="14" fill={t.fill} />
            <text x="0" y="9" textAnchor="middle" fill="#FFFFFF" fontSize="25" fontWeight="900" fontFamily="Inter, sans-serif">
              {t.label}
            </text>
          </g>
        ))}
        {/* Warning triangle */}
        <text x="450" y="446" textAnchor="middle" fill={CRIMSON} fontSize="28" fontWeight="900" fontFamily="Inter, sans-serif" letterSpacing="3">
          ALL MIXED TOGETHER
        </text>
      </g>
    </svg>
  );
};

/** S3 — $1,600 paycheck jar draining via dinner/coffee taps until RENT bounces short */
export const JarDrainBounceHero: React.FC = () => {
  const frame = useCurrentFrame();
  // Drain level smoothly drops from full (0.88) to below rent line (0.18)
  const level = interpolate(frame, [100, 760], [0.86, 0.16], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const bounceShown = frame >= 790;
  const bounceScale = bounceShown ? 1 + 0.08 * Math.max(0, 1 - (frame - 790) / 14) : 0;
  const jarTop = 94;
  const jarH = 300;
  const liquidH = jarH * level;
  const liquidY = jarTop + jarH - liquidH;

  return (
    <svg viewBox="0 0 900 460" style={{ width: "100%", height: "100%" }}>
      {/* Paycheck pill top */}
      <g opacity={interpolate(frame, [0, 30], [0.6, 1], { extrapolateRight: "clamp" })}>
        <rect x="315" y="16" width="270" height="56" rx="28" fill={MINT} />
        <text x="450" y="54" textAnchor="middle" fill="#FFFFFF" fontSize="30" fontWeight="900" fontFamily="Inter, sans-serif">
          +$1,600 PAY
        </text>
      </g>

      {/* Jar */}
      <rect x="275" y={jarTop} width="350" height={jarH} rx="42" fill="#141817" stroke="#E0E4E2" strokeWidth="7" />
      <clipPath id="mm24-jar-clip">
        <rect x="281" y={jarTop + 6} width="338" height={jarH - 12} rx="36" />
      </clipPath>
      <g clipPath="url(#mm24-jar-clip)">
        <rect x="280" y={liquidY} width="340" height={liquidH + 10} fill={level < 0.42 ? CRIMSON : MINT} />
      </g>

      {/* RENT line */}
      <line x1="252" y1={jarTop + jarH * 0.45} x2="648" y2={jarTop + jarH * 0.45} stroke="#FFFFFF" strokeWidth="5" strokeDasharray="10 8" />
      <rect x="658" y={jarTop + jarH * 0.45 - 22} width="128" height="44" rx="12" fill={CRIMSON} />
      <text x="722" y={jarTop + jarH * 0.45 + 9} textAnchor="middle" fill="#FFFFFF" fontSize="24" fontWeight="900" fontFamily="Inter, sans-serif">
        RENT
      </text>

      {/* Tap drains */}
      {frame >= 480 && (
        <g opacity={interpolate(frame, [480, 515], [0, 1], { extrapolateRight: "clamp" })}>
          <rect x="92" y="160" width="154" height="50" rx="14" fill="#232826" stroke="#5A635E" strokeWidth="3" />
          <text x="169" y="194" textAnchor="middle" fill="#FFFFFF" fontSize="22" fontWeight="800" fontFamily="Inter, sans-serif">
            DINNER -$48
          </text>
          <rect x="92" y="232" width="154" height="50" rx="14" fill="#232826" stroke="#5A635E" strokeWidth="3" />
          <text x="169" y="266" textAnchor="middle" fill="#FFFFFF" fontSize="22" fontWeight="800" fontFamily="Inter, sans-serif">
            COFFEE -$7
          </text>
        </g>
      )}

      {/* Bounce stamp */}
      {bounceShown && (
        <g transform={`translate(450 250) rotate(-9) scale(${bounceScale}) translate(-450 -250)`}>
          <rect x="260" y="200" width="380" height="100" rx="18" fill={CRIMSON} stroke="#FFFFFF" strokeWidth="7" />
          <text x="450" y="267" textAnchor="middle" fill="#FFFFFF" fontSize="54" fontWeight="900" fontFamily="Inter, sans-serif" letterSpacing="4">
            BOUNCE!
          </text>
        </g>
      )}
    </svg>
  );
};

/** S4 — Clean diagonal fork splitting 1 paycheck into 2 accounts */
export const TwoAccountSplitHero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const spread = spring({ frame, fps, config: { damping: 14, stiffness: 130 } });
  const dash = -(frame * 2.4) % 40;

  return (
    <svg viewBox="0 0 900 460" style={{ width: "100%", height: "100%" }}>
      {/* Paycheck node */}
      <rect x="315" y="26" width="270" height="72" rx="36" fill="#FFFFFF" />
      <text x="450" y="72" textAnchor="middle" fill={EMERALD} fontSize="32" fontWeight="900" fontFamily="Inter, sans-serif" letterSpacing="1">
        PAYCHECK
      </text>

      {/* Split pipes */}
      <path d="M450 98 L450 156 Q450 186 410 186 L250 186 Q220 186 220 216 L220 252" fill="none" stroke="#C8E6D9" strokeWidth="10" strokeDasharray="16 12" strokeDashoffset={dash} strokeLinecap="round" />
      <path d="M450 98 L450 156 Q450 186 490 186 L650 186 Q680 186 680 216 L680 252" fill="none" stroke="#C8E6D9" strokeWidth="10" strokeDasharray="16 12" strokeDashoffset={dash} strokeLinecap="round" />

      {/* Account 1 card */}
      <g transform={`translate(${220 - (1 - spread) * 40} 325) translate(-220 -325)`}>
        <rect x="88" y="252" width="264" height="156" rx="28" fill="#0B3D28" stroke="#FFFFFF" strokeWidth="6" />
        <text x="220" y="308" textAnchor="middle" fill="#C8E6D9" fontSize="24" fontWeight="800" fontFamily="Inter, sans-serif" letterSpacing="2">
          ACCOUNT 1
        </text>
        <text x="220" y="356" textAnchor="middle" fill="#FFFFFF" fontSize="38" fontWeight="900" fontFamily="Inter, sans-serif">
          BILL BOX
        </text>
      </g>

      {/* Account 2 card */}
      <g transform={`translate(${680 + (1 - spread) * 40} 325) translate(-680 -325)`}>
        <rect x="536" y="252" width="288" height="156" rx="28" fill="#FFFFFF" stroke="#C8E6D9" strokeWidth="6" />
        <text x="680" y="308" textAnchor="middle" fill={EMERALD} fontSize="24" fontWeight="800" fontFamily="Inter, sans-serif" letterSpacing="2">
          ACCOUNT 2
        </text>
        <text x="680" y="356" textAnchor="middle" fill={EMERALD} fontSize="27" fontWeight="900" fontFamily="Inter, sans-serif">
          SNACK WALLET
        </text>
      </g>
    </svg>
  );
};

/** S5 — Heavy padlock Bill Vault + debit card tucked inside drawer */
export const LockedBillBoxHero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 150 } });
  const shackleDrop = interpolate(frame, [20, 62], [-22, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const drawerSlide = interpolate(frame, [220, 310], [0, 88], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <svg viewBox="0 0 900 460" style={{ width: "100%", height: "100%" }}>
      <g transform={`translate(450 230) scale(${0.92 + 0.08 * pop}) translate(-450 -230)`}>
        {/* Padlock shackle */}
        <path
          d={`M355 ${176 + shackleDrop} V126 A95 95 0 0 1 545 126 V${176 + shackleDrop}`}
          fill="none"
          stroke={DARK_INK}
          strokeWidth="30"
          strokeLinecap="round"
        />
        {/* Vault box */}
        <rect x="270" y="168" width="360" height="222" rx="34" fill={EMERALD} stroke={DARK_INK} strokeWidth="8" />
        <text x="450" y="246" textAnchor="middle" fill="#C8E6D9" fontSize="26" fontWeight="800" fontFamily="Inter, sans-serif" letterSpacing="4">
          ACCOUNT 1
        </text>
        <text x="450" y="304" textAnchor="middle" fill="#FFFFFF" fontSize="44" fontWeight="900" fontFamily="Inter, sans-serif">
          RENT & BILLS
        </text>
        <text x="450" y="346" textAnchor="middle" fill="#C8E6D9" fontSize="19" fontWeight="800" fontFamily="Inter, sans-serif" letterSpacing="1">
          DEBIT CARD LOCKED AWAY
        </text>

        {/* Debit card sliding down into drawer */}
        {frame >= 200 && (
          <g transform={`translate(${drawerSlide * 0.4} ${drawerSlide})`}>
            <rect x="590" y="236" width="190" height="118" rx="18" fill={DARK_INK} stroke="#FFFFFF" strokeWidth="4" />
            <rect x="614" y="268" width="44" height="30" rx="6" fill="#E8C766" />
            <text x="614" y="330" fill="#FFFFFF" fontSize="20" fontWeight="800" fontFamily="Inter, sans-serif">
              IN DRAWER
            </text>
          </g>
        )}
      </g>
    </svg>
  );
};

/** S6 — Automated glowing pipe pushing $200/wk to bright Snack Wallet card */
export const SnackWalletAutoHero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 13, stiffness: 150 } });
  const coinX = interpolate(frame % 75, [0, 75], [140, 440]);

  return (
    <svg viewBox="0 0 900 460" style={{ width: "100%", height: "100%" }}>
      <g transform={`translate(450 230) scale(${0.92 + 0.08 * pop}) translate(-450 -230)`}>
        {/* Auto-pilot pipe */}
        <rect x="92" y="198" width="332" height="64" rx="32" fill="#182620" stroke={MINT} strokeWidth="5" />
        {/* Moving coin token */}
        <g transform={`translate(${coinX} 230)`}>
          <circle cx="0" cy="0" r="32" fill={MINT} stroke="#FFFFFF" strokeWidth="4" />
          <text x="0" y="8" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="900" fontFamily="Inter, sans-serif">
            $200
          </text>
        </g>
        <text x="256" y="168" textAnchor="middle" fill="#C8E6D9" fontSize="22" fontWeight="800" fontFamily="Inter, sans-serif" letterSpacing="2">
          AUTO EVERY WEEK
        </text>

        {/* Snack Wallet card */}
        <rect x="424" y="114" width="368" height="232" rx="30" fill={MINT} stroke="#FFFFFF" strokeWidth="6" />
        <rect x="462" y="156" width="56" height="38" rx="8" fill="#E8F5EF" />
        <text x="462" y="252" fill="#FFFFFF" fontSize="34" fontWeight="900" fontFamily="Inter, sans-serif">
          SNACK WALLET
        </text>
        <text x="462" y="302" fill="#E8F5EF" fontSize="26" fontWeight="800" fontFamily="Inter, sans-serif">
          $200.00 / WEEK
        </text>
      </g>
    </svg>
  );
};

/** S7 — Three crisp guilt-free treat badges: Coffee, Takeout, Treats */
export const GuiltFreeTreatsHero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const items = [
    { label: "COFFEE", x: 185, delay: 0 },
    { label: "TAKEOUT", x: 450, delay: 22 },
    { label: "TREATS", x: 715, delay: 44 },
  ];

  return (
    <svg viewBox="0 0 900 460" style={{ width: "100%", height: "100%" }}>
      {items.map((item, idx) => {
        const s = spring({ frame: Math.max(0, frame - item.delay), fps, config: { damping: 12, stiffness: 160 } });
        const sc = 0.72 + 0.28 * s;
        return (
          <g key={item.label} transform={`translate(${item.x} 230) scale(${sc}) translate(${-item.x} -230)`}>
            <rect x={item.x - 110} y="102" width="220" height="256" rx="30" fill="#FFFFFF" stroke={MINT} strokeWidth="7" />
            {/* Simple crisp icon */}
            {idx === 0 && (
              <g transform={`translate(${item.x} 195)`}>
                <rect x="-36" y="-26" width="72" height="66" rx="12" fill={EMERALD} />
                <path d="M36 -10 Q60 -10 60 10 Q60 28 36 28" fill="none" stroke={EMERALD} strokeWidth="10" />
              </g>
            )}
            {idx === 1 && (
              <g transform={`translate(${item.x} 195)`}>
                <polygon points="-44,-22 44,-22 34,42 -34,42" fill={EMERALD} />
                <rect x="-50" y="-34" width="100" height="16" rx="6" fill={MINT} />
              </g>
            )}
            {idx === 2 && (
              <g transform={`translate(${item.x} 195)`}>
                <circle cx="0" cy="4" r="40" fill={EMERALD} />
                <text x="0" y="18" textAnchor="middle" fill="#FFFFFF" fontSize="42" fontWeight="900">
                  ★
                </text>
              </g>
            )}
            <text x={item.x} y="306" textAnchor="middle" fill={DARK_INK} fontSize="29" fontWeight="900" fontFamily="Inter, sans-serif">
              {item.label}
            </text>
            <rect x={item.x - 56} y="324" width="112" height="10" rx="5" fill={MINT} />
          </g>
        );
      })}
    </svg>
  );
};

/** S8 — Hard $0.00 stop wall blocking an extra card swipe */
export const ZeroHardStopHero: React.FC = () => {
  const frame = useCurrentFrame();
  const hit = frame >= 120;
  const swipeX = interpolate(frame, [20, 120], [90, 290], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const recoil = hit ? interpolate(frame, [120, 148], [0, -28], { extrapolateRight: "clamp" }) : 0;

  return (
    <svg viewBox="0 0 900 460" style={{ width: "100%", height: "100%" }}>
      {/* Moving Snack Card */}
      <g transform={`translate(${swipeX + recoil} 170)`}>
        <rect x="0" y="0" width="240" height="148" rx="22" fill="#FFFFFF" stroke="#085B3A" strokeWidth="5" />
        <text x="120" y="68" textAnchor="middle" fill={EMERALD} fontSize="24" fontWeight="900" fontFamily="Inter, sans-serif">
          SNACK CARD
        </text>
        <text x="120" y="114" textAnchor="middle" fill={CRIMSON} fontSize="40" fontWeight="900" fontFamily="Inter, sans-serif">
          $0.00
        </text>
      </g>

      {/* Hard STOP wall */}
      <rect x="556" y="72" width="44" height="316" rx="16" fill="#FFFFFF" />
      <rect x="562" y="78" width="32" height="304" rx="12" fill={CRIMSON} />

      {/* STOP octagon badge */}
      <g transform={`translate(715 230) scale(${hit ? 1.08 : 0.94}) translate(-715 -230)`}>
        <circle cx="715" cy="230" r="88" fill={CRIMSON} stroke="#FFFFFF" strokeWidth="8" />
        <text x="715" y="246" textAnchor="middle" fill="#FFFFFF" fontSize="44" fontWeight="900" fontFamily="Inter, sans-serif" letterSpacing="2">
          STOP
        </text>
      </g>

      <text x="450" y="430" textAnchor="middle" fill="#C8E6D9" fontSize="28" fontWeight="800" fontFamily="Inter, sans-serif" letterSpacing="3">
        RENT IS NEVER TOUCHED
      </text>
    </svg>
  );
};

/** S9 — Calm emerald shield around Rent Paid 100% locked box */
export const RentSafeShieldHero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });
  const glow = 0.22 + 0.08 * Math.sin(frame * 0.14);

  return (
    <svg viewBox="0 0 900 460" style={{ width: "100%", height: "100%" }}>
      <g transform={`translate(450 230) scale(${0.92 + 0.08 * pop}) translate(-450 -230)`}>
        {/* Ambient emerald halo */}
        <circle cx="450" cy="230" r="190" fill={MINT} opacity={glow} />
        {/* Shield silhouette */}
        <path
          d="M450 48 L640 112 V232 C640 330 554 388 450 422 C346 388 260 330 260 232 V112 Z"
          fill={EMERALD}
          stroke={MINT}
          strokeWidth="12"
          strokeLinejoin="round"
        />
        {/* Inner check circle */}
        <circle cx="450" cy="200" r="56" fill={MINT} />
        <path d="M424 202 L442 220 L480 178" fill="none" stroke="#FFFFFF" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
        {/* Labels */}
        <text x="450" y="302" textAnchor="middle" fill={OFF_WHITE} fontSize="34" fontWeight="900" fontFamily="Inter, sans-serif" letterSpacing="2">
          RENT PAID
        </text>
        <text x="450" y="346" textAnchor="middle" fill="#C8E6D9" fontSize="26" fontWeight="800" fontFamily="Inter, sans-serif" letterSpacing="3">
          100% SAFE
        </text>
      </g>
    </svg>
  );
};
