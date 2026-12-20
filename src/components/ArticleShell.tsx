import Link from "next/link";
import { AffiliateCta } from "@/components/AffiliateCta";
import type { ServiceId } from "@/config/affiliateLinks";
import { site } from "@/data/site";
import type { ArticleMeta } from "@/data/articles";

export function ArticleShell({
  article,
  children,
  ctaServiceIds = [],
}: {
  article: ArticleMeta;
  children: React.ReactNode;
  ctaServiceIds?: ServiceId[];
}) {
  return (
    <article className="mx-auto max-w-3xl px-4 py-10">
      <p className="inline-flex rounded-full bg-emerald-soft px-2.5 py-1 text-sm font-medium text-emerald-dark">
        {article.category}
      </p>
      <h1 className="mt-3 text-3xl font-bold leading-snug text-navy sm:text-4xl">{article.title}</h1>
      <p className="mt-4 text-sm leading-7 text-slate">{article.description}</p>
      <p className="mt-3 text-xs text-slate">
        編集：{site.operator}　確認日：{site.reviewedOn}
      </p>
      <div className="article-body mt-8 text-[15px] leading-8 text-ink">{children}</div>

      {ctaServiceIds.length > 0 ? (
        <aside className="mt-10 rounded-2xl border border-line bg-white p-5">
          <p className="text-sm font-medium text-navy">公式情報の確認</p>
          <p className="mt-2 text-sm leading-7 text-slate">
            料金、対象エリア、手数料は変更されることがあります。申し込み前に、各公式サイトの最新条件をご確認ください。本サイトのリンク経由で申し込みが成立すると、運営者が広告収益を受け取る場合があります。
          </p>
          <div className="mt-4 flex flex-col gap-3">
            {ctaServiceIds.map((serviceId) => (
              <AffiliateCta key={serviceId} serviceId={serviceId} />
            ))}
          </div>
        </aside>
      ) : null}

      <p className="mt-8 text-sm">
        <Link href="/articles" className="text-emerald-dark underline-offset-4 hover:underline">
          解説記事一覧へ戻る
        </Link>
      </p>
    </article>
  );
}
