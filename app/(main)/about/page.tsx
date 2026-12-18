import type { Metadata } from "next";
import { PageJsonLd } from "@/components/json-ld";
import { pageMetadata } from "@/lib/seo";
import AboutSection from "@/components/about-section";

const PAGE = {
  title: "About Us",
  description:
    "Craft and Code is a digital engineering firm with more than 12 years of experience building AI, ERP, web, mobile and cloud software for organizations worldwide.",
  path: "/about",
};

export const metadata: Metadata = pageMetadata(PAGE);

export default function AboutPage() {
  return (
    <main>
      <PageJsonLd {...PAGE} />
      <AboutSection />
    </main>
  );
}
