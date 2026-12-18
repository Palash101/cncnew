import type { Metadata } from "next";
import { PageJsonLd } from "@/components/json-ld";
import { pageMetadata } from "@/lib/seo";
import CustomLlmChatbotsPage from "@/components/our-work/custom-llm-chatbots";

const PAGE = {
  title: "Custom LLM & Chatbots",
  description:
    "Private conversational AI trained and deployed on your own data: custom ChatGPT-style chatbots with full data sovereignty and multi-turn memory.",
  path: "/our-work/custom-llm-chatbots",
};

export const metadata: Metadata = pageMetadata(PAGE);

export default function Page() {
  return (
    <main>
      <PageJsonLd {...PAGE} />
      <CustomLlmChatbotsPage />
    </main>
  );
}
