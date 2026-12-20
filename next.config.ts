import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  basePath: "/denki-minaoshi-navi",
  output: "export",
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
};

export default nextConfig;
