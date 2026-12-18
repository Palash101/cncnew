import type { Metadata } from "next";
import { PageJsonLd } from "@/components/json-ld";
import { pageMetadata } from "@/lib/seo";
import ServicesIndexPage from "@/components/services/services-index";

const PAGE = {
  title: "Services",
  description:
    "All Craft and Code services in one place: AI, generative and agentic AI, machine learning, computer vision, cloud, data science, cybersecurity and IoT.",
  path: "/services",
};

export const metadata: Metadata = pageMetadata(PAGE);

export default function Page() {
  return (
    <main>
      <PageJsonLd {...PAGE} />
      <ServicesIndexPage />
    </main>
  );
}
