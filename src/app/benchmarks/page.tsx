import type { Metadata } from "next";
import BenchmarksPage from "./BenchmarksPage";

export const metadata: Metadata = {
  title: "Benchmarks | RAG Futurescape",
  description: "RAG system benchmarks: retrieval metrics, generation quality, and performance comparisons.",
};

export default function Page() {
  return <BenchmarksPage />;
}
