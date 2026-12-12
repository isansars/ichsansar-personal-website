// Flip this to false when no longer open to new roles — it hides the
// "chapter 00 — open to product roles" banner in the hero.
export const OPEN_TO_WORK = false;

// Set by next.config.ts: "" when the site sits at a domain root (GitHub Pages user site, Vercel), or a subpath.
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** A file or page path for a plain <a> or <img>, with the site's subpath in front (next/link adds it itself). */
export function asset(path: string) {
  return path.startsWith("/") ? `${BASE_PATH}${path}` : path;
}

/** A smaller copy of a rendered mockup (scripts/render-mockups.mjs writes mockup-288.webp and mockup-768.webp). */
export function mockupAt(src: string, width: 288 | 768) {
  return src.replace(/\.webp$/, `-${width}.webp`);
}

export const SITE = {
  name: "Ichsan Sholeh Abdurrahim",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://ichsansar.vercel.app",
  role: "Product manager, founder, lifelong hustler",
  email: "ichsansar336@gmail.com",
  linkedinHandle: "in/isansars",
  linkedinUrl: "https://linkedin.com/in/isansars",
  location: "Jakarta, Indonesia",
  resumeUrl: asset("/assets/ichsan-sholeh-abdurrahim-resume.pdf"),
  resumeDownloadName: "Ichsan Sholeh Abdurrahim - Resume.pdf",
};
