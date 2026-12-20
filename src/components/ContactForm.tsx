"use client";

import { useState } from "react";
import { contactTopics, validateContact } from "@/lib/contact";

type FormState = {
  name: string;
  email: string;
  topic: string;
  message: string;
  website: string;
};

const initialState: FormState = {
  name: "",
  email: "",
  topic: "サイトの内容について",
  message: "",
  website: "",
};

export function ContactForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [error, setError] = useState("");
  const [receiptId, setReceiptId] = useState("");
  const [summary, setSummary] = useState("");

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const result = validateContact(form);
    if (!result.ok) {
      setError(result.error);
      return;
    }

    const lines = [
      `受付番号: ${result.receiptId}`,
      `お名前: ${form.name.trim()}`,
      `メールアドレス: ${form.email.trim()}`,
      `種別: ${form.topic}`,
      "",
      form.message.trim(),
    ];
    setSummary(lines.join("\n"));
    setReceiptId(result.receiptId);
    setForm(initialState);
  }

  if (receiptId) {
    return (
      <div className="rounded-2xl border border-emerald/30 bg-emerald-soft p-5" role="status">
        <p className="font-medium text-navy">入力内容を確認しました</p>
        <p className="mt-2 text-sm leading-7 text-slate">
          受付番号は <span className="font-medium text-ink">{receiptId}</span> です。このサイトは静的ページとして公開しているため、入力内容はサーバーへ送信・保存されません。内容の控えが必要な場合は、下の文面を保存してください。電力会社との契約条件や料金の個別確認は、各公式窓口へお問い合わせください。
        </p>
        <pre className="mt-4 overflow-x-auto whitespace-pre-wrap rounded-xl bg-white p-4 text-sm leading-7 text-ink">{summary}</pre>
        <button
          type="button"
          className="mt-4 text-sm text-emerald-dark underline-offset-4 hover:underline"
          onClick={() => {
            setReceiptId("");
            setSummary("");
          }}
        >
          別の内容を入力する
        </button>
      </div>
    );
  }

  return (
    <form className="grid gap-4" onSubmit={onSubmit}>
      <label className="grid gap-2 text-sm">
        <span className="font-medium text-navy">お名前</span>
        <input
          className="rounded-xl border border-line-strong bg-white px-3 py-3 text-navy"
          value={form.name}
          onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
          autoComplete="name"
          required
          maxLength={80}
        />
      </label>
      <label className="grid gap-2 text-sm">
        <span className="font-medium text-navy">メールアドレス</span>
        <input
          type="email"
          className="rounded-xl border border-line-strong bg-white px-3 py-3 text-navy"
          value={form.email}
          onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
          autoComplete="email"
          required
          maxLength={120}
        />
      </label>
      <label className="grid gap-2 text-sm">
        <span className="font-medium text-navy">お問い合わせ種別</span>
        <select
          className="rounded-xl border border-line-strong bg-white px-3 py-3 text-navy"
          value={form.topic}
          onChange={(event) => setForm((current) => ({ ...current, topic: event.target.value }))}
        >
          {contactTopics.map((topic) => (
            <option key={topic}>{topic}</option>
          ))}
        </select>
      </label>
      <label className="grid gap-2 text-sm">
        <span className="font-medium text-navy">お問い合わせ内容</span>
        <textarea
          className="min-h-40 rounded-xl border border-line-strong bg-white px-3 py-3 text-navy"
          value={form.message}
          onChange={(event) => setForm((current) => ({ ...current, message: event.target.value }))}
          required
          maxLength={2000}
        />
      </label>
      <div className="hidden" aria-hidden="true">
        <label>
          ウェブサイト
          <input
            tabIndex={-1}
            autoComplete="off"
            value={form.website}
            onChange={(event) => setForm((current) => ({ ...current, website: event.target.value }))}
          />
        </label>
      </div>
      {error ? (
        <p className="text-sm text-[#8a2f2f]" role="alert">
          {error}
        </p>
      ) : null}
      <button
        type="submit"
        className="rounded-full bg-emerald px-5 py-3 text-sm font-bold text-white hover:bg-emerald-dark"
      >
        入力内容を確認する
      </button>
    </form>
  );
}
