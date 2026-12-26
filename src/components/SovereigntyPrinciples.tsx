import { motion } from "motion/react";
import { FileCheck2, Landmark, Layers, Scale } from "lucide-react";

const PRINCIPLES = [
  {
    title: "100% Ownership",
    body: "Architectures, training pipelines, code, and weights owned outright—no investor lock-in and no borrowed foundations.",
    icon: Landmark,
  },
  {
    title: "Zero Debt",
    body: "Independent, compute-disciplined, and built for scientific compounding rather than burn-rate theater.",
    icon: Scale,
  },
  {
    title: "Strictly From Scratch",
    body: "Every core model starts from random initialization. Zero fine-tuned wrappers and zero proprietary API distillation.",
    icon: Layers,
  },
  {
    title: "Transparent Attribution",
    body: "Full credit for every open corpus and clear documentation of negative results, ablations, and failures.",
    icon: FileCheck2,
  },
];

export function SovereigntyPrinciples() {
  return (
    <section
      id="principles"
      aria-labelledby="principles-title"
      className="relative scroll-mt-[80px] border-t border-white/8 bg-[#030509] py-20 sm:py-28"
    >
      <div className="bg-lunar-grid pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />
      <div className="relative z-10 mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Centered Manifesto Statement */}
        <motion.div
          initial={{ y: 16 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="nilavu-card-accent mx-auto mb-12 max-w-4xl rounded-[28px] px-7 py-10 text-center sm:mb-14 sm:px-14 sm:py-14"
        >
          <span className="font-mono text-[11px] font-medium tracking-[0.09em] text-lunar-bright uppercase">
            05 · Sovereignty &amp; Conviction
          </span>
          <h2 id="principles-title" className="sr-only">
            Nilavu Sovereignty Principles
          </h2>
          <blockquote className="mt-5 font-display text-[clamp(1.35rem,2.7vw,2.15rem)] leading-[1.35] font-semibold tracking-[-0.02em] text-ink-primary">
            &ldquo;Frontier intelligence cannot be rented. Nilavu exists to build, own, and openly
            verify every layer—from{" "}
            <span className="text-lunar-gradient font-bold">audited data</span> and{" "}
            <span className="text-lunar-gradient font-bold">post-LLM architecture</span> to final
            weights—with zero debt and zero shortcuts.&rdquo;
          </blockquote>
        </motion.div>

        {/* 4 Principles Grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PRINCIPLES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ y: 16 }}
                whileInView={{ y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.42, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="nilavu-card rounded-2xl p-6"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-lunar/25 bg-lunar/10 text-lunar-bright">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-lg font-bold text-ink-primary">{item.title}</h3>
                <p className="mt-2 text-sm leading-[1.6] text-ink-muted">{item.body}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
