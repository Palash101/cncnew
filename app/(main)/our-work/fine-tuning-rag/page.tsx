import type { Metadata } from "next";
import FineTuningRagPage from "@/components/our-work/fine-tuning-rag";

export const metadata: Metadata = {
  title: "Fine-Tuning & RAG",
  description:
    "Open-source models like LLaMA 3 and DeepSeek fine-tuned with QLoRA/LoRA and grounded with vector search on Pinecone or Milvus, for higher precision and fewer hallucinations.",
  alternates: { canonical: "/our-work/fine-tuning-rag" },
};

export default function Page() {
  return (
    <main>
      <FineTuningRagPage />
    </main>
  );
}
