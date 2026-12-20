import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: `${site.basePath}/`,
    },
    sitemap: absoluteUrl("/sitemap.xml"),
    host: "https://hodlandgiggles.github.io",
  };
}
