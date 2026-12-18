import type { Metadata } from "next";
import WorkIndexPage from "@/components/our-work/work-index";

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "AI solutions and client projects by Craft and Code across Odoo ERP, web, mobile and cloud, from private chatbots to platforms handling 1M+ daily transactions.",
  alternates: { canonical: "/our-work" },
};

export default function Page() {
  return (
    <main>
      <WorkIndexPage />
    </main>
  );
}
