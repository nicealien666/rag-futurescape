import ScrollReveal from "@/components/ScrollReveal";
import Link from "next/link";

const steps = [
  {
    number: "01",
    title: "Query Ingestion",
    subtitle: "Understanding the User",
    description:
      "The pipeline begins when a user submits a query. The system preprocesses the input — expanding abbreviations, correcting typos, and optionally rewriting the query for better semantic matching using a small language model.",
    details: [
      "Query normalization and preprocessing",
      "Intent classification for routing",
      "Query expansion with synonyms and related terms",
      "Multi-query generation for complex questions",
    ],
    color: "from-accent to-purple-400",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-10 h-10">
        <path d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.076-4.076a1.594 1.594 0 011.062-.219 47.16 47.16 0 005.919-.472 2.81 2.81 0 002.707-2.707V6.75a2.81 2.81 0 00-2.707-2.707 47.17 47.17 0 00-5.919-.472H6.707A2.81 2.81 0 004 6.75v6.01z" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Embedding & Retrieval",
    subtitle: "Finding the Right Knowledge",
    description:
      "The query is transformed into a dense vector embedding using models like text-embedding-3-large. This embedding is used to search a vector database (Pinecone, Weaviate, Milvus) for the most semantically similar document chunks.",
    details: [
      "Dense vector embedding of the query",
      "Approximate nearest neighbor (ANN) search",
      "Hybrid search combining dense + sparse vectors",
      "Metadata filtering for domain constraints",
    ],
    color: "from-accent2 to-cyan-400",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-10 h-10">
        <path d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Re-ranking & Filtering",
    subtitle: "Refining Retrieved Results",
    description:
      "Retrieved chunks are re-scored using cross-encoder models (like Cohere Rerank or ColBERT) that consider the full query-document interaction. This dramatically improves precision over initial retrieval.",
    details: [
      "Cross-encoder re-ranking for precision",
      "Relevance threshold filtering",
      "Deduplication of overlapping passages",
      "Diversity-aware selection to avoid redundancy",
    ],
    color: "from-accent3 to-pink-400",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-10 h-10">
        <path d="M3 4.5h14.25M3 9h14.25M3 13.5h14.25m-14.25 0v5.25a1.5 1.5 0 001.5 1.5h3.75a1.5 1.5 0 001.5-1.5V13.5m0 0h6.75m0 0v3.75M15.75 9a3 3 0 106 0 3 3 0 00-6 0z" />
      </svg>
    ),
  },
  {
    number: "04",
    title: "Context Augmentation",
    subtitle: "Building the Prompt",
    description:
      "The top-ranked chunks are assembled into a structured context that is prepended to the user's query. Careful prompt engineering ensures the model knows to ground its response in the provided context while avoiding copy-paste outputs.",
    details: [
      "Context window optimization and truncation",
      "Instruction tuning for citation behavior",
      "Few-shot exemplars for answer format",
      "System prompt with retrieval guidelines",
    ],
    color: "from-violet-500 to-indigo-400",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-10 h-10">
        <path d="M16.5 6v.75m0 3v.75m0 3v.75m0 3V18m-9-5.25h5.25M7.5 15h5.25M7.5 18h5.25M18 3H6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 006 21h12a2.25 2.25 0 002.25-2.25V5.25A2.25 2.25 0 0018 3z" />
      </svg>
    ),
  },
  {
    number: "05",
    title: "LLM Generation",
    subtitle: "Producing the Answer",
    description:
      "The augmented prompt is fed to a large language model (GPT-4, Claude, Llama 3, etc.) which generates a response grounded in the retrieved context. The model synthesizes information across multiple sources to produce coherent, accurate answers.",
    details: [
      "Temperature and sampling for consistency",
      "Chain-of-thought reasoning over context",
      "Constrained decoding for structured outputs",
      "Streaming for real-time response delivery",
    ],
    color: "from-emerald-500 to-teal-400",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-10 h-10">
        <path d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456z" />
      </svg>
    ),
  },
  {
    number: "06",
    title: "Post-Processing & Citation",
    subtitle: "Ensuring Trust",
    description:
      "The generated response undergoes post-processing: extracting citations, verifying claims against sources, and formatting the output. Some systems add a verification step that checks whether claims are supported by the retrieved context.",
    details: [
      "Automated citation extraction and linking",
      "Claim verification against source documents",
      "Confidence scoring per statement",
      "Fallback handling for insufficient context",
    ],
    color: "from-amber-500 to-orange-400",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-10 h-10">
        <path d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
      </svg>
    ),
  },
];

export default function HowItWorksPage() {
  return (
    <div className="relative pt-32 pb-24">
      <div className="absolute inset-0 bg-grid opacity-20" />

      <div className="max-w-6xl mx-auto px-6 relative">
        <ScrollReveal>
          <div className="text-center mb-20">
            <p className="text-accent2 text-sm font-mono uppercase tracking-widest mb-4">
              The Pipeline
            </p>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              How <span className="gradient-text">RAG</span> Works
            </h1>
            <p className="text-foreground/50 max-w-2xl mx-auto text-lg">
              A step-by-step journey through the RAG pipeline &mdash; from query to
              verified, cited response.
            </p>
          </div>
        </ScrollReveal>

        <div className="relative">
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-accent via-accent2 to-accent3 opacity-20 hidden md:block" />

          {steps.map((step, i) => (
            <ScrollReveal
              key={step.number}
              delay={i * 100}
              direction={i % 2 === 0 ? "left" : "right"}
            >
              <div
                className={`flex flex-col md:flex-row items-center gap-8 mb-16 ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                <div className="flex-1">
                  <div className="glass rounded-2xl p-8 hover:bg-white/[0.06] transition-all duration-500">
                    <div className="flex items-center gap-4 mb-4">
                      <div
                        className={`w-14 h-14 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center text-white`}
                      >
                        {step.icon}
                      </div>
                      <div>
                        <span className="text-xs font-mono text-foreground/30">
                          STEP {step.number}
                        </span>
                        <h3 className="text-xl font-bold">{step.title}</h3>
                        <p className="text-sm text-foreground/40">{step.subtitle}</p>
                      </div>
                    </div>

                    <p className="text-foreground/50 text-sm leading-relaxed mb-6">
                      {step.description}
                    </p>

                    <ul className="space-y-2">
                      {step.details.map((detail) => (
                        <li
                          key={detail}
                          className="flex items-center gap-2 text-sm text-foreground/40"
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${step.color}`}
                          />
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="relative w-4 shrink-0 hidden md:block">
                  <div
                    className={`w-4 h-4 rounded-full bg-gradient-to-br ${step.color} animate-pulse-glow`}
                  />
                </div>

                <div className="flex-1 hidden md:block" />
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal>
          <div className="text-center mt-16">
            <div className="glass-strong rounded-3xl p-12 gradient-border max-w-3xl mx-auto">
              <h2 className="text-2xl font-bold mb-4">
                The Complete <span className="gradient-text">RAG Loop</span>
              </h2>
              <p className="text-foreground/50 mb-8 text-sm leading-relaxed">
                Modern RAG systems close the loop with feedback &mdash; user interactions inform retrieval strategy, chunking
                optimization, and index updates, creating a self-improving knowledge system.
              </p>
              <Link
                href="/architecture"
                className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-gradient-to-r from-accent to-accent2 text-white font-semibold hover:shadow-lg hover:shadow-accent/30 transition-all duration-300"
              >
                View Full Architecture
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                  <path d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
