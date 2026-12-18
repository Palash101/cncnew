import type { Metadata } from "next";
import GenerativeAiPage from "@/components/services/generative-ai";

export const metadata: Metadata = {
  title: "Generative AI Services",
  description:
    "Private chatbots, domain-tuned models and grounded answers from your own documents. Craft and Code builds generative AI on your data, with LLaMA 3, DeepSeek and RAG.",
  alternates: { canonical: "/services/generative-ai" },
};

export default function Page() {
  return (
    <main>
      <GenerativeAiPage />
    </main>
  );
}
