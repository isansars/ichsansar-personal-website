import { ImageResponse } from "next/og";
import { ogFonts } from "@/lib/og";

// Served as /icon.png: a real extension, so static hosts send it as image/png.
export const dynamic = "force-static";
const SIZE = { width: 64, height: 64 };

export async function GET() {
  const fonts = await ogFonts();
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#14213d",
          borderRadius: 14,
          color: "#eef2f8",
          fontFamily: "Newsreader",
          fontSize: 50,
          paddingBottom: 6,
        }}
      >
        i<span style={{ color: "#5fb4ec" }}>.</span>
      </div>
    ),
    { ...SIZE, fonts }
  );
}
