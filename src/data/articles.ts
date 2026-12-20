export type ArticleMeta = {
  slug: string;
  title: string;
  description: string;
  category: string;
};

export const articles: ArticleMeta[] = [
  {
    slug: "octopus-energy",
    title: "オクトパスエナジーの特徴・メリット・注意点まとめ",
    description:
      "供給エリア、プランの見方、切り替え時に必要な情報、沖縄・離島が対象外である点を整理します。",
    category: "サービス解説",
  },
  {
    slug: "ribbon-energy",
    title: "リボンエナジーの特徴・割引の仕組みと向いている家庭",
    description:
      "基本料金0円、条件別割引、市場連動の変動従量料金、個人契約・18歳以上という案内条件を解説します。",
    category: "サービス解説",
  },
  {
    slug: "arcana-and-enepi",
    title: "アルカナエナジーとエネピ（一括比較）の上手な使い分け",
    description:
      "1社の家庭向けプランを検討する場合と、複数候補を比べる場合の違い、対象外条件、手数料を整理します。",
    category: "使い分け",
  },
  {
    slug: "switching-and-outages",
    title: "新電力への切り替え手順と「停電しやすくなる？」などの疑問解消",
    description:
      "送配電網の仕組み、必要な番号、工事の有無、賃貸や高圧一括受電の注意点を説明します。",
    category: "切り替えガイド",
  },
  {
    slug: "electricity-bill-basics",
    title: "電気代の仕組みと見直しのチェックポイント",
    description:
      "基本料金、電力量料金、燃料費調整額、再エネ賦課金の役割と、明細を比べるときの確認順をまとめます。",
    category: "電気代の基礎",
  },
];

export function getArticle(slug: string): ArticleMeta | undefined {
  return articles.find((article) => article.slug === slug);
}
