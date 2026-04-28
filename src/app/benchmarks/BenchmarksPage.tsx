import ScrollReveal from "@/components/ScrollReveal";

const retrievalBenchmarks = [
  {
    metric: "MRR@10",
    fullName: "Mean Reciprocal Rank",
    description: "Average rank of the first relevant document in retrieved results",
    scores: [
      { system: "Dense (ADA-002)", score: 0.72 },
      { system: "Dense (E5-large)", score: 0.81 },
      { system: "Hybrid (Dense+SPLADE)", score: 0.86 },
      { system: "Hybrid + Reranker", score: 0.92 },
    ],
  },
  {
    metric: "NDCG@10",
    fullName: "Normalized Discounted Cumulative Gain",
    description: "Quality of ranking considering graded relevance of all results",
    scores: [
      { system: "Dense (ADA-002)", score: 0.68 },
      { system: "Dense (E5-large)", score: 0.78 },
      { system: "Hybrid (Dense+SPLADE)", score: 0.84 },
      { system: "Hybrid + Reranker", score: 0.91 },
    ],
  },
  {
    metric: "Recall@100",
    fullName: "Recall at 100",
    description: "Percentage of relevant documents found in top 100 results",
    scores: [
      { system: "Dense (ADA-002)", score: 0.85 },
      { system: "Dense (E5-large)", score: 0.91 },
      { system: "Hybrid (Dense+SPLADE)", score: 0.95 },
      { system: "Hybrid + Reranker", score: 0.97 },
    ],
  },
];

const generationBenchmarks = [
  {
    metric: "Faithfulness",
    description: "How well generated answers are supported by retrieved context",
    scores: [
      { system: "Vanilla GPT-4", score: 0.54 },
      { system: "Naive RAG", score: 0.76 },
      { system: "Advanced RAG", score: 0.89 },
      { system: "Modular RAG + Verification", score: 0.95 },
    ],
  },
  {
    metric: "Answer Relevancy",
    description: "How relevant generated answers are to the original query",
    scores: [
      { system: "Vanilla GPT-4", score: 0.82 },
      { system: "Naive RAG", score: 0.79 },
      { system: "Advanced RAG", score: 0.88 },
      { system: "Modular RAG + Verification", score: 0.93 },
    ],
  },
  {
    metric: "Context Precision",
    description: "Signal-to-noise ratio of retrieved context",
    scores: [
      { system: "Vanilla GPT-4", score: 0.0 },
      { system: "Naive RAG", score: 0.61 },
      { system: "Advanced RAG", score: 0.78 },
      { system: "Modular RAG + Verification", score: 0.88 },
    ],
  },
];

const latencyBenchmarks = [
  { operation: "Query Embedding", p50: "12ms", p95: "28ms", p99: "45ms" },
  { operation: "Vector Search (1M docs)", p50: "8ms", p95: "15ms", p99: "32ms" },
  { operation: "Re-ranking (top 50)", p50: "85ms", p95: "140ms", p99: "210ms" },
  { operation: "LLM Generation (streaming)", p50: "TTFT 180ms", p95: "TTFT 350ms", p99: "TTFT 500ms" },
  { operation: "End-to-End RAG", p50: "290ms", p95: "540ms", p99: "790ms" },
];

const datasets = [
  { name: "MS MARCO", description: "Passage ranking benchmark with 8.8M passages and 500K+ queries", size: "8.8M passages", domain: "General Web" },
  { name: "BEIR", description: "Zero-shot evaluation across 18 diverse retrieval tasks", size: "18 tasks", domain: "Multi-domain" },
  { name: "RAGAS", description: "Reference-free RAG evaluation framework for faithfulness and relevancy", size: "6 metrics", domain: "RAG-specific" },
  { name: "TriviaQA", description: "Question answering with evidence documents", size: "95K QAs", domain: "Trivia" },
  { name: "Natural Questions", description: "Google search queries with Wikipedia answer paragraphs", size: "300K QAs", domain: "Open-domain" },
  { name: "HotpotQA", description: "Multi-hop question answering requiring reasoning across documents", size: "113K QAs", domain: "Multi-hop" },
];

function BenchmarkBar({ value, max = 1 }: { value: number; max?: number }) {
  const percentage = (value / max) * 100;
  return (
    <div className="h-2 rounded-full bg-white/5 overflow-hidden">
      <div
        className="h-full rounded-full bg-gradient-to-r from-accent to-accent2 transition-all duration-1000"
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
}

export default function BenchmarksPage() {
  return (
    <div className="relative pt-32 pb-24">
      <div className="absolute inset-0 bg-dot-pattern opacity-20" />

      <div className="max-w-7xl mx-auto px-6 relative">
        <ScrollReveal>
          <div className="text-center mb-20">
            <p className="text-amber-400 text-sm font-mono uppercase tracking-widest mb-4">
              Performance Metrics
            </p>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="gradient-text">Benchmarks</span>
            </h1>
            <p className="text-foreground/50 max-w-2xl mx-auto text-lg">
              Quantitative evaluation of RAG system performance across retrieval quality, generation accuracy, and latency.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">
              Retrieval <span className="gradient-text">Quality</span>
            </h2>
            <p className="text-foreground/40 max-w-xl mx-auto text-sm">
              How effectively the system finds relevant documents from the knowledge base.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-20">
          {retrievalBenchmarks.map((benchmark, i) => (
            <ScrollReveal key={benchmark.metric} delay={i * 150}>
              <div className="glass rounded-2xl p-6 hover:bg-white/[0.06] transition-all duration-500">
                <div className="mb-1">
                  <span className="text-2xl font-bold gradient-text">{benchmark.metric}</span>
                </div>
                <p className="text-xs text-foreground/30 mb-1">{benchmark.fullName}</p>
                <p className="text-xs text-foreground/40 mb-6">{benchmark.description}</p>

                <div className="space-y-4">
                  {benchmark.scores.map((s) => (
                    <div key={s.system}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs text-foreground/50">{s.system}</span>
                        <span className="text-xs font-mono text-foreground/60">{s.score.toFixed(2)}</span>
                      </div>
                      <BenchmarkBar value={s.score} />
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">
              Generation <span className="gradient-text">Quality</span>
            </h2>
            <p className="text-foreground/40 max-w-xl mx-auto text-sm">
              How faithfully and relevantly the LLM generates answers from retrieved context.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-20">
          {generationBenchmarks.map((benchmark, i) => (
            <ScrollReveal key={benchmark.metric} delay={i * 150}>
              <div className="glass rounded-2xl p-6 hover:bg-white/[0.06] transition-all duration-500">
                <div className="mb-1">
                  <span className="text-2xl font-bold gradient-text">{benchmark.metric}</span>
                </div>
                <p className="text-xs text-foreground/40 mb-6">{benchmark.description}</p>

                <div className="space-y-4">
                  {benchmark.scores.map((s) => (
                    <div key={s.system}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs text-foreground/50">{s.system}</span>
                        <span className="text-xs font-mono text-foreground/60">{s.score.toFixed(2)}</span>
                      </div>
                      <BenchmarkBar value={s.score} />
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">
              Latency <span className="gradient-text">Profile</span>
            </h2>
            <p className="text-foreground/40 max-w-xl mx-auto text-sm">
              End-to-end latency breakdown for a production RAG pipeline at scale.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div className="glass rounded-2xl overflow-hidden mb-20">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/5">
                    <th className="text-left p-4 text-sm font-semibold text-foreground/70">Operation</th>
                    <th className="text-right p-4 text-sm font-semibold text-foreground/70">P50</th>
                    <th className="text-right p-4 text-sm font-semibold text-foreground/70">P95</th>
                    <th className="text-right p-4 text-sm font-semibold text-foreground/70">P99</th>
                  </tr>
                </thead>
                <tbody>
                  {latencyBenchmarks.map((row, i) => (
                    <tr key={row.operation} className={i < latencyBenchmarks.length - 1 ? "border-b border-white/5" : ""}>
                      <td className="p-4 text-sm text-foreground/60 font-mono">{row.operation}</td>
                      <td className="p-4 text-sm text-right text-foreground/50 font-mono">{row.p50}</td>
                      <td className="p-4 text-sm text-right text-foreground/50 font-mono">{row.p95}</td>
                      <td className="p-4 text-sm text-right text-foreground/50 font-mono">{row.p99}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">
              Evaluation <span className="gradient-text">Datasets</span>
            </h2>
            <p className="text-foreground/40 max-w-xl mx-auto text-sm">
              Standard benchmarks used to evaluate and compare RAG system performance.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {datasets.map((dataset, i) => (
            <ScrollReveal key={dataset.name} delay={i * 100}>
              <div className="glass rounded-2xl p-6 hover:bg-white/[0.06] transition-all duration-500">
                <h3 className="text-lg font-bold mb-2">{dataset.name}</h3>
                <p className="text-foreground/40 text-sm mb-4 leading-relaxed">{dataset.description}</p>
                <div className="flex items-center gap-4 text-xs">
                  <span className="px-2 py-1 rounded bg-white/5 text-foreground/40 font-mono">
                    {dataset.size}
                  </span>
                  <span className="px-2 py-1 rounded bg-accent/10 text-accent font-mono">
                    {dataset.domain}
                  </span>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal>
          <div className="glass-strong rounded-3xl p-12 text-center gradient-border max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold mb-4">
              Key <span className="gradient-text">Takeaway</span>
            </h2>
            <p className="text-foreground/50 mb-6 text-sm leading-relaxed">
              Advanced RAG with hybrid retrieval and re-ranking achieves 92%+ MRR and 95%+ faithfulness &mdash; a
              40%+ improvement over vanilla LLMs. The latency cost? Under 300ms at P50 for the full pipeline.
            </p>
            <div className="neon-line mb-6" />
            <p className="text-foreground/30 text-xs font-mono">
              Benchmarks are illustrative composites based on published research from Meta, Google, and Microsoft (2023&ndash;2025).
            </p>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
