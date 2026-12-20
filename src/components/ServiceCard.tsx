import Link from "next/link";
import { AffiliateCta } from "@/components/AffiliateCta";
import { getAffiliateLinkByService, isAffiliateDestination, type ServiceId } from "@/config/affiliateLinks";
import type { ServiceProfile } from "@/data/services";

const visualByService: Record<
  ServiceId,
  {
    header: string;
    chip: string;
    billing: string;
    bestFor: string;
  }
> = {
  octopus: {
    header: "bg-[#0F766E]",
    chip: "bg-emerald-soft text-emerald-dark",
    billing: "設備別プラン",
    bestFor: "一般家庭・オール電化・太陽光",
  },
  ribbon: {
    header: "bg-[#9D174D]",
    chip: "bg-[#FCE7F3] text-[#9D174D]",
    billing: "基本料金0円・市場連動あり",
    bestFor: "個人・18歳以上",
  },
  arcana: {
    header: "bg-[#3730A3]",
    chip: "bg-[#E0E7FF] text-[#3730A3]",
    billing: "基本料金0円の従量型",
    bestFor: "オール電化ではない一般家庭",
  },
  enepi: {
    header: "bg-[#B45309]",
    chip: "bg-amber-soft text-amber",
    billing: "比較・提案サービス",
    bestFor: "まだ1社に決めていない家庭",
  },
};

function AreaIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
      <path
        d="M12 21s7-5.2 7-11a7 7 0 1 0-14 0c0 5.8 7 11 7 11Z"
        fill="#CCFBF1"
        stroke="#0F766E"
        strokeWidth="1.6"
      />
      <circle cx="12" cy="10" r="2.2" fill="#0F766E" />
    </svg>
  );
}

function BillingIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
      <rect x="4" y="3" width="16" height="18" rx="2" fill="#FEF3C7" stroke="#B45309" strokeWidth="1.6" />
      <path d="M8 8h8M8 12h8M8 16h5" stroke="#B45309" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function HomeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
      <path d="M4 11 L12 4 L20 11 V20 H4 Z" fill="#E0F2FE" stroke="#0F766E" strokeWidth="1.6" />
      <rect x="10" y="13" width="4" height="7" fill="#0F766E" />
    </svg>
  );
}

export function ServiceCard({ service }: { service: ServiceProfile }) {
  const visual = visualByService[service.id];
  const affiliate = isAffiliateDestination(getAffiliateLinkByService(service.id).affiliateUrl);

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-[0_8px_24px_rgba(15,23,42,0.05)]">
      <div className={`${visual.header} px-5 py-4 text-white`}>
        <p className="text-xs font-medium tracking-wide text-white/90">{service.kind}</p>
        <h3 className="mt-1 text-2xl font-bold">{service.name}</h3>
        <p className="mt-1 text-xs text-white/90">運営：{service.operator}</p>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap gap-2">
          <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${visual.chip}`}>{visual.billing}</span>
          <span className="rounded-full bg-mist px-2.5 py-1 text-xs font-medium text-navy">{visual.bestFor}</span>
        </div>

        <p className="mt-3 text-sm leading-7 text-ink">{service.summary}</p>

        <dl className="mt-4 space-y-3 text-sm">
          <div className="flex gap-2">
            <AreaIcon />
            <div>
              <dt className="font-medium text-navy">対象エリア</dt>
              <dd className="mt-1 leading-7 text-slate">{service.areas}</dd>
            </div>
          </div>
          <div className="flex gap-2">
            <BillingIcon />
            <div>
              <dt className="font-medium text-navy">料金の見方</dt>
              <dd className="mt-1 leading-7 text-slate">{visual.billing}</dd>
            </div>
          </div>
          <div className="flex gap-2">
            <HomeIcon />
            <div>
              <dt className="font-medium text-navy">向いている家庭</dt>
              <dd className="mt-1">
                <ul className="list-disc space-y-1 pl-5 leading-7 text-slate">
                  {service.suitedFor.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </dd>
            </div>
          </div>
        </dl>

        <div className="mt-4">
          <p className="text-sm font-medium text-navy">注意点・対象外</p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {service.exclusions.map((item) => (
              <li key={item} className="rounded-full border border-amber-bright/40 bg-amber-soft px-2.5 py-1 text-xs font-medium text-amber">
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
          <AffiliateCta
            serviceId={service.id}
            label={affiliate ? "詳細・申し込みへ" : "公式サイトで条件を確認する"}
          />
          <Link href={service.articleHref} className="text-center text-sm font-medium text-emerald-dark underline-offset-4 hover:underline sm:text-left">
            解説を読む
          </Link>
        </div>
      </div>
    </article>
  );
}
