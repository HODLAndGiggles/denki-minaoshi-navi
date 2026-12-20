import type { Metadata } from "next";
import { FaqList } from "@/components/FaqList";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "よくある質問",
  description: "切り替え工事、停電、解約金、賃貸契約など、電気契約の見直しでよくある質問に答えます。",
  path: "/faq/",
});

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <p className="text-sm font-medium text-emerald">FAQ</p>
      <h1 className="mt-2 font-serif text-3xl text-navy">よくある質問</h1>
      <p className="mt-4 text-sm leading-8 text-muted">
        切り替えの手続き、停電、解約金、賃貸住宅、対象エリアについて、一般的な仕組みと、紹介中サービスの公式案内を分けて説明します。個別の契約判断は、各公式窓口でご確認ください。
      </p>
      <div className="mt-8">
        <FaqList />
      </div>
    </div>
  );
}
