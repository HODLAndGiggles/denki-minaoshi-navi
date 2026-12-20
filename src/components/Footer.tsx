import Link from "next/link";
import { legalItems, site } from "@/data/site";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-line bg-navy-deep text-[#e7eef3]">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-2">
        <div>
          <p className="font-serif text-xl">{site.name}</p>
          <p className="mt-3 max-w-md text-sm leading-7 text-[#c5d2dc]">{site.description}</p>
          <p className="mt-4 text-xs leading-6 text-[#9fb0bc]">
            掲載内容は{site.reviewedOn}時点の確認に基づきます。料金・対象エリア・契約条件は変更されることがあるため、申し込み前に各公式サイトをご確認ください。
          </p>
        </div>
        <div>
          <p className="text-sm font-medium">サイト情報</p>
          <ul className="mt-3 grid gap-2 text-sm">
            {legalItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="inline-flex min-h-11 items-center text-[#d5e2ea] underline-offset-4 hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/articles" className="inline-flex min-h-11 items-center text-[#d5e2ea] underline-offset-4 hover:underline">
                解説記事一覧
              </Link>
            </li>
            <li>
              <Link href="/compare" className="inline-flex min-h-11 items-center text-[#d5e2ea] underline-offset-4 hover:underline">
                4サービス比較
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-4 py-4 text-xs text-[#9fb0bc]">
          © {site.operator}　PR：本サイトはアフィリエイト広告（プロモーション）を利用しています
        </p>
      </div>
    </footer>
  );
}
