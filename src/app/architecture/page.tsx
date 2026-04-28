import type { Metadata } from "next";
import ArchitecturePage from "./ArchitecturePage";

export const metadata: Metadata = {
  title: "Architecture | RAG Futurescape",
  description: "Deep dive into RAG system architecture: components, data flow, and design patterns.",
};

export default function Page() {
  return <ArchitecturePage />;
}
