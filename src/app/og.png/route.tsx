/* eslint-disable @next/next/no-img-element -- ImageResponse draws plain <img>; next/image does not apply here */
import { ImageResponse } from "next/og";
import { OG_COLORS as C, OG_SIZE as SIZE, ogFonts, publicImage } from "@/lib/og";
import { SITE } from "@/lib/config";

// The share image, served as /og.png (a real extension, so static hosts send it as image/png).
export const dynamic = "force-static";

export async function GET() {
  const [fonts, photo] = await Promise.all([ogFonts(), publicImage("assets/ichsan.jpg")]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: C.bg,
          padding: "64px 72px",
          fontFamily: "Archivo",
          color: C.ink,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", flex: 1, paddingRight: 48 }}>
          <div style={{ fontFamily: "Newsreader", fontSize: 30 }}>ichsan.</div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginTop: 54,
              fontFamily: "Newsreader",
              fontSize: 66,
              lineHeight: 1.08,
              letterSpacing: -1,
            }}
          >
            <span>Ichsan Sholeh</span>
            <span>Abdurrahim</span>
          </div>
          <div style={{ marginTop: 26, fontSize: 28, fontWeight: 600, color: C.sky }}>
            Product Manager · Founder
          </div>
          <div style={{ marginTop: 14, fontSize: 25, lineHeight: 1.45, color: C.inkSoft }}>
            Building payment products at Artajasa and shipping Hey Dango with a team of AI
            teammates.
          </div>
          <div style={{ marginTop: "auto", fontSize: 22, color: C.inkSoft }}>
            {SITE.url.replace(/^https?:\/\//, "")}
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 360 }}>
          <div
            style={{
              display: "flex",
              position: "relative",
              width: 320,
              height: 420,
            }}
          >
            <div
              style={{
                position: "absolute",
                top: -16,
                left: -16,
                width: 352,
                height: 452,
                borderRadius: 28,
                background: `linear-gradient(135deg, ${C.skyLight}, ${C.sky})`,
                transform: "rotate(-3deg)",
              }}
            />
            <img
              src={photo}
              width={320}
              height={420}
              style={{ borderRadius: 20, objectFit: "cover", objectPosition: "center 30%" }}
              alt=""
            />
          </div>
        </div>
      </div>
    ),
    { ...SIZE, fonts }
  );
}
