import type { Metadata } from "next";

const host =
  (process.env.VERCEL_ENV === "production" && process.env.VERCEL_PROJECT_PRODUCTION_URL) || process.env.VERCEL_URL;

export const metadataBase = host ? new URL(`https://${host}`) : undefined;

const shareImage = {
  url: "/social-card.png",
  width: 1200,
  height: 630,
  type: "image/png",
  alt: "CarePrep’s nursing simulation headline alongside Mr. Alvarez’s sample bedside conversation and monitor.",
};

export function pageMetadata(title: string, description: string): Metadata {
  return {
    title,
    description,
    openGraph: { title, description, type: "website", siteName: "CarePrep redesign concept", images: [shareImage] },
    twitter: { card: "summary_large_image", title, description, images: [shareImage] },
  };
}
