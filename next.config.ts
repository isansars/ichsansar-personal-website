import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // 584 is the device mockups' width in the project banners (ProjectCover), so a normal screen gets it 1:1;
    // 90 keeps the screenshot text in them crisp.
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384, 584],
    qualities: [75, 90],
  },
  async redirects() {
    return [{ source: "/projects/hey-dango", destination: "/projects/dango-board", permanent: true }];
  },
};

export default nextConfig;
