import type { Metadata } from "next";
import CybersecurityPage from "@/components/services/cybersecurity";

export const metadata: Metadata = {
  title: "Cybersecurity Services",
  description:
    "Security built in from the first architectural decision: security audits, access control, secure cloud infrastructure, regular updates and 24/7 monitoring for your applications, data and AI.",
  alternates: { canonical: "/services/cybersecurity" },
};

export default function Page() {
  return (
    <main>
      <CybersecurityPage />
    </main>
  );
}
