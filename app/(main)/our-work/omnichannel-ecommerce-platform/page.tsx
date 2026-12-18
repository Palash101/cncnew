import type { Metadata } from "next";
import { PageJsonLd } from "@/components/json-ld";
import { pageMetadata } from "@/lib/seo";
import OmnichannelEcommercePlatformPage from "@/components/our-work/omnichannel-ecommerce-platform";

const PAGE = {
  title: "Omnichannel E-Commerce Platform",
  description:
    "A headless Next.js and GraphQL storefront with inventory management, custom payment gateways and multi-language checkout, for a 3x checkout conversion rate.",
  path: "/our-work/omnichannel-ecommerce-platform",
};

export const metadata: Metadata = pageMetadata(PAGE);

export default function Page() {
  return (
    <main>
      <PageJsonLd {...PAGE} />
      <OmnichannelEcommercePlatformPage />
    </main>
  );
}
