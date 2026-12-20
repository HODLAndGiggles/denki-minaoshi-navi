const items = [
  {
    title: "沖縄・離島",
    body: "紹介中の小売3社は、公式情報で沖縄県および離島が対象外です。エネピの電気比較も沖縄県は対象外として案内しています。",
    icon: (
      <svg viewBox="0 0 48 48" className="h-10 w-10" aria-hidden="true">
        <circle cx="24" cy="24" r="20" fill="#E0F2FE" />
        <path d="M8 28 C14 24 18 30 24 27 C30 24 34 30 40 27" fill="none" stroke="#0F766E" strokeWidth="2.4" />
        <path d="M8 34 C14 30 18 36 24 33 C30 30 34 36 40 33" fill="none" stroke="#0D9488" strokeWidth="2.4" />
        <circle cx="32" cy="16" r="5" fill="#FBBF24" />
      </svg>
    ),
  },
  {
    title: "オール電化",
    body: "アルカナエナジーの家庭向けプランは、公式サイトでオール電化住宅が対象外です。他社は専用プランや割引の有無を確認してください。",
    icon: (
      <svg viewBox="0 0 48 48" className="h-10 w-10" aria-hidden="true">
        <circle cx="24" cy="24" r="20" fill="#FEF3C7" />
        <path d="M16 30 V20 L24 13 L32 20 V30 Z" fill="#FFFFFF" stroke="#B45309" strokeWidth="2" />
        <path d="M26 18 L22 25 H25 L23 31 L29 23 H26 Z" fill="#D97706" />
      </svg>
    ),
  },
  {
    title: "契約名義・年齢",
    body: "リボンエナジーは、本サイトでは個人契約かつ18歳以上を案内条件としています。契約名義と年齢を先に確認してください。",
    icon: (
      <svg viewBox="0 0 48 48" className="h-10 w-10" aria-hidden="true">
        <circle cx="24" cy="24" r="20" fill="#CCFBF1" />
        <circle cx="24" cy="18" r="6" fill="#0F766E" />
        <path d="M13 34 C15 28 19 26 24 26 C29 26 33 28 35 34" fill="#0F766E" />
      </svg>
    ),
  },
  {
    title: "法人/高圧",
    body: "法人・事業用、高圧契約、マンションの高圧一括受電は、家庭向けの受付条件から外れることがあります。",
    icon: (
      <svg viewBox="0 0 48 48" className="h-10 w-10" aria-hidden="true">
        <circle cx="24" cy="24" r="20" fill="#E2E8F0" />
        <rect x="14" y="16" width="20" height="18" rx="2" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
        <rect x="18" y="20" width="4" height="4" fill="#0F766E" />
        <rect x="26" y="20" width="4" height="4" fill="#0F766E" />
        <rect x="18" y="27" width="4" height="4" fill="#0F766E" />
        <rect x="26" y="27" width="4" height="4" fill="#0F766E" />
      </svg>
    ),
  },
] as const;

export function EligibilityChecklist() {
  return (
    <section aria-labelledby="eligibility-heading">
      <p className="text-sm font-medium text-emerald">3秒で確認</p>
      <h2 id="eligibility-heading" className="mt-2 text-2xl font-bold text-navy sm:text-3xl">
        申し込み前の4つの確認ポイント
      </h2>
      <p className="mt-3 max-w-3xl text-sm leading-7 text-slate">
        料金を比べる前に、対象外になりやすい条件を先に見ます。当てはまる項目がある場合は、各公式サイトの受付条件を優先してください。
      </p>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {items.map((item) => (
          <li key={item.title} className="flex gap-4 rounded-2xl border border-line bg-white p-4 shadow-[0_1px_0_rgba(15,23,42,0.04)]">
            <div className="shrink-0">{item.icon}</div>
            <div>
              <h3 className="text-base font-bold text-navy">{item.title}</h3>
              <p className="mt-1 text-sm leading-7 text-slate">{item.body}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
