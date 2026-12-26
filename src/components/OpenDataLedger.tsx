import { motion } from "motion/react";
import { Database, Globe, ShieldCheck } from "lucide-react";

const CORPORA = [
  {
    name: "The Common Pile v0.1",
    org: "EleutherAI & Partners",
    badge: "OPEN DEF 2.1 · 8 TB",
    icon: Database,
    description:
      "Public-domain and explicitly open-licensed text across 30 diverse domains—academic papers, code, government/legal records, encyclopedias, and educational resources.",
    meta: "Vetted for open reuse & modification",
  },
  {
    name: "Common Corpus",
    org: "PleIAs",
    badge: "2.2T–2.5T+ TOKENS",
    icon: Globe,
    description:
      "Multilingual pretraining corpus built strictly from public-domain sources (1.1T+ tokens) and permissive licenses (CC-BY, CC0, MIT, Apache 2.0, BSD), PII-scrubbed and filtered.",
    meta: "Berne-checked · Toxicity-filtered",
  },
  {
    name: "AIKosh",
    org: "IndiaAI Mission · MeitY",
    badge: "SOVEREIGN INDIA · INDIC",
    icon: ShieldCheck,
    description:
      "India's national platform for AI-ready public datasets—covering governance, law, agriculture, healthcare, and multilingual Indic speech and text corpora alongside Bhashini.",
    meta: "aikosh.indiaai.gov.in",
  },
];

export function OpenDataLedger() {
  return (
    <section
      id="data"
      aria-labelledby="data-title"
      className="relative scroll-mt-[80px] border-t border-white/8 bg-[#030509] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end sm:mb-14">
          <div className="max-w-2xl">
            <span className="font-mono text-[11px] font-medium tracking-[0.09em] text-status-verified uppercase">
              03 · Audited Data Provenance
            </span>
            <h2
              id="data-title"
              className="mt-3 font-display text-[clamp(2rem,4vw,3.35rem)] leading-[1.1] font-extrabold tracking-[-0.03em] text-ink-primary"
            >
              Only Data We Can Stand Behind.
            </h2>
            <p className="mt-4 text-base leading-[1.65] text-ink-muted sm:text-lg">
              Zero pirated scrapes. Zero distillation from closed APIs. Every dataset entering
              Nilavu&apos;s pipeline is audited for license clarity and transparently attributed.
            </p>
          </div>
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-status-verified/30 bg-status-verified/10 px-4 py-1.5 font-mono text-[11px] font-medium tracking-[0.06em] text-status-verified uppercase">
            <ShieldCheck className="h-3.5 w-3.5" />
            100% Attribution Pledge
          </span>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {CORPORA.map((corpus, idx) => {
            const Icon = corpus.icon;
            return (
              <motion.article
                key={corpus.name}
                initial={{ y: 18 }}
                whileInView={{ y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.42, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="nilavu-card group flex flex-col rounded-3xl p-6 transition-colors duration-200 hover:border-lunar/35 sm:p-7"
              >
                <div className="mb-6 flex items-start justify-between gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/12 bg-surface/80 text-lunar-bright">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full border border-status-verified/25 bg-status-verified/8 px-2.5 py-1 font-mono text-[10px] font-medium tracking-[0.05em] text-status-verified tabular-nums">
                    {corpus.badge}
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-ink-primary">{corpus.name}</h3>
                <p className="mt-1 font-mono text-[11.5px] text-ink-muted">{corpus.org}</p>
                <p className="mt-4 flex-1 text-sm leading-[1.65] text-ink-secondary">
                  {corpus.description}
                </p>

                <div className="mt-6 border-t border-white/10 pt-4">
                  <span className="font-mono text-[11px] text-ink-muted">{corpus.meta}</span>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Attribution Pledge Bar */}
        <div className="nilavu-card mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl px-6 py-5 sm:flex-row sm:items-center">
          <p className="max-w-[70ch] text-sm leading-[1.6] text-ink-secondary">
            Every future public model release will ship with a complete{" "}
            <strong className="font-semibold text-ink-primary">Data Card</strong>, license ledger,
            and upstream credit for every open corpus and institutional contributor used.
          </p>
          <span className="shrink-0 font-mono text-[11px] tracking-[0.07em] text-status-verified uppercase">
            Open · Auditable
          </span>
        </div>
      </div>
    </section>
  );
}
