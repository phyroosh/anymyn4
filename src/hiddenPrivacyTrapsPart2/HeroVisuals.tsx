import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { INDIGO, INDIGO_BRIGHT, INDIGO_SOFT } from "./constants";

const useEnter = (delay = 0) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: { damping: 18, stiffness: 160, mass: 0.8 },
  });
};

const Box: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div
    style={{
      width: 820,
      height: 460,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      position: "relative",
    }}
  >
    {children}
  </div>
);

/**
 * S1: Incognito hat-and-glasses icon with generous "LOCAL ONLY" pill badge.
 */
export const HookPrivateWindowHero: React.FC = () => {
  const frame = useCurrentFrame();
  const s = 0.94 + 0.06 * useEnter(0);
  const floatY = Math.sin(frame / 22) * 6;
  const stamp = interpolate(frame, [20, 44], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <Box>
      <div style={{ transform: `translateY(${floatY}px) scale(${s})`, display: "flex", flexDirection: "column", alignItems: "center", gap: 28 }}>
        <svg width="360" height="250" viewBox="0 0 360 250">
          <defs>
            <linearGradient id="hatGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={INDIGO_BRIGHT} />
              <stop offset="100%" stopColor={INDIGO} />
            </linearGradient>
          </defs>
          {/* Glow ring */}
          <circle cx="180" cy="128" r="108" fill="none" stroke="rgba(129,140,248,0.22)" strokeWidth="3" strokeDasharray="10 10" />
          {/* Fedora hat crown */}
          <path d="M108 104 L126 36 Q180 54 234 36 L252 104 Z" fill="url(#hatGrad)" stroke="#FFFFFF" strokeWidth="5" strokeLinejoin="round" />
          {/* Hat band */}
          <rect x="115" y="88" width="130" height="16" rx="4" fill="#1E1B4B" />
          {/* Hat brim */}
          <ellipse cx="180" cy="112" rx="126" ry="20" fill="#1E1B4B" stroke="#FFFFFF" strokeWidth="5" />
          {/* Glasses */}
          <circle cx="132" cy="176" r="38" fill="#0B0B14" stroke="#FFFFFF" strokeWidth="7" />
          <circle cx="228" cy="176" r="38" fill="#0B0B14" stroke="#FFFFFF" strokeWidth="7" />
          <path d="M170 172 Q180 158 190 172" fill="none" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" />
          {/* Subtle eye glints */}
          <path d="M112 166 Q126 154 142 160" fill="none" stroke={INDIGO_BRIGHT} strokeWidth="5" strokeLinecap="round" />
          <path d="M208 166 Q222 154 238 160" fill="none" stroke={INDIGO_BRIGHT} strokeWidth="5" strokeLinecap="round" />
        </svg>

        <div
          style={{
            padding: "16px 38px",
            borderRadius: 999,
            backgroundColor: "rgba(211,47,47,0.16)",
            border: "3px solid #D32F2F",
            color: "#FFFFFF",
            fontFamily: "'Inter', sans-serif",
            fontWeight: 800,
            fontSize: 30,
            letterSpacing: "0.14em",
            opacity: 0.45 + 0.55 * stamp,
            transform: `scale(${0.92 + 0.08 * stamp})`,
          }}
        >
          LOCAL ONLY
        </div>
      </div>
    </Box>
  );
};

/**
 * S2: Broom erasing footprints inside room vs open street window.
 */
export const BedroomFootprintsHero: React.FC = () => {
  const frame = useCurrentFrame();
  const sweepX = Math.sin(frame / 14) * 32;
  const blindsOpen = interpolate(frame, [160, 250], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <Box>
      <svg width="760" height="400" viewBox="0 0 760 400">
        {/* Room Card */}
        <rect x="30" y="30" width="330" height="330" rx="28" fill="#FFFFFF" stroke={INDIGO} strokeWidth="6" />
        <text x="195" y="76" textAnchor="middle" fill={INDIGO} fontSize="24" fontWeight="800" fontFamily="Inter, sans-serif">
          INSIDE ROOM
        </text>
        {/* Footprints fading as broom sweeps */}
        <ellipse cx="115" cy="285" rx="16" ry="24" fill="#CBD5E1" transform="rotate(-18 115 285)" opacity={0.45} />
        <ellipse cx="165" cy="252" rx="16" ry="24" fill="#94A3B8" transform="rotate(14 165 252)" opacity={0.35} />
        {/* Broom */}
        <g transform={`translate(${sweepX}, 0)`}>
          <line x1="255" y1="115" x2="195" y2="270" stroke="#78350F" strokeWidth="14" strokeLinecap="round" />
          <path d="M168 258 L224 276 L236 318 L150 300 Z" fill="#F59E0B" stroke="#92400E" strokeWidth="4" strokeLinejoin="round" />
        </g>

        {/* Window Card facing street */}
        <rect x="400" y="30" width="330" height="330" rx="28" fill="#0F172A" stroke="#D32F2F" strokeWidth="6" />
        <text x="565" y="76" textAnchor="middle" fill="#FCA5A5" fontSize="24" fontWeight="800" fontFamily="Inter, sans-serif">
          STREET WINDOW
        </text>
        {/* Sky + street silhouette */}
        <rect x="440" y="108" width="250" height="214" rx="14" fill="#1E293B" stroke="#94A3B8" strokeWidth="4" />
        {/* Watchers peering in */}
        <circle cx="515" cy="215" r="24" fill="#D32F2F" opacity={0.45 + 0.55 * blindsOpen} />
        <circle cx="565" cy="198" r="26" fill="#38E1E5" opacity={0.45 + 0.55 * blindsOpen} />
        <circle cx="615" cy="215" r="24" fill="#818CF8" opacity={0.45 + 0.55 * blindsOpen} />
        {/* Retracting blinds */}
        <rect x="442" y="110" width="246" height={Math.max(20, 175 * (1 - blindsOpen * 0.85))} rx="8" fill="#E2E8F0" />
        <line x1="442" y1={110 + Math.max(20, 175 * (1 - blindsOpen * 0.85))} x2="688" y2={110 + Math.max(20, 175 * (1 - blindsOpen * 0.85))} stroke={INDIGO} strokeWidth="6" />
      </svg>
    </Box>
  );
};

/**
 * S3: Tinted browser window badge on Indigo accent canvas.
 */
export const IncognitoLabelHero: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 1 + 0.03 * Math.sin(frame / 10);

  return (
    <Box>
      <div style={{ transform: `scale(${pulse})` }}>
        <svg width="620" height="360" viewBox="0 0 620 360">
          <rect x="30" y="30" width="560" height="300" rx="28" fill="#1E1B4B" stroke="#FFFFFF" strokeWidth="6" />
          <rect x="30" y="30" width="560" height="62" rx="28" fill="#312E81" />
          <circle cx="76" cy="61" r="10" fill="#FCA5A5" />
          <circle cx="108" cy="61" r="10" fill="#FDE68A" />
          <circle cx="140" cy="61" r="10" fill="#6EE7B7" />
          {/* Mini hat/glasses */}
          <path d="M266 176 L278 134 Q310 144 342 134 L354 176 Z" fill={INDIGO_BRIGHT} stroke="#FFFFFF" strokeWidth="4" />
          <ellipse cx="310" cy="182" rx="74" ry="12" fill="#0F172A" stroke="#FFFFFF" strokeWidth="4" />
          <circle cx="282" cy="222" r="22" fill="#0F172A" stroke="#FFFFFF" strokeWidth="5" />
          <circle cx="338" cy="222" r="22" fill="#0F172A" stroke="#FFFFFF" strokeWidth="5" />
          <path d="M304 220 Q310 212 316 220" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
          <text x="310" y="294" textAnchor="middle" fill={INDIGO_SOFT} fontSize="26" fontWeight="800" letterSpacing="4" fontFamily="Inter, sans-serif">
            PRIVATE TAB
          </text>
        </svg>
      </div>
    </Box>
  );
};

/**
 * S4: Laptop closing tab with 3 crisp green cleared items.
 */
export const LocalCleanupHero: React.FC = () => {
  const frame = useCurrentFrame();
  const rows = [
    { label: "Browsing History", delay: 25 },
    { label: "Cookies & Site Data", delay: 95 },
    { label: "Saved Logins", delay: 165 },
  ];

  return (
    <Box>
      <div
        style={{
          width: 680,
          padding: "34px 40px",
          borderRadius: 32,
          backgroundColor: "#FFFFFF",
          border: "5px solid #22A06B",
          boxShadow: "0 20px 50px rgba(0,0,0,0.08)",
          display: "flex",
          flexDirection: "column",
          gap: 22,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: "'Inter', sans-serif", fontWeight: 800, fontSize: 28, color: "#065F46", letterSpacing: "0.08em" }}>
            CLEARED ON CLOSE
          </span>
          <span style={{ padding: "8px 18px", borderRadius: 999, backgroundColor: "#D1FAE5", color: "#065F46", fontWeight: 800, fontSize: 22, fontFamily: "'Inter', sans-serif" }}>
            ON DEVICE
          </span>
        </div>

        {rows.map((row) => {
          const p = interpolate(frame, [row.delay, row.delay + 24], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          return (
            <div
              key={row.label}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 20,
                padding: "18px 24px",
                borderRadius: 18,
                backgroundColor: "#F0FDF4",
                border: "2px solid #86EFAC",
                opacity: 0.45 + 0.55 * p,
                transform: `translateX(${(1 - p) * 18}px)`,
              }}
            >
              <div
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 999,
                  backgroundColor: "#22A06B",
                  color: "#FFFFFF",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 900,
                  fontSize: 22,
                }}
              >
                ✓
              </div>
              <span style={{ fontFamily: "'Inter', sans-serif", fontWeight: 700, fontSize: 30, color: "#14532D" }}>
                {row.label}
              </span>
            </div>
          );
        })}
      </div>
    </Box>
  );
};

/**
 * S5: Three watchers glowing outside the glass window.
 */
export const OutsideVisibleHero: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = (offset: number) => 0.72 + 0.28 * Math.sin((frame + offset) / 10);

  return (
    <Box>
      <div style={{ display: "flex", gap: 36, alignItems: "center" }}>
        {[
          { label: "SITES", color: "#D32F2F", offset: 0 },
          { label: "WI-FI", color: "#00E5FF", offset: 14 },
          { label: "ISP", color: INDIGO_BRIGHT, offset: 28 },
        ].map((w) => (
          <div
            key={w.label}
            style={{
              width: 210,
              padding: "36px 24px",
              borderRadius: 28,
              backgroundColor: "rgba(255,255,255,0.06)",
              border: `4px solid ${w.color}`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 20,
              transform: `scale(${0.96 + 0.06 * pulse(w.offset)})`,
            }}
          >
            <svg width="96" height="64" viewBox="0 0 96 64">
              <path d="M8 32 Q48 2 88 32 Q48 62 8 32 Z" fill="none" stroke={w.color} strokeWidth="6" />
              <circle cx="48" cy="32" r="12" fill={w.color} />
              <circle cx="52" cy="28" r="4" fill="#080808" />
            </svg>
            <span style={{ fontFamily: "'Inter', sans-serif", fontWeight: 900, fontSize: 30, color: "#FFFFFF", letterSpacing: "0.1em" }}>
              {w.label}
            </span>
          </div>
        ))}
      </div>
    </Box>
  );
};

/**
 * S6: Website server node with signed-in account beam.
 */
export const WatcherWebsitesHero: React.FC = () => {
  const frame = useCurrentFrame();
  const beam = 0.65 + 0.35 * Math.sin(frame / 8);

  return (
    <Box>
      <svg width="680" height="360" viewBox="0 0 680 360">
        {/* Browser card */}
        <rect x="40" y="75" width="220" height="210" rx="22" fill="#FFFFFF" stroke={INDIGO} strokeWidth="5" />
        <text x="150" y="138" textAnchor="middle" fill={INDIGO} fontSize="24" fontWeight="800" fontFamily="Inter, sans-serif">
          LOGGED IN
        </text>
        <circle cx="150" cy="198" r="34" fill={INDIGO_SOFT} stroke={INDIGO} strokeWidth="4" />
        <circle cx="150" cy="189" r="12" fill={INDIGO} />
        <path d="M126 220 Q150 202 174 220" fill={INDIGO} />

        {/* Data line */}
        <line x1="265" y1="180" x2="415" y2="180" stroke={INDIGO} strokeWidth="6" strokeDasharray="12 10" opacity={beam} />
        <polygon points="415,180 395,168 395,192" fill={INDIGO} />

        {/* Server tower */}
        <rect x="425" y="65" width="215" height="230" rx="22" fill="#1E1B4B" stroke={INDIGO} strokeWidth="5" />
        {[115, 175, 235].map((y, i) => (
          <g key={y}>
            <rect x="455" y={y - 16} width="155" height="38" rx="8" fill="#312E81" />
            <circle cx="480" cy={y + 3} r="7" fill={i === 0 ? "#6EE7B7" : INDIGO_BRIGHT} opacity={beam} />
            <rect x="502" y={y - 2} width="84" height="10" rx="5" fill={INDIGO_SOFT} opacity="0.6" />
          </g>
        ))}
      </svg>
    </Box>
  );
};

/**
 * S7: School / office Wi-Fi router node + live log rows.
 */
export const WatcherWifiHero: React.FC = () => {
  const frame = useCurrentFrame();
  const wave = (d: number) => 0.35 + 0.65 * Math.abs(Math.sin((frame - d) / 14));

  return (
    <Box>
      <div style={{ display: "flex", alignItems: "center", gap: 44 }}>
        <svg width="260" height="280" viewBox="0 0 260 280">
          {/* Wi-Fi arcs */}
          <path d="M55 110 Q130 42 205 110" fill="none" stroke="#00E5FF" strokeWidth="10" strokeLinecap="round" opacity={wave(0)} />
          <path d="M82 140 Q130 92 178 140" fill="none" stroke="#00E5FF" strokeWidth="10" strokeLinecap="round" opacity={wave(8)} />
          <circle cx="130" cy="172" r="14" fill="#00E5FF" />
          {/* Router body */}
          <rect x="35" y="198" width="190" height="58" rx="16" fill="#0F172A" stroke="#00E5FF" strokeWidth="5" />
          <circle cx="72" cy="227" r="7" fill="#00E5FF" />
          <circle cx="100" cy="227" r="7" fill="#22A06B" />
        </svg>

        <div
          style={{
            width: 390,
            padding: "28px 30px",
            borderRadius: 24,
            backgroundColor: "rgba(0,229,255,0.08)",
            border: "3px solid #00E5FF",
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          <span style={{ fontFamily: "'Inter', sans-serif", fontWeight: 900, fontSize: 24, color: "#00E5FF", letterSpacing: "0.12em" }}>
            NETWORK LOG
          </span>
          {["site-a.com — VISITED", "site-b.com — VISITED", "site-c.com — VISITED"].map((row) => (
            <div key={row} style={{ padding: "12px 16px", borderRadius: 12, backgroundColor: "rgba(255,255,255,0.08)", color: "#FFFFFF", fontFamily: "'Inter', sans-serif", fontWeight: 700, fontSize: 22 }}>
              {row}
            </div>
          ))}
        </div>
      </div>
    </Box>
  );
};

/**
 * S8: ISP tower node lighting up on Indigo accent canvas.
 */
export const WatcherIspHero: React.FC = () => {
  const frame = useCurrentFrame();
  const r1 = 0.4 + 0.6 * Math.abs(Math.sin(frame / 14));
  const r2 = 0.4 + 0.6 * Math.abs(Math.sin((frame + 12) / 14));

  return (
    <Box>
      <svg width="520" height="390" viewBox="0 0 520 390">
        {/* Expanding signal rings */}
        <circle cx="260" cy="118" r="56" fill="none" stroke="#FFFFFF" strokeWidth="5" opacity={r1} />
        <circle cx="260" cy="118" r="96" fill="none" stroke={INDIGO_SOFT} strokeWidth="4" opacity={r2} />
        {/* Tower structure */}
        <path d="M260 118 L188 330 M260 118 L332 330" stroke="#FFFFFF" strokeWidth="10" strokeLinecap="round" />
        <line x1="212" y1="255" x2="308" y2="255" stroke={INDIGO_SOFT} strokeWidth="7" />
        <line x1="230" y1="198" x2="290" y2="198" stroke={INDIGO_SOFT} strokeWidth="7" />
        <circle cx="260" cy="118" r="20" fill="#FFFFFF" />
        <rect x="104" y="324" width="312" height="44" rx="22" fill="#1E1B4B" stroke="#FFFFFF" strokeWidth="4" />
        <text x="260" y="353" textAnchor="middle" fill="#FFFFFF" fontSize="20" fontWeight="800" letterSpacing="2" fontFamily="Inter, sans-serif">
          INTERNET PROVIDER
        </text>
      </svg>
    </Box>
  );
};

/**
 * S9: Honest 2-column checklist (ON DEVICE vs OUTSIDE).
 */
export const HonestChecklistHero: React.FC = () => (
  <Box>
    <div style={{ display: "flex", gap: 28, width: 760 }}>
      <div
        style={{
          flex: 1,
          padding: "32px 28px",
          borderRadius: 28,
          backgroundColor: "#FFFFFF",
          border: "5px solid #22A06B",
          display: "flex",
          flexDirection: "column",
          gap: 18,
        }}
      >
        <div style={{ fontFamily: "'Inter', sans-serif", fontWeight: 900, fontSize: 26, color: "#065F46", letterSpacing: "0.08em" }}>
          ✓ ON DEVICE
        </div>
        {["History cleared", "Cookies dropped", "Logins wiped"].map((t) => (
          <div key={t} style={{ fontFamily: "'Inter', sans-serif", fontWeight: 700, fontSize: 26, color: "#1E293B" }}>
            • {t}
          </div>
        ))}
      </div>

      <div
        style={{
          flex: 1,
          padding: "32px 28px",
          borderRadius: 28,
          backgroundColor: "#FFFFFF",
          border: "5px solid #D32F2F",
          display: "flex",
          flexDirection: "column",
          gap: 18,
        }}
      >
        <div style={{ fontFamily: "'Inter', sans-serif", fontWeight: 900, fontSize: 26, color: "#991B1B", letterSpacing: "0.08em" }}>
          ✕ OUTSIDE
        </div>
        {["Websites see you", "Wi-Fi logs sites", "ISP sees trips"].map((t) => (
          <div key={t} style={{ fontFamily: "'Inter', sans-serif", fontWeight: 700, fontSize: 26, color: "#1E293B" }}>
            • {t}
          </div>
        ))}
      </div>
    </div>
  </Box>
);

/**
 * S10: Split tinted-window seal looping cleanly back to the opening hook.
 */
export const WindowLoopCloseHero: React.FC = () => {
  const frame = useCurrentFrame();
  const glow = 0.78 + 0.22 * Math.sin(frame / 16);

  return (
    <Box>
      <svg width="460" height="390" viewBox="0 0 460 390">
        <circle cx="230" cy="195" r="158" fill="none" stroke="#38E1E5" strokeWidth="5" opacity={glow} />
        <clipPath id="winClip">
          <circle cx="230" cy="195" r="134" />
        </clipPath>
        <g clipPath="url(#winClip)">
          {/* Left: Room cleared */}
          <rect x="96" y="61" width="134" height="268" fill="#1E1B4B" />
          {/* Right: Street visible */}
          <rect x="230" y="61" width="134" height="268" fill="#0F172A" />
        </g>
        <line x1="230" y1="61" x2="230" y2="329" stroke="#38E1E5" strokeWidth="7" />
        <text x="163" y="205" textAnchor="middle" fill="#6EE7B7" fontSize="24" fontWeight="900" fontFamily="Inter, sans-serif">
          LOCAL
        </text>
        <text x="297" y="205" textAnchor="middle" fill="#FCA5A5" fontSize="24" fontWeight="900" fontFamily="Inter, sans-serif">
          OPEN
        </text>
      </svg>
    </Box>
  );
};
