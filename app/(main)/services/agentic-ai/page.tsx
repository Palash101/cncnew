import type { Metadata } from "next";
import AgenticAiPage from "@/components/services/agentic-ai";

export const metadata: Metadata = {
  title: "Agentic AI Services",
  description:
    "AI agents that take action across your business processes, with every step transparent, supervised and accountable. Built by Craft and Code on your own systems and data.",
  alternates: { canonical: "/services/agentic-ai" },
};

export default function Page() {
  return (
    <main>
      <AgenticAiPage />
    </main>
  );
}
