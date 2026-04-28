"use client";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-accent/20 blur-[120px] animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-accent2/15 blur-[100px] animate-float-delayed" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-accent3/10 blur-[80px] animate-float-slow" />
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background to-transparent z-10" />

      <div className="relative z-20 max-w-5xl mx-auto px-6 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-foreground/60 mb-8 animate-slide-up">
          <span className="w-2 h-2 rounded-full bg-accent2 animate-pulse" />
          Next-Generation AI Architecture
        </div>

        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[0.95] tracking-tight mb-8 animate-slide-up stagger-1">
          <span className="gradient-text">Retrieval</span>
          <br />
          <span className="text-foreground/90">Augmented</span>
          <br />
          <span className="gradient-text">Generation</span>
        </h1>

        <p className="text-lg md:text-xl text-foreground/50 max-w-2xl mx-auto mb-12 leading-relaxed animate-slide-up stagger-2">
          Where knowledge retrieval converges with neural generation.
          Build AI systems that are grounded, accurate, and endlessly knowledgeable.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up stagger-3">
          <a
            href="/how-it-works"
            className="px-8 py-4 rounded-full bg-gradient-to-r from-accent to-accent2 text-white font-semibold text-lg hover:shadow-xl hover:shadow-accent/30 transition-all duration-300 hover:-translate-y-0.5"
          >
            Explore the Pipeline
          </a>
          <a
            href="/architecture"
            className="px-8 py-4 rounded-full glass text-foreground/70 font-semibold text-lg hover:text-white hover:bg-white/[0.08] transition-all duration-300"
          >
            View Architecture
          </a>
        </div>

        <div className="mt-24 animate-slide-up stagger-4">
          <div className="glass rounded-2xl p-6 max-w-3xl mx-auto">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-red-500/60" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
              <div className="w-3 h-3 rounded-full bg-green-500/60" />
              <span className="ml-3 text-xs text-foreground/30 font-mono">rag_pipeline.py</span>
            </div>
            <pre className="text-left text-sm font-mono text-foreground/50 overflow-x-auto">
              <code>{`from rag import RetrievalAugmentedGenerator

rag = RetrievalAugmentedGenerator(
    retriever=VectorStoreRetriever(
        embedding_model="text-embedding-3-large",
        vector_db="pinecone",
        top_k=5
    ),
    generator=LanguageModel("gpt-4"),
    reranker=CohereReranker(),
    chunk_strategy=SemanticChunking()
)

response = rag.query("Explain quantum entanglement")
# → Grounded, cited, hallucination-free answer`}</code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
