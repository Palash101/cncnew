import type { Metadata } from "next";
import { PageJsonLd } from "@/components/json-ld";
import { pageMetadata } from "@/lib/seo";
import WorkIndexPage from "@/components/our-work/work-index";

const PAGE = {
  title: "Our Work",
  description:
    "AI solutions and client projects by Craft and Code across Odoo ERP, web, mobile and cloud, from private chatbots to platforms handling 1M+ daily transactions.",
  path: "/our-work",
};

export const metadata: Metadata = pageMetadata(PAGE);

export default function Page() {
  return (
    <main>
      <PageJsonLd {...PAGE} />
      <WorkIndexPage />
    </main>
  );
}
