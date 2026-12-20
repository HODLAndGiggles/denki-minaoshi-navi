export function HeroIllustration() {
  return (
    <figure className="relative overflow-hidden rounded-3xl border border-line bg-white p-3 shadow-[0_12px_40px_rgba(15,23,42,0.06)] sm:p-4">
      <svg
        viewBox="0 0 420 320"
        role="img"
        aria-labelledby="hero-illustration-title hero-illustration-desc"
        className="h-auto w-full"
      >
        <title id="hero-illustration-title">家庭の電気代を条件から確認するイラスト</title>
        <desc id="hero-illustration-desc">
          日差しのある家と、電気料金の明細チェックカード。3分で条件チェックできることを示しています。
        </desc>
        <defs>
          <linearGradient id="hero-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E0F2FE" />
            <stop offset="100%" stopColor="#F8FAF9" />
          </linearGradient>
          <linearGradient id="hero-sun" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FDE68A" />
            <stop offset="100%" stopColor="#F59E0B" />
          </linearGradient>
        </defs>
        <rect width="420" height="320" rx="24" fill="url(#hero-sky)" />
        <circle cx="338" cy="62" r="34" fill="url(#hero-sun)" />
        <circle cx="338" cy="62" r="46" fill="#FDE68A" opacity="0.35" />
        <path d="M0 214 C70 188 120 230 190 210 C260 190 320 226 420 198 V320 H0 Z" fill="#D1FAE5" />
        <path d="M0 246 C90 226 150 258 230 240 C300 226 350 252 420 236 V320 H0 Z" fill="#A7F3D0" />

        <g transform="translate(42 92)">
          <rect x="28" y="78" width="168" height="112" rx="8" fill="#FFFFFF" stroke="#0F766E" strokeWidth="3" />
          <path d="M18 86 L112 18 L206 86 Z" fill="#0F766E" />
          <path d="M36 86 L112 30 L188 86 Z" fill="#14B8A6" />
          <rect x="92" y="128" width="40" height="62" rx="4" fill="#0F766E" />
          <rect x="48" y="108" width="32" height="28" rx="4" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
          <rect x="144" y="108" width="32" height="28" rx="4" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
          <rect x="104" y="52" width="16" height="22" rx="2" fill="#F8FAF9" />
          <circle cx="168" cy="158" r="3" fill="#FDE68A" />
        </g>

        <g transform="translate(228 118)">
          <rect width="156" height="132" rx="16" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.5" />
          <rect x="14" y="16" width="72" height="10" rx="5" fill="#0F766E" />
          <rect x="14" y="36" width="128" height="8" rx="4" fill="#E2E8F0" />
          <rect x="14" y="52" width="108" height="8" rx="4" fill="#E2E8F0" />
          <rect x="14" y="68" width="118" height="8" rx="4" fill="#E2E8F0" />
          <circle cx="28" cy="100" r="12" fill="#CCFBF1" />
          <path d="M23 100 L27 104 L34 95" fill="none" stroke="#0F766E" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="46" y="94" width="78" height="12" rx="6" fill="#0F172A" />
        </g>

        <g transform="translate(246 36)">
          <rect width="148" height="36" rx="18" fill="#0F766E" />
          <text
            x="74"
            y="23"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="14"
            fontWeight="700"
            fontFamily="Hiragino Sans, Yu Gothic, Meiryo, sans-serif"
          >
            3分で条件チェック
          </text>
        </g>
      </svg>
      <figcaption className="mt-2 hidden px-1 text-center text-xs leading-6 text-slate sm:block">
        まずは自宅の条件を確認し、公式の見積もりと明細を比べるための案内です。
      </figcaption>
    </figure>
  );
}
