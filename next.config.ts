import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [{ source: "/projects/hey-dango", destination: "/projects/dango-board", permanent: true }];
  },
};

export default nextConfig;
