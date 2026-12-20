import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "運営者情報",
  description: "でんき見直しナビの運営者、編集方針、広告掲載について説明します。",
  path: "/about/",
});

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <p className="text-sm font-medium text-emerald">About</p>
      <h1 className="mt-2 font-serif text-3xl text-navy">運営者情報</h1>

      <dl className="mt-8 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-paper">
        <div className="grid gap-1 px-5 py-4 sm:grid-cols-[10rem_1fr]">
          <dt className="text-sm font-medium text-navy">サイト名</dt>
          <dd className="text-sm leading-7">{site.name}</dd>
        </div>
        <div className="grid gap-1 px-5 py-4 sm:grid-cols-[10rem_1fr]">
          <dt className="text-sm font-medium text-navy">運営</dt>
          <dd className="text-sm leading-7">{site.operator}</dd>
        </div>
        <div className="grid gap-1 px-5 py-4 sm:grid-cols-[10rem_1fr]">
          <dt className="text-sm font-medium text-navy">サイトの目的</dt>
          <dd className="text-sm leading-7">
            家庭が電気契約を見直すときに必要な、対象エリア、契約条件、料金の見方、注意点を整理して伝えること。
          </dd>
        </div>
        <div className="grid gap-1 px-5 py-4 sm:grid-cols-[10rem_1fr]">
          <dt className="text-sm font-medium text-navy">お問い合わせ</dt>
          <dd className="text-sm leading-7">
            <Link href="/contact" className="text-emerald-dark underline-offset-4 hover:underline">
              お問い合わせフォーム
            </Link>
          </dd>
        </div>
        <div className="grid gap-1 px-5 py-4 sm:grid-cols-[10rem_1fr]">
          <dt className="text-sm font-medium text-navy">情報確認日</dt>
          <dd className="text-sm leading-7">{site.reviewedOn}</dd>
        </div>
      </dl>

      <section className="article-body mt-10 text-[15px] leading-8">
        <h2>編集方針</h2>
        <p>
          編集部は、公式サイト、FAQ、約款、重要事項説明など、確認できる公開情報をもとに記事と比較表を作成します。根拠のない削減額、架空の利用者の声、過度な不安をあおる表現は使いません。診断機能は、入力条件から対象可否と確認の優先順を示すものであり、料金シミュレーションではありません。
        </p>
        <h2>広告について</h2>
        <p>
          本サイトは、アフィリエイト広告（プロモーション）を利用しています。紹介するサービスへのリンク経由で申し込みなどが成立すると、運営者が広告収益を受け取ることがあります。広告収益の有無によって、対象外条件や注意点の記載を省くことはしません。各ページの上部に、広告を利用していることを表示しています。
        </p>
        <h2>紹介しているサービス</h2>
        <ul>
          <li>オクトパスエナジー（小売電気事業者）</li>
          <li>リボンエナジー（小売電気事業者）</li>
          <li>アルカナエナジー（小売電気事業者）</li>
          <li>エネピ（電気料金比較サービス）</li>
        </ul>
        <p>
          電力会社や比較サービスの契約当事者は、各事業者です。当サイトは契約の代理や、料金の保証を行いません。掲載内容の訂正依頼は、お問い合わせフォームから受け付けます。
        </p>
      </section>
    </div>
  );
}
