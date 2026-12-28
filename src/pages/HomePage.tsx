import { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { RouteLink } from "../lib/router.tsx";

const LAB_META = [
  { key: "Origin", value: "India" },
  { key: "Ownership", value: "100% Independent" },
  { key: "Debt", value: "Zero" },
  { key: "Method", value: "From Scratch" },
];

const THESIS_ROWS = [
  {
    num: "01",
    title: "Rethink how AI learns.",
    desc: "We explore architectures that plan over richer semantic concepts instead of predicting only the next surface token.",
  },
  {
    num: "02",
    title: "Make reasoning checkable.",
    desc: "We anchor progress in objective verifiers—math, formal logic, and executable code—so answers can be tested, not merely trusted.",
  },
  {
    num: "03",
    title: "Build every layer ourselves.",
    desc: "Random initialization, audited open data, and engineering decisions we fully understand without borrowed foundations.",
  },
];

type WorkbenchId = "ncm" | "lcm" | "jepa" | "rlvr";

const WORKBENCH_TRACKS: {
  id: WorkbenchId;
  tab: string;
  tag: string;
  title: string;
  question: string;
  status: string;
  stages: { label: string; meta: string }[];
}[] = [
  {
    id: "ncm",
    tab: "NCM",
    tag: "Post-LLM Architecture",
    title: "Next-Concept Modeling",
    question:
      "Can language be generated coarse-to-fine and in parallel, rather than strictly one subword at a time?",
    status: "Baseline experiments scoped in Stingray v0.1",
    stages: [
      { label: "Input Context", meta: "raw signal" },
      { label: "Coarse Plan", meta: "level 0 codes" },
      { label: "Refined Blocks", meta: "parallel level 1" },
      { label: "Realized Text", meta: "fine output" },
    ],
  },
  {
    id: "lcm",
    tab: "LCM",
    tag: "Post-LLM Architecture",
    title: "Large Concept Models",
    question:
      "What happens when a model reasons over continuous semantic ideas directly, independent of exact wording?",
    status: "Conceptual architecture study",
    stages: [
      { label: "Surface Text", meta: "any script" },
      { label: "Concept Encoder", meta: "c₁ … cₖ ∈ ℝᵈ" },
      { label: "Concept Backbone", meta: "idea → idea" },
      { label: "Concept Decoder", meta: "realization" },
    ],
  },
  {
    id: "jepa",
    tab: "LLM-JEPA",
    tag: "Self-Supervised Objective",
    title: "Joint-Embedding Predictive Architecture",
    question:
      "Should models learn by reconstructing noisy surface tokens—or by predicting abstract meaning in latent space?",
    status: "Active ablation target in Stingray v0.1",
    stages: [
      { label: "Context View", meta: "View A" },
      { label: "Encoder + Predictor", meta: "fθ → gφ(z)" },
      { label: "Target Encoder", meta: "EMA stop-grad" },
      { label: "Latent Alignment", meta: "D(ẑ, z)" },
    ],
  },
  {
    id: "rlvr",
    tab: "RLVR",
    tag: "Verifiable Reasoning",
    title: "Reinforcement Learning with Verifiable Rewards",
    question:
      "How do we improve reasoning using objective, deterministic checks instead of subjective preference scores?",
    status: "Planned phase following core baselines",
    stages: [
      { label: "Verifiable Task", meta: "math · code" },
      { label: "Reasoning Policy", meta: "candidate traces" },
      { label: "Verifier Oracle", meta: "r ∈ {0, 1}" },
      { label: "Self-Play Update", meta: "verified only" },
    ],
  },
];

const LEDGER_PREVIEW = [
  {
    name: "The Common Pile v0.1",
    steward: "EleutherAI & Partners",
    scale: "8 TB · 30 domains",
    type: "Public domain & open licenses",
  },
  {
    name: "Common Corpus",
    steward: "PleIAs",
    scale: "2.2T–2.5T+ tokens",
    type: "Berne-checked multilingual",
  },
  {
    name: "AIKosh",
    steward: "IndiaAI Mission · MeitY",
    scale: "National Indic repo",
    type: "Per-dataset license audit",
  },
];

const TIMELINE = [
  {
    phase: "01",
    window: "Months 0–6",
    title: "Stingray v0.1 & Foundation",
    desc: "Clean-data ingestion pipelines, provenance audits, compact from-scratch pretraining, and initial ablations.",
    active: true,
  },
  {
    phase: "02",
    window: "Months 6–12",
    title: "Evaluation & Scaling Laws",
    desc: "Controlled comparisons under disciplined compute. Unreleased work stays private until verified.",
    active: false,
  },
  {
    phase: "03",
    window: "Months 12–18",
    title: "Verifiable Reasoning Loops",
    desc: "Deterministic verifier harnesses and self-play training over testable math, logic, and code domains.",
    active: false,
  },
  {
    phase: "04",
    window: "Months 18–24",
    title: "Public Releases & Artifacts",
    desc: "Verified write-ups, Data Cards, and reproducible artifacts released when ready for scrutiny.",
    active: false,
  },
];

const PRINCIPLES_ROW = [
  {
    title: "Built in India",
    body: "Frontier intelligence should be imagined and built globally—not concentrated in a handful of places.",
  },
  {
    title: "100% Owned",
    body: "Every weight, pipeline, and line of code belongs outright to Nilavu, free from outside agendas.",
  },
  {
    title: "Zero Debt",
    body: "No burn-rate theater. Scientific merit and disciplined efficiency decide every research choice.",
  },
  {
    title: "No Shortcuts",
    body: "Zero pirated scrapes, zero closed-API distillation, and zero borrowed pretrained backbones.",
  },
];

export function HomePage() {
  const [activeTrackId, setActiveTrackId] = useState<WorkbenchId>("ncm");
  const track = WORKBENCH_TRACKS.find((t) => t.id === activeTrackId) ?? WORKBENCH_TRACKS[0];

  return (
    <>
      {/* =====================================================================
          1. CENTERED MANIFESTO HERO — Subtle Lunar Orbital Arcs
          ===================================================================== */}
      <section className="paper-aura relative overflow-hidden pt-[148px] pb-16 sm:pt-[172px] sm:pb-20">
        {/* Quiet concentric lunar-orbital rings behind headline */}
        <svg
          viewBox="0 0 1200 700"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute top-6 left-1/2 h-[640px] w-[1200px] -translate-x-1/2 opacity-[0.42]"
        >
          <circle cx="600" cy="340" r="240" stroke="#c9c4b7" strokeWidth="1" strokeDasharray="3 6" />
          <circle cx="600" cy="340" r="360" stroke="#dcd7cb" strokeWidth="1" />
          <circle cx="600" cy="340" r="490" stroke="#e5e1d7" strokeWidth="1" />
          <circle cx="840" cy="340" r="3.5" fill="#111110" />
          <circle cx="345" cy="108" r="2.5" fill="#78756d" />
          <circle cx="980" cy="490" r="2.5" fill="#c9c4b7" />
        </svg>

        <div className="relative z-10 mx-auto max-w-[1220px] px-5 sm:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 shadow-paper">
              <span className="h-1.5 w-1.5 rounded-full bg-foreground" aria-hidden="true" />
              <span className="font-[family-name:var(--font-mono)] text-[11px] font-medium tracking-[0.06em] text-ink-soft">
                Stingray v0.1 · In Progress
              </span>
            </div>

            <h1 className="mt-8 text-[clamp(2.85rem,6.5vw,5.4rem)] leading-[1.03] font-medium tracking-[-0.032em] text-foreground">
              The future of AI should belong to{" "}
              <span className="italic font-normal text-ink-soft">more than a few places.</span>
            </h1>

            <p className="mx-auto mt-7 max-w-[58ch] text-[17px] leading-[1.68] text-muted-foreground sm:text-[18.5px]">
              Nilavu is an independent AI research lab in India, building frontier intelligence
              from first principles—100% owned, zero debt, and grounded in audited open data.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
              <RouteLink
                to="/research"
                className="inline-flex items-center gap-2 rounded-full bg-foreground px-7 py-3.5 text-sm font-medium text-background shadow-paper transition-opacity hover:opacity-88"
              >
                <span>Read the research</span>
                <ArrowRight className="h-4 w-4" />
              </RouteLink>
              <RouteLink
                to="/data"
                className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-card px-7 py-3.5 text-sm font-medium text-foreground shadow-paper transition-colors hover:bg-surface"
              >
                <span>Inspect data ledger</span>
              </RouteLink>
            </div>
          </div>

          {/* Minimal 4-cell horizontal lab ledger strip */}
          <div className="mt-20 grid grid-cols-2 divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card/85 backdrop-blur-xs sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {LAB_META.map((item) => (
              <div key={item.key} className="px-6 py-5 sm:px-7">
                <p className="kicker text-subtle">{item.key}</p>
                <p className="mt-1.5 font-[family-name:var(--font-display)] text-xl font-medium text-foreground">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. THESIS — Asymmetric Sticky Essay Split
          ===================================================================== */}
      <section className="border-t border-border bg-background py-24 sm:py-32">
        <div className="mx-auto grid max-w-[1220px] gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="kicker text-subtle">01 / Thesis</p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Calm, foundational work—done without hype cycles or borrowed shortcuts.
            </p>
          </div>

          <div className="lg:col-span-8">
            <motion.h2
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.18] font-medium tracking-[-0.025em] text-foreground"
            >
              AI will shape how people learn, discover, and create. World-class intelligence
              should be researched and built independently from India—not merely rented from
              elsewhere.
            </motion.h2>

            <div className="mt-14 divide-y divide-border border-t border-b border-border">
              {THESIS_ROWS.map((row) => (
                <div
                  key={row.num}
                  className="grid gap-3 py-7 sm:grid-cols-12 sm:items-baseline"
                >
                  <span className="font-[family-name:var(--font-mono)] text-xs text-subtle sm:col-span-2">
                    {row.num}
                  </span>
                  <h3 className="font-[family-name:var(--font-display)] text-2xl font-medium text-foreground sm:col-span-4">
                    {row.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground sm:col-span-6 sm:text-[15px]">
                    {row.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. INTERACTIVE RESEARCH WORKBENCH — Dark Rounded Inset Panel
          ===================================================================== */}
      <section className="bg-background py-6 sm:py-10">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <div className="obsidian-surface overflow-hidden rounded-[2rem] border border-foreground/10 p-7 text-background shadow-float sm:p-11 lg:p-14">
            <div className="flex flex-col justify-between gap-6 border-b border-white/12 pb-8 lg:flex-row lg:items-end">
              <div>
                <p className="kicker text-white/55">02 / Research Workbench</p>
                <h2 className="mt-3 text-3xl font-medium tracking-[-0.025em] text-background sm:text-4xl">
                  Four active directions.
                </h2>
              </div>

              <div
                className="inline-flex flex-wrap gap-1.5 rounded-full border border-white/14 bg-white/[0.05] p-1"
                role="tablist"
                aria-label="Research tracks"
              >
                {WORKBENCH_TRACKS.map((item) => {
                  const active = item.id === activeTrackId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveTrackId(item.id)}
                      className={`cursor-pointer rounded-full px-4 py-1.5 font-[family-name:var(--font-mono)] text-xs font-medium transition-colors ${
                        active
                          ? "bg-background text-foreground"
                          : "text-white/65 hover:text-background"
                      }`}
                    >
                      {item.tab}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-5">
                <p className="font-[family-name:var(--font-mono)] text-[11px] text-white/55 uppercase tracking-[0.12em]">
                  {track.tag}
                </p>
                <h3 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-medium text-background sm:text-[2.15rem]">
                  {track.title}
                </h3>
                <p className="mt-4 text-[15.5px] leading-relaxed text-white/75">
                  {track.question}
                </p>
                <p className="mt-5 font-[family-name:var(--font-mono)] text-[11px] text-white/50">
                  Status: {track.status}
                </p>
              </div>

              <div className="lg:col-span-7">
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {track.stages.map((stage, i) => (
                    <div
                      key={stage.label}
                      className="flex flex-col justify-between rounded-2xl border border-white/12 bg-white/[0.04] p-4"
                    >
                      <span className="font-[family-name:var(--font-mono)] text-[10px] text-white/45">
                        0{i + 1}
                      </span>
                      <div className="mt-6">
                        <p className="text-sm font-medium text-background">{stage.label}</p>
                        <p className="mt-1 font-[family-name:var(--font-mono)] text-[10.5px] text-white/50">
                          {stage.meta}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                  <span className="text-xs text-white/55">
                    Diagrams show conceptual direction only — no invented benchmarks.
                  </span>
                  <RouteLink
                    to="/research"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-background transition-opacity hover:opacity-75"
                  >
                    <span>Open interactive lab</span>
                    <ArrowRight className="h-4 w-4" />
                  </RouteLink>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. OPEN DATA PROVENANCE TABLE — Clean Editorial Ledger
          ===================================================================== */}
      <section className="bg-background py-24 sm:py-28">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="kicker text-subtle">03 / Data Provenance</p>
              <h2 className="mt-3 text-3xl font-medium tracking-[-0.025em] text-foreground sm:text-4xl">
                Only data we can account for.
              </h2>
            </div>
            <RouteLink
              to="/data"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground underline decoration-border-strong underline-offset-4 transition-colors hover:decoration-foreground"
            >
              <span>Full Data Ledger</span>
              <ArrowRight className="h-4 w-4" />
            </RouteLink>
          </div>

          <div className="mt-10 overflow-hidden rounded-2xl border border-border bg-card shadow-paper">
            <div className="hidden grid-cols-12 border-b border-border bg-surface/70 px-6 py-3 font-[family-name:var(--font-mono)] text-[10.5px] tracking-[0.1em] text-subtle uppercase md:grid">
              <span className="col-span-4">Corpus</span>
              <span className="col-span-3">Steward</span>
              <span className="col-span-2">Scale</span>
              <span className="col-span-3">Audit Standard</span>
            </div>

            <div className="divide-y divide-border">
              {LEDGER_PREVIEW.map((row) => (
                <RouteLink
                  key={row.name}
                  to="/data"
                  className="group grid gap-2 px-6 py-5 transition-colors hover:bg-surface/45 md:grid-cols-12 md:items-center"
                >
                  <span className="font-[family-name:var(--font-display)] text-xl font-medium text-foreground md:col-span-4">
                    {row.name}
                  </span>
                  <span className="text-sm text-muted-foreground md:col-span-3">
                    {row.steward}
                  </span>
                  <span className="font-[family-name:var(--font-mono)] text-xs text-foreground md:col-span-2 tabular-nums">
                    {row.scale}
                  </span>
                  <span className="flex items-center justify-between text-xs text-muted-foreground md:col-span-3">
                    <span>{row.type}</span>
                    <ArrowRight className="h-4 w-4 text-subtle transition-transform group-hover:translate-x-1 group-hover:text-foreground" />
                  </span>
                </RouteLink>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. TWO-YEAR HORIZON — Clean Vertical Timeline
          ===================================================================== */}
      <section className="border-t border-border bg-surface/65 py-24 sm:py-28">
        <div className="mx-auto grid max-w-[1220px] gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="kicker text-subtle">04 / Horizon</p>
            <h2 className="mt-3 text-3xl font-medium tracking-[-0.025em] text-foreground sm:text-4xl">
              Two years of work, built in quiet phases.
            </h2>
            <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-muted-foreground">
              Stingray v0.1 is the only publicly named work underway. Everything else stays
              private until results withstand scrutiny.
            </p>
            <RouteLink
              to="/roadmap"
              className="mt-7 inline-flex items-center gap-2 rounded-full border border-border-strong bg-card px-6 py-2.5 text-sm font-medium text-foreground shadow-paper transition-colors hover:bg-foreground hover:text-background"
            >
              <span>Explore roadmap</span>
              <ArrowRight className="h-4 w-4" />
            </RouteLink>
          </div>

          <div className="relative lg:col-span-7">
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-[11px] w-px bg-border-strong"
            />
            <div className="space-y-8">
              {TIMELINE.map((item) => (
                <div key={item.phase} className="relative flex gap-6 pl-9">
                  <span
                    aria-hidden="true"
                    className={`absolute top-1.5 left-0 flex h-[23px] w-[23px] items-center justify-center rounded-full border ${
                      item.active
                        ? "border-foreground bg-foreground"
                        : "border-border-strong bg-background"
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        item.active ? "bg-background" : "bg-subtle"
                      }`}
                    />
                  </span>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-[family-name:var(--font-mono)] text-[11px] text-subtle">
                        Phase {item.phase} · {item.window}
                      </span>
                      {item.active && (
                        <span className="rounded-full bg-foreground px-2.5 py-0.5 text-[10px] font-medium text-background">
                          Active
                        </span>
                      )}
                    </div>
                    <h3 className="mt-1.5 font-[family-name:var(--font-display)] text-2xl font-medium text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-muted-foreground">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. OPERATING PRINCIPLES — Flat 4-Column Hairline Row
          ===================================================================== */}
      <section className="border-t border-border bg-background py-24 sm:py-28">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="kicker text-subtle">05 / Operating Principles</p>
              <h2 className="mt-3 text-3xl font-medium tracking-[-0.025em] text-foreground sm:text-4xl">
                Independent by design.
              </h2>
            </div>
            <RouteLink
              to="/principles"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground underline decoration-border-strong underline-offset-4 transition-colors hover:decoration-foreground"
            >
              <span>Read principles</span>
              <ArrowRight className="h-4 w-4" />
            </RouteLink>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {PRINCIPLES_ROW.map((item) => (
              <div key={item.title} className="border-t border-foreground pt-5">
                <h3 className="font-[family-name:var(--font-display)] text-xl font-medium text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          7. QUIET FOLLOW BAND — Warm Stone Strip
          ===================================================================== */}
      <section className="border-t border-border bg-surface py-20 sm:py-24">
        <div className="mx-auto flex max-w-[1220px] flex-col justify-between gap-8 px-5 sm:px-8 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="kicker text-subtle">Official Channels</p>
            <h2 className="mt-3 text-3xl font-medium tracking-[-0.025em] text-foreground sm:text-4xl">
              No loud launches. Follow the work as it matures.
            </h2>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href="https://github.com/nilavuresearch"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-opacity hover:opacity-85"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="https://huggingface.co/nilavuresearch"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-card px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-background"
            >
              <span>Hugging Face</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="https://x.com/nilavuresearch"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-card px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-background"
            >
              <span>X</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
