"use client";

/**
 * Custom architectural blueprint / outline illustrations matching the
 * Horizon Fest 2027 dark winter + poster circuit theme.
 * Placed subtly in section corners with `pointer-events-none` and `aria-hidden="true"`.
 */

export function CodingTerminalOutline({
  className = "",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 280 220"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Circuit trace feeds */}
      <path
        d="M12 44H46L62 60H84M12 88H38L50 76H84M20 140H58L74 124H84"
        stroke="#A8D3F5"
        strokeOpacity="0.45"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <circle cx="12" cy="44" r="3" stroke="#A8D3F5" strokeOpacity="0.6" strokeWidth="1.2" />
      <circle cx="12" cy="88" r="3" stroke="#C4242A" strokeOpacity="0.85" strokeWidth="1.2" />
      <circle cx="20" cy="140" r="3" stroke="#A8D3F5" strokeOpacity="0.6" strokeWidth="1.2" />

      {/* Outer Terminal Window Outline */}
      <rect
        x="84"
        y="28"
        width="174"
        height="132"
        rx="10"
        stroke="#A8D3F5"
        strokeOpacity="0.55"
        strokeWidth="1.35"
      />
      <path d="M84 54H258" stroke="#A8D3F5" strokeOpacity="0.35" strokeWidth="1.2" />
      <circle cx="100" cy="41" r="3" stroke="#C4242A" strokeOpacity="0.85" strokeWidth="1.2" />
      <circle cx="112" cy="41" r="3" stroke="#E89B25" strokeOpacity="0.8" strokeWidth="1.2" />
      <circle cx="124" cy="41" r="3" stroke="#A8D3F5" strokeOpacity="0.6" strokeWidth="1.2" />

      {/* Code Brackets & Syntax Lines */}
      <path
        d="M112 82L100 94L112 106M134 82L146 94L134 106M126 78L120 110"
        stroke="#DCEEFF"
        strokeOpacity="0.7"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M162 84H224M162 96H206M162 108H236M102 126H168M180 126H222M102 138H146"
        stroke="#A8D3F5"
        strokeOpacity="0.45"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      {/* Bottom base stand */}
      <path
        d="M70 174H270L256 190H84L70 174Z"
        stroke="#A8D3F5"
        strokeOpacity="0.4"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function GamepadCrosshairOutline({
  className = "",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 280 220"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Target Reticle Rings */}
      <circle
        cx="198"
        cy="68"
        r="40"
        stroke="#A8D3F5"
        strokeOpacity="0.3"
        strokeWidth="1.15"
        strokeDasharray="5 5"
      />
      <circle
        cx="198"
        cy="68"
        r="24"
        stroke="#C4242A"
        strokeOpacity="0.55"
        strokeWidth="1.2"
      />
      <path
        d="M198 18V34M198 102V118M148 68H164M232 68H248"
        stroke="#A8D3F5"
        strokeOpacity="0.5"
        strokeWidth="1.2"
        strokeLinecap="round"
      />

      {/* Controller Wireframe Silhouette */}
      <path
        d="M66 102C66 86 79 74 96 74H164C181 74 194 86 194 102L204 156C207 171 195 184 180 182C171 180 164 173 158 164L148 148H112L102 164C96 173 89 180 80 182C65 184 53 171 56 156L66 102Z"
        stroke="#DCEEFF"
        strokeOpacity="0.62"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      {/* D-Pad */}
      <path
        d="M92 104V124M82 114H102"
        stroke="#A8D3F5"
        strokeOpacity="0.7"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Analog sticks */}
      <circle cx="114" cy="134" r="9" stroke="#A8D3F5" strokeOpacity="0.55" strokeWidth="1.25" />
      <circle cx="146" cy="134" r="9" stroke="#A8D3F5" strokeOpacity="0.55" strokeWidth="1.25" />
      {/* Action buttons */}
      <circle cx="164" cy="106" r="3" stroke="#E89B25" strokeOpacity="0.85" strokeWidth="1.25" />
      <circle cx="174" cy="114" r="3" stroke="#C4242A" strokeOpacity="0.85" strokeWidth="1.25" />
      <circle cx="164" cy="122" r="3" stroke="#A8D3F5" strokeOpacity="0.7" strokeWidth="1.25" />
      <circle cx="154" cy="114" r="3" stroke="#A8D3F5" strokeOpacity="0.7" strokeWidth="1.25" />
    </svg>
  );
}

export function MusicFestOutline({
  className = "",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 280 220"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Headphones Arc + Ear Cups */}
      <path
        d="M58 122V104C58 64.2 90.2 32 130 32C169.8 32 202 64.2 202 104V122"
        stroke="#DCEEFF"
        strokeOpacity="0.58"
        strokeWidth="1.45"
        strokeLinecap="round"
      />
      <path
        d="M72 106C72 72 98 46 130 46C162 46 188 72 188 106"
        stroke="#A8D3F5"
        strokeOpacity="0.32"
        strokeWidth="1.1"
        strokeDasharray="4 4"
      />
      <rect
        x="46"
        y="114"
        width="22"
        height="46"
        rx="8"
        stroke="#A8D3F5"
        strokeOpacity="0.65"
        strokeWidth="1.4"
      />
      <rect
        x="192"
        y="114"
        width="22"
        height="46"
        rx="8"
        stroke="#A8D3F5"
        strokeOpacity="0.65"
        strokeWidth="1.4"
      />

      {/* Equalizer Spectrum Bars */}
      <path
        d="M94 148V122M106 148V104M118 148V114M130 148V92M142 148V112M154 148V100M166 148V126"
        stroke="#E89B25"
        strokeOpacity="0.7"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Floating Eighth Note Outline */}
      <path
        d="M226 88V48L254 40V76"
        stroke="#DCEEFF"
        strokeOpacity="0.65"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="218" cy="90" r="8" stroke="#C4242A" strokeOpacity="0.8" strokeWidth="1.4" />
      <circle cx="246" cy="78" r="8" stroke="#A8D3F5" strokeOpacity="0.7" strokeWidth="1.4" />

      {/* Ground Soundwave Trace */}
      <path
        d="M20 182H76L88 168L98 194L110 172L120 182H256"
        stroke="#A8D3F5"
        strokeOpacity="0.38"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function FoodFestOutline({
  className = "",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 280 220"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Steam Curls */}
      <path
        d="M84 52C80 42 90 36 86 26M104 48C100 38 110 32 106 22"
        stroke="#A8D3F5"
        strokeOpacity="0.5"
        strokeWidth="1.3"
        strokeLinecap="round"
      />

      {/* Hot Winter Cup / Beverage Outline */}
      <path
        d="M66 66H126L119 138C118.4 143.6 113.7 148 108 148H84C78.3 148 73.6 143.6 73 138L66 66Z"
        stroke="#DCEEFF"
        strokeOpacity="0.6"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M62 66H130V58C130 55.8 128.2 54 126 54H66C63.8 54 62 55.8 62 58V66Z"
        stroke="#A8D3F5"
        strokeOpacity="0.55"
        strokeWidth="1.3"
      />
      <path d="M69 92H123M71 118H121" stroke="#E89B25" strokeOpacity="0.55" strokeWidth="1.2" />

      {/* Street Burger / Food Stall Icon Outline */}
      <path
        d="M150 96C150 76 168 64 196 64C224 64 242 76 242 96H150Z"
        stroke="#DCEEFF"
        strokeOpacity="0.62"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M144 108C154 102 164 114 174 108C184 102 194 114 204 108C214 102 224 114 234 108C240 105 244 107 248 109"
        stroke="#E89B25"
        strokeOpacity="0.72"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <rect
        x="148"
        y="120"
        width="96"
        height="13"
        rx="6"
        stroke="#C4242A"
        strokeOpacity="0.75"
        strokeWidth="1.35"
      />
      <path
        d="M152 142H240V152C240 158.6 234.6 164 228 164H164C157.4 164 152 158.6 152 152V142Z"
        stroke="#A8D3F5"
        strokeOpacity="0.58"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path d="M36 178H254" stroke="#A8D3F5" strokeOpacity="0.3" strokeWidth="1.15" strokeLinecap="round" />
    </svg>
  );
}

export function TacticalRifleOutline({
  className = "",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 320 180"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Precision Tactical Scope & Barrel Wireframe */}
      <path
        d="M28 96L54 88H176L194 82H238L244 88H292V94H244L238 100H186L172 114H152L144 146H128L134 114H106L94 142H78L86 114H52L28 124V96Z"
        stroke="#DCEEFF"
        strokeOpacity="0.58"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      {/* Scope Optical Sight */}
      <rect
        x="114"
        y="58"
        width="64"
        height="18"
        rx="4"
        stroke="#A8D3F5"
        strokeOpacity="0.65"
        strokeWidth="1.3"
      />
      <path d="M132 76V88M160 76V88" stroke="#A8D3F5" strokeOpacity="0.5" strokeWidth="1.2" />
      <circle cx="292" cy="91" r="14" stroke="#C4242A" strokeOpacity="0.55" strokeWidth="1.1" strokeDasharray="3 3" />
      <path d="M292 71V111M272 91H312" stroke="#A8D3F5" strokeOpacity="0.38" strokeWidth="1" />
    </svg>
  );
}

export function CarAndFootballOutline({
  className = "",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 320 190"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Sleek GTA-style Sports Car Silhouette */}
      <path
        d="M36 126L58 88C64 78 75 72 87 72H148C162 72 174 79 183 90L206 114L224 120C228 122 230 126 230 130V140H204"
        stroke="#DCEEFF"
        strokeOpacity="0.6"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M88 140H168M24 140H48" stroke="#A8D3F5" strokeOpacity="0.55" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="68" cy="140" r="17" stroke="#A8D3F5" strokeOpacity="0.65" strokeWidth="1.4" />
      <circle cx="68" cy="140" r="7" stroke="#C4242A" strokeOpacity="0.7" strokeWidth="1.2" />
      <circle cx="186" cy="140" r="17" stroke="#A8D3F5" strokeOpacity="0.65" strokeWidth="1.4" />
      <circle cx="186" cy="140" r="7" stroke="#C4242A" strokeOpacity="0.7" strokeWidth="1.2" />
      <path d="M78 102H164" stroke="#A8D3F5" strokeOpacity="0.4" strokeWidth="1.2" strokeLinecap="round" />

      {/* Match Football Blueprint Outline */}
      <circle cx="268" cy="96" r="34" stroke="#DCEEFF" strokeOpacity="0.58" strokeWidth="1.35" />
      <path
        d="M268 79L284 91L278 109H258L252 91L268 79Z"
        stroke="#E89B25"
        strokeOpacity="0.72"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path
        d="M268 62V79M300 85L284 91M289 124L278 109M247 124L258 109M236 85L252 91"
        stroke="#A8D3F5"
        strokeOpacity="0.45"
        strokeWidth="1.2"
      />
      {/* Motion Speed Lines */}
      <path
        d="M14 166H294M34 174H180"
        stroke="#A8D3F5"
        strokeOpacity="0.3"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
    </svg>
  );
}
