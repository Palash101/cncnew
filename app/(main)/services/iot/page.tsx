import type { Metadata } from "next";
import IotPage from "@/components/services/iot";

export const metadata: Metadata = {
  title: "IoT Services",
  description:
    "Connected devices with data you can use: EV charging networks, smart battery management, fleet tracking and plant monitoring, from the device to the cloud to the app.",
  alternates: { canonical: "/services/iot" },
};

export default function Page() {
  return (
    <main>
      <IotPage />
    </main>
  );
}
