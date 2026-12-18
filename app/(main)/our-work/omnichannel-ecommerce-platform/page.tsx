import type { Metadata } from "next";
import OmnichannelEcommercePlatformPage from "@/components/our-work/omnichannel-ecommerce-platform";

export const metadata: Metadata = {
  title: "Omnichannel E-Commerce Platform",
  description:
    "A headless e-commerce storefront with inventory management, custom payment gateways and localized multi-language checkout, built with Next.js and GraphQL for a 3x checkout conversion rate.",
  alternates: { canonical: "/our-work/omnichannel-ecommerce-platform" },
};

export default function Page() {
  return (
    <main>
      <OmnichannelEcommercePlatformPage />
    </main>
  );
}
