import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  distDir: ".next-build",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
