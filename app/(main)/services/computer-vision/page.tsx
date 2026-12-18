import type { Metadata } from "next";
import { PageJsonLd } from "@/components/json-ld";
import { pageMetadata } from "@/lib/seo";
import ComputerVisionPage from "@/components/services/computer-vision";

const PAGE = {
  title: "Computer Vision Services",
  description:
    "Computer vision for automated inspection, detection, counting, text reading and image analysis, built for real operations that must be fast and accurate.",
  path: "/services/computer-vision",
};

export const metadata: Metadata = pageMetadata(PAGE);

export default function Page() {
  return (
    <main>
      <PageJsonLd {...PAGE} />
      <ComputerVisionPage />
    </main>
  );
}
