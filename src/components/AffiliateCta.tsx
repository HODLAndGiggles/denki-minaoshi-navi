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
      ? "inline-flex items-center justify-center rounded-full bg-emerald px-5 py-3 text-sm font-medium text-white hover:bg-emerald-dark"
      : "inline-flex items-center justify-center rounded-full border border-navy/20 bg-white px-5 py-3 text-sm font-medium text-navy hover:border-emerald hover:text-emerald";

  return (
    <a href={link.affiliateUrl} target="_blank" rel={ctaRel(link.affiliateUrl)} className={className}>
      {text}
      <span className="sr-only">（新しいタブで開きます）</span>
    </a>
  );
}
