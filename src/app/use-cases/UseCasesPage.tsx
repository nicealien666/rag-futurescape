import ScrollReveal from "@/components/ScrollReveal";
import Link from "next/link";

const useCases = [
  {
    title: "Enterprise Knowledge Search",
    description:
      "Transform how employees find information across wikis, docs, Slack, and internal tools. RAG-powered search understands intent, retrieves from multiple sources, and synthesizes answers with citations.",
    metrics: { accuracy: "94%", latency: "<200ms", sources: "50+" },
    features: [
      "Unified search across siloed knowledge bases",
      "Role-based access control at retrieval level",
      "Real-time index updates as documents change",
      "Conversational follow-up queries",
    ],
    color: "from-accent to-purple-400",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
        <path d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />
      </svg>
    ),
  },
  {
    title: "Customer Support Automation",
    description:
      "AI agents that resolve support tickets by retrieving relevant help articles, past tickets, and product documentation — generating accurate, policy-compliant responses with source links.",
    metrics: { accuracy: "91%", latency: "<500ms", sources: "10+" },
    features: [
      "Automated ticket resolution with citations",
      "Escalation detection for complex issues",
      "Multi-language support from single knowledge base",
      "Sentiment-aware response calibration",
    ],
    color: "from-accent2 to-cyan-400",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
        <path d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 01-.825-.242m9.345-8.334a2.126 2.126 0 00-.476-.095 48.64 48.64 0 00-8.048 0 2.126 2.126 0 00-.476.095c-1.088.273-1.872 1.166-1.872 2.238v4.286c0 1.18.936 2.15 2.102 2.25.48.037.962.07 1.446.1l2.25 2.25v-2.25" />
      </svg>
    ),
  },
  {
    title: "Healthcare Clinical Decision Support",
    description:
      "Assist clinicians by retrieving relevant medical literature, drug interactions, and patient history — generating evidence-based recommendations with full citation to clinical sources.",
    metrics: { accuracy: "96%", latency: "<1s", sources: "100+" },
    features: [
      "Evidence-based clinical recommendations",
      "Drug interaction checking via knowledge graphs",
      "HIPAA-compliant retrieval architecture",
      "Differential diagnosis support with reasoning",
    ],
    color: "from-accent3 to-pink-400",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
        <path d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
      </svg>
    ),
  },
  {
    title: "Legal Document Analysis",
    description:
      "Analyze contracts, case law, and regulatory documents by retrieving relevant precedents and clauses. Generate summaries, risk assessments, and compliance checks with precise legal citations.",
    metrics: { accuracy: "93%", latency: "<2s", sources: "500+" },
    features: [
      "Contract clause extraction and comparison",
      "Case law retrieval with jurisdiction filtering",
      "Regulatory compliance checking",
      "Privilege detection and redaction",
    ],
    color: "from-violet-500 to-indigo-400",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
        <path d="M12 3v17.25m0 0c-1.472 0-2.882.265-4.185.744M12 20.25c1.472 0 2.882.265 4.185.744M2.625 5.25h18.75M5.25 5.25v15m13.5-15v15m-11.25-15v15m8.25-15v15" />
      </svg>
    ),
  },
  {
    title: "Financial Research Assistant",
    description:
      "Process earnings calls, SEC filings, market reports, and analyst notes. Generate investment summaries with data-backed insights and quantitative analysis from financial knowledge bases.",
    metrics: { accuracy: "89%", latency: "<3s", sources: "200+" },
    features: [
      "Multi-document synthesis across filings",
      "Temporal analysis of financial trends",
      "Quantitative data extraction and calculation",
      "Risk factor identification and scoring",
    ],
    color: "from-emerald-500 to-teal-400",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
        <path d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
      </svg>
    ),
  },
  {
    title: "Code Intelligence Platform",
    description:
      "Enhance developer productivity with code-aware RAG that retrieves relevant code snippets, documentation, and Stack Overflow answers to generate contextually accurate code suggestions and explanations.",
    metrics: { accuracy: "87%", latency: "<150ms", sources: "30+" },
    features: [
      "Repository-aware code retrieval",
      "Documentation and API reference search",
      "Bug pattern detection from similar issues",
      "Multi-language code generation with grounding",
    ],
    color: "from-amber-500 to-orange-400",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
        <path d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
      </svg>
    ),
  },
];

export default function UseCasesPage() {
  return (
    <div className="relative pt-32 pb-24">
      <div className="absolute inset-0 bg-grid opacity-20" />

      <div className="max-w-7xl mx-auto px-6 relative">
        <ScrollReveal>
          <div className="text-center mb-20">
            <p className="text-accent3 text-sm font-mono uppercase tracking-widest mb-4">
              Real-World Applications
            </p>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="gradient-text">Use Cases</span>
            </h1>
            <p className="text-foreground/50 max-w-2xl mx-auto text-lg">
              RAG is transforming industries by enabling AI systems that are grounded in
              authoritative knowledge, not just trained patterns.
            </p>
          </div>
        </ScrollReveal>

        <div className="space-y-8">
          {useCases.map((useCase, i) => (
            <ScrollReveal key={useCase.title} delay={i * 100}>
              <div className="glass rounded-2xl p-8 md:p-10 hover:bg-white/[0.06] transition-all duration-500">
                <div className="flex flex-col md:flex-row gap-8">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-4">
                      <div
                        className={`w-12 h-12 rounded-xl bg-gradient-to-br ${useCase.color} flex items-center justify-center text-white`}
                      >
                        {useCase.icon}
                      </div>
                      <h3 className="text-xl font-bold">{useCase.title}</h3>
                    </div>

                    <p className="text-foreground/50 text-sm leading-relaxed mb-6">
                      {useCase.description}
                    </p>

                    <div className="grid grid-cols-3 gap-4 mb-6">
                      {Object.entries(useCase.metrics).map(([key, value]) => (
                        <div key={key} className="glass rounded-lg p-3 text-center">
                          <div className="text-lg font-bold gradient-text">{value}</div>
                          <div className="text-xs text-foreground/30 capitalize">{key}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="md:w-72">
                    <h4 className="text-sm font-semibold text-foreground/60 mb-3">Key Features</h4>
                    <ul className="space-y-2">
                      {useCase.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2 text-sm text-foreground/40"
                        >
                          <svg viewBox="0 0 20 20" fill="currentColor" className={`w-4 h-4 shrink-0 mt-0.5 ${useCase.color.includes("accent2") ? "text-cyan-400" : useCase.color.includes("accent3") ? "text-pink-400" : "text-purple-400"}`}>
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
                          </svg>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal>
          <div className="mt-20 glass-strong rounded-3xl p-12 text-center gradient-border max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold mb-4">
              Measure Your <span className="gradient-text">RAG Performance</span>
            </h2>
            <p className="text-foreground/50 mb-8 text-sm">
              Quantify retrieval quality, generation accuracy, and end-to-end system performance with standardized benchmarks.
            </p>
            <Link
              href="/benchmarks"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-gradient-to-r from-accent to-accent2 text-white font-semibold hover:shadow-lg hover:shadow-accent/30 transition-all duration-300"
            >
              View Benchmarks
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
