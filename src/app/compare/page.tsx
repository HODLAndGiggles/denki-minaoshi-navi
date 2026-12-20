import type { Metadata } from "next";
import { ComparisonTable } from "@/components/ComparisonTable";
import { EligibilityChecklist } from "@/components/EligibilityChecklist";
import { ServiceCard } from "@/components/ServiceCard";
import { services } from "@/data/services";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "4サービス徹底比較",
  description: "オクトパスエナジー、リボンエナジー、アルカナエナジー、エネピの対象エリア、特徴、注意点を比較します。",
  path: "/compare/",
});

export default function ComparePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <p className="text-sm font-medium text-emerald">比較</p>
      <h1 className="mt-2 text-3xl font-bold text-navy sm:text-4xl">4サービス徹底比較</h1>
      <p className="mt-4 max-w-3xl text-sm leading-8 text-slate">
        小売電気事業者3社と、電気料金の比較サービス1件を並べています。最安ランキングではありません。対象エリア、契約条件、手数料、料金の決まり方を確認するための表です。確認日は{site.reviewedOn}です。
      </p>

      <div className="mt-8">
        <EligibilityChecklist />
      </div>

      <div className="mt-8">
        <ComparisonTable />
      </div>

      <section className="mt-10 rounded-2xl border border-line bg-white p-5">
        <h2 className="text-2xl font-bold text-navy">比較するときの見方</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-7 text-slate">
          <li>最初に、沖縄・離島、オール電化、個人契約かどうか、高圧一括受電かどうかを確認します。</li>
          <li>次に、基本料金、従量単価、燃料費調整額や市場連動分、再エネ賦課金、手数料を同じ使用量で見ます。</li>
          <li>解約金や契約期間は、新しい契約だけでなく、今の契約についても確認します。</li>
          <li>エネピは電力会社ではなく、紹介できるプランの範囲で提案を受けるサービスです。</li>
        </ul>
      </section>

      <div className="mt-8 grid gap-5 lg:grid-cols-2">
        {services.map((service) => (
          <div key={service.id} className="grid gap-4">
            <ServiceCard service={service} />
            <div className="rounded-2xl border border-line bg-white p-5">
              <h2 className="font-medium text-navy">{service.name}の注意点</h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-slate">
                {service.caveats.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <h3 className="mt-4 text-sm font-medium text-navy">特徴</h3>
              <ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-7 text-slate">
                {service.features.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
