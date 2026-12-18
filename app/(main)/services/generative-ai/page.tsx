import type { Metadata } from "next";
import { PageJsonLd } from "@/components/json-ld";
import { pageMetadata } from "@/lib/seo";
import GenerativeAiPage from "@/components/services/generative-ai";

const PAGE = {
  title: "Generative AI Services",
  description:
    "Private chatbots, domain-tuned models and grounded answers from your own documents. Generative AI built on your data with LLaMA 3, DeepSeek and RAG.",
  path: "/services/generative-ai",
};

export const metadata: Metadata = pageMetadata(PAGE);

export default function Page() {
  return (
    <main>
      <PageJsonLd {...PAGE} />
      <GenerativeAiPage />
    </main>
  );
}
