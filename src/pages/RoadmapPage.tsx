import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { RouteLink } from "../lib/router.tsx";
import { PageHero } from "../components/PageHero.tsx";

const PHASES = [
  {
    id: 0,
    window: "Months 0–6",
    label: "Phase 01",
    status: "In progress",
    active: true,
    title: "Stingray v0.1 & Foundation",
    summary:
      "Stingray v0.1 is in progress—not a finished release. Current focus is clean-data pipelines, provenance auditing, compact from-scratch pretraining, and reproducible baseline ablations.",
    deliverables: [
      "Audited open-data ingestion & filtering pipeline",
      "Compact from-scratch pretraining runs",
      "Initial LLM-JEPA and concept-space ablations",
    ],
  },
  {
    id: 1,
    window: "Months 6–12",
    label: "Phase 02",
    status: "Confidential",
    active: false,
    title: "Evaluation & Scaling Laws",
    summary:
      "Measure what genuinely transfers under disciplined compute before scaling further. Unreleased model names and internal experiments stay private until verified.",
    deliverables: [
      "Controlled post-LLM vs. baseline comparisons",
      "Internal scaling studies on audited corpora",
      "Open documentation of negative findings",
    ],
  },
  {
    id: 2,
    window: "Months 12–18",
    label: "Phase 03",
    status: "Confidential",
    active: false,
    title: "Verifiable Reasoning Loops",
    summary:
      "Layer objective, programmatically checkable rewards and self-play verification onto strong representations to improve reliability on hard reasoning tasks.",
    deliverables: [
      "Deterministic verifier harnesses",
      "Self-play training experiments",
      "Robustness & error-mode audits",
    ],
  },
  {
    id: 3,
    window: "Months 18–24",
    label: "Phase 04",
    status: "Working horizon",
    active: false,
    title: "Public Releases & Artifacts",
    summary:
      "Publish verified research logs, data cards, and model releases when they are genuinely ready to withstand independent scrutiny from the global research community.",
    deliverables: [
      "Public technical write-ups & Data Cards",
      "Reproducible release artifacts on GitHub & Hugging Face",
      "Long-horizon frontier continuation",
    ],
  },
];

export function RoadmapPage() {
  const [selected, setSelected] = useState(0);
  const phase = PHASES[selected];

  return (
    <>
      <PageHero
        breadcrumb="Roadmap"
        eyebrow="Two-Year Horizon"
        titlePrefix="Two years of work,"
        titleAccent="built in quiet phases."
        description="Stingray v0.1 is the only publicly named work in progress. Unreleased research and future models stay confidential until results are ready to verify."
        stats={[
          { value: "4", label: "Phases" },
          { value: "24m", label: "Working horizon" },
          { value: "v0.1", label: "Active milestone" },
          { value: "Open", label: "Final artifacts" },
        ]}
      />

      <section className="bg-background py-20 sm:py-24">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <p className="kicker text-subtle">Select a Phase</p>
            <div className="inline-flex flex-wrap gap-1 rounded-full border border-border bg-card p-1">
              {PHASES.map((p) => {
                const isSel = p.id === selected;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setSelected(p.id)}
                    aria-pressed={isSel}
                    className={`cursor-pointer rounded-full px-4 py-1.5 font-[family-name:var(--font-mono)] text-[11px] font-medium transition-colors ${
                      isSel
                        ? "bg-foreground text-background"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {p.label} · {p.window}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mb-10 rounded-xl border border-border bg-card px-6 py-4">
            <input
              type="range"
              min={0}
              max={3}
              step={1}
              value={selected}
              onChange={(e) => setSelected(Number(e.target.value))}
              aria-label="Scrub through the two-year roadmap phases"
              className="w-full cursor-pointer accent-[#111110]"
            />
          </div>

          <div className="grid gap-10 rounded-2xl border border-border bg-card p-8 shadow-paper sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-[family-name:var(--font-mono)] text-[11px] text-subtle">
                  {phase.label} · {phase.window}
                </span>
                <span
                  className={`rounded-full px-3 py-0.5 text-[11px] font-medium ${
                    phase.active
                      ? "bg-foreground text-background"
                      : "border border-border text-muted-foreground"
                  }`}
                >
                  {phase.status}
                </span>
              </div>

              <h2 className="mt-4 text-3xl font-medium text-foreground sm:text-4xl lg:text-[2.75rem]">
                {phase.title}
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                {phase.summary}
              </p>
            </div>

            <div className="rounded-xl border border-border bg-background p-6 lg:col-span-5">
              <p className="kicker text-subtle">Focus Areas</p>
              <ul className="mt-4 divide-y divide-border">
                {phase.deliverables.map((d) => (
                  <li key={d} className="py-3 text-sm text-foreground">
                    {d}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-subtle">
                Working editorial horizon—not a promise of public launch dates.
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-8">
            <p className="text-sm text-muted-foreground">
              Want to understand how Nilavu stays independent?
            </p>
            <RouteLink
              to="/principles"
              className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-2.5 text-xs font-medium text-background transition-opacity hover:opacity-85"
            >
              <span>Read our principles</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </RouteLink>
          </div>
        </div>
      </section>
    </>
  );
}
