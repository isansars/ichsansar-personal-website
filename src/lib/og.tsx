import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const OG_SIZE = { width: 1200, height: 630 };

export const OG_COLORS = {
  bg: "#eef2f8",
  ink: "#14213d",
  inkSoft: "rgba(20, 33, 61, 0.62)",
  sky: "#2f7fd8",
  skyLight: "#9fd2f2",
};

const fontFile = (pkg: string, file: string) =>
  readFile(join(process.cwd(), "node_modules/@fontsource", pkg, "files", file));

export async function ogFonts() {
  const [serif, serifItalic, sans, sansMedium] = await Promise.all([
    fontFile("newsreader", "newsreader-latin-500-normal.woff"),
    fontFile("newsreader", "newsreader-latin-500-italic.woff"),
    fontFile("archivo", "archivo-latin-400-normal.woff"),
    fontFile("archivo", "archivo-latin-600-normal.woff"),
  ]);
  return [
    { name: "Newsreader", data: serif, weight: 500 as const, style: "normal" as const },
    { name: "Newsreader", data: serifItalic, weight: 500 as const, style: "italic" as const },
    { name: "Archivo", data: sans, weight: 400 as const, style: "normal" as const },
    { name: "Archivo", data: sansMedium, weight: 600 as const, style: "normal" as const },
  ];
}

export async function publicImage(path: string) {
  const data = await readFile(join(process.cwd(), "public", path), "base64");
  const type = path.endsWith(".png") ? "image/png" : "image/jpeg";
  return `data:${type};base64,${data}`;
}
