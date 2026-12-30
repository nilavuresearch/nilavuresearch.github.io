import { useState } from "react";
import { ArrowRight, CheckCircle2, Eye, Scale, ShieldCheck, Terminal } from "lucide-react";
import { RouteLink } from "../lib/router.tsx";
import { PageHero } from "../components/PageHero.tsx";

const PILLARS = [
  {
    icon: Terminal,
    title: "Objective Verification",
    body: "Fluency is easy to fake; correctness is not. Wherever a task admits a deterministic check—math, proofs, unit tests, formal constraints—evaluation relies on the checker, not subjective style.",
  },
  {
    icon: Eye,
    title: "Epistemic Honesty",
    body: "We distinguish architectural hypotheses from demonstrated results. Negative findings, known failure modes, and uncertainty boundaries are documented plainly instead of hidden in footnotes.",
  },
  {
    icon: Scale,
    title: "Anti-Sycophancy & Grounding",
    body: "Models optimized purely for human approval learn to flatter users. Grounding reward signals in verifiable truth pushes systems toward accuracy over pleasing agreement.",
  },
  {
    icon: ShieldCheck,
    title: "Clean Data Provenance",
    body: "Safety begins before the first gradient step. Auditing sources for legality, consent, PII scrubbing, and attribution removes entire classes of downstream harm and opacity.",
  },
];

const RELEASE_GATES = [
  {
    id: "lineage",
    code: "G1",
    title: "Provenance & Data Card Complete",
    desc: "Every upstream corpus, license boundary, filtering rule, and attribution requirement is documented accurately.",
  },
  {
    id: "repro",
    code: "G2",
    title: "Reproducible Evaluation Harness",
    desc: "Claims are accompanied by exact prompts, scripts, or deterministic test suites so independent researchers can verify them.",
  },
  {
    id: "limits",
    code: "G3",
    title: "Known Limitations Disclosed",
    desc: "Failure modes, out-of-distribution weaknesses, and domains where the system should not be trusted are stated up front.",
  },
  {
    id: "init",
    code: "G4",
    title: "Independent Weight Lineage",
    desc: "Confirmed random initialization for core models with zero undocumented third-party weights or proprietary API distillation.",
  },
  {
    id: "safety",
    code: "G5",
    title: "Responsible Capability Review",
    desc: "Before publishing weights or code publicly, check for obvious misuse vectors, PII leakage, and unsafe failure behavior.",
  },
];

export function SafetyPage() {
  const [checked, setChecked] = useState<string[]>(["lineage", "repro"]);

  const toggle = (id: string) => {
    setChecked((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <>
      <PageHero
        breadcrumb="Safety"
        eyebrow="Verification & Responsible Science"
        titlePrefix="Trust requires"
        titleAccent="something checkable."
        description="Nilavu treats safety and scientific rigor as the same discipline: build transparently, verify objectively, and refuse to publish what cannot withstand scrutiny."
        stats={[
          { value: "5", label: "Release gates" },
          { value: "0", label: "Hidden sources" },
          { value: "100%", label: "Honesty standard" },
          { value: "r∈{0,1}", label: "Objective checks" },
        ]}
      />

      {/* Four Verification Pillars */}
      <section className="bg-background py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="eyebrow-dash text-gold-ink">Core Stance</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-foreground sm:text-4xl">
              Safety is built in, not bolted on.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              Instead of relying on superficial output filters alone, we focus on cleaner training
              data, verifiable training objectives, and strict scientific honesty.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="flex gap-5 rounded-3xl border border-border bg-card p-7 shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lift"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent text-gold-ink">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-foreground">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {pillar.body}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Pre-Release Gate Checklist */}
      <section className="border-t border-border bg-muted/55 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="eyebrow-dash text-gold-ink">Release Gate Standard</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-foreground sm:text-4xl">
                Five gates before anything ships.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                This interactive view illustrates the standard any public Nilavu artifact must clear
                before release. Click gates to inspect progress conceptually.
              </p>

              <div className="mt-7 rounded-2xl border border-border bg-card p-5 shadow-soft">
                <div className="flex items-baseline justify-between">
                  <span className="font-[family-name:var(--font-mono)] text-[11px] font-semibold tracking-[0.12em] text-gold-ink uppercase">
                    Preview Checklist
                  </span>
                  <span className="font-[family-name:var(--font-display)] text-2xl font-semibold text-foreground tabular-nums">
                    {checked.length}/{RELEASE_GATES.length}
                  </span>
                </div>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-secondary">
                  <div
                    className="bg-gold h-full rounded-full transition-all duration-300"
                    style={{ width: `${(checked.length / RELEASE_GATES.length) * 100}%` }}
                  />
                </div>
                <p className="mt-2.5 text-[11px] text-muted-foreground">
                  Interactive demonstration of Nilavu&rsquo;s release criteria—not live status.
                </p>
              </div>
            </div>

            <div className="space-y-3 lg:col-span-8">
              {RELEASE_GATES.map((gate) => {
                const isDone = checked.includes(gate.id);
                return (
                  <button
                    key={gate.id}
                    type="button"
                    aria-pressed={isDone}
                    onClick={() => toggle(gate.id)}
                    className={`flex w-full cursor-pointer items-start gap-4 rounded-3xl border p-6 text-left transition-all ${
                      isDone
                        ? "border-primary bg-card shadow-soft"
                        : "border-border bg-card/75 hover:border-foreground/30"
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-colors ${
                        isDone
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-background text-muted-foreground"
                      }`}
                    >
                      <CheckCircle2 className="h-4 w-4" />
                    </span>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-[family-name:var(--font-mono)] text-[11px] font-semibold text-gold-ink">
                          {gate.code}
                        </span>
                        <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-foreground">
                          {gate.title}
                        </h3>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                        {gate.desc}
                      </p>
                    </div>
                  </button>
                );
              })}

              <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-border bg-card px-7 py-5 shadow-soft">
                <p className="text-sm text-muted-foreground">
                  Inspect how we audit candidate datasets under Gate G1.
                </p>
                <RouteLink
                  to="/data"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary-deep"
                >
                  <span>Open Data Ledger</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </RouteLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
