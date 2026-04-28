import Link from "next/link";
import HeroSection from "@/components/HeroSection";
import ScrollReveal from "@/components/ScrollReveal";

const features = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
        <path d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
      </svg>
    ),
    title: "Intelligent Retrieval",
    description:
      "RAG systems first search through vast knowledge bases to find the most relevant documents, passages, or data points before generating any response.",
    color: "from-accent to-purple-400",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
        <path d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456z" />
      </svg>
    ),
    title: "Grounded Generation",
    description:
      "Unlike pure generative models, RAG anchors its outputs to retrieved evidence, dramatically reducing hallucinations and improving factual accuracy.",
    color: "from-accent2 to-cyan-400",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
        <path d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
    title: "Real-Time Knowledge",
    description:
      "RAG systems can access up-to-date information from dynamic knowledge bases, ensuring responses reflect the latest data without retraining.",
    color: "from-accent3 to-pink-400",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
        <path d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5a17.92 17.92 0 01-8.716-2.247m0 0A9 9 0 013 12c0-1.47.352-2.858.976-4.082" />
      </svg>
    ),
    title: "Scalable Architecture",
    description:
      "From lightweight personal assistants to enterprise-grade systems serving millions, RAG architectures scale horizontally across retrieval and generation layers.",
    color: "from-violet-500 to-indigo-400",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
        <path d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-152l-.003.003z" />
      </svg>
    ),
    title: "Trustworthy Outputs",
    description:
      "Every generated response can be traced back to source documents, enabling citation, verification, and auditability for high-stakes applications.",
    color: "from-emerald-500 to-teal-400",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
        <path d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
      </svg>
    ),
    title: "Data Privacy",
    description:
      "RAG keeps sensitive data within your infrastructure. Knowledge bases stay on-premises while the LLM only sees retrieved excerpts, not the full corpus.",
    color: "from-amber-500 to-orange-400",
  },
];

const stats = [
  { value: "97%", label: "Hallucination Reduction", sub: "vs. vanilla LLMs" },
  { value: "10x", label: "Faster Knowledge Updates", sub: "vs. model retraining" },
  { value: "50%", label: "Cost Reduction", sub: "vs. fine-tuning approach" },
  { value: "3.2B", label: "Parameters Retrieved", sub: "per second at scale" },
];

export default function Home() {
  return (
    <>
      <HeroSection />

      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="text-center mb-20">
              <p className="text-accent2 text-sm font-mono uppercase tracking-widest mb-4">
                Core Capabilities
              </p>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Why <span className="gradient-text">RAG</span> Matters
              </h2>
              <p className="text-foreground/50 max-w-2xl mx-auto text-lg">
                Retrieval-Augmented Generation represents a paradigm shift in AI &mdash; combining the creativity of
                language models with the precision of information retrieval.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <ScrollReveal key={feature.title} delay={i * 100}>
                <div className="group glass rounded-2xl p-8 hover:bg-white/[0.06] transition-all duration-500 hover:-translate-y-1">
                  <div
                    className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300`}
                  >
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-foreground/90">
                    {feature.title}
                  </h3>
                  <p className="text-foreground/40 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-24">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="glass-strong rounded-3xl p-12 md:p-16 gradient-border">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {stats.map((stat, i) => (
                  <ScrollReveal key={stat.label} delay={i * 150}>
                    <div className="text-center">
                      <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">
                        {stat.value}
                      </div>
                      <div className="text-foreground/70 text-sm font-medium">{stat.label}</div>
                      <div className="text-foreground/30 text-xs mt-1">{stat.sub}</div>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="relative py-24">
        <div className="absolute inset-0 bg-dot-pattern opacity-20" />
        <div className="max-w-7xl mx-auto px-6 relative">
          <ScrollReveal>
            <div className="text-center mb-16">
              <p className="text-accent3 text-sm font-mono uppercase tracking-widest mb-4">
                The RAG Pipeline
              </p>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                From <span className="gradient-text">Query</span> to <span className="gradient-text">Answer</span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-0">
            {[
              { label: "User Query", icon: "Q", color: "from-accent to-purple-400" },
              { label: "Retrieval", icon: "R", color: "from-accent2 to-cyan-400" },
              { label: "Augmentation", icon: "A", color: "from-accent3 to-pink-400" },
              { label: "Generation", icon: "G", color: "from-violet-500 to-indigo-400" },
            ].map((step, i) => (
              <ScrollReveal key={step.label} delay={i * 200}>
                <div className="flex items-center gap-4">
                  <div className="glass rounded-2xl p-6 text-center min-w-[160px] hover:bg-white/[0.06] transition-all duration-300">
                    <div
                      className={`w-12 h-12 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center text-white font-bold text-lg mx-auto mb-3 animate-float`}
                      style={{ animationDelay: `${i * 0.5}s` }}
                    >
                      {step.icon}
                    </div>
                    <p className="text-sm font-medium text-foreground/70">{step.label}</p>
                  </div>
                  {i < 3 && (
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className="w-6 h-6 text-accent2/50 hidden md:block"
                    >
                      <path d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                    </svg>
                  )}
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={400}>
            <div className="text-center mt-12">
              <Link
                href="/how-it-works"
                className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-gradient-to-r from-accent to-accent2 text-white font-semibold hover:shadow-lg hover:shadow-accent/30 transition-all duration-300"
              >
                Deep Dive into RAG
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                  <path d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="relative py-32">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="text-center mb-16">
              <p className="text-violet-400 text-sm font-mono uppercase tracking-widest mb-4">
                RAG vs Traditional LLMs
              </p>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                A <span className="gradient-text">Smarter</span> Approach
              </h2>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <div className="glass rounded-2xl p-8 border-l-4 border-red-500/50">
                <h3 className="text-xl font-bold mb-6 text-red-400/80">Traditional LLM</h3>
                <ul className="space-y-4">
                  {[
                    "Static knowledge frozen at training time",
                    "Prone to hallucination without grounding",
                    "Expensive retraining for new information",
                    "No source attribution or citation",
                    "Black-box reasoning process",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-foreground/50">
                      <svg viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 text-red-500/50 shrink-0 mt-0.5">
                        <path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="glass rounded-2xl p-8 border-l-4 border-accent2/50">
                <h3 className="text-xl font-bold mb-6 text-accent2/80">RAG-Powered LLM</h3>
                <ul className="space-y-4">
                  {[
                    "Dynamic, up-to-date knowledge from any source",
                    "Responses grounded in retrieved evidence",
                    "Update knowledge base without retraining",
                    "Full source citations and traceability",
                    "Transparent retrieval-augmented reasoning",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-foreground/70">
                      <svg viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 text-accent2 shrink-0 mt-0.5">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="relative py-24">
        <div className="max-w-4xl mx-auto px-6">
          <ScrollReveal>
            <div className="glass-strong rounded-3xl p-12 text-center gradient-border">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Ready to Build with <span className="gradient-text">RAG</span>?
              </h2>
              <p className="text-foreground/50 mb-8 max-w-lg mx-auto">
                Explore the architecture, understand the pipeline, and discover how RAG is transforming AI applications across industries.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="/architecture"
                  className="px-8 py-3 rounded-full bg-gradient-to-r from-accent to-accent2 text-white font-semibold hover:shadow-lg hover:shadow-accent/30 transition-all duration-300"
                >
                  View Architecture
                </Link>
                <Link
                  href="/use-cases"
                  className="px-8 py-3 rounded-full glass text-foreground/70 font-semibold hover:text-white hover:bg-white/[0.08] transition-all duration-300"
                >
                  Explore Use Cases
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
