import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="font-serif text-3xl text-navy">ページが見つかりません</h1>
      <p className="mt-4 text-sm leading-8 text-muted">
        お探しのページは移動したか、URLが正しくない可能性があります。
      </p>
      <Link href="/" className="mt-6 inline-flex text-sm text-emerald-dark underline-offset-4 hover:underline">
        トップへ戻る
      </Link>
    </div>
  );
}
