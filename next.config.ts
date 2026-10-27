import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // public/preview holds the Expo web export, a single-page app: any route that
  // is not a real file falls back to its index.html and Expo Router takes over.
  async rewrites() {
    return [
      { source: "/preview", destination: "/preview/index.html" },
      { source: "/preview/:path*", destination: "/preview/index.html" },
    ];
  },
};

export default nextConfig;
