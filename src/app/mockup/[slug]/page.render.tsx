import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DeviceMockup from "@/components/DeviceMockup";
import { projects } from "@/lib/projects";

// The live device mockup on its own, for scripts/render-mockups.mjs to photograph. It only exists while that
// script runs (MOCKUP_RENDER=1); on the real site this address is a 404.
export const dynamic = "force-dynamic";
export const metadata: Metadata = { robots: { index: false, follow: false } };

export default async function MockupSource({ params }: { params: Promise<{ slug: string }> }) {
  if (process.env.MOCKUP_RENDER !== "1") notFound();
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project?.coverImage) notFound();
  return (
    <div id="mockup" style={{ display: "inline-block", padding: "40px 80px 110px 60px" }}>
      <DeviceMockup
        desktop={project.coverImage}
        phone={project.coverPhoneImage}
        phoneStatusBg={project.coverPhoneStatusBg}
        alt={project.title}
      />
    </div>
  );
}
