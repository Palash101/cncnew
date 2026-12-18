import type { Metadata } from "next";
import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import NotFoundSection from "@/components/not-found-section";
import QuoteModal from "@/components/quote-modal";
import { QuoteModalProvider } from "@/context/quote-modal-context";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The page you are looking for does not exist.",
  robots: { index: false },
};

// Handles every unknown URL. It renders inside the root layout only, so it brings the
// same header, footer and quote popup that app/(main)/layout.tsx gives the other pages.
export default function NotFound() {
  return (
    <QuoteModalProvider>
      <Navbar />
      <main>
        <NotFoundSection />
      </main>
      <Footer />
      <QuoteModal />
    </QuoteModalProvider>
  );
}
