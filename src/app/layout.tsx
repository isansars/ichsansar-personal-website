import type { Metadata } from "next";
import { Newsreader, Archivo, IBM_Plex_Mono, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { SITE } from "@/lib/config";
import ScrollAnimator from "@/components/ScrollAnimator";
import CustomCursor from "@/components/CustomCursor";
import { Analytics } from "@vercel/analytics/next";

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
});

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-archivo",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${SITE.name} — Product Manager & Founder`,
  description:
    "A story told in products, from Depok to Jakarta. Product manager, founder, lifelong hustler — 3+ years shipping platform, supply and trust & safety products at GoTo, Mekari and Mamikos, plus a fashion brand of my own.",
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
