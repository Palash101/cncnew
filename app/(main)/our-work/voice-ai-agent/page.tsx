import type { Metadata } from "next";
import { PageJsonLd } from "@/components/json-ld";
import { pageMetadata } from "@/lib/seo";
import VoiceAiAgentPage from "@/components/our-work/voice-ai-agent";

const PAGE = {
  title: "Voice AI Agent",
  description:
    "Real-time voice changing, pitch modulation and low-latency audio translation for live video calls, with an audio stream under 120 ms. Built by Craft and Code.",
  path: "/our-work/voice-ai-agent",
};

export const metadata: Metadata = pageMetadata(PAGE);

export default function Page() {
  return (
    <main>
      <PageJsonLd {...PAGE} />
      <VoiceAiAgentPage />
    </main>
  );
}
