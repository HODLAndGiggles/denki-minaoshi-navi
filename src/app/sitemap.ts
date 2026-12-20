import type { MetadataRoute } from "next";
import { articles } from "@/data/articles";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/compare/",
    "/articles/",
    "/faq/",
    "/about/",
    "/privacy/",
    "/disclaimer/",
    "/contact/",
    ...articles.map((article) => `/articles/${article.slug}/`),
  ];

  return paths.map((path) => ({
    url: absoluteUrl(path),
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
