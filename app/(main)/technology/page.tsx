import type { Metadata } from "next";
import TechnologyPage from "@/components/technology/technology-page";

export const metadata: Metadata = {
  title: "Technology",
  description:
    "Every technology Craft and Code works with, on one page: frontend, mobile, backend and cloud & DevOps, from React and Flutter to Python, Odoo, AWS and Docker.",
  alternates: { canonical: "/technology" },
};

export default function Page() {
  return (
    <main>
      <TechnologyPage />
    </main>
  );
}
