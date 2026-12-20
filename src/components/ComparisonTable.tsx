import { services } from "@/data/services";

const rows: { label: string; values: Record<(typeof services)[number]["id"], string> }[] = [
  {
    label: "種類",
    values: {
      octopus: "小売電気事業者",
      ribbon: "小売電気事業者",
      arcana: "小売電気事業者",
      enepi: "料金比較サービス",
    },
  },
  {
    label: "対象エリア",
    values: {
      octopus: "沖縄・離島を除く（公式案内）",
      ribbon: "沖縄・離島を除く全国9エリア",
      arcana: "沖縄・離島を除く（約款）",
      enepi: "沖縄の電気比較は対象外",
    },
  },
  {
    label: "主な特徴",
    values: {
      octopus: "設備別プラン、解約金なしの案内",
      ribbon: "基本料金0円、条件別の割引、市場連動分あり",
      arcana: "家庭向けは基本料金0円の従量型",
      enepi: "使用状況からプラン提案を受けられる",
    },
  },
  {
    label: "向いている家庭",
    values: {
      octopus: "一般家庭、オール電化、太陽光",
      ribbon: "個人・18歳以上で、割引条件に当てはまる家庭",
      arcana: "オール電化ではない一般家庭",
      enepi: "まだ1社に決めていない家庭",
    },
  },
  {
    label: "主な対象外・注意",
    values: {
      octopus: "沖縄・離島、高圧一括受電",
      ribbon: "沖縄・離島、18歳未満、法人",
      arcana: "高圧・法人・オール電化、1年以内の解約手数料",
      enepi: "沖縄、紹介可能なプランの範囲に限られる",
    },
  },
];

export function ComparisonTable() {
  return (
    <div className="overflow-x-auto rounded-2xl border border-line bg-white">
      <table className="min-w-[760px] w-full border-collapse text-left text-sm">
        <caption className="sr-only">紹介中の4サービスの比較表</caption>
        <thead className="bg-emerald text-white">
          <tr>
            <th scope="col" className="sticky left-0 z-10 bg-emerald px-4 py-3 font-medium">
              比較項目
            </th>
            {services.map((service) => (
              <th key={service.id} scope="col" className="px-4 py-3 font-medium">
                {service.shortName}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label} className="border-t border-line align-top">
              <th scope="row" className="sticky left-0 z-10 whitespace-nowrap bg-mist px-4 py-3 font-medium text-navy">
                {row.label}
              </th>
              {services.map((service) => (
                <td key={service.id} className="px-4 py-3 leading-7 text-slate">
                  {row.values[service.id]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
