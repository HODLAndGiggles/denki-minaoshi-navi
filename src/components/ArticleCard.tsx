import Link from "next/link";
import type { ArticleMeta } from "@/data/articles";

const categoryStyles: Record<string, { badge: string; thumb: string }> = {
  サービス解説: { badge: "bg-emerald-soft text-emerald-dark", thumb: "#CCFBF1" },
  使い分け: { badge: "bg-amber-soft text-amber", thumb: "#FEF3C7" },
  切り替えガイド: { badge: "bg-[#E0F2FE] text-[#075985]", thumb: "#E0F2FE" },
  電気代の基礎: { badge: "bg-[#F1F5F9] text-navy", thumb: "#F1F5F9" },
};

function ArticleThumb({ category }: { category: string }) {
  const fill = categoryStyles[category]?.thumb ?? "#F3F7F5";

  return (
    <svg viewBox="0 0 88 64" className="h-16 w-[5.5rem] shrink-0 rounded-xl" aria-hidden="true">
      <rect width="88" height="64" rx="12" fill={fill} />
      {category === "切り替えガイド" ? (
        <>
          <path d="M18 40 L44 18 L70 40" fill="none" stroke="#0F766E" strokeWidth="3" />
          <rect x="28" y="38" width="32" height="16" rx="2" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2" />
        </>
      ) : category === "電気代の基礎" ? (
        <>
          <rect x="22" y="14" width="44" height="36" rx="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
          <rect x="28" y="22" width="24" height="4" rx="2" fill="#0F766E" />
          <rect x="28" y="30" width="32" height="3" rx="1.5" fill="#CBD5E1" />
          <rect x="28" y="37" width="20" height="3" rx="1.5" fill="#CBD5E1" />
        </>
      ) : category === "使い分け" ? (
        <>
          <rect x="16" y="18" width="24" height="28" rx="4" fill="#FFFFFF" stroke="#B45309" strokeWidth="2" />
          <rect x="48" y="18" width="24" height="28" rx="4" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2" />
        </>
      ) : (
        <>
          <circle cx="44" cy="32" r="16" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2" />
          <path d="M46 20 L36 34 H44 L42 44 L54 28 H46 Z" fill="#0F766E" />
        </>
      )}
    </svg>
  );
}

export function ArticleCard({ article }: { article: ArticleMeta }) {
  const badge = categoryStyles[article.category]?.badge ?? "bg-mist text-navy";

  return (
    <Link
      href={`/articles/${article.slug}`}
      className="flex gap-4 rounded-2xl border border-line bg-white p-4 hover:border-emerald sm:p-5"
    >
      <ArticleThumb category={article.category} />
      <span className="min-w-0">
        <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${badge}`}>{article.category}</span>
        <span className="mt-2 block font-bold text-navy">{article.title}</span>
        <span className="mt-2 block text-sm leading-7 text-slate">{article.description}</span>
      </span>
    </Link>
  );
}
