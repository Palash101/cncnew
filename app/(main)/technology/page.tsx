import type { Metadata } from "next";
import { PageJsonLd } from "@/components/json-ld";
import { pageMetadata } from "@/lib/seo";
import TechnologyPage from "@/components/technology/technology-page";

const PAGE = {
  title: "Technology",
  description:
    "Every technology Craft and Code works with, on one page: frontend, mobile, backend and cloud & DevOps, from React and Flutter to Python, Odoo, AWS and Docker.",
  path: "/technology",
};

export const metadata: Metadata = pageMetadata(PAGE);

export default function Page() {
  return (
    <main>
      <PageJsonLd {...PAGE} />
      <TechnologyPage />
    </main>
  );
}
