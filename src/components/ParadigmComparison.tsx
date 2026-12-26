import { motion } from "motion/react";
import { Check, X } from "lucide-react";

const LEGACY_ITEMS = [
  "Sequential subword prediction (Token → Token), forcing local guessing over structured planning",
  "Massive capacity spent memorizing surface phrasing and lexical noise",
  "Alignment dominated by subjective RLHF preferences prone to reward hacking",
  "Opaque web scrapes, legal uncertainty, and distilled wrapper ecosystems",
];

const NILAVU_ITEMS = [
  "Hierarchical parallel concepts (NCM) & continuous semantic reasoning (LCM)",
  "Joint-embedding predictive alignment in abstract latent space (LLM-JEPA)",
  "RLVR & self-play grounded in mathematically and programmatically verifiable rewards",
  "100% from-scratch weights trained only on audited open and public-domain corpora",
];

export function ParadigmComparison() {
  return (
    <section
      id="paradigm"
      aria-labelledby="paradigm-title"
      className="relative scroll-mt-[80px] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <motion.div
          initial={{ y: 16 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-12 max-w-2xl text-center sm:mb-16"
        >
          <span className="font-mono text-[11px] font-medium tracking-[0.09em] text-lunar-bright uppercase">
            01 · The Paradigm Shift
          </span>
          <h2
            id="paradigm-title"
            className="mt-3 font-display text-[clamp(2rem,4vw,3.35rem)] leading-[1.1] font-extrabold tracking-[-0.03em] text-ink-primary"
          >
            Why Post-LLM.
          </h2>
          <p className="mt-4 text-base leading-[1.65] text-ink-muted sm:text-lg">
            Scaling token prediction hits diminishing returns on reasoning, efficiency, and
            reliability. Nilavu builds on a fundamentally different unit of thought.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:gap-7">
          {/* Legacy LLMs */}
          <motion.div
            initial={{ y: 18 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="nilavu-card rounded-3xl p-6 sm:p-9"
          >
            <div className="mb-7 flex items-center gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/4 text-ink-muted">
                <X className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-ink-primary sm:text-2xl">
                  Conventional Token LLMs
                </h3>
                <p className="font-mono text-[11px] tracking-[0.06em] text-ink-faint uppercase">
                  Legacy Paradigm
                </p>
              </div>
            </div>

            <ul className="space-y-4 sm:space-y-5">
              {LEGACY_ITEMS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm leading-[1.6] text-ink-muted sm:text-[15px]"
                >
                  <X className="mt-1 h-4 w-4 shrink-0 text-ink-faint" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* The Nilavu Stack */}
          <motion.div
            initial={{ y: 18 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.45, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="nilavu-card-accent relative overflow-hidden rounded-3xl p-6 sm:p-9"
          >
            <div
              className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-lunar/15 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative z-10 mb-7 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-lunar/35 bg-lunar/15 text-lunar-bright">
                  <Check className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-ink-primary sm:text-2xl">
                    The Nilavu Stack
                  </h3>
                  <p className="font-mono text-[11px] tracking-[0.06em] text-lunar-bright uppercase">
                    Post-LLM Architecture
                  </p>
                </div>
              </div>
              <span className="rounded-full border border-lunar/40 bg-lunar/12 px-3 py-1 font-mono text-[10px] font-medium tracking-[0.08em] text-moon uppercase">
                First Principles
              </span>
            </div>

            <ul className="relative z-10 space-y-4 sm:space-y-5">
              {NILAVU_ITEMS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm leading-[1.6] text-ink-secondary sm:text-[15px]"
                >
                  <Check
                    className="mt-1 h-4 w-4 shrink-0 text-lunar-bright"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
