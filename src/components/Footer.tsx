import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative mt-32 border-t border-white/5">
      <div className="absolute inset-0 bg-gradient-to-t from-accent/5 to-transparent pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="relative w-10 h-10">
                <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-accent to-accent2" />
                <div className="absolute inset-0 flex items-center justify-center text-white font-bold text-sm">
                  RAG
                </div>
              </div>
              <span className="text-xl font-bold gradient-text">RAG Futurescape</span>
            </div>
            <p className="text-foreground/40 text-sm leading-relaxed max-w-md">
              Exploring the frontier of Retrieval-Augmented Generation &mdash; where knowledge retrieval meets neural generation to create AI systems that are grounded, accurate, and endlessly knowledgeable.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-foreground/80 mb-4">Explore</h4>
            <ul className="space-y-2">
              {[
                { href: "/how-it-works", label: "How It Works" },
                { href: "/architecture", label: "Architecture" },
                { href: "/use-cases", label: "Use Cases" },
                { href: "/benchmarks", label: "Benchmarks" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-foreground/40 hover:text-accent2 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-foreground/80 mb-4">Key Concepts</h4>
            <ul className="space-y-2">
              {["Vector Databases", "Embedding Models", "Semantic Search", "Chunking Strategies", "Re-ranking", "Hallucination Reduction"].map(
                (concept) => (
                  <li key={concept}>
                    <span className="text-sm text-foreground/40">{concept}</span>
                  </li>
                )
              )}
            </ul>
          </div>
        </div>

        <div className="neon-line mb-8" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-foreground/30 text-xs">
          <p>&copy; {new Date().getFullYear()} RAG Futurescape. Built for the future of AI.</p>
          <div className="flex items-center gap-6">
            <span>Next.js</span>
            <span>Tailwind CSS</span>
            <span>Vercel</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
