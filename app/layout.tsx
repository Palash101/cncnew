import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Geist_Mono } from "next/font/google";
import JsonLd from "@/components/json-ld";
import { ogImage, SITE_NAME, SITE_URL } from "@/lib/seo";
import SmoothScroll from "@/components/smooth-scroll";
import ThemePreview from "@/components/theme-preview/theme-preview"; // TEMPORARY: colour testing
import ThemeScript from "@/components/theme-preview/theme-script"; // TEMPORARY: colour testing
import "./globals.css";
import "@/components/theme-preview/theme-preview.css"; // TEMPORARY: colour testing

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const HOME_TITLE = "Craft and Code | AI, ERP, Web and Cloud Software Development";
const HOME_DESCRIPTION =
  "We design and build AI, Odoo and ERPNext, web, mobile and cloud software that helps ambitious brands grow, backed by more than 12 years of engineering.";
const HOME_IMAGE = ogImage("Software that helps ambitious brands grow");

// Pages override title, description, canonical, openGraph and twitter through pageMetadata()
// in lib/seo.ts; these values are the home page's own (and the fallback for the 404 page).
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: HOME_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: HOME_DESCRIPTION,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_US",
    url: "/",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: [HOME_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: [HOME_IMAGE.url],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning // TEMPORARY: colour testing sets attributes before hydration
      className={`${plusJakartaSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      {/* Browser extensions (Grammarly and others) add attributes to <body> before React loads */}
      <body suppressHydrationWarning className="min-h-full flex flex-col font-sans">
        <ThemeScript /> {/* TEMPORARY: colour testing */}
        <JsonLd />
        <SmoothScroll>{children}</SmoothScroll>
        <ThemePreview /> {/* TEMPORARY: colour testing */}
      </body>
    </html>
  );
}
