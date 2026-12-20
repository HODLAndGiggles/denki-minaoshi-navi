export const site = {
  name: "でんき見直しナビ",
  tagline: "家庭の電気契約を、条件から落ち着いて見直す",
  description:
    "新電力と電気料金比較サービスの対象エリア、契約条件、注意点を整理し、自宅の明細と照らし合わせて判断するための比較・解説サイトです。",
  operator: "でんき見直しナビ編集部",
  reviewedOn: "2026年12月20日",
  reviewedOnIso: "2026-12-20",
  url: "https://hodlandgiggles.github.io/denki-minaoshi-navi",
  basePath: "/denki-minaoshi-navi",
} as const;

export const navItems = [
  { href: "/#diagnosis", label: "おすすめ診断" },
  { href: "/compare", label: "4サービス比較" },
  { href: "/articles", label: "解説記事" },
  { href: "/faq", label: "よくある質問" },
  { href: "/about", label: "運営者情報" },
] as const;

export const legalItems = [
  { href: "/about", label: "運営者情報" },
  { href: "/privacy", label: "プライバシーポリシー" },
  { href: "/disclaimer", label: "免責事項" },
  { href: "/contact", label: "お問い合わせ" },
] as const;
