import type { Metadata } from "next";
import MachineLearningPage from "@/components/services/machine-learning";

export const metadata: Metadata = {
  title: "Machine Learning Services",
  description:
    "Production machine learning models for forecasting, classification, anomaly detection and recommendations, built to adapt as your data and business conditions change.",
  alternates: { canonical: "/services/machine-learning" },
};

export default function Page() {
  return (
    <main>
      <MachineLearningPage />
    </main>
  );
}
