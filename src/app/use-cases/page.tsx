import type { Metadata } from "next";
import UseCasesPage from "./UseCasesPage";

export const metadata: Metadata = {
  title: "Use Cases | RAG Futurescape",
  description: "Real-world RAG applications across industries: from enterprise search to healthcare and legal.",
};

export default function Page() {
  return <UseCasesPage />;
}
