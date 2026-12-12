import { ImageResponse } from "next/og";
import { ogFonts } from "@/lib/og";

export const dynamic = "force-static";
const SIZE = { width: 180, height: 180 };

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
          color: "#eef2f8",
          fontFamily: "Newsreader",
          fontSize: 132,
          paddingBottom: 14,
        }}
      >
        i<span style={{ color: "#5fb4ec" }}>.</span>
      </div>
    ),
    { ...SIZE, fonts }
  );
}
