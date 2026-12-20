"use client";

import { useMemo, useState } from "react";
import { AffiliateCta } from "@/components/AffiliateCta";
import { prefectures, type Prefecture } from "@/data/regions";
import { getService } from "@/data/services";
import {
  diagnose,
  type BillBand,
  type ContractKind,
  type DiagnosisInput,
  type HomeType,
  type HouseholdSize,
} from "@/lib/diagnostic";

const householdOptions: { value: HouseholdSize; label: string }[] = [
  { value: "1", label: "1人" },
  { value: "2", label: "2人" },
  { value: "3", label: "3人" },
  { value: "4", label: "4人" },
  { value: "5plus", label: "5人以上" },
];

const billOptions: { value: BillBand; label: string }[] = [
  { value: "under-5000", label: "5,000円未満" },
  { value: "5000-9999", label: "5,000〜9,999円" },
  { value: "10000-14999", label: "10,000〜14,999円" },
  { value: "15000-19999", label: "15,000〜19,999円" },
  { value: "20000plus", label: "20,000円以上" },
  { value: "unknown", label: "まだ分からない" },
];

const homeOptions: { value: HomeType; label: string }[] = [
  { value: "general", label: "一般家庭" },
  { value: "all-electric", label: "オール電化" },
  { value: "solar", label: "太陽光・蓄電池あり" },
  { value: "all-electric-solar", label: "オール電化かつ太陽光・蓄電池あり" },
];

const contractOptions: { value: ContractKind; label: string }[] = [
  { value: "individual-adult", label: "個人契約・18歳以上" },
  { value: "individual-minor", label: "個人・18歳未満" },
  { value: "business", label: "法人・事業用" },
  { value: "high-voltage", label: "高圧契約・高圧一括受電" },
];

const initialInput: DiagnosisInput = {
  prefecture: "東京都",
  remoteIsland: false,
  householdSize: "2",
  billBand: "10000-14999",
  homeType: "general",
  contractKind: "individual-adult",
};

export function DiagnosticTool() {
  const [input, setInput] = useState<DiagnosisInput>(initialInput);
  const [submitted, setSubmitted] = useState(false);
  const result = useMemo(() => diagnose(input), [input]);

  function update<K extends keyof DiagnosisInput>(key: K, value: DiagnosisInput[K]) {
    setInput((current) => ({ ...current, [key]: value }));
    setSubmitted(false);
  }

  return (
    <section id="diagnosis" className="scroll-mt-6 rounded-3xl border border-line bg-white p-5 shadow-sm sm:p-8">
      <div className="max-w-3xl">
        <p className="text-sm font-medium text-emerald">新電力おすすめ診断</p>
        <h2 className="mt-2 text-2xl font-bold text-navy sm:text-3xl">条件から、確認する候補を絞る</h2>
        <p className="mt-3 text-sm leading-7 text-slate">
          地域、世帯人数、おおよその月額電気代、住まいの種類を選ぶと、紹介中の4サービスについて対象可否を判定します。削減額の計算や、最安の保証は行いません。
        </p>
      </div>

      <form
        className="mt-6 grid gap-4 sm:grid-cols-2"
        onSubmit={(event) => {
          event.preventDefault();
          setSubmitted(true);
        }}
      >
        <label className="grid gap-2 text-sm">
          <span className="font-medium text-navy">お住まいの都道府県</span>
          <select
            className="rounded-xl border border-line-strong bg-white px-3 py-3 text-navy"
            value={input.prefecture}
            onChange={(event) => update("prefecture", event.target.value as Prefecture)}
          >
            {prefectures.map((prefecture) => (
              <option key={prefecture} value={prefecture}>
                {prefecture}
              </option>
            ))}
          </select>
        </label>

        <fieldset className="grid gap-2 text-sm">
          <legend className="font-medium text-navy">離島にお住まいですか</legend>
          <div className="flex gap-3">
            <label className="flex flex-1 items-center gap-2 rounded-xl border border-line-strong bg-white px-3 py-3 text-navy">
              <input
                type="radio"
                name="remoteIsland"
                checked={!input.remoteIsland}
                onChange={() => update("remoteIsland", false)}
              />
              いいえ
            </label>
            <label className="flex flex-1 items-center gap-2 rounded-xl border border-line-strong bg-white px-3 py-3 text-navy">
              <input
                type="radio"
                name="remoteIsland"
                checked={input.remoteIsland}
                onChange={() => update("remoteIsland", true)}
              />
              はい
            </label>
          </div>
        </fieldset>

        <label className="grid gap-2 text-sm">
          <span className="font-medium text-navy">世帯人数</span>
          <select
            className="rounded-xl border border-line-strong bg-white px-3 py-3 text-navy"
            value={input.householdSize}
            onChange={(event) => update("householdSize", event.target.value as HouseholdSize)}
          >
            {householdOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <label className="grid gap-2 text-sm">
          <span className="font-medium text-navy">おおよその月額電気代</span>
          <select
            className="rounded-xl border border-line-strong bg-white px-3 py-3 text-navy"
            value={input.billBand}
            onChange={(event) => update("billBand", event.target.value as BillBand)}
          >
            {billOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <label className="grid gap-2 text-sm">
          <span className="font-medium text-navy">住まいの種類</span>
          <select
            className="rounded-xl border border-line-strong bg-white px-3 py-3 text-navy"
            value={input.homeType}
            onChange={(event) => update("homeType", event.target.value as HomeType)}
          >
            {homeOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <label className="grid gap-2 text-sm">
          <span className="font-medium text-navy">契約の種類</span>
          <select
            className="rounded-xl border border-line-strong bg-white px-3 py-3 text-navy"
            value={input.contractKind}
            onChange={(event) => update("contractKind", event.target.value as ContractKind)}
          >
            {contractOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <div className="sm:col-span-2">
          <button
            type="submit"
            className="w-full rounded-full bg-emerald px-5 py-3 text-sm font-bold text-white hover:bg-emerald-dark sm:w-auto"
          >
            条件に合う候補を見る
          </button>
        </div>
      </form>

      {submitted ? (
        <div className="mt-8 border-t border-line pt-6" aria-live="polite">
          <h3 className="text-xl font-bold text-navy">診断結果</h3>
          <p className="mt-3 text-sm leading-7 text-ink">{result.summary}</p>
          <p className="mt-3 rounded-xl bg-amber-soft px-4 py-3 text-sm leading-7 text-[#92400e]">{result.billGuidance}</p>

          <div className="mt-5 grid gap-4">
            {result.judgements.map((judgement) => {
              const service = getService(judgement.serviceId);
              const highlighted = result.highlighted.some((item) => item.serviceId === judgement.serviceId);

              return (
                <article
                  key={judgement.serviceId}
                  className={`rounded-2xl border p-4 ${
                    judgement.eligible
                      ? highlighted
                        ? "border-emerald bg-emerald-soft"
                        : "border-line bg-white"
                      : "border-line bg-mist"
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="font-medium text-navy">{service.name}</h4>
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs ${
                        judgement.eligible ? "bg-white text-emerald-dark" : "bg-white text-slate"
                      }`}
                    >
                      {judgement.eligible ? (highlighted ? "先に確認したい候補" : "条件上の候補") : "今回の条件では対象外"}
                    </span>
                  </div>
                  <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-7 text-slate">
                    {(judgement.eligible ? judgement.reasons : judgement.blockers).map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                  {judgement.eligible ? (
                    <div className="mt-4">
                      <AffiliateCta serviceId={service.id} variant={highlighted ? "primary" : "secondary"} />
                    </div>
                  ) : null}
                </article>
              );
            })}
          </div>
        </div>
      ) : null}
    </section>
  );
}
