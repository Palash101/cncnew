import type { Metadata } from "next";
import { PageJsonLd } from "@/components/json-ld";
import { pageMetadata } from "@/lib/seo";
import ContactSection from "@/components/contact-section";

const PAGE = {
  title: "Contact",
  description:
    "Tell Craft and Code about your project. Share your requirements and our lead technical architects will get back to you within 24 hours.",
  path: "/contact",
};

export const metadata: Metadata = pageMetadata(PAGE);

export default function ContactPage() {
  return (
    <main>
      <PageJsonLd {...PAGE} />
      <ContactSection />
    </main>
  );
}
