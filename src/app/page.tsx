import type { Metadata } from "next";
import Link from "next/link";
import { ArticleCard } from "@/components/ArticleCard";
import { ComparisonTable } from "@/components/ComparisonTable";
import { DiagnosticTool } from "@/components/DiagnosticTool";
import { EligibilityChecklist } from "@/components/EligibilityChecklist";
import { FaqList } from "@/components/FaqList";
import { HeroIllustration } from "@/components/HeroIllustration";
import { ServiceCard } from "@/components/ServiceCard";
import { SwitchingSteps } from "@/components/SwitchingSteps";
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
      <section className="border-b border-line bg-[linear-gradient(180deg,#ffffff_0%,#f3f7f5_100%)]">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-x-8 lg:gap-y-5 lg:py-14">
          <div className="lg:col-start-1 lg:row-start-1">
            <p className="text-sm font-medium text-emerald">家庭向けの電気契約を、条件から確認する</p>
            <h1 className="mt-3 text-[1.85rem] font-bold leading-tight text-navy sm:text-5xl">
              電気代の見直しは、
              <br />
              条件確認から始める
            </h1>
          </div>
          <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <HeroIllustration />
          </div>
          <div className="lg:col-start-1 lg:row-start-2">
            <p className="max-w-2xl text-base leading-8 text-slate">
              {site.name}
              は、新電力と電気料金比較サービスの対象エリア、契約条件、注意点を整理するサイトです。掲載している候補で料金が必ず下がる、という案内はしません。ご自宅の明細と公式の見積もりを同じ使用量で比べるための材料をまとめています。
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href="#diagnosis"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-emerald px-5 py-3 text-sm font-bold text-white hover:bg-emerald-dark"
              >
                おすすめ診断を使う
              </a>
              <Link
                href="/compare"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-line-strong bg-white px-5 py-3 text-sm font-bold text-navy"
              >
                4サービスを比較する
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-10">
        <EligibilityChecklist />
      </div>

      <div className="mx-auto max-w-6xl px-4 py-4">
        <DiagnosticTool />
      </div>

      <div className="mx-auto max-w-6xl px-4 py-10">
        <SwitchingSteps />
      </div>

      <section className="mx-auto max-w-6xl px-4 py-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium text-emerald">比較表</p>
            <h2 className="mt-2 text-3xl font-bold text-navy">4サービス徹底比較</h2>
          </div>
          <Link href="/compare" className="text-sm font-medium text-emerald-dark underline-offset-4 hover:underline">
            比較ページで詳しく見る
          </Link>
        </div>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-slate">
          横にスクロールして確認できます。順位付けや削減額の提示はしていません。対象エリアと対象外条件を先に見てください。
        </p>
        <div className="mt-5">
          <ComparisonTable />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10">
        <h2 className="text-3xl font-bold text-navy">サービス別の要点</h2>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-slate">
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
          <h2 className="text-3xl font-bold text-navy">解説記事</h2>
          <Link href="/articles" className="text-sm font-medium text-emerald-dark underline-offset-4 hover:underline">
            一覧を見る
          </Link>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {articles.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-3xl font-bold text-navy">よくある質問</h2>
          <Link href="/faq" className="text-sm font-medium text-emerald-dark underline-offset-4 hover:underline">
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
