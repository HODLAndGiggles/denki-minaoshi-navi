import {
  ctaRel,
  getAffiliateLinkByService,
  isAffiliateDestination,
  type ServiceId,
} from "@/config/affiliateLinks";

type AffiliateCtaProps = {
  serviceId: ServiceId;
  label?: string;
  variant?: "primary" | "secondary";
};

export function AffiliateCta({ serviceId, label, variant = "primary" }: AffiliateCtaProps) {
  const link = getAffiliateLinkByService(serviceId);
  const affiliate = isAffiliateDestination(link.affiliateUrl);
  const text =
    label ??
    (affiliate ? `${link.name}の詳細・申し込みへ` : `${link.name}の公式サイトで条件を確認する`);

  const className =
    variant === "primary"
      ? "inline-flex min-h-12 w-full items-center justify-center rounded-full bg-emerald px-4 py-3 text-center text-sm font-bold leading-6 text-white hover:bg-emerald-dark sm:w-auto sm:px-5"
      : "inline-flex min-h-12 w-full items-center justify-center rounded-full border border-line-strong bg-white px-4 py-3 text-center text-sm font-bold leading-6 text-navy hover:border-emerald hover:text-emerald sm:w-auto sm:px-5";

  return (
    <a href={link.affiliateUrl} target="_blank" rel={ctaRel(link.affiliateUrl)} className={className}>
      {text}
      <span className="sr-only">
        （{link.name}、新しいタブで開きます）
      </span>
    </a>
  );
}
