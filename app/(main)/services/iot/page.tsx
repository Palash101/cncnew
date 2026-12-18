import type { Metadata } from "next";
import { PageJsonLd } from "@/components/json-ld";
import { pageMetadata } from "@/lib/seo";
import IotPage from "@/components/services/iot";

const PAGE = {
  title: "IoT Services",
  description:
    "Connected devices with data you can use: EV charging networks, smart battery management, fleet tracking and plant monitoring, from device to cloud to app.",
  path: "/services/iot",
};

export const metadata: Metadata = pageMetadata(PAGE);

export default function Page() {
  return (
    <main>
      <PageJsonLd {...PAGE} />
      <IotPage />
    </main>
  );
}
