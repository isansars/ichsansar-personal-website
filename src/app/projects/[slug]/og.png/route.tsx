/* eslint-disable @next/next/no-img-element -- ImageResponse draws plain <img>; next/image does not apply here */
import { ImageResponse } from "next/og";
import { OG_SIZE as SIZE, ogFonts, publicImage } from "@/lib/og";
import { SITE } from "@/lib/config";
import { projects } from "@/lib/projects";

// Each case study's share image, served as /projects/<slug>/og.png.
export const dynamic = "force-static";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug) ?? projects[0];
  const isBrowser = project.coverKind !== "mywallet";
  const [fonts, cover] = await Promise.all([
    ogFonts(),
    project.coverImage ? publicImage(project.coverImage.replace(/^\//, "")) : Promise.resolve(null),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: project.palette.primary,
          color: "#fff",
          fontFamily: "Archivo",
          padding: "60px 64px",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", flex: 1, paddingRight: 40 }}>
          <div style={{ fontSize: 22, fontWeight: 600, letterSpacing: 3, opacity: 0.85 }}>
            CASE STUDY
          </div>
          <div
            style={{
              marginTop: 22,
              fontFamily: "Newsreader",
              fontSize: 58,
              lineHeight: 1.1,
              letterSpacing: -0.5,
            }}
          >
            {project.title}
          </div>
          <div style={{ marginTop: 22, fontSize: 25, lineHeight: 1.4, opacity: 0.88 }}>
            {`${project.role} · ${project.period}`}
          </div>
          <div style={{ marginTop: "auto", display: "flex", alignItems: "center", fontSize: 22 }}>
            <span style={{ fontFamily: "Newsreader", fontSize: 28, marginRight: 14 }}>ichsan.</span>
            <span style={{ opacity: 0.75 }}>{`${SITE.url.replace(/^https?:\/\//, "")}/projects`}</span>
          </div>
        </div>
        {cover && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: isBrowser ? 520 : 300,
            }}
          >
            {isBrowser ? (
              <img
                src={cover}
                alt=""
                width={520}
                height={325}
                style={{ borderRadius: 14, boxShadow: "0 24px 48px rgba(0,0,0,0.3)" }}
              />
            ) : (
              <img src={cover} alt="" width={196} height={503} />
            )}
          </div>
        )}
      </div>
    ),
    { ...SIZE, fonts }
  );
}
