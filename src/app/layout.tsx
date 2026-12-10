import type { Metadata } from "next";
import { Newsreader, Archivo, IBM_Plex_Mono, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { SITE } from "@/lib/config";
import ScrollAnimator from "@/components/ScrollAnimator";
import CustomCursor from "@/components/CustomCursor";
import { Analytics } from "@vercel/analytics/next";

const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
});

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
});

// Mono labels and the Aksene display face are small or below the fold: don't
// let their files compete with the first screen's images for bandwidth.
const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
  preload: false,
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
  preload: false,
});

const description =
  "A story told in products, from Depok to Jakarta. Product Manager for payments at Artajasa and founder of Hey Dango, with 4+ years shipping products at GoTo, Mekari, Mamikos and Paragon, plus a fashion brand of my own.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: `${SITE.name} — Product Manager & Founder`,
  description,
  openGraph: {
    type: "website",
    siteName: SITE.name,
    title: `${SITE.name} — Product Manager & Founder`,
    description,
    url: "/",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${newsreader.variable} ${archivo.variable} ${plexMono.variable} ${cormorant.variable}`}
    >
      <body>
        <CustomCursor />
        <ScrollAnimator />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
