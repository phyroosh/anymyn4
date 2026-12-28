import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { BIZ_ACCENT } from "./constants";

const easeOutCubic = Easing.out(Easing.cubic);

export const CashbackHookHero: React.FC = () => {
  const frame = useCurrentFrame();
  const tilt = interpolate(frame, [0, 40], [-8, -2], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="640" height="360" viewBox="0 0 640 360">
        <g transform={`translate(320,170) rotate(${tilt}) translate(-320,-170)`}>
          <rect x="110" y="72" width="420" height="216" rx="28" fill={BIZ_ACCENT.burntOrange} stroke={BIZ_ACCENT.gold} strokeWidth="6" />
          <rect x="148" y="124" width="76" height="54" rx="10" fill={BIZ_ACCENT.gold} />
          <text x="152" y="238" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900" letterSpacing="4">2% CASH BACK</text>
          <text x="488" y="138" textAnchor="end" fill={BIZ_ACCENT.gold} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">FREE?</text>
        </g>
        <text x="320" y="330" textAnchor="middle" fill={BIZ_ACCENT.gold} fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900" letterSpacing="2">WHO PAYS THE TAB?</text>
      </svg>
    </div>
  );
};

export const HundredTapHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="640" height="350" viewBox="0 0 640 350">
      <rect x="44" y="66" width="240" height="206" rx="24" fill="#FFFFFF" stroke={BIZ_ACCENT.burntOrange} strokeWidth="7" />
      <text x="164" y="132" textAnchor="middle" fill="#6B7280" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">YOU TAP</text>
      <text x="164" y="206" textAnchor="middle" fill={BIZ_ACCENT.burntOrange} fontFamily="Inter, sans-serif" fontSize="72" fontWeight="900">$100</text>
      <text x="320" y="182" textAnchor="middle" fill="#6B7280" fontFamily="Inter, sans-serif" fontSize="42" fontWeight="900">→</text>
      <rect x="356" y="66" width="240" height="206" rx="24" fill="#FFFFFF" stroke="#9CA3AF" strokeWidth="5" />
      <text x="476" y="132" textAnchor="middle" fill="#6B7280" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">STORE KEEPS</text>
      <text x="476" y="206" textAnchor="middle" fill="#1F2937" fontFamily="Inter, sans-serif" fontSize="64" fontWeight="900">$97.50</text>
    </svg>
  </div>
);

export const SwipeFeeSliceHero: React.FC = () => {
  const frame = useCurrentFrame();
  const slice = interpolate(frame, [20, 80], [0, 34], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutCubic });
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="640" height="350" viewBox="0 0 640 350">
        <rect x="74" y="102" width="380" height="136" rx="20" fill="#1C1917" stroke="#78716C" strokeWidth="5" />
        <text x="264" y="186" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="64" fontWeight="900">$97–98.50</text>
        <g transform={`translate(${slice}, ${-slice * 0.4})`}>
          <rect x="444" y="102" width="118" height="136" rx="20" fill={BIZ_ACCENT.amber} stroke={BIZ_ACCENT.gold} strokeWidth="6" />
          <text x="503" y="164" textAnchor="middle" fill={BIZ_ACCENT.espresso} fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900">-$2</text>
          <text x="503" y="202" textAnchor="middle" fill={BIZ_ACCENT.espresso} fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900">TO $3</text>
        </g>
        <text x="320" y="302" textAnchor="middle" fill={BIZ_ACCENT.gold} fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900" letterSpacing="2">1.5% – 3% SWIPE FEE</text>
      </svg>
    </div>
  );
};

export const WhereMoneyGoesHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="640" height="350" viewBox="0 0 640 350">
      <rect x="64" y="76" width="512" height="196" rx="26" fill={BIZ_ACCENT.espresso} stroke={BIZ_ACCENT.gold} strokeWidth="6" />
      <text x="320" y="154" textAnchor="middle" fill={BIZ_ACCENT.gold} fontFamily="Inter, sans-serif" fontSize="38" fontWeight="900">FEE BAKED INTO</text>
      <text x="320" y="218" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="54" fontWeight="900">SHELF PRICES</text>
    </svg>
  </div>
);

export const CashShoppersPayHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="640" height="340" viewBox="0 0 640 340">
      <rect x="52" y="68" width="234" height="196" rx="24" fill="#FFFFFF" stroke="#6B7280" strokeWidth="6" />
      <text x="169" y="138" textAnchor="middle" fill="#6B7280" fontFamily="Inter, sans-serif" fontSize="26" fontWeight="900">CASH</text>
      <text x="169" y="198" textAnchor="middle" fill="#1F2937" fontFamily="Inter, sans-serif" fontSize="42" fontWeight="900">0% BACK</text>
      <text x="320" y="178" textAnchor="middle" fill={BIZ_ACCENT.burntOrange} fontFamily="Inter, sans-serif" fontSize="42" fontWeight="900">→</text>
      <rect x="354" y="68" width="234" height="196" rx="24" fill={BIZ_ACCENT.cream} stroke={BIZ_ACCENT.burntOrange} strokeWidth="7" />
      <text x="471" y="138" textAnchor="middle" fill={BIZ_ACCENT.burntOrange} fontFamily="Inter, sans-serif" fontSize="26" fontWeight="900">REWARDS</text>
      <text x="471" y="198" textAnchor="middle" fill={BIZ_ACCENT.burntOrange} fontFamily="Inter, sans-serif" fontSize="42" fontWeight="900">+2% PTS</text>
    </svg>
  </div>
);

export const SecondPiggyBankHero: React.FC = () => {
  const frame = useCurrentFrame();
  const bounce = Math.sin(frame * 0.14) * 8;
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="600" height="350" viewBox="0 0 600 350">
        <circle cx="300" cy="186" r="102" fill={BIZ_ACCENT.burntOrange} stroke={BIZ_ACCENT.gold} strokeWidth="6" />
        <rect x="266" y="102" width="68" height="12" rx="6" fill={BIZ_ACCENT.espresso} />
        <g transform={`translate(0, ${bounce})`}>
          <circle cx="300" cy="64" r="24" fill={BIZ_ACCENT.gold} />
          <text x="300" y="73" textAnchor="middle" fill={BIZ_ACCENT.espresso} fontFamily="Inter, sans-serif" fontSize="28" fontWeight="900">$</text>
        </g>
        <text x="300" y="196" textAnchor="middle" fill={BIZ_ACCENT.gold} fontFamily="Inter, sans-serif" fontSize="30" fontWeight="900">PIGGY #2</text>
        <text x="300" y="324" textAnchor="middle" fill={BIZ_ACCENT.amber} fontFamily="Inter, sans-serif" fontSize="24" fontWeight="900" letterSpacing="3">CARRIED BALANCES</text>
      </svg>
    </div>
  );
};

export const SteepInterestHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="640" height="350" viewBox="0 0 640 350">
      <rect x="92" y="64" width="456" height="222" rx="28" fill={BIZ_ACCENT.gold} />
      <text x="320" y="138" textAnchor="middle" fill={BIZ_ACCENT.espresso} fontFamily="Inter, sans-serif" fontSize="32" fontWeight="900">TYPICAL APR</text>
      <text x="320" y="232" textAnchor="middle" fill={BIZ_ACCENT.espresso} fontFamily="Inter, sans-serif" fontSize="98" fontWeight="900">~20%+</text>
    </svg>
  </div>
);

export const FundsRewardsHero: React.FC = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="660" height="330" viewBox="0 0 660 330">
      <rect x="34" y="88" width="176" height="154" rx="22" fill="#FFFFFF" stroke={BIZ_ACCENT.burntOrange} strokeWidth="6" />
      <text x="122" y="156" textAnchor="middle" fill="#6B7280" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">SWIPE</text>
      <text x="122" y="196" textAnchor="middle" fill={BIZ_ACCENT.burntOrange} fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900">FEES</text>
      <text x="234" y="178" textAnchor="middle" fill={BIZ_ACCENT.burntOrange} fontFamily="Inter, sans-serif" fontSize="42" fontWeight="900">+</text>
      <rect x="256" y="88" width="176" height="154" rx="22" fill="#FFFFFF" stroke={BIZ_ACCENT.burntOrange} strokeWidth="6" />
      <text x="344" y="156" textAnchor="middle" fill="#6B7280" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">BALANCE</text>
      <text x="344" y="196" textAnchor="middle" fill={BIZ_ACCENT.burntOrange} fontFamily="Inter, sans-serif" fontSize="30" fontWeight="900">INTEREST</text>
      <text x="454" y="178" textAnchor="middle" fill={BIZ_ACCENT.burntOrange} fontFamily="Inter, sans-serif" fontSize="42" fontWeight="900">=</text>
      <rect x="476" y="88" width="150" height="154" rx="22" fill={BIZ_ACCENT.burntOrange} />
      <text x="551" y="156" textAnchor="middle" fill={BIZ_ACCENT.gold} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900">FREE</text>
      <text x="551" y="196" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="28" fontWeight="900">POINTS</text>
    </svg>
  </div>
);

export const NeverFreeSealHero: React.FC = () => {
  const frame = useCurrentFrame();
  const rot = frame * 0.4;
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="560" height="360" viewBox="0 0 560 360">
        <g transform={`translate(280,180) rotate(${rot})`}>
          <circle cx="0" cy="0" r="134" fill="none" stroke={BIZ_ACCENT.amber} strokeOpacity="0.45" strokeWidth="4" strokeDasharray="12 10" />
          <circle cx="0" cy="-134" r="10" fill={BIZ_ACCENT.gold} />
        </g>
        <circle cx="280" cy="180" r="106" fill="#1C1917" stroke={BIZ_ACCENT.gold} strokeWidth="6" />
        <text x="280" y="168" textAnchor="middle" fill="#D6D3D1" fontFamily="Inter, sans-serif" fontSize="26" fontWeight="900">REWARDS =</text>
        <text x="280" y="216" textAnchor="middle" fill={BIZ_ACCENT.gold} fontFamily="Inter, sans-serif" fontSize="34" fontWeight="900">NEVER FREE</text>
      </svg>
    </div>
  );
};
