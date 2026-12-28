import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { TECH_ACCENT } from "./constants";

const easeOut = Easing.out(Easing.cubic);

export const CopycatHookHero: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 0.5 + 0.5 * Math.sin(frame * 0.14);
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="640" height="350" viewBox="0 0 640 350">
        {/* Real network */}
        <rect x="64" y="62" width="512" height="94" rx="22" fill="#101827" stroke="#334155" strokeWidth="4" />
        <circle cx="118" cy="109" r="18" fill="#22A06B" />
        <text x="160" y="118" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="28" fontWeight="800">Bean_Cafe_Guest</text>
        {/* Evil twin */}
        <rect x="64" y="190" width="512" height="94" rx="22" fill="#1F0B0E" stroke={TECH_ACCENT.crimson} strokeWidth="5" />
        <circle cx="118" cy="237" r="18" fill={TECH_ACCENT.crimson} fillOpacity={0.6 + 0.4 * pulse} />
        <text x="156" y="246" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="800">Bean_Cafe_Free_WiFi</text>
        <rect x="448" y="218" width="104" height="38" rx="19" fill={TECH_ACCENT.crimson} />
        <text x="500" y="243" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="18" fontWeight="900">FAKE</text>
      </svg>
    </div>
  );
};

export const FakeMailboxHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="640" height="340" viewBox="0 0 640 340">
      {/* Real mailbox */}
      <rect x="86" y="88" width="184" height="176" rx="24" fill={TECH_ACCENT.navy} />
      <rect x="122" y="138" width="112" height="18" rx="9" fill="#FFFFFF" />
      <text x="178" y="220" textAnchor="middle" fill="#BAE6FD" fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900">REAL</text>
      {/* Fake mailbox */}
      <rect x="370" y="88" width="184" height="176" rx="24" fill="#FFFFFF" stroke={TECH_ACCENT.crimson} strokeWidth="6" strokeDasharray="14 10" />
      <rect x="406" y="138" width="112" height="18" rx="9" fill={TECH_ACCENT.crimson} />
      <text x="462" y="220" textAnchor="middle" fill={TECH_ACCENT.crimson} fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900">COPYCAT</text>
    </svg>
  </div>
);

export const CafeGuestFreeHero: React.FC = () => {
  const frame = useCurrentFrame();
  const r = 24 + ((frame * 1.4) % 52);
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="600" height="340" viewBox="0 0 600 340">
        <circle cx="300" cy="148" r={r} fill="none" stroke={TECH_ACCENT.cyan} strokeOpacity={Math.max(0, 1 - (r - 24) / 52)} strokeWidth="5" />
        <rect x="176" y="156" width="248" height="122" rx="18" fill="#101827" stroke={TECH_ACCENT.cyan} strokeWidth="5" />
        <rect x="138" y="278" width="324" height="22" rx="11" fill="#334155" />
        <text x="300" y="210" textAnchor="middle" fill={TECH_ACCENT.cyan} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">BROADCASTING</text>
        <text x="300" y="246" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="18" fontWeight="800">“CAFE GUEST FREE”</text>
      </svg>
    </div>
  );
};

export const AutoJoinTrapHero: React.FC = () => {
  const frame = useCurrentFrame();
  const slide = interpolate(frame, [16, 42], [0, 108], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOut });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="320" viewBox="0 0 560 320">
        <rect x="116" y="96" width="328" height="128" rx="64" fill={TECH_ACCENT.deepNavy} stroke={TECH_ACCENT.cyan} strokeWidth="6" />
        <circle cx={182 + slide} cy="160" r="46" fill={TECH_ACCENT.cyan} />
        <text x="280" y="272" textAnchor="middle" fill={TECH_ACCENT.ice} fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900" letterSpacing="2">AUTO-JOIN: ON</text>
      </svg>
    </div>
  );
};

export const OwnDoorwayHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="560" height="340" viewBox="0 0 560 340">
      <rect x="168" y="42" width="224" height="256" rx="18" fill="#FFFFFF" stroke={TECH_ACCENT.crimson} strokeWidth="8" />
      <rect x="196" y="70" width="168" height="228" rx="10" fill="#FEE2E2" />
      {/* Watching eye */}
      <path d="M 218 176 Q 280 120 342 176 Q 280 232 218 176 Z" fill="#FFFFFF" stroke={TECH_ACCENT.crimson} strokeWidth="6" />
      <circle cx="280" cy="176" r="20" fill={TECH_ACCENT.crimson} />
      <circle cx="280" cy="176" r="8" fill="#0F172A" />
    </svg>
  </div>
);

export const SealedEnvelopeHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="620" height="340" viewBox="0 0 620 340">
      <rect x="92" y="64" width="436" height="212" rx="28" fill="#0F172A" stroke={TECH_ACCENT.cyan} strokeWidth="6" />
      <path d="M 102 82 L 310 198 L 518 82" fill="none" stroke={TECH_ACCENT.cyan} strokeWidth="5" />
      {/* Padlock seal */}
      <circle cx="310" cy="196" r="44" fill={TECH_ACCENT.cyan} />
      <rect x="292" y="190" width="36" height="28" rx="6" fill={TECH_ACCENT.deepNavy} />
      <path d="M 299 190 L 299 178 A 11 11 0 0 1 321 178 L 321 190" fill="none" stroke={TECH_ACCENT.deepNavy} strokeWidth="6" />
    </svg>
  </div>
);

export const OutsideLabelHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="640" height="340" viewBox="0 0 640 340">
      <rect x="76" y="60" width="488" height="220" rx="28" fill="#FFFFFF" stroke={TECH_ACCENT.navy} strokeWidth="6" />
      <rect x="116" y="102" width="364" height="58" rx="14" fill="#FEE2E2" stroke={TECH_ACCENT.crimson} strokeWidth="4" />
      <text x="298" y="140" textAnchor="middle" fill={TECH_ACCENT.crimson} fontFamily="Inter, sans-serif" fontSize="26" fontWeight="900">TO: mybank.com</text>
      <rect x="116" y="182" width="246" height="44" rx="12" fill="#F1F5F9" />
      <text x="239" y="212" textAnchor="middle" fill="#475569" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="800">TIME: 2:14 PM</text>
      <rect x="382" y="182" width="142" height="44" rx="12" fill="#F1F5F9" />
      <text x="453" y="212" textAnchor="middle" fill="#475569" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="800">VISIBLE</text>
    </svg>
  </div>
);

export const TrickPopupHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="600" height="350" viewBox="0 0 600 350">
      <rect x="94" y="54" width="412" height="242" rx="26" fill="#181018" stroke={TECH_ACCENT.crimson} strokeWidth="6" />
      <text x="300" y="114" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="26" fontWeight="900">SIGN IN TO CONTINUE</text>
      <rect x="148" y="146" width="304" height="44" rx="12" fill="#0F172A" stroke="#475569" strokeWidth="3" />
      <text x="300" y="175" textAnchor="middle" fill="#94A3B8" fontFamily="Inter, sans-serif" fontSize="18" fontWeight="700">Enter password...</text>
      <rect x="196" y="216" width="208" height="48" rx="24" fill={TECH_ACCENT.crimson} />
      <text x="300" y="248" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="900">TRAP POP-UP</text>
    </svg>
  </div>
);

export const SkipOpenWifiHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="560" height="340" viewBox="0 0 560 340">
      <circle cx="280" cy="170" r="118" fill="#FFFFFF" stroke={TECH_ACCENT.navy} strokeWidth="8" />
      <path d="M 206 168 Q 280 104 354 168" fill="none" stroke="#94A3B8" strokeWidth="14" strokeLinecap="round" />
      <path d="M 234 198 Q 280 156 326 198" fill="none" stroke="#94A3B8" strokeWidth="14" strokeLinecap="round" />
      <circle cx="280" cy="222" r="12" fill="#94A3B8" />
      <line x1="194" y1="84" x2="366" y2="256" stroke={TECH_ACCENT.navy} strokeWidth="16" strokeLinecap="round" />
    </svg>
  </div>
);

export const CellDataSealHero: React.FC = () => {
  const frame = useCurrentFrame();
  const rot = frame * 0.4;
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="360" viewBox="0 0 560 360">
        <g transform={`translate(280,180) rotate(${rot})`}>
          <circle cx="0" cy="0" r="142" fill="none" stroke={TECH_ACCENT.cyan} strokeOpacity="0.45" strokeWidth="4" strokeDasharray="12 10" />
          <circle cx="0" cy="-142" r="10" fill={TECH_ACCENT.cyan} />
        </g>
        <circle cx="280" cy="180" r="118" fill="#0F172A" stroke={TECH_ACCENT.cyan} strokeWidth="5" />
        <text x="280" y="162" textAnchor="middle" fill={TECH_ACCENT.ice} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="800">AUTO-JOIN: OFF</text>
        <line x1="202" y1="184" x2="358" y2="184" stroke="#334155" strokeWidth="3" />
        <text x="280" y="220" textAnchor="middle" fill={TECH_ACCENT.cyan} fontFamily="Inter, sans-serif" fontSize="28" fontWeight="900">CELL DATA</text>
      </svg>
    </div>
  );
};
