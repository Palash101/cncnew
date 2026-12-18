import type { Metadata } from "next";
import { PageJsonLd } from "@/components/json-ld";
import { pageMetadata } from "@/lib/seo";
import ArtificialIntelligencePage from "@/components/services/artificial-intelligence";

const PAGE = {
  title: "Artificial Intelligence Services",
  description:
    "Craft and Code builds AI into the processes you already run: private chatbots, fine-tuned models with RAG and real-time voice agents on your own data.",
  path: "/services/artificial-intelligence",
};

export const metadata: Metadata = pageMetadata(PAGE);

export default function Page() {
  return (
    <main>
      <PageJsonLd {...PAGE} />
      <ArtificialIntelligencePage />
    </main>
  );
}
