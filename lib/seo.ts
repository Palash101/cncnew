import type { Metadata } from "next";

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.craftandcode.in";
export const SITE_NAME = "Craft and Code";

/** Shared preview image, drawn by app/og/route.tsx (1200 x 630) */
export function ogImage(title: string, eyebrow?: string) {
  const params = new URLSearchParams({ title });
  if (eyebrow) params.set("eyebrow", eyebrow);
  return { url: `/og?${params.toString()}`, width: 1200, height: 630, alt: title };
}

/**
 * Metadata for one page: title, description, canonical, and its own Open Graph and
 * Twitter preview. Next.js replaces (not merges) the root layout's openGraph when a page
 * sets one, so every page must pass the full set or it shares the home page's preview.
 */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const eyebrow = path.startsWith("/services/")
    ? "Services"
    : path.startsWith("/our-work/")
      ? "Our Work"
      : undefined;
  const fullTitle = `${title} | ${SITE_NAME}`;
  const image = ogImage(title, eyebrow);

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "en_US",
      url: path,
      title: fullTitle,
      description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image.url],
    },
  };
}
