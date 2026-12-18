import type { Metadata } from "next";
import CustomLlmChatbotsPage from "@/components/our-work/custom-llm-chatbots";

export const metadata: Metadata = {
  title: "Custom LLM & Chatbots",
  description:
    "Private conversational AI trained and deployed on your own data. Custom ChatGPT-style chatbots with full data sovereignty and multi-turn memory, built by Craft and Code.",
  alternates: { canonical: "/our-work/custom-llm-chatbots" },
};

export default function Page() {
  return (
    <main>
      <CustomLlmChatbotsPage />
    </main>
  );
}
