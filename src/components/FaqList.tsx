import { faqs } from "@/data/faqs";

export function FaqList({ limit }: { limit?: number }) {
  const items = typeof limit === "number" ? faqs.slice(0, limit) : faqs;

  return (
    <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
      {items.map((item) => (
        <details key={item.question} className="group px-4 py-4 sm:px-6">
          <summary className="flex min-h-12 cursor-pointer list-none items-center font-medium text-navy marker:content-none">
            <span className="flex w-full items-start justify-between gap-4">
              <span>{item.question}</span>
              <span className="mt-1 text-emerald group-open:hidden" aria-hidden="true">
                ＋
              </span>
              <span className="mt-1 hidden text-emerald group-open:inline" aria-hidden="true">
                −
              </span>
            </span>
          </summary>
          <p className="mt-3 text-sm leading-7 text-slate">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
