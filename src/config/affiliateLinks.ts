/**
 * アフィリエイトリンクの一元管理ファイル。
 *
 * A8.net の提携承認後は、各プログラムの `affiliateUrl` を発行された
 * アフィリエイトリンクへ差し替えてください。計測用のインプレッション
 * ピクセル URL がある場合は `impressionPixelUrl` に設定します。
 *
 * 承認前の既定値は、各サービスの公式公開サイトです。
 * 空文字や仮の壊れた URL は入れないでください。
 */

export const A8_PROGRAM_IDS = {
  octopus: "s00000026570001",
  ribbon: "s00000026564001",
  arcana: "s00000025617001",
  enepi: "s00000013511010",
} as const;

export type A8ProgramId = (typeof A8_PROGRAM_IDS)[keyof typeof A8_PROGRAM_IDS];

export type ServiceId = keyof typeof A8_PROGRAM_IDS;

export type AffiliateLinkConfig = {
  programId: A8ProgramId;
  serviceId: ServiceId;
  name: string;
  /** 公式の公開サイト。承認前の案内先、および出典確認用。 */
  officialUrl: string;
  /**
   * CTA の遷移先。承認前は officialUrl と同じ値にしておく。
   * 承認後は A8.net のアフィリエイトリンクへ差し替える。
   */
  affiliateUrl: string;
  /**
   * A8.net のインプレッション計測ピクセル URL。
   * 未設定のときは null。設定すると該当ページで 1x1 画像として読み込む。
   */
  impressionPixelUrl: string | null;
};

export const affiliateLinks: Record<A8ProgramId, AffiliateLinkConfig> = {
  s00000026570001: {
    programId: "s00000026570001",
    serviceId: "octopus",
    name: "オクトパスエナジー",
    officialUrl: "https://octopusenergy.co.jp/",
    affiliateUrl: "https://octopusenergy.co.jp/",
    impressionPixelUrl: null,
  },
  s00000026564001: {
    programId: "s00000026564001",
    serviceId: "ribbon",
    name: "リボンエナジー",
    officialUrl: "https://ribbonenergy.jp/",
    affiliateUrl: "https://ribbonenergy.jp/",
    impressionPixelUrl: null,
  },
  s00000025617001: {
    programId: "s00000025617001",
    serviceId: "arcana",
    name: "アルカナエナジー",
    officialUrl: "https://arcn.jp/",
    affiliateUrl: "https://px.a8.net/svt/ejp?a8mat=4BIVZZ+13W32Y+5HNU+5YJRM",
    impressionPixelUrl: "https://www14.a8.net/0.gif?a8mat=4BIVZZ+13W32Y+5HNU+5YJRM",
  },
  s00000013511010: {
    programId: "s00000013511010",
    serviceId: "enepi",
    name: "エネピ（電気料金比較）",
    officialUrl: "https://enepi.jp/electricity",
    affiliateUrl: "https://px.a8.net/svt/ejp?a8mat=4BIVZZ+14HIOQ+2W92+1NJK7M",
    impressionPixelUrl: "https://www14.a8.net/0.gif?a8mat=4BIVZZ+14HIOQ+2W92+1NJK7M",
  },
};

export function getAffiliateLink(programId: A8ProgramId): AffiliateLinkConfig {
  return affiliateLinks[programId];
}

export function getAffiliateLinkByService(serviceId: ServiceId): AffiliateLinkConfig {
  return affiliateLinks[A8_PROGRAM_IDS[serviceId]];
}

/** A8.net のリンクに差し替わっているかどうか。表示文言の切り替えに使う。 */
export function isAffiliateDestination(url: string): boolean {
  try {
    const host = new URL(url).hostname;
    return host === "a8.net" || host.endsWith(".a8.net");
  } catch {
    return false;
  }
}

export function ctaRel(url: string): string {
  return isAffiliateDestination(url)
    ? "nofollow sponsored noopener noreferrer"
    : "noopener noreferrer";
}
