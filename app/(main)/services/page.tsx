import type { Metadata } from "next";
import ServicesIndexPage from "@/components/services/services-index";

export const metadata: Metadata = {
  title: "Services",
  description:
    "All Craft and Code services in one place: artificial intelligence, generative and agentic AI, machine learning, computer vision, cloud, data science, cybersecurity and IoT.",
  alternates: { canonical: "/services" },
};

export default function Page() {
  return (
    <main>
      <ServicesIndexPage />
    </main>
  );
}
