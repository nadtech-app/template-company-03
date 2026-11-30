import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  async rewrites() {
    return [{ source: "/:path*.html", destination: "/:path*" }];
  },
};

export default nextConfig;
