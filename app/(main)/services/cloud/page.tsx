import type { Metadata } from "next";
import { PageJsonLd } from "@/components/json-ld";
import { pageMetadata } from "@/lib/seo";
import CloudPage from "@/components/services/cloud";

const PAGE = {
  title: "Cloud Services",
  description:
    "Cloud migration, Docker containers, zero-downtime deployments and 24/7 monitoring on AWS, Azure or Google Cloud. Secure infrastructure that scales.",
  path: "/services/cloud",
};

export const metadata: Metadata = pageMetadata(PAGE);

export default function Page() {
  return (
    <main>
      <PageJsonLd {...PAGE} />
      <CloudPage />
    </main>
  );
}
