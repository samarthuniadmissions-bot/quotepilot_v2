import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/quotepilot_v2",
  assetPrefix: "/quotepilot_v2/",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
