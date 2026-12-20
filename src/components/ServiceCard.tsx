import Link from "next/link";
import { AffiliateCta } from "@/components/AffiliateCta";
import type { ServiceProfile } from "@/data/services";

export function ServiceCard({ service }: { service: ServiceProfile }) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-line bg-paper p-5 shadow-[0_1px_0_rgba(22,50,79,0.04)]">
      <p className="text-xs font-medium tracking-wide text-emerald">{service.kind}</p>
      <h3 className="mt-2 font-serif text-2xl text-navy">{service.name}</h3>
      <p className="mt-1 text-xs text-muted">運営：{service.operator}</p>
      <p className="mt-3 text-sm leading-7 text-ink">{service.summary}</p>

      <dl className="mt-4 space-y-3 text-sm">
        <div>
          <dt className="font-medium text-navy">対象エリア</dt>
          <dd className="mt-1 leading-7 text-muted">{service.areas}</dd>
        </div>
        <div>
          <dt className="font-medium text-navy">向いている家庭</dt>
          <dd className="mt-1">
            <ul className="list-disc space-y-1 pl-5 leading-7 text-muted">
              {service.suitedFor.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </dd>
        </div>
        <div>
          <dt className="font-medium text-navy">注意点・対象外</dt>
          <dd className="mt-1 leading-7 text-muted">{service.exclusions.join("、")}</dd>
        </div>
      </dl>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
        <AffiliateCta serviceId={service.id} />
        <Link href={service.articleHref} className="text-sm text-emerald-dark underline-offset-4 hover:underline">
          解説を読む
        </Link>
      </div>
    </article>
  );
}
