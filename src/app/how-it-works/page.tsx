import type { Metadata } from "next";
import HowItWorksPage from "./HowItWorksPage";

export const metadata: Metadata = {
  title: "How It Works | RAG Futurescape",
  description: "Understand the RAG pipeline: from query ingestion through retrieval, augmentation, and generation.",
};

export default function Page() {
  return <HowItWorksPage />;
}
