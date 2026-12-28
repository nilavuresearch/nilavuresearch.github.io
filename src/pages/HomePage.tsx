import { motion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Compass,
  Cpu,
  Database,
  FileCheck2,
  GitBranch,
  Globe,
  Layers,
  Lock,
  Scale,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { RouteLink, type NilavuRoute } from "../lib/router.tsx";
import { NilavuMark } from "../components/NilavuMark.tsx";

const MARQUEE_ITEMS = [
  "First-Principles AI",
  "Post-LLM Architectures",
  "Next-Concept Modeling",
  "Verifiable Reasoning",
  "Audited Open Data",
  "100% Owned · Zero Debt",
  "Stingray v0.1 In Progress",
  "Built Independently in India",
];

const STATS = [
  { value: "100%", label: "Independently owned" },
  { value: "0", label: "External debt" },
  { value: "3", label: "Audited open corpora" },
  { value: "4", label: "Active research tracks" },
];

const PILLARS = [
  {
    index: "01",
    title: "Rethink Learning",
    body: "Explore architectures that build richer concepts and structure, rather than predicting only the next surface token.",
  },
  {
    index: "02",
    title: "Checkable Reasoning",
    body: "Anchor reasoning in objective verifiers—math, logic, and code—so answers can be tested instead of merely trusted.",
  },
  {
    index: "03",
    title: "Ground-Up Craft",
    body: "Random initialization, audited data, and choices we fully understand and stand behind without shortcuts.",
  },
];

const WHY_CARDS = [
  {
    icon: Compass,
    title: "Frontier research from India",
    body: "AI will shape how people learn, discover, and create. The ability to build it should belong to more than a few places.",
  },
  {
    icon: ShieldCheck,
    title: "Zero borrowed foundations",
    body: "No wrappers over closed APIs and no opaque fine-tunes. Core models are initialized randomly and built strictly from scratch.",
  },
  {
    icon: Database,
    title: "Every source accounted for",
    body: "We audit public-domain and open-licensed datasets subset by subset so upstream attribution stays exact and honest.",
  },
  {
    icon: Lock,
    title: "Calm, unhurried ownership",
    body: "100% owned and debt-free means scientific truth—not hype cycles or quarterly demos—decides what ships and when.",
  },
];

const JOURNEY_STEPS = [
  {
    step: "01",
    window: "Months 0–6",
    title: "Stingray v0.1 & Foundation",
    body: "Clean-data ingestion, provenance auditing, compact from-scratch pretraining, and baseline ablations.",
  },
  {
    step: "02",
    window: "Months 6–12",
    title: "Evaluation & Scaling Laws",
    body: "Controlled post-LLM comparisons under disciplined compute, plus honest records of negative findings.",
  },
  {
    step: "03",
    window: "Months 12–18",
    title: "Verifiable Reasoning Loops",
    body: "Deterministic verifier harnesses and self-play training over math, logic, and testable code tasks.",
  },
  {
    step: "04",
    window: "Months 18–24",
    title: "Public Releases & Artifacts",
    body: "Verified write-ups, Data Cards, and reproducible artifacts released when ready for independent scrutiny.",
  },
];

const TRACK_CARDS = [
  {
    badge: "Track 01 · Architecture",
    title: "Next-Concept Modeling",
    subtitle: "Coarse-to-fine parallel language generation",
    bullets: [
      "Hierarchical discrete concept codes",
      "Global intent planned before wording",
      "Parallel refinement across blocks",
    ],
    status: "Baseline experiments scoped in Stingray v0.1",
  },
  {
    badge: "Track 02 · Representation",
    title: "Large Concept Models",
    subtitle: "Reasoning over semantic ideas directly",
    bullets: [
      "Continuous semantic concept vectors",
      "Concept → Concept transition backbone",
      "Language-agnostic abstraction space",
    ],
    status: "Conceptual architecture study",
  },
  {
    badge: "Track 03 · Self-Supervised",
    title: "LLM-JEPA",
    subtitle: "Joint-embedding predictive learning",
    bullets: [
      "Predict abstract target representations",
      "Reward structure over surface noise",
      "EMA target encoder for stability",
    ],
    status: "Active ablation target in Stingray v0.1",
  },
];

const DATA_ITEMS = [
  { icon: FileCheck2, label: "Public Domain Checks" },
  { icon: Scale, label: "Berne Status Audit" },
  { icon: ShieldCheck, label: "PII & Quality Filtering" },
  { icon: BookOpen, label: "Per-Subset Licensing" },
  { icon: GitBranch, label: "Lineage Tracking" },
  { icon: Globe, label: "Indic Language Scope" },
];

const LAB_UPDATES: {
  tag: string;
  title: string;
  body: string;
  to?: NilavuRoute;
  href?: string;
}[] = [
  {
    tag: "Active Work",
    title: "Stingray v0.1 is in progress",
    body: "Our only publicly named work underway—building clean pipelines, compact baselines, and reproducible tests.",
    to: "/roadmap",
  },
  {
    tag: "Open Data",
    title: "Provenance Ledger published",
    body: "Inspect The Common Pile v0.1, Common Corpus, and AIKosh alongside how we track upstream attribution.",
    to: "/data",
  },
  {
    tag: "Research",
    title: "Post-LLM & RLVR directions",
    body: "Interactive conceptual diagrams comparing token-by-token guessing with hierarchical concepts and verifiable rewards.",
    to: "/research",
  },
  {
    tag: "Channels",
    title: "Follow Nilavu on GitHub",
    body: "All future public code, release artifacts, and technical documentation will live at github.com/nilavuresearch.",
    href: "https://github.com/nilavuresearch",
  },
];

export function HomePage() {
  return (
    <>
      {/* =====================================================================
          1. HERO — Cream Paper Grid, Asymmetric 2-Column Split
          ===================================================================== */}
      <section className="paper-grid relative overflow-hidden bg-background pt-[132px] pb-20 sm:pt-[152px] sm:pb-24 lg:min-h-[820px] lg:pt-[164px]">
        {/* Subtle ambient warm glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 h-[420px] w-[420px] rounded-full bg-secondary/90 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-16 -right-24 h-[440px] w-[440px] rounded-full bg-accent/60 blur-3xl"
        />

        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-card px-4 py-1.5 text-[11px] font-semibold tracking-[0.16em] text-foreground uppercase shadow-sm">
              <Sparkles className="h-3.5 w-3.5 text-gold-ink" />
              <span>Est. 2026 · Independent AI Lab · India</span>
            </div>

            <h1 className="mt-7 text-5xl leading-[0.98] font-semibold tracking-[-0.03em] text-foreground sm:text-6xl lg:text-[4.75rem]">
              The future of AI should belong to{" "}
              <span className="italic font-normal text-primary">more than a few places.</span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Nilavu is an independent AI research lab in India, building frontier intelligence
              from first principles—100% owned, zero debt, and grounded in audited open data.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <RouteLink
                to="/research"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-soft transition-all hover:bg-primary-deep hover:shadow-lift"
              >
                <span>Explore research</span>
                <ArrowRight className="h-4 w-4" />
              </RouteLink>
              <RouteLink
                to="/principles"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-7 py-3.5 text-sm font-semibold text-foreground shadow-soft transition-colors hover:bg-secondary"
              >
                <span>Why Nilavu exists</span>
              </RouteLink>
            </div>
          </div>

          {/* Right Column — Double-Bordered Framed Emblem Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-[460px] lg:col-span-5 lg:max-w-none"
          >
            {/* Floating Top-Right Pill Card */}
            <div className="absolute -top-5 right-2 z-20 inline-flex items-center gap-2.5 rounded-full border border-border bg-card px-4 py-2.5 shadow-lift sm:right-6">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-primary">
                <Cpu className="h-4 w-4" />
              </span>
              <div className="leading-tight">
                <p className="text-[11px] font-bold text-foreground">Post-LLM &amp; RLVR</p>
                <p className="text-[10px] text-muted-foreground">Active directions</p>
              </div>
            </div>

            {/* Outer Gradient Frame */}
            <div className="rounded-[2.25rem] border border-gold/35 bg-gradient-to-br from-card via-muted to-accent/55 p-3 shadow-lift">
              {/* Inner Showcase Card */}
              <div className="relative flex aspect-[4/4.3] flex-col items-center justify-between rounded-[1.75rem] border border-primary/12 bg-card p-8 text-center sm:p-10">
                {/* Corner Gold Diamond Pins */}
                <span className="absolute top-4 left-4 h-1.5 w-1.5 rotate-45 bg-gold/70" aria-hidden="true" />
                <span className="absolute top-4 right-4 h-1.5 w-1.5 rotate-45 bg-gold/70" aria-hidden="true" />
                <span className="absolute bottom-4 left-4 h-1.5 w-1.5 rotate-45 bg-gold/70" aria-hidden="true" />
                <span className="absolute bottom-4 right-4 h-1.5 w-1.5 rotate-45 bg-gold/70" aria-hidden="true" />

                <p className="text-[10.5px] font-semibold tracking-[0.22em] text-gold-ink uppercase">
                  2026 · Independent Lab · India
                </p>

                <div className="flex flex-col items-center">
                  <div className="flex h-28 w-28 items-center justify-center rounded-full border border-border bg-background shadow-soft sm:h-32 sm:w-32">
                    <NilavuMark className="h-18 w-18 sm:h-20 sm:w-20" tone="dark" />
                  </div>
                  <p className="mt-6 font-[family-name:var(--font-display)] text-3xl font-semibold tracking-[-0.02em] text-foreground">
                    Stingray v0.1
                  </p>
                  <p className="mt-1.5 text-xs font-medium tracking-[0.12em] text-muted-foreground uppercase">
                    Work underway · In progress
                  </p>
                </div>

                <div className="w-full">
                  <div className="diamond-rule mb-3 text-foreground">
                    <span className="h-1.5 w-1.5 rotate-45 bg-gold" aria-hidden="true" />
                  </div>
                  <p className="text-[10.5px] font-semibold tracking-[0.18em] text-muted-foreground uppercase">
                    Built From Scratch · Audited Data
                  </p>
                </div>
              </div>
            </div>

            {/* Floating Bottom-Left Pill Card */}
            <div className="absolute -bottom-5 left-2 z-20 inline-flex items-center gap-3 rounded-full border border-border bg-card px-4 py-2.5 shadow-lift sm:left-6">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <NilavuMark className="h-5 w-5" tone="light" />
              </span>
              <div className="leading-tight">
                <p className="font-[family-name:var(--font-display)] text-sm font-semibold text-foreground tabular-nums">
                  100% Owned
                </p>
                <p className="text-[9.5px] font-semibold tracking-[0.12em] text-muted-foreground uppercase">
                  Zero Debt · India
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* =====================================================================
          2. MARQUEE TICKER STRIP
          ===================================================================== */}
      <div className="overflow-hidden border-y border-border bg-secondary/75 py-3.5">
        <div className="marquee-mask">
          <div className="animate-marquee items-center gap-8">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <div key={`${item}-${idx}`} className="flex items-center gap-8 whitespace-nowrap">
                <span className="text-xs font-semibold tracking-[0.16em] text-foreground/85 uppercase">
                  {item}
                </span>
                <span className="h-1.5 w-1.5 rotate-45 bg-gold" aria-hidden="true" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* =====================================================================
          3. 4-COLUMN STATS BAR
          ===================================================================== */}
      <section aria-label="Nilavu at a glance" className="bg-background py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-2 divide-y divide-border overflow-hidden rounded-3xl border border-border bg-card shadow-soft sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {STATS.map((stat) => (
              <div key={stat.label} className="px-6 py-8 text-center sm:px-8">
                <p className="font-[family-name:var(--font-display)] text-4xl font-semibold tracking-[-0.03em] text-primary tabular-nums sm:text-5xl">
                  {stat.value}
                </p>
                <p className="mt-2 text-xs font-medium tracking-[0.06em] text-muted-foreground uppercase">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. OUR RESEARCH DICTUM / THESIS SHOWCASE CARD
          ===================================================================== */}
      <section className="bg-background py-10 sm:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="relative overflow-hidden rounded-[2.25rem] border border-border bg-gradient-to-br from-card via-card to-muted p-8 shadow-soft sm:p-12 lg:p-16">
            {/* Subtle watermarked crescent mark */}
            <div className="pointer-events-none absolute -right-10 -bottom-10 opacity-[0.05]" aria-hidden="true">
              <NilavuMark className="h-72 w-72" tone="dark" />
            </div>

            <div className="relative z-10 mx-auto max-w-3xl text-center">
              <p className="eyebrow-dash justify-center text-gold-ink">Our Research Dictum</p>
              <blockquote className="mt-6 font-[family-name:var(--font-display)] text-2xl leading-[1.25] font-medium tracking-[-0.02em] text-foreground sm:text-4xl">
                &ldquo;World-class intelligence can be researched, understood, and built
                independently from India—not merely rented from elsewhere.&rdquo;
              </blockquote>
              <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-accent/65 px-5 py-2 text-[11px] font-semibold tracking-[0.16em] text-foreground uppercase">
                <span className="h-1.5 w-1.5 rotate-45 bg-gold-ink" aria-hidden="true" />
                <span>100% Owned · Zero Debt · Built from Scratch</span>
              </div>
            </div>

            <div className="diamond-rule relative z-10 my-12 text-foreground">
              <span className="h-2 w-2 rotate-45 bg-gold" aria-hidden="true" />
            </div>

            <div className="relative z-10 grid gap-8 md:grid-cols-3">
              {PILLARS.map((pillar) => (
                <div key={pillar.index}>
                  <span className="font-[family-name:var(--font-mono)] text-xs font-medium text-gold-ink">
                    {pillar.index}
                  </span>
                  <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-semibold text-foreground">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {pillar.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. WHY NILAVU EXISTS — 2×2 Grid of White Cards
          ===================================================================== */}
      <section className="bg-background py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="eyebrow-dash text-gold-ink">Why Nilavu</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-foreground sm:text-4xl">
              Independent by design, built to endure.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              No buzzwords or inflated claims—just disciplined research, transparent data, and full
              accountability.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {WHY_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="flex gap-5 rounded-3xl border border-border bg-card p-7 shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lift"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-foreground">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {card.body}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. THE JOURNEY — Full-Bleed Dark Contrast Band
          ===================================================================== */}
      <section className="gradient-ink grain-veil overflow-hidden py-20 text-primary-foreground sm:py-24">
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="eyebrow-dash text-gold">The Journey</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-primary-foreground sm:text-4xl">
                Two years of work, built in quiet phases.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-primary-foreground/70">
              Stingray v0.1 is the only publicly named work in progress until future results are
              ready to verify.
            </p>
          </div>

          <div className="relative mt-14">
            {/* Horizontal connecting rule on desktop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-9 right-8 left-8 hidden h-px bg-gold/25 lg:block"
            />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {JOURNEY_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="relative flex flex-col justify-between rounded-3xl border border-white/14 bg-white/[0.05] p-6 backdrop-blur-sm transition-colors hover:border-gold/40 hover:bg-white/[0.08]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-[family-name:var(--font-display)] text-3xl font-semibold text-gold tabular-nums">
                        {item.step}
                      </span>
                      <span className="h-1.5 w-1.5 rotate-45 bg-gold/80" aria-hidden="true" />
                    </div>
                    <p className="mt-4 font-[family-name:var(--font-mono)] text-[11px] tracking-[0.1em] text-primary-foreground/55 uppercase">
                      {item.window}
                    </p>
                    <h3 className="mt-2 font-[family-name:var(--font-display)] text-xl font-semibold text-primary-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-primary-foreground/72">
                      {item.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12 flex justify-center">
            <RouteLink
              to="/roadmap"
              className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-primary-deep shadow-lg transition-colors hover:bg-gold-soft"
            >
              <span>Explore the two-year roadmap</span>
              <ArrowRight className="h-4 w-4" />
            </RouteLink>
          </div>
        </div>
      </section>

      {/* =====================================================================
          7. CORE RESEARCH DIRECTIONS — 3-Column White Cards
          ===================================================================== */}
      <section className="bg-background py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-xl">
              <p className="eyebrow-dash text-gold-ink">Research Directions</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-foreground sm:text-4xl">
                Post-LLM architectures &amp; reasoning.
              </h2>
            </div>
            <RouteLink
              to="/research"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-gold-ink"
            >
              <span>Compare all tracks</span>
              <ArrowRight className="h-4 w-4" />
            </RouteLink>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {TRACK_CARDS.map((track) => (
              <div
                key={track.title}
                className="flex flex-col justify-between rounded-3xl border border-border bg-card p-7 shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lift"
              >
                <div>
                  <span className="inline-flex rounded-full bg-accent px-3.5 py-1 text-[11px] font-semibold text-foreground">
                    {track.badge}
                  </span>
                  <h3 className="mt-5 font-[family-name:var(--font-display)] text-2xl font-semibold text-foreground">
                    {track.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-muted-foreground">{track.subtitle}</p>

                  <ul className="mt-6 space-y-2.5 border-t border-border pt-5">
                    {track.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-sm text-foreground/85">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-gold-ink" aria-hidden="true" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 border-t border-border pt-4">
                  <p className="text-[10px] font-semibold tracking-[0.16em] text-gold-ink uppercase">
                    Status
                  </p>
                  <p className="mt-1 text-xs font-medium text-muted-foreground">{track.status}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          8. OPEN DATA & FOUNDATIONS — Asymmetric Split + 2×2 Bento
          ===================================================================== */}
      <section className="border-t border-border bg-muted/60 py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
          {/* Left: 2×2 Bento Grid (3 white cards + 1 highlighted black card) */}
          <div className="grid grid-cols-2 gap-4 lg:col-span-6">
            <div className="flex flex-col justify-between rounded-3xl border border-border bg-card p-6 shadow-soft">
              <Database className="h-6 w-6 text-primary" />
              <div className="mt-10">
                <p className="font-[family-name:var(--font-display)] text-lg font-semibold text-foreground">
                  The Common Pile
                </p>
                <p className="mt-1 text-xs text-muted-foreground">8 TB · 30 domains</p>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-3xl border border-border bg-card p-6 shadow-soft">
              <Layers className="h-6 w-6 text-primary" />
              <div className="mt-10">
                <p className="font-[family-name:var(--font-display)] text-lg font-semibold text-foreground">
                  Common Corpus
                </p>
                <p className="mt-1 text-xs text-muted-foreground">2.2T+ tokens · Multilingual</p>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-3xl border border-border bg-card p-6 shadow-soft">
              <FileCheck2 className="h-6 w-6 text-primary" />
              <div className="mt-10">
                <p className="font-[family-name:var(--font-display)] text-lg font-semibold text-foreground">
                  Data Cards
                </p>
                <p className="mt-1 text-xs text-muted-foreground">Published per release</p>
              </div>
            </div>

            <div className="gradient-ink grain-veil flex flex-col justify-between overflow-hidden rounded-3xl border border-primary/20 p-6 text-primary-foreground shadow-lift">
              <Globe className="relative z-10 h-6 w-6 text-gold" />
              <div className="relative z-10 mt-10">
                <p className="font-[family-name:var(--font-display)] text-lg font-semibold text-primary-foreground">
                  AIKosh · IndiaAI
                </p>
                <p className="mt-1 text-xs text-primary-foreground/70">
                  Sovereign Indic repository
                </p>
              </div>
            </div>
          </div>

          {/* Right: Heading + 2×3 Compact Bordered Cards */}
          <div className="lg:col-span-6">
            <p className="eyebrow-dash text-gold-ink">Open Data Ledger</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-foreground sm:text-4xl">
              Only data we can account for.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Zero pirated scrapes and zero distillation from closed APIs. Openly accessible does
              not automatically mean public domain—every subset is audited individually.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {DATA_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-center gap-2.5 rounded-2xl border border-border bg-card px-3.5 py-3 text-xs font-semibold text-foreground shadow-sm"
                  >
                    <Icon className="h-4 w-4 shrink-0 text-gold-ink" />
                    <span className="leading-snug">{item.label}</span>
                  </div>
                );
              })}
            </div>

            <RouteLink
              to="/data"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-soft transition-colors hover:bg-primary-deep"
            >
              <span>Inspect the Data Ledger</span>
              <ArrowRight className="h-4 w-4" />
            </RouteLink>
          </div>
        </div>
      </section>

      {/* =====================================================================
          9. FROM THE LAB — 2×2 Interactive Linked Cards
          ===================================================================== */}
      <section className="bg-background py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow-dash text-gold-ink">From the Lab</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-foreground sm:text-4xl">
                Key updates &amp; places to explore.
              </h2>
            </div>
            <p className="text-xs font-semibold tracking-[0.14em] text-muted-foreground uppercase">
              No loud launches · Quiet progress
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {LAB_UPDATES.map((item) => {
              const inner = (
                <div className="group flex h-full flex-col justify-between rounded-3xl border border-border bg-card p-7 shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:border-foreground/25 hover:shadow-lift">
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="rounded-full bg-accent px-3.5 py-1 text-[11px] font-semibold text-foreground">
                        {item.tag}
                      </span>
                      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-foreground transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                    <h3 className="mt-5 font-[family-name:var(--font-display)] text-2xl font-semibold text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {item.body}
                    </p>
                  </div>
                </div>
              );

              if (item.href) {
                return (
                  <a
                    key={item.title}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block"
                  >
                    {inner}
                  </a>
                );
              }
              return (
                <RouteLink key={item.title} to={item.to ?? "/"} className="block">
                  {inner}
                </RouteLink>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          10. FOLLOW THE WORK — Rounded Dark CTA Banner
          ===================================================================== */}
      <section className="bg-background pb-20 sm:pb-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="gradient-ink grain-veil overflow-hidden rounded-[2.25rem] p-8 text-primary-foreground shadow-lift sm:p-12 lg:p-14">
            <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <p className="eyebrow-dash text-gold">Stay Close to the Work</p>
                <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-primary-foreground sm:text-4xl">
                  Follow Nilavu as the research matures.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-primary-foreground/72 sm:text-base">
                  Independent frontier AI research rooted in India. Official code, future weights,
                  and Data Cards live only on our verified channels.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3.5">
                <a
                  href="https://github.com/nilavuresearch"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-primary-deep transition-colors hover:bg-gold-soft"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href="https://huggingface.co/nilavuresearch"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/8 px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-white/15"
                >
                  <span>Hugging Face</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
