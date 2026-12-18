import type { Metadata } from "next";
import ArtificialIntelligencePage from "@/components/services/artificial-intelligence";

export const metadata: Metadata = {
  title: "Artificial Intelligence Services",
  description:
    "Craft and Code builds AI into the processes you already run: private chatbots, fine-tuned models with RAG and real-time voice agents, deployed on your own data.",
  alternates: { canonical: "/services/artificial-intelligence" },
};

export default function Page() {
  return (
    <main>
      <ArtificialIntelligencePage />
    </main>
  );
}
