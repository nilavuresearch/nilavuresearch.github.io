import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { LatentFieldCanvas } from "./LatentFieldCanvas.tsx";

const HERO_SPECS = [
  { key: "Active Prototype", value: "Stingray v0.1", live: true },
  { key: "Research Stack", value: "NCM · LCM · LLM-JEPA · RLVR", live: false },
  { key: "Training Data", value: "Audited Open Corpora", live: false },
  { key: "Independence", value: "100% Owned · Zero Debt", live: false },
];

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-obsidian bg-lunar-grid pt-[102px] pb-7 sm:pt-[110px] sm:pb-8"
    >
      {/* Atmospheric layers */}
      <div className="bg-lunar-mesh pointer-events-none absolute inset-0" aria-hidden="true" />
      <LatentFieldCanvas />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-obsidian via-obsidian/75 to-transparent"
        aria-hidden="true"
      />

      {/* Main Centered Monument */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1200px] flex-1 flex-col items-center justify-center px-5 text-center sm:px-8">
        <motion.div
          initial={{ y: 12 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-lunar/35 bg-lunar/10 px-4 py-1.5 backdrop-blur-md"
        >
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-status-active opacity-65" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-status-active" />
          </span>
          <span className="font-mono text-[11px] font-medium tracking-[0.08em] text-moon uppercase">
            Independent Frontier AI Lab · India
          </span>
        </motion.div>

        <motion.h1
          id="hero-title"
          initial={{ y: 14 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-[16ch] font-display text-[clamp(2.6rem,6.6vw,5.4rem)] leading-[1.04] font-extrabold tracking-[-0.036em] text-ink-primary sm:max-w-none"
        >
          Building India&apos;s Frontier AI
          <br />
          <span className="text-lunar-gradient">Beyond the Token.</span>
        </motion.h1>

        <motion.p
          initial={{ y: 14 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.52, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 max-w-[60ch] text-[clamp(1rem,1.38vw,1.18rem)] leading-[1.6] text-ink-secondary"
        >
          Nilavu engineers post-LLM foundation models strictly from scratch—moving past surface
          next-token prediction toward concept-space reasoning, verifiable RLVR rewards, and
          audited open data.
        </motion.p>

        <motion.div
          initial={{ y: 14 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.54, delay: 0.09, ease: [0.22, 1, 0.36, 1] }}
          className="mt-7 flex w-full flex-col items-center justify-center gap-3.5 sm:w-auto sm:flex-row sm:gap-4"
        >
          <a
            href="#architecture"
            className="cta-lunar-glow group inline-flex w-full items-center justify-center gap-2 rounded-full bg-lunar px-7 py-3.5 text-sm font-bold text-[#030509] transition-all duration-150 hover:bg-lunar-bright active:scale-[0.98] sm:w-auto"
          >
            <span>Explore Architecture</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
          </a>

          <a
            href="#roadmap"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-elevated/85 px-7 py-3.5 text-sm font-semibold text-ink-primary backdrop-blur-md transition-all duration-150 hover:border-white/30 hover:bg-elevated-hover active:scale-[0.98] sm:w-auto"
          >
            <span>2-Year Roadmap</span>
          </a>
        </motion.div>
      </div>

      {/* Bottom 4-Column Hairline Spec Strip */}
      <div className="relative z-10 mx-auto mt-10 w-full max-w-[1200px] px-5 sm:mt-11 sm:px-8">
        <div className="nilavu-card grid grid-cols-1 divide-y divide-white/10 rounded-2xl sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {HERO_SPECS.map((spec) => (
            <div
              key={spec.key}
              className="flex flex-col gap-1.5 px-5 py-4 sm:border-b sm:border-white/8 lg:border-b-0"
            >
              <span className="font-mono text-[10.5px] font-medium tracking-[0.08em] text-ink-muted uppercase">
                {spec.key}
              </span>
              <span className="flex items-center gap-2 font-mono text-[13px] font-medium text-ink-primary tabular-nums">
                {spec.live && (
                  <span
                    className="inline-block h-1.5 w-1.5 rounded-full bg-status-active shadow-[0_0_8px_rgba(56,189,248,0.85)]"
                    aria-hidden="true"
                  />
                )}
                {spec.value}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="glow-divider pointer-events-none absolute right-0 bottom-0 left-0 opacity-75" aria-hidden="true" />
    </section>
  );
}
