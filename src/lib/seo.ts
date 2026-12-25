import type { Metadata } from "next";
import { site } from "@/data/site";

export function absoluteUrl(path = "/"): string {
  const origin = site.url.replace(/\/$/, "");
  if (!path || path === "/") {
    return `${origin}/`;
  }

  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${origin}${normalized}`;
}

export function pageMetadata({
  title,
  description,
  path,
}: {
  title?: string;
  description: string;
  path: string;
}): Metadata {
  const url = absoluteUrl(path.endsWith("/") || path.includes(".") ? path : `${path}/`);
  const fullTitle = title
    ? `${title}｜${site.name}`
    : `${site.name}｜新電力・電気代の見直し比較`;
  const ogImageUrl = absoluteUrl("/og-image.png");

  return {
    ...(title ? { title } : {}),
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      locale: "ja_JP",
      type: "website",
      siteName: site.name,
      images: [{ url: ogImageUrl, width: 1200, height: 630, alt: `${site.name}｜検針票から5分でわかる電力会社比較` }],
    },
    twitter: {
      card: "summary_large_image",
      images: [ogImageUrl],
    },
  };
}
