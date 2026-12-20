import type { Metadata } from "next";
import { Noto_Sans_JP, Noto_Serif_JP } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ImpressionPixels } from "@/components/ImpressionPixels";
import { PrBanner } from "@/components/PrBanner";
import { site } from "@/data/site";
import { absoluteUrl } from "@/lib/seo";
import "./globals.css";

const notoSans = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-noto-sans",
  display: "swap",
});

const notoSerif = Noto_Serif_JP({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-noto-serif",
  display: "swap",
});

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
      <body className={`${notoSans.variable} ${notoSerif.variable} antialiased`}>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-white focus:px-3 focus:py-2"
        >
          本文へ移動
        </a>
        <div className="sticky top-0 z-40">
          <PrBanner />
          <Header />
        </div>
        <main id="main">{children}</main>
        <Footer />
        <ImpressionPixels />
      </body>
    </html>
  );
}
