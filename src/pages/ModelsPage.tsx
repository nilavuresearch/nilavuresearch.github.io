import { ArrowRight, Check, Cpu, FileCheck2, ShieldCheck, X } from "lucide-react";
import { RouteLink } from "../lib/router.tsx";
import { PageHero } from "../components/PageHero.tsx";

const SPEC_ROWS = [
  { label: "Identifier", value: "Stingray v0.1" },
  { label: "Public Status", value: "In progress · Not yet released" },
  { label: "Initialization", value: "Random weights (100% from scratch)" },
  { label: "Training Data", value: "Audited public-domain & open-licensed corpora" },
  { label: "Core Objective", value: "Representation quality & verifiable reasoning baselines" },
  { label: "External APIs / Distillation", value: "None (strictly zero)" },
  { label: "Benchmarks Published", value: "None yet — published only when reproducible" },
  { label: "Release Artifact Standard", value: "Weights, eval harness & full Data Card" },
];

const DO_LIST = [
  "Initialize every core parameter randomly and train strictly from scratch.",
  "Audit training subsets individually for license terms and attribution obligations.",
  "Compare post-LLM hypotheses (NCM, LCM, LLM-JEPA) against clean baselines.",
  "Report negative results and failure modes alongside positive findings.",
  "Attach a complete Data Card describing provenance and filtering on release.",
];

const DONT_LIST = [
  "Fine-tune or wrap third-party closed or open pretrained weights as our own.",
  "Distill synthetic outputs from proprietary APIs to inflate capability.",
  "Publish cherry-picked benchmark tables or unverified launch claims.",
  "Ingest pirated books, paywalled papers, or unattributed web scrapes.",
  "Announce unreleased internal model names or artificial ship dates.",
];

const DESIGN_PRINCIPLES = [
  {
    icon: Cpu,
    title: "Compute-Disciplined Architecture",
    body: "Small, crisp ablations teach more than unexamined scale. Every architectural change in Stingray v0.1 must justify its parameter and FLOP cost against a clean baseline.",
  },
  {
    icon: FileCheck2,
    title: "Data-First Pretraining",
    body: "Model capability and behavior are shaped first by what it reads. Clean provenance, deduplication, and licensing clarity are engineered before optimization begins.",
  },
  {
    icon: ShieldCheck,
    title: "Verification Over Fluency",
    body: "Fluent answers can still be wrong. Wherever correctness can be checked programmatically—math, logic, code—reward signals stay anchored to objective truth.",
  },
];

export function ModelsPage() {
  return (
    <>
      <PageHero
        breadcrumb="Models"
        eyebrow="Models & Systems · From Scratch"
        titlePrefix="Built cleanly,"
        titleAccent="released when ready."
        description="Stingray v0.1 is the only work Nilavu names publicly. We share what is true and verifiable—zero cherry-picked benchmarks, zero vaporware."
        stats={[
          { value: "v0.1", label: "Active system" },
          { value: "0", label: "Borrowed weights" },
          { value: "0", label: "Distilled APIs" },
          { value: "Open", label: "Data Card pledge" },
        ]}
      />

      {/* Stingray v0.1 Technical Sheet */}
      <section className="bg-background py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-card px-4 py-1.5 font-[family-name:var(--font-mono)] text-[11px] font-medium text-foreground shadow-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-gold-ink" aria-hidden="true" />
                <span>System Sheet · In Progress</span>
              </div>
              <h2 className="mt-5 text-4xl font-semibold tracking-[-0.03em] text-foreground sm:text-5xl">
                Stingray v0.1
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                Stingray v0.1 is Nilavu&rsquo;s foundational research system—designed to establish
                trustworthy, reproducible baselines across audited open data and post-LLM
                representation experiments.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                It is <strong className="font-semibold text-foreground">not a finished public release</strong>.
                No empirical scores or parameter counts are claimed here until evaluation harnesses
                and independent checks are ready to publish alongside the artifact.
              </p>
            </div>

            <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-soft lg:col-span-7">
              <div className="border-b border-border bg-secondary/60 px-6 py-4">
                <p className="font-[family-name:var(--font-mono)] text-[11px] font-semibold tracking-[0.14em] text-gold-ink uppercase">
                  Public Specification Summary
                </p>
              </div>
              <dl className="divide-y divide-border">
                {SPEC_ROWS.map((row) => (
                  <div
                    key={row.label}
                    className="grid gap-1 px-6 py-4 sm:grid-cols-12 sm:items-center"
                  >
                    <dt className="font-[family-name:var(--font-mono)] text-xs font-medium text-muted-foreground sm:col-span-5">
                      {row.label}
                    </dt>
                    <dd className="text-sm font-medium text-foreground sm:col-span-7">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Design Principles */}
      <section className="border-t border-border bg-muted/55 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="eyebrow-dash text-gold-ink">Engineering Standard</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-foreground sm:text-4xl">
              Discipline before scale.
            </h2>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {DESIGN_PRINCIPLES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-3xl border border-border bg-card p-7 shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lift"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-accent text-gold-ink">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-[family-name:var(--font-display)] text-2xl font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    {item.body}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* What We Do vs. Don't Do */}
      <section className="border-t border-border bg-background py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-border bg-card p-7 shadow-soft sm:p-8">
              <p className="eyebrow-dash text-gold-ink">Our Commitment</p>
              <h3 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-semibold text-foreground">
                How every Nilavu model is built
              </h3>
              <ul className="mt-6 space-y-3.5 border-t border-border pt-5">
                {DO_LIST.map((line) => (
                  <li key={line} className="flex items-start gap-3 text-sm leading-relaxed text-foreground">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                      <Check className="h-3 w-3" />
                    </span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-border bg-muted/65 p-7 sm:p-8">
              <p className="eyebrow-dash text-gold-ink">Hard Boundaries</p>
              <h3 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-semibold text-foreground">
                What we refuse to do
              </h3>
              <ul className="mt-6 space-y-3.5 border-t border-border pt-5">
                {DONT_LIST.map((line) => (
                  <li key={line} className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-border bg-card text-foreground">
                      <X className="h-3 w-3" />
                    </span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="gradient-ink grain-veil mt-14 overflow-hidden rounded-[2rem] p-8 text-primary-foreground shadow-lift sm:p-10">
            <div className="relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div className="max-w-xl">
                <p className="eyebrow-dash text-gold">Go Deeper</p>
                <p className="mt-3 font-[family-name:var(--font-display)] text-2xl font-medium text-primary-foreground sm:text-3xl">
                  See the verification rules behind every release gate.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <RouteLink
                  to="/safety"
                  className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-primary-deep transition-colors hover:bg-gold-soft"
                >
                  <span>Verification &amp; Safety</span>
                  <ArrowRight className="h-4 w-4" />
                </RouteLink>
                <RouteLink
                  to="/research"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/8 px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-white/15"
                >
                  <span>Research Tracks</span>
                </RouteLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
