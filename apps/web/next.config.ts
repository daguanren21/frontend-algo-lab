import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: [
    "@frontend-algo-lab/algorithms",
    "@frontend-algo-lab/content",
    "@frontend-algo-lab/ui",
    "@frontend-algo-lab/visualizer"
  ]
};

export default nextConfig;
