import type { NextConfig } from "next";

// The site is a static export: plain files any host can serve (GitHub Pages today, Vercel too).
// GITHUB_PAGES=1 builds it for https://isansars.github.io/ (the repo is named isansars.github.io, so
// GitHub serves it at the root). PAGES_BASE_PATH sets a subpath instead, for a project-page repo.
// MOCKUP_RENDER=1 builds a server instead, with the /mockup/[slug] page that scripts/render-mockups.mjs
// photographs (page.render.tsx is only a page in that mode).
const pages = process.env.GITHUB_PAGES === "1";
const rendering = process.env.MOCKUP_RENDER === "1";
const basePath = pages ? (process.env.PAGES_BASE_PATH ?? "") : "";

const nextConfig: NextConfig = {
  output: rendering ? undefined : "export",
  basePath,
  trailingSlash: true,
  pageExtensions: rendering ? ["render.tsx", "tsx", "ts"] : ["tsx", "ts"],
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
    NEXT_PUBLIC_SITE_URL: pages ? `https://isansars.github.io${basePath}` : "https://ichsansar.vercel.app",
  },
  images: {
    // A static export has no image optimizer: the files in public/ are served as they are (each is
    // already sized for its slot; the device mockups are 3x stills the browser scales down).
    unoptimized: true,
  },
};

export default nextConfig;
