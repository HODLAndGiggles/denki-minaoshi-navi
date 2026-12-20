import type { Metadata } from "next";
import Link from "next/link";
import { articles } from "@/data/articles";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "解説記事",
  description: "新電力の特徴、切り替え手順、電気代の仕組みを解説する記事一覧です。",
  path: "/articles/",
});

export default function ArticlesPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <p className="text-sm font-medium text-emerald">解説</p>
      <h1 className="mt-2 font-serif text-3xl text-navy">解説記事</h1>
      <p className="mt-4 text-sm leading-8 text-muted">
        各記事は、公式サイトや約款で確認できる条件と、家庭が明細を比べるときの見方を中心にまとめています。体験談や、根拠のない削減額は掲載していません。
      </p>
      <div className="mt-8 grid gap-4">
        {articles.map((article) => (
          <Link
            key={article.slug}
            href={`/articles/${article.slug}`}
            className="rounded-2xl border border-line bg-paper p-5 hover:border-emerald"
          >
            <p className="text-xs text-emerald">{article.category}</p>
            <h2 className="mt-2 font-medium text-navy">{article.title}</h2>
            <p className="mt-2 text-sm leading-7 text-muted">{article.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
