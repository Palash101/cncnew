import type { Metadata } from "next";
import CloudPage from "@/components/services/cloud";

export const metadata: Metadata = {
  title: "Cloud Services",
  description:
    "Cloud migration, Docker containers, automated zero-downtime deployments and 24/7 monitoring on AWS, Azure or Google Cloud. Secure, resilient infrastructure that scales.",
  alternates: { canonical: "/services/cloud" },
};

export default function Page() {
  return (
    <main>
      <CloudPage />
    </main>
  );
}
