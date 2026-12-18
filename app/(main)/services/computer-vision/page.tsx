import type { Metadata } from "next";
import ComputerVisionPage from "@/components/services/computer-vision";

export const metadata: Metadata = {
  title: "Computer Vision Services",
  description:
    "Computer vision for automated inspection, detection and counting, reading text and image analysis, built for real operational settings where work has to be fast and accurate.",
  alternates: { canonical: "/services/computer-vision" },
};

export default function Page() {
  return (
    <main>
      <ComputerVisionPage />
    </main>
  );
}
