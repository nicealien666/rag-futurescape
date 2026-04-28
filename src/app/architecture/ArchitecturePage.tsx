import ScrollReveal from "@/components/ScrollReveal";
import Link from "next/link";

const components = [
  {
    name: "Document Processing Pipeline",
    description: "Ingest, chunk, and index documents at scale. Handles PDFs, web pages, databases, APIs, and more with configurable chunking strategies.",
    tech: ["LangChain", "LlamaIndex", "Unstructured.io"],
    color: "from-accent to-purple-400",
    details: [
      "Document loaders for 100+ formats",
      "Semantic chunking with overlap windows",
      "Recursive character text splitting",
      "Markdown-aware structural chunking",
      "Metadata extraction and enrichment",
    ],
  },
  {
    name: "Embedding Service",
    description: "Transform text into high-dimensional vector representations that capture semantic meaning for similarity search.",
    tech: ["OpenAI", "Cohere", "BGE", "E5"],
    color: "from-accent2 to-cyan-400",
    details: [
      "Dense embeddings (768-3072 dimensions)",
      "Sparse embeddings (SPLADE, BM25)",
      "Multi-modal embeddings (image + text)",
      "Fine-tuned domain-specific embeddings",
      "Batch embedding for throughput",
    ],
  },
  {
    name: "Vector Database Layer",
    description: "Store and query millions of vector embeddings with sub-millisecond latency using approximate nearest neighbor algorithms.",
    tech: ["Pinecone", "Weaviate", "Milvus", "Qdrant"],
    color: "from-accent3 to-pink-400",
    details: [
      "HNSW indexing for fast ANN search",
      "Hybrid dense + sparse retrieval",
      "Metadata filtering and namespace isolation",
      "Automatic index optimization",
      "Multi-tenant architecture support",
    ],
  },
  {
    name: "Re-ranking Engine",
    description: "Refine initial retrieval results with more accurate cross-encoder models that jointly process query-document pairs.",
    tech: ["Cohere Rerank", "ColBERT", "FlashRank", "bge-reranker"],
    color: "from-violet-500 to-indigo-400",
    details: [
      "Cross-encoder scoring for precision",
      "Late interaction models (ColBERT)",
      "List-wise re-ranking with LLM judges",
      "Score calibration and normalization",
      "Cascaded retrieval-re-ranking pipeline",
    ],
  },
  {
    name: "LLM Generation Layer",
    description: "Generate grounded responses by feeding retrieved context to large language models with carefully engineered prompts.",
    tech: ["GPT-4", "Claude 3.5", "Llama 3", "Mistral"],
    color: "from-emerald-500 to-teal-400",
    details: [
      "Context window management (128K+)",
      "Instruction-tuned citation behavior",
      "Structured output (JSON, function calls)",
      "Streaming with server-sent events",
      "Multi-model routing and fallbacks",
    ],
  },
  {
    name: "Observability & Evaluation",
    description: "Monitor retrieval quality, generation accuracy, and end-to-end pipeline performance with comprehensive tracing and metrics.",
    tech: ["LangSmith", "Phoenix", "Ragas", "TruLens"],
    color: "from-amber-500 to-orange-400",
    details: [
      "Retrieval relevance scoring (MRR, NDCG)",
      "Faithfulness and answer relevance metrics",
      "Latency and throughput monitoring",
      "End-to-end trace visualization",
      "A/B testing for pipeline variants",
    ],
  },
];

const patterns = [
  {
    name: "Naive RAG",
    description: "Simple index → retrieve → generate flow. Good starting point but limited by naive chunking and single-pass retrieval.",
    complexity: "Low",
    quality: "Medium",
    icon: "◈",
  },
  {
    name: "Advanced RAG",
    description: "Pre-retrieval optimization, multi-stage retrieval, re-ranking, and query transformation. Significant quality gains over naive approach.",
    complexity: "Medium",
    quality: "High",
    icon: "◆",
  },
  {
    name: "Modular RAG",
    description: "Composable pipeline with interchangeable modules: specialized retrievers, adaptive chunking, agentic reasoning, and self-correction loops.",
    complexity: "High",
    quality: "Very High",
    icon: "⬡",
  },
  {
    name: "Graph RAG",
    description: "Leverages knowledge graphs alongside vector stores for structured, relationship-aware retrieval that captures entity connections.",
    complexity: "Very High",
    quality: "Highest",
    icon: "◉",
  },
];

export default function ArchitecturePage() {
  return (
    <div className="relative pt-32 pb-24">
      <div className="absolute inset-0 bg-dot-pattern opacity-20" />

      <div className="max-w-7xl mx-auto px-6 relative">
        <ScrollReveal>
          <div className="text-center mb-20">
            <p className="text-accent text-sm font-mono uppercase tracking-widest mb-4">
              System Design
            </p>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="gradient-text">Architecture</span> Deep Dive
            </h1>
            <p className="text-foreground/50 max-w-2xl mx-auto text-lg">
              Understanding the components, data flow, and design patterns that power production RAG systems.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div className="glass-strong rounded-3xl p-8 md:p-12 mb-20 gradient-border overflow-hidden">
            <h2 className="text-2xl font-bold mb-8 text-center">System Architecture</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {["Data Layer", "Processing Layer", "Serving Layer"].map((layer, i) => (
                <div key={layer} className="glass rounded-xl p-6">
                  <div className={`text-sm font-mono mb-4 ${i === 0 ? "text-accent" : i === 1 ? "text-accent2" : "text-accent3"}`}>
                    {layer}
                  </div>
                  <div className="space-y-3">
                    {(i === 0
                      ? ["Document Store", "Vector Database", "Knowledge Graph", "Cache Layer"]
                      : i === 1
                      ? ["Embedding Service", "Chunking Engine", "Re-ranker", "Query Router"]
                      : ["LLM Gateway", "Prompt Manager", "Response Parser", "Citation Engine"]
                    ).map((component) => (
                      <div key={component} className="flex items-center gap-2 text-sm text-foreground/50">
                        <span className={`w-2 h-2 rounded-full ${i === 0 ? "bg-accent" : i === 1 ? "bg-accent2" : "bg-accent3"}`} />
                        {component}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 flex items-center justify-center gap-4 text-sm text-foreground/30">
              <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-accent" /> Data</span>
              <span>→</span>
              <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-accent2" /> Process</span>
              <span>→</span>
              <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-accent3" /> Serve</span>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Core <span className="gradient-text">Components</span>
            </h2>
            <p className="text-foreground/40 max-w-xl mx-auto">
              Each component in the RAG architecture is independently scalable and replaceable.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-20">
          {components.map((component, i) => (
            <ScrollReveal key={component.name} delay={i * 100}>
              <div className="glass rounded-2xl p-8 hover:bg-white/[0.06] transition-all duration-500 h-full">
                <div className="flex items-center gap-4 mb-4">
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${component.color} flex items-center justify-center`}
                  >
                    <span className="text-white font-bold text-lg">{component.name[0]}</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold">{component.name}</h3>
                    <div className="flex gap-2 mt-1">
                      {component.tech.map((t) => (
                        <span key={t} className="text-xs px-2 py-0.5 rounded bg-white/5 text-foreground/40 font-mono">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <p className="text-foreground/40 text-sm mb-4 leading-relaxed">{component.description}</p>

                <ul className="space-y-1.5">
                  {component.details.map((detail) => (
                    <li key={detail} className="flex items-center gap-2 text-xs text-foreground/30">
                      <span className={`w-1 h-1 rounded-full bg-gradient-to-r ${component.color}`} />
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Design <span className="gradient-text">Patterns</span>
            </h2>
            <p className="text-foreground/40 max-w-xl mx-auto">
              RAG architectures have evolved through distinct generations of increasing sophistication.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {patterns.map((pattern, i) => (
            <ScrollReveal key={pattern.name} delay={i * 150}>
              <div className="glass rounded-2xl p-6 hover:bg-white/[0.06] transition-all duration-500 text-center h-full">
                <div className="text-4xl mb-4 gradient-text">{pattern.icon}</div>
                <h3 className="text-lg font-bold mb-2">{pattern.name}</h3>
                <p className="text-foreground/40 text-sm mb-4 leading-relaxed">{pattern.description}</p>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-foreground/30">Complexity</span>
                    <span className="text-accent2 font-mono">{pattern.complexity}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-foreground/30">Quality</span>
                    <span className="text-accent3 font-mono">{pattern.quality}</span>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal>
          <div className="glass-strong rounded-3xl p-12 text-center gradient-border max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold mb-4">
              Build Your <span className="gradient-text">RAG System</span>
            </h2>
            <p className="text-foreground/50 mb-8 text-sm">
              Ready to design your own RAG architecture? Explore real-world use cases to see how these patterns apply in practice.
            </p>
            <Link
              href="/use-cases"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-gradient-to-r from-accent to-accent2 text-white font-semibold hover:shadow-lg hover:shadow-accent/30 transition-all duration-300"
            >
              Explore Use Cases
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                <path d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
