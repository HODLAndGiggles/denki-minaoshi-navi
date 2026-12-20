export const contactTopics = [
  "サイトの内容について",
  "掲載情報の訂正について",
  "広告・提携について",
  "個人情報の取り扱いについて",
  "その他",
] as const;

export type ContactInput = {
  name: string;
  email: string;
  topic: string;
  message: string;
  website: string;
};

export type ContactResult =
  | { ok: true; receiptId: string }
  | { ok: false; error: string };

function isEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function validateContact(input: ContactInput): ContactResult {
  const name = input.name.trim();
  const email = input.email.trim();
  const topic = input.topic.trim();
  const message = input.message.trim();
  const website = input.website.trim();

  if (website) {
    return { ok: true, receiptId: "received" };
  }
  if (name.length < 1 || name.length > 80) {
    return { ok: false, error: "お名前を入力してください。" };
  }
  if (!isEmail(email) || email.length > 120) {
    return { ok: false, error: "メールアドレスの形式を確認してください。" };
  }
  if (!contactTopics.includes(topic as (typeof contactTopics)[number])) {
    return { ok: false, error: "お問い合わせ種別を選択してください。" };
  }
  if (message.length < 10 || message.length > 2000) {
    return { ok: false, error: "お問い合わせ内容は10文字以上で入力してください。" };
  }

  return {
    ok: true,
    receiptId: `DN-${Date.now().toString(36).toUpperCase()}`,
  };
}
