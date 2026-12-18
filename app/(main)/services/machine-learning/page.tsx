import type { Metadata } from "next";
import { PageJsonLd } from "@/components/json-ld";
import { pageMetadata } from "@/lib/seo";
import MachineLearningPage from "@/components/services/machine-learning";

const PAGE = {
  title: "Machine Learning Services",
  description:
    "Production machine learning for forecasting, classification, anomaly detection and recommendations, built to adapt as your data and business change.",
  path: "/services/machine-learning",
};

export const metadata: Metadata = pageMetadata(PAGE);

export default function Page() {
  return (
    <main>
      <PageJsonLd {...PAGE} />
      <MachineLearningPage />
    </main>
  );
}
