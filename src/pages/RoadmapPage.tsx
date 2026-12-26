import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { RouteLink } from "../lib/router.tsx";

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
      <section className="bg-obsidian pt-[132px] pb-20 text-moon-silver sm:pt-[152px] sm:pb-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <p className="font-mono text-[11px] tracking-[0.12em] text-gold uppercase">
            Roadmap · Two-Year Horizon
          </p>
          <h1 className="font-editorial mt-5 max-w-[18ch] text-[clamp(2.6rem,5.8vw,5rem)] leading-[1.03] font-normal tracking-[-0.025em] text-[#f5f3ee]">
            Two years of work, <em className="italic text-moon-silver">built in quiet phases.</em>
          </h1>
          <p className="mt-6 max-w-[58ch] text-[17px] leading-[1.68] text-ash">
            Stingray v0.1 is the only publicly named work in progress. Unreleased research and
            future models stay confidential until results are ready to verify.
          </p>
        </div>
      </section>

      <section className="bg-ivory py-20 text-ink sm:py-28">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          {/* Interactive Horizontal Timeline Scrubber */}
          <div className="mb-12">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {PHASES.map((p) => {
                const isSel = p.id === selected;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setSelected(p.id)}
                    aria-pressed={isSel}
                    className={`cursor-pointer border-t-2 pt-4 pb-2 text-left transition-colors ${
                      isSel
                        ? "border-ink text-ink"
                        : "border-ivory-rule text-ink-soft hover:border-ink/45"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] uppercase tracking-[0.08em]">
                        {p.label}
                      </span>
                      {p.active && <span className="h-2 w-2 rounded-full bg-gold-ink" aria-hidden="true" />}
                    </div>
                    <p className="mt-1 font-mono text-[11px] text-ink-soft tabular-nums">
                      {p.window}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="mt-4">
              <input
                type="range"
                min={0}
                max={3}
                step={1}
                value={selected}
                onChange={(e) => setSelected(Number(e.target.value))}
                aria-label="Scrub through the two-year roadmap phases"
                className="w-full cursor-pointer accent-[#0d1117]"
              />
            </div>
          </div>

          {/* Focused Phase Detail */}
          <div className="grid gap-10 border-t border-ivory-rule pt-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-[11px] tracking-[0.1em] text-gold-ink uppercase">
                  {phase.label} · {phase.window}
                </span>
                <span
                  className={`font-mono text-[10.5px] uppercase tracking-[0.08em] ${
                    phase.active ? "text-ink font-medium" : "text-ink-soft"
                  }`}
                >
                  — {phase.status}
                </span>
              </div>
              <h2 className="font-editorial mt-4 text-[clamp(2.1rem,4vw,3.4rem)] leading-[1.08] text-ink">
                {phase.title}
              </h2>
              <p className="mt-5 max-w-[58ch] text-[16.5px] leading-[1.7] text-ink-soft">
                {phase.summary}
              </p>
            </div>

            <div className="lg:col-span-5">
              <p className="font-mono text-[10.5px] tracking-[0.1em] text-gold-ink uppercase">
                Focus Areas
              </p>
              <ul className="mt-4 divide-y divide-ivory-rule border-t border-b border-ivory-rule">
                {phase.deliverables.map((d) => (
                  <li key={d} className="py-3.5 text-sm leading-[1.55] text-ink">
                    {d}
                  </li>
                ))}
              </ul>
              <p className="mt-4 font-mono text-[11px] leading-[1.6] text-ink-soft">
                Working editorial horizon—not a promise of public launch dates.
              </p>
            </div>
          </div>

          <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-ivory-rule pt-8">
            <p className="text-sm text-ink-soft">
              Want to understand how Nilavu stays independent?
            </p>
            <RouteLink
              to="/principles"
              className="link-underline text-sm font-medium text-ink hover:text-gold-ink"
            >
              <span>Read our principles</span>
              <ArrowRight className="h-4 w-4" />
            </RouteLink>
          </div>
        </div>
      </section>
    </>
  );
}
