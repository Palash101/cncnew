import type { Metadata } from "next";
import { PageJsonLd } from "@/components/json-ld";
import { pageMetadata } from "@/lib/seo";
import FineTuningRagPage from "@/components/our-work/fine-tuning-rag";

const PAGE = {
  title: "Fine-Tuning & RAG",
  description:
    "LLaMA 3 and DeepSeek fine-tuned with QLoRA/LoRA and grounded with vector search on Pinecone or Milvus, for higher precision and fewer hallucinations.",
  path: "/our-work/fine-tuning-rag",
};

export const metadata: Metadata = pageMetadata(PAGE);

export default function Page() {
  return (
    <main>
      <PageJsonLd {...PAGE} />
      <FineTuningRagPage />
    </main>
  );
}
