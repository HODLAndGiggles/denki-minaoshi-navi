import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ImpressionPixels } from "@/components/ImpressionPixels";
import { PrBanner } from "@/components/PrBanner";
import { site } from "@/data/site";
import { absoluteUrl } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(`${site.url}/`),
  title: {
    default: `${site.name}｜新電力・電気代の見直し比較`,
    template: `%s｜${site.name}`,
  },
  description: site.description,
  openGraph: {
    siteName: site.name,
    locale: "ja_JP",
    type: "website",
    url: absoluteUrl("/"),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className="relative antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-white focus:px-3 focus:py-2 focus:text-navy"
        >
          本文へ移動
        </a>
        <PrBanner />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <ImpressionPixels />
      </body>
    </html>
  );
}
