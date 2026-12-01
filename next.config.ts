import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // The studio was renamed from Gamingar to Gemingar; keep old links working.
      { source: "/gamingar", destination: "/gemingar", permanent: true },
      { source: "/blogs/building-gamingar-engine", destination: "/blogs/building-gemingar-engine", permanent: true },
    ];
  },
};

export default nextConfig;
