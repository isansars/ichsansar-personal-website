// Renders each project's device mockup (iMac and phone, tilted, with reflection and shadow) into a still picture,
// the way the MyWallet cover is a still. The site shows these stills: a 3D-tilted element is redrawn by the
// browser with a quick filter and looks soft on ordinary screens, while a still shrunk by the image optimizer
// stays sharp.
//
//   MOCKUP_RENDER=1 npx next build && MOCKUP_RENDER=1 npx next start -p 3005
//   node scripts/render-mockups.mjs            (needs Playwright; CHROMIUM=/path/to/chrome if it has no browser)
//
// It writes public/assets/<slug>/mockup.webp at 3× and prints the size to put in coverMockup (src/lib/projects.ts).
import { createRequire } from "node:module";
import sharp from "sharp";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const BASE = process.env.BASE ?? "http://localhost:3005";
const SCALE = 3;
const slugs = process.argv.slice(2).length ? process.argv.slice(2) : ["dango-board", "dango-studio", "finny"];

const browser = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
const page = await browser.newPage({ viewport: { width: 900, height: 1000 }, deviceScaleFactor: SCALE });
try {
  for (const slug of slugs) {
    const res = await page.goto(`${BASE}/mockup/${slug}`, { waitUntil: "networkidle" });
    if (!res?.ok()) throw new Error(`${slug}: ${res?.status()} (is the server running with MOCKUP_RENDER=1?)`);
    // No page background, and no film-grain overlay (body::after) baked into the picture.
    await page.addStyleTag({ content: "html, body { background: transparent !important; } body::after { display: none !important; }" });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(400);
    const png = await page.locator("#mockup").screenshot({ omitBackground: true });
    const file = `public/assets/${slug}/mockup.webp`;
    // Crop to what is visible: the page under the mockup can leave the background at alpha 1 rather than 0,
    // so anything fainter than 4/255 counts as empty (and is made fully transparent).
    const { data, info: raw } = await sharp(png).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    let [x0, y0, x1, y1] = [raw.width, raw.height, -1, -1];
    for (let y = 0; y < raw.height; y++)
      for (let x = 0; x < raw.width; x++) {
        const a = (y * raw.width + x) * 4 + 3;
        if (data[a] < 4) { data[a] = 0; continue; }
        if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
      }
    const info = await sharp(data, { raw: { width: raw.width, height: raw.height, channels: 4 } })
      .extract({ left: x0, top: y0, width: x1 - x0 + 1, height: y1 - y0 + 1 })
      .webp({ quality: 90, alphaQuality: 90, effort: 6 })
      .toFile(file);
    // Smaller copies for the places that show it small: the homepage list (96px) and the project cards (384px).
    for (const w of [288, 768]) {
      await sharp(file).resize({ width: w }).webp({ quality: 88, alphaQuality: 90, effort: 6 }).toFile(file.replace(/\.webp$/, `-${w}.webp`));
    }
    console.log(`${file}  ${Math.round(info.size / 1024)} KB  coverMockup: { src: "/assets/${slug}/mockup.webp", width: ${Math.round(info.width / SCALE)}, height: ${Math.round(info.height / SCALE)} }`);
  }
} finally {
  await browser.close();
}
