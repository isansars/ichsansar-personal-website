import type { Metadata } from "next";
import { asset } from "@/lib/config";

// The case study's old address. A static host has no server redirects, so this page sends visitors on.
const target = asset("/projects/dango-board/");

export const metadata: Metadata = {
  title: "Dango Board",
  robots: { index: false, follow: true },
  alternates: { canonical: target },
};

export default function HeyDangoRedirect() {
  return (
    <>
      <meta httpEquiv="refresh" content={`0; url=${target}`} />
      <p style={{ padding: 48 }}>
        This case study moved to <a href={target}>Dango Board</a>.
      </p>
    </>
  );
}
