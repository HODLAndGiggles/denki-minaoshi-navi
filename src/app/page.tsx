import type { Metadata } from "next";
import Link from "next/link";
import { ComparisonTable } from "@/components/ComparisonTable";
import { DiagnosticTool } from "@/components/DiagnosticTool";
import { FaqList } from "@/components/FaqList";
import { ServiceCard } from "@/components/ServiceCard";
import { articles } from "@/data/articles";
import { services } from "@/data/services";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  description: site.description,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <section className="border-b border-line bg-[linear-gradient(180deg,#fffdf9_0%,#f6f3ec_100%)]">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:py-16">
          <div>
            <p className="text-sm font-medium text-emerald">家庭向けの電気契約を、条件から確認する</p>
            <h1 className="mt-3 font-serif text-4xl leading-tight text-navy sm:text-5xl">
              電気代の見直しは、
              <br />
              条件確認から始める
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-muted">
              {site.name}
              は、新電力と電気料金比較サービスの対象エリア、契約条件、注意点を整理するサイトです。掲載している候補で料金が必ず下がる、という案内はしません。ご自宅の明細と公式の見積もりを同じ使用量で比べるための材料をまとめています。
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href="#diagnosis"
                className="inline-flex items-center justify-center rounded-full bg-emerald px-5 py-3 text-sm font-medium text-white hover:bg-emerald-dark"
              >
                おすすめ診断を使う
              </a>
              <Link
                href="/compare"
                className="inline-flex items-center justify-center rounded-full border border-navy/15 bg-white px-5 py-3 text-sm font-medium text-navy"
              >
                4サービスを比較する
              </Link>
            </div>
          </div>
          <aside className="rounded-3xl border border-line bg-paper p-6">
            <p className="text-sm font-medium text-navy">このサイトで分かること</p>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-muted">
              <li>沖縄・離島、オール電化、18歳未満、法人、高圧契約など、対象外になりやすい条件</li>
              <li>小売電気事業者3社と、一括比較サービスの役割の違い</li>
              <li>切り替え工事の有無、停電、解約金、賃貸契約でよくある疑問</li>
              <li>基本料金から再エネ賦課金まで、明細を見る順番</li>
            </ul>
            <p className="mt-5 text-xs leading-6 text-muted">情報確認日：{site.reviewedOn}</p>
          </aside>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-10">
        <DiagnosticTool />
      </div>

      <section className="mx-auto max-w-6xl px-4 py-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium text-emerald">比較表</p>
            <h2 className="mt-2 font-serif text-3xl text-navy">4サービス徹底比較</h2>
          </div>
          <Link href="/compare" className="text-sm text-emerald-dark underline-offset-4 hover:underline">
            比較ページで詳しく見る
          </Link>
        </div>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-muted">
          横にスクロールして確認できます。順位付けや削減額の提示はしていません。対象エリアと対象外条件を先に見てください。
        </p>
        <div className="mt-5">
          <ComparisonTable />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10">
        <h2 className="font-serif text-3xl text-navy">サービス別の要点</h2>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-muted">
          各カードは、公式サイトや約款で確認した範囲の要約です。キャンペーンや単価は変わるため、申し込み前に公式情報を優先してください。
        </p>
        <div className="mt-6 grid gap-5 lg:grid-cols-2">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-6">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-serif text-3xl text-navy">解説記事</h2>
          <Link href="/articles" className="text-sm text-emerald-dark underline-offset-4 hover:underline">
            一覧を見る
          </Link>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {articles.map((article) => (
            <Link
              key={article.slug}
              href={`/articles/${article.slug}`}
              className="rounded-2xl border border-line bg-paper p-5 hover:border-emerald"
            >
              <p className="text-xs text-emerald">{article.category}</p>
              <h3 className="mt-2 font-medium text-navy">{article.title}</h3>
              <p className="mt-2 text-sm leading-7 text-muted">{article.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-serif text-3xl text-navy">よくある質問</h2>
          <Link href="/faq" className="text-sm text-emerald-dark underline-offset-4 hover:underline">
            すべて見る
          </Link>
        </div>
        <div className="mt-6">
          <FaqList limit={6} />
        </div>
      </section>
    </>
  );
}
