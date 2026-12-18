import type { Metadata } from "next";
import VoiceAiAgentPage from "@/components/our-work/voice-ai-agent";

export const metadata: Metadata = {
  title: "Voice AI Agent",
  description:
    "Real-time voice changing, pitch modulation and low-latency audio translation for live video calls, with an audio stream under 120 ms. Built by Craft and Code.",
  alternates: { canonical: "/our-work/voice-ai-agent" },
};

export default function Page() {
  return (
    <main>
      <VoiceAiAgentPage />
    </main>
  );
}
