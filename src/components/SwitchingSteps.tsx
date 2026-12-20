const steps = [
  {
    number: "1",
    title: "検針票・マイページで確認",
    body: "契約中の会社名、お客さま番号、供給地点特定番号、契約名義を手元で確認します。",
    icon: (
      <svg viewBox="0 0 64 64" className="h-12 w-12" aria-hidden="true">
        <rect x="12" y="8" width="40" height="48" rx="6" fill="#CCFBF1" stroke="#0F766E" strokeWidth="2.5" />
        <rect x="20" y="18" width="24" height="4" rx="2" fill="#0F766E" />
        <rect x="20" y="28" width="24" height="4" rx="2" fill="#99F6E4" />
        <rect x="20" y="38" width="16" height="4" rx="2" fill="#99F6E4" />
        <circle cx="44" cy="46" r="10" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
        <path d="M40 46 L43 49 L49 42" fill="none" stroke="#B45309" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    number: "2",
    title: "Webで申込み（5〜10分）",
    body: "公式サイトで対象エリアと料金の決まり方を確認し、必要な番号を入力して申し込みます。",
    icon: (
      <svg viewBox="0 0 64 64" className="h-12 w-12" aria-hidden="true">
        <rect x="8" y="12" width="48" height="32" rx="5" fill="#E0F2FE" stroke="#0F766E" strokeWidth="2.5" />
        <rect x="14" y="18" width="36" height="20" rx="2" fill="#FFFFFF" />
        <rect x="24" y="46" width="16" height="4" rx="2" fill="#0F766E" />
        <rect x="18" y="52" width="28" height="3" rx="1.5" fill="#99F6E4" />
        <path d="M22 28 H34" stroke="#0F766E" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="40" cy="28" r="3" fill="#D97706" />
      </svg>
    ),
  },
  {
    number: "3",
    title: "自動切替・工事/停電なし",
    body: "一般的な家庭の低圧契約では、切り替え工事や立ち会いは不要なケースがほとんどです。電気を届ける網もこれまでと同じです。",
    icon: (
      <svg viewBox="0 0 64 64" className="h-12 w-12" aria-hidden="true">
        <path d="M10 34 L32 14 L54 34" fill="none" stroke="#0F766E" strokeWidth="2.5" strokeLinejoin="round" />
        <rect x="16" y="32" width="32" height="22" rx="3" fill="#CCFBF1" stroke="#0F766E" strokeWidth="2.5" />
        <rect x="28" y="40" width="8" height="14" rx="1.5" fill="#0F766E" />
        <circle cx="48" cy="18" r="10" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
        <path d="M44 18 L47 21 L53 14" fill="none" stroke="#B45309" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    ),
  },
] as const;

export function SwitchingSteps() {
  return (
    <section className="rounded-3xl border border-line bg-white p-5 sm:p-8" aria-labelledby="switching-steps-heading">
      <p className="text-sm font-medium text-emerald">はじめての方向け</p>
      <h2 id="switching-steps-heading" className="mt-2 text-2xl font-bold text-navy sm:text-3xl">
        切り替えの流れ 3ステップ
      </h2>
      <p className="mt-3 max-w-3xl text-sm leading-7 text-slate">
        契約先を変えても、家まで電気を運ぶ設備を付け替えるわけではありません。アンペア変更や設備の状況によっては、別途工事が必要になることがあります。
      </p>
      <ol className="mt-6 grid lg:grid-cols-3 lg:gap-5">
        {steps.map((step, index) => (
          <li key={step.number} className="relative">
            <div className="rounded-2xl border border-line bg-mist p-4 lg:h-full">
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-emerald text-sm font-bold text-white">
                  {step.number}
                </span>
                {step.icon}
              </div>
              <h3 className="mt-3 text-base font-bold leading-7 text-navy">{step.title}</h3>
              <p className="mt-2 text-sm leading-7 text-slate">{step.body}</p>
            </div>
            {index < steps.length - 1 ? (
              <>
                <span
                  className="pointer-events-none absolute -right-4 top-8 z-10 hidden h-7 w-7 items-center justify-center rounded-full border border-line bg-white text-sm font-bold text-emerald lg:flex"
                  aria-hidden="true"
                >
                  →
                </span>
                <span className="flex justify-center py-2 lg:hidden" aria-hidden="true">
                  <span className="grid h-7 w-7 place-items-center rounded-full border border-line bg-white text-sm font-bold text-emerald">
                    ↓
                  </span>
                </span>
              </>
            ) : null}
          </li>
        ))}
      </ol>
    </section>
  );
}
