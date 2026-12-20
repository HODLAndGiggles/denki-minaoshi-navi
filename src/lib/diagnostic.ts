import type { ServiceId } from "@/config/affiliateLinks";
import { isOkinawa, type Prefecture } from "@/data/regions";
import { getService } from "@/data/services";

export type HouseholdSize = "1" | "2" | "3" | "4" | "5plus";
export type BillBand = "under-5000" | "5000-9999" | "10000-14999" | "15000-19999" | "20000plus" | "unknown";
export type HomeType = "general" | "all-electric" | "solar" | "all-electric-solar";
export type ContractKind = "individual-adult" | "individual-minor" | "business" | "high-voltage";

export type DiagnosisInput = {
  prefecture: Prefecture;
  remoteIsland: boolean;
  householdSize: HouseholdSize;
  billBand: BillBand;
  homeType: HomeType;
  contractKind: ContractKind;
};

export type ServiceJudgement = {
  serviceId: ServiceId;
  eligible: boolean;
  score: number;
  reasons: string[];
  blockers: string[];
};

export type DiagnosisResult = {
  judgements: ServiceJudgement[];
  highlighted: ServiceJudgement[];
  unavailableArea: boolean;
  summary: string;
  billGuidance: string;
};

const householdLabel: Record<HouseholdSize, string> = {
  "1": "1人",
  "2": "2人",
  "3": "3人",
  "4": "4人",
  "5plus": "5人以上",
};

const billLabel: Record<BillBand, string> = {
  "under-5000": "月5,000円未満",
  "5000-9999": "月5,000〜9,999円",
  "10000-14999": "月10,000〜14,999円",
  "15000-19999": "月15,000〜19,999円",
  "20000plus": "月20,000円以上",
  unknown: "金額はまだ把握していない",
};

function isAllElectric(homeType: HomeType): boolean {
  return homeType === "all-electric" || homeType === "all-electric-solar";
}

function hasSolar(homeType: HomeType): boolean {
  return homeType === "solar" || homeType === "all-electric-solar";
}

function billGuidance(billBand: BillBand, householdSize: HouseholdSize): string {
  const people = householdLabel[householdSize];
  const bill = billLabel[billBand];

  if (billBand === "unknown") {
    return `${people}世帯で、月々の電気代がまだ分からない場合は、直近の検針票か電力会社のマイページで請求額と使用量（kWh）を確認してから比較してください。診断結果は契約条件による候補の絞り込みであり、削減額の計算ではありません。`;
  }

  if (billBand === "under-5000") {
    return `${people}世帯・${bill}の場合、使用量が少ない月は基本料金や手数料の影響が大きくなります。初回事務手数料や短期解約の条件があるプランは、年間の総額で見てください。この診断は削減額を提示しません。`;
  }

  if (billBand === "20000plus" || billBand === "15000-19999") {
    return `${people}世帯・${bill}の場合、使用量が多めの可能性があります。基本料金、従量単価、燃料費調整額や市場連動分、再エネ賦課金を同じ使用量で並べ、夏と冬を含む複数月で比べると判断しやすくなります。表示している候補は条件適合の目安です。`;
  }

  return `${people}世帯・${bill}を前提に、対象エリアと住まいの条件で候補を絞りました。実際の請求額は契約アンペア、使用量、燃料費調整額、再エネ賦課金で変わるため、申し込み前に公式の見積もりと現在の明細を同じ条件で比べてください。`;
}

function judgeOctopus(input: DiagnosisInput): ServiceJudgement {
  const blockers: string[] = [];
  const reasons: string[] = [];
  let score = 60;

  if (isOkinawa(input.prefecture)) {
    blockers.push("沖縄県は公式案内で供給対象外です。");
  }
  if (input.remoteIsland) {
    blockers.push("離島は公式案内で供給対象外です。");
  }
  if (input.contractKind === "high-voltage") {
    blockers.push("高圧契約や高圧一括受電の住まいは、世帯単位での切り替え対象になりません。");
  }
  if (input.contractKind === "business") {
    blockers.push("高圧・動力契約は公式サイトから申し込めない場合があるため、この診断では家庭向け候補から外しています。");
  }

  if (blockers.length === 0) {
    reasons.push("選択された地域・契約条件は、公式案内の家庭向け供給範囲に入ります。");
    if (isAllElectric(input.homeType)) {
      score += 18;
      reasons.push("公式サイトにオール電化向けプランがあるため、時間帯別の条件を確認する候補になります。");
    }
    if (hasSolar(input.homeType)) {
      score += 14;
      reasons.push("太陽光設置済みの家庭向けプランが案内されているため、売電条件とあわせて確認できます。");
    }
    if (input.homeType === "general") {
      score += 6;
      reasons.push("一般家庭の低圧契約であれば、工事なしで切り替え手続きを進められるのが一般的です。");
    }
    if (input.billBand === "under-5000") {
      score += 4;
      reasons.push("公式サイトでは解約金・違約金がかからない案内のため、使用量が少ない家庭でも条件を確認しやすい候補です。");
    }
  }

  return {
    serviceId: "octopus",
    eligible: blockers.length === 0,
    score: blockers.length === 0 ? score : 0,
    reasons,
    blockers,
  };
}

function judgeRibbon(input: DiagnosisInput): ServiceJudgement {
  const blockers: string[] = [];
  const reasons: string[] = [];
  let score = 58;

  if (isOkinawa(input.prefecture)) {
    blockers.push("沖縄県は公式の提供エリア外です。");
  }
  if (input.remoteIsland) {
    blockers.push("離島は公式の提供エリア外です。");
  }
  if (input.contractKind === "individual-minor") {
    blockers.push("本サイトで案内する条件は個人契約・18歳以上です。");
  }
  if (input.contractKind === "business") {
    blockers.push("本サイトで案内する条件は個人契約です。法人契約は対象外です。");
  }
  if (input.contractKind === "high-voltage") {
    blockers.push("高圧契約・高圧一括受電の住まいは対象外です。");
  }

  if (blockers.length === 0) {
    reasons.push("沖縄・離島以外で、個人・18歳以上の家庭向け条件に当てはまります。");
    if (input.householdSize !== "1") {
      score += 8;
      reasons.push("2人以上の世帯は、公式のファミリー割引の対象になり得ます。適用にはマイページからの申請と審査があります。");
    }
    if (isAllElectric(input.homeType)) {
      score += 14;
      reasons.push("オール電化割引が用意されているため、夜間の使い方とあわせて確認する候補になります。");
    }
    if (hasSolar(input.homeType)) {
      score += 12;
      reasons.push("太陽光・蓄電池の割引メニューがあるため、設備条件が合うかを確認できます。");
    }
    reasons.push("料金の一部が30分ごとの市場価格に連動するため、安い時間帯を確認できる家庭ほど条件を読み取りやすくなります。");
  }

  return {
    serviceId: "ribbon",
    eligible: blockers.length === 0,
    score: blockers.length === 0 ? score : 0,
    reasons,
    blockers,
  };
}

function judgeArcana(input: DiagnosisInput): ServiceJudgement {
  const blockers: string[] = [];
  const reasons: string[] = [];
  let score = 52;

  if (isOkinawa(input.prefecture)) {
    blockers.push("沖縄県は供給約款の対象外です。");
  }
  if (input.remoteIsland) {
    blockers.push("離島は供給約款の対象外です。");
  }
  if (isAllElectric(input.homeType)) {
    blockers.push("オール電化住宅は、公式の家庭向けプランで対象外です。");
  }
  if (input.contractKind === "business") {
    blockers.push("本サイトで案内する条件では、法人・事業用は対象外です。");
  }
  if (input.contractKind === "high-voltage") {
    blockers.push("高圧契約は対象外です。");
  }
  if (input.contractKind === "individual-minor") {
    blockers.push("契約は親権者など成年の契約者が必要になるため、この診断では候補から外しています。");
  }

  if (blockers.length === 0) {
    reasons.push("オール電化ではなく、沖縄・離島以外の一般家庭という条件に当てはまります。");
    reasons.push("家庭向けプランは基本料金0円のため、使用量がある月の料金構成を確認する候補になります。");
    if (input.billBand === "15000-19999" || input.billBand === "20000plus") {
      score += 10;
      reasons.push("使用量が多めの場合は、基本料金の有無だけでなく、従量単価と調達調整額を合計して比べてください。");
    }
    if (input.billBand === "under-5000" || input.billBand === "unknown") {
      score -= 8;
      reasons.push("初回事務手数料や最低利用料金があるため、使用量が少ない場合は総額での確認が特に必要です。");
    }
    reasons.push("供給開始から1年以内の解約手数料があるため、近い時期の引っ越し予定がある場合は慎重に見てください。");
  }

  return {
    serviceId: "arcana",
    eligible: blockers.length === 0,
    score: blockers.length === 0 ? score : 0,
    reasons,
    blockers,
  };
}

function judgeEnepi(input: DiagnosisInput): ServiceJudgement {
  const blockers: string[] = [];
  const reasons: string[] = [];
  let score = 56;

  if (isOkinawa(input.prefecture)) {
    blockers.push("沖縄県は、電気料金比較の申し込み対象外です。");
  }
  if (input.contractKind === "high-voltage") {
    blockers.push("高圧一括受電などで契約者を選べない場合、比較サービスを使っても世帯では切り替えできません。");
  }

  if (blockers.length === 0) {
    reasons.push("特定の1社に決める前に、使用状況から候補プランの提案を受ける入口になります。");
    if (input.remoteIsland) {
      score -= 6;
      reasons.push("離島の住所は、申し込み画面で対象になるかを必ず確認してください。");
    }
    if (isAllElectric(input.homeType)) {
      score += 12;
      reasons.push("オール電化は時間帯別プランとの比較が重要なため、一括で条件を確認する使い方に向きます。");
    }
    if (input.contractKind === "business") {
      score += 4;
      reasons.push("事業用の相談可否は申し込み画面の区分で確認してください。家庭向け小売の条件とは別に見てください。");
    }
    if (input.billBand === "unknown" || input.billBand === "15000-19999" || input.billBand === "20000plus") {
      score += 8;
      reasons.push("請求額が不明、または高めの場合は、複数プランを同じ使用量で比べる方法が向いています。");
    }
    reasons.push("提案は紹介可能なプランの範囲です。提示額は現在の明細と照らし、納得できる場合だけ手続きに進んでください。");
  }

  return {
    serviceId: "enepi",
    eligible: blockers.length === 0,
    score: blockers.length === 0 ? score : 0,
    reasons,
    blockers,
  };
}

export function diagnose(input: DiagnosisInput): DiagnosisResult {
  const judgements = [judgeOctopus(input), judgeRibbon(input), judgeArcana(input), judgeEnepi(input)].sort(
    (a, b) => Number(b.eligible) - Number(a.eligible) || b.score - a.score,
  );

  const eligible = judgements.filter((item) => item.eligible);
  const highlighted = eligible.slice(0, 2);
  const unavailableArea = isOkinawa(input.prefecture);

  let summary: string;
  if (unavailableArea) {
    summary =
      "沖縄県は、今回紹介している4サービスのいずれも電気の供給または比較申し込みの対象外です。沖縄電力など、地域で契約できる事業者の公式情報を確認してください。";
  } else if (eligible.length === 0) {
    summary =
      "入力いただいた条件では、今回紹介している4サービスを申し込み候補として案内できません。契約形態や住まいの条件を、各公式サイトで確認してください。";
  } else {
    const names = highlighted.map((item) => getService(item.serviceId).name).join("、");
    summary = `入力条件で対象になり得る候補のうち、条件との合いやすさを見て ${names} を先に確認する並びです。料金が必ず下がるという意味ではありません。`;
  }

  return {
    judgements,
    highlighted,
    unavailableArea,
    summary,
    billGuidance: billGuidance(input.billBand, input.householdSize),
  };
}
