import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "お問い合わせ",
  description: "でんき見直しナビへのお問い合わせフォームです。",
  path: "/contact/",
});

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <p className="text-sm font-medium text-emerald">Contact</p>
      <h1 className="mt-2 font-serif text-3xl text-navy">お問い合わせ</h1>
      <p className="mt-4 text-sm leading-8 text-muted">
        掲載内容の訂正、サイトの使い方、広告掲載に関する連絡は、以下のフォームで入力内容を確認できます。このサイトは静的ページとして公開するため、入力内容はサーバーへ送信・保存されません。電力の供給、料金、停電、契約変更そのものについては、契約中または申し込み先の事業者の公式窓口へお問い合わせください。
      </p>
      <div className="mt-8 rounded-2xl border border-line bg-paper p-5 sm:p-6">
        <ContactForm />
      </div>
    </div>
  );
}
