import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/museek",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
