import { motion } from "motion/react";
import { Compass, Cpu, Lock, Sparkles } from "lucide-react";

const PHASES = [
  {
    step: "PHASE 01",
    status: "Active · In Progress",
    title: "Stingray v0.1",
    body: "Clean-data ingestion pipelines, strict license auditing, compact from-scratch pretraining runs, and foundational LLM-JEPA and concept-space ablations.",
    active: true,
    icon: Sparkles,
  },
  {
    step: "PHASE 02",
    status: "Confidential",
    title: "Scaled Latent Research",
    body: "Expanded NCM and LCM experiments driven by reproducible scaling laws under disciplined compute. Unreleased architectures stay private until verified.",
    active: false,
    icon: Cpu,
  },
  {
    step: "PHASE 03",
    status: "Confidential",
    title: "RLVR & Self-Play",
    body: "Integrating deterministic verifiable-reward pipelines and structured self-play loops to push reasoning reliability beyond surface imitation.",
    active: false,
    icon: Compass,
  },
  {
    step: "PHASE 04",
    status: "2-Year Horizon",
    title: "Frontier Models",
    body: "Full-scale foundation models built end-to-end on Nilavu's owned stack—targeting global frontier parity and leadership from India.",
    active: false,
    icon: Lock,
  },
];

export function RoadmapSection() {
  return (
    <section
      id="roadmap"
      aria-labelledby="roadmap-title"
      className="relative scroll-mt-[80px] border-t border-white/8 py-20 sm:py-28"
    >
      <div className="pointer-events-none absolute top-0 left-1/2 h-px w-[min(90%,52rem)] -translate-x-1/2 glow-divider opacity-65" aria-hidden="true" />
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="mb-12 max-w-2xl sm:mb-14">
          <span className="font-mono text-[11px] font-medium tracking-[0.09em] text-lunar-bright uppercase">
            04 · 2-Year Roadmap
          </span>
          <h2
            id="roadmap-title"
            className="mt-3 font-display text-[clamp(2rem,4vw,3.35rem)] leading-[1.1] font-extrabold tracking-[-0.03em] text-ink-primary"
          >
            Built in Disciplined Phases.
          </h2>
          <p className="mt-4 text-base leading-[1.65] text-ink-muted sm:text-lg">
            Stingray v0.1 is the only prototype publicly disclosed. Subsequent releases stay
            confidential until architectures, data cards, and results are ready to withstand
            scrutiny.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {PHASES.map((phase, idx) => {
            const Icon = phase.icon;
            return (
              <motion.article
                key={phase.step}
                initial={{ y: 18 }}
                whileInView={{ y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.42, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                className={`flex flex-col rounded-3xl p-6 transition-all duration-200 ${
                  phase.active
                    ? "nilavu-card-accent"
                    : "nilavu-card hover:border-white/22"
                }`}
              >
                <div className="mb-6 flex items-center justify-between gap-2">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-2xl border ${
                      phase.active
                        ? "border-status-active/40 bg-status-active/12 text-status-active"
                        : "border-white/12 bg-surface/80 text-ink-muted"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-[11px] font-medium tracking-[0.08em] text-ink-faint tabular-nums">
                    {phase.step}
                  </span>
                </div>

                <div className="mb-3 flex items-center gap-2">
                  {phase.active ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-status-active/35 bg-status-active/12 px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-[0.06em] text-status-active uppercase">
                      <span className="h-1.5 w-1.5 rounded-full bg-status-active" />
                      {phase.status}
                    </span>
                  ) : (
                    <span className="inline-flex items-center rounded-full border border-white/12 bg-white/4 px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-[0.06em] text-ink-muted uppercase">
                      {phase.status}
                    </span>
                  )}
                </div>

                <h3 className="font-display text-xl font-bold text-ink-primary">{phase.title}</h3>
                <p className="mt-2.5 text-sm leading-[1.62] text-ink-secondary">{phase.body}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
