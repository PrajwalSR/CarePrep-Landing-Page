import "@fontsource-variable/inter/opsz.css";
import "lenis/dist/lenis.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ConceptTag } from "@/components/layout/ConceptTag";
import { Footer } from "@/components/layout/Footer";
import { Nav } from "@/components/layout/Nav";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { metadataBase, pageMetadata } from "@/lib/metadata";
import "./globals.css";

export const metadata: Metadata = {
  ...pageMetadata(
    "CarePrep | AI patient simulation for nursing students (concept)",
    "Talk with a simulated patient, chart your findings, and get feedback on your decisions before your first clinical shift.",
  ),
  metadataBase,
  robots: { index: false, follow: false },
  icons: { icon: { url: "/brand/careprep-34-mark.svg", type: "image/svg+xml" } },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <Nav />
        {children}
        <Footer />
        <ConceptTag />
        <SmoothScroll />
      </body>
    </html>
  );
}
