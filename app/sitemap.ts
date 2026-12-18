import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

// Date the content last changed. Update it when you edit pages, so search engines
// only re-crawl when something is actually new (new Date() would change on every request).
const UPDATED = new Date("2026-12-18");

const SERVICES = [
  "artificial-intelligence",
  "generative-ai",
  "agentic-ai",
  "machine-learning",
  "computer-vision",
  "cloud",
  "data-science-analytics",
  "cybersecurity",
  "iot",
];

const WORK = [
  "custom-llm-chatbots",
  "fine-tuning-rag",
  "voice-ai-agent",
  "enterprise-erp-crm-suite",
  "fintech-trading-platform",
  "smart-logistics-fleet-tracker",
  "ai-healthcare-diagnostics-portal",
  "omnichannel-ecommerce-platform",
  "supply-chain-order-management",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (
    path: string,
    priority: number,
    changeFrequency: "weekly" | "monthly" = "monthly",
  ) => ({ url: `${SITE_URL}${path}`, lastModified: UPDATED, changeFrequency, priority });

  return [
    page("", 1.0, "weekly"),
    page("/services", 0.9),
    ...SERVICES.map((slug) => page(`/services/${slug}`, 0.9)),
    page("/our-work", 0.9),
    ...WORK.map((slug) => page(`/our-work/${slug}`, 0.8)),
    page("/technology", 0.8),
    page("/about", 0.8),
    page("/contact", 0.8),
  ];
}
