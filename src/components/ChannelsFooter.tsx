import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { NilavuMark } from "./NilavuMark.tsx";

const CHANNELS = [
  {
    name: "GitHub",
    handle: "github.com/nilavuresearch",
    role: "Code, Pipelines & Specs",
    href: "https://github.com/nilavuresearch",
  },
  {
    name: "Hugging Face",
    handle: "huggingface.co/nilavuresearch",
    role: "Upcoming Weights & Data Cards",
    href: "https://huggingface.co/nilavuresearch",
  },
  {
    name: "X",
    handle: "x.com/nilavuresearch",
    role: "Research Notes & Updates",
    href: "https://x.com/nilavuresearch",
  },
];

export function ChannelsFooter() {
  return (
    <>
      {/* Closing Status & Channels Banner */}
      <section
        id="channels"
        aria-labelledby="channels-title"
        className="scroll-mt-[80px] border-t border-white/8 py-20 sm:py-24"
      >
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <motion.div
            initial={{ y: 18 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden rounded-[32px] border border-lunar/30 bg-gradient-to-br from-[#0e1e3f]/80 via-[#080d18] to-[#030509] px-6 py-12 text-center shadow-[inset_0_1px_0_rgba(147,197,253,0.18)] sm:px-12 sm:py-16"
          >
            <div
              className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-lunar/20 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -right-20 -bottom-24 h-64 w-64 rounded-full bg-lunar-royal/30 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative z-10 mx-auto max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/6 px-3.5 py-1 font-mono text-[10.5px] font-medium tracking-[0.08em] text-moon uppercase">
                Lab Status · Est. December 2026
              </span>
              <h2
                id="channels-title"
                className="mt-5 font-display text-[clamp(2rem,4.4vw,3.5rem)] leading-[1.08] font-extrabold tracking-[-0.03em] text-ink-primary"
              >
                No fake benchmarks.
                <br />
                <span className="text-lunar-gradient">Just the work.</span>
              </h2>
              <p className="mx-auto mt-4 max-w-[54ch] text-sm leading-[1.65] text-[#cbd5e1] sm:text-base">
                Stingray v0.1 engineering and data auditing are underway. Follow our official
                channels for public code, data cards, and verified releases as they ship.
              </p>
            </div>

            <div className="relative z-10 mx-auto mt-10 grid max-w-4xl gap-4 text-left sm:grid-cols-3">
              {CHANNELS.map((ch) => (
                <a
                  key={ch.name}
                  href={ch.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-2xl border border-white/12 bg-void/70 p-5 backdrop-blur-md transition-all duration-150 hover:border-lunar-bright/50 hover:bg-surface/80 active:scale-[0.99]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10.5px] tracking-[0.06em] text-ink-muted uppercase">
                      {ch.role}
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-lunar-bright transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                  <div className="mt-5">
                    <span className="block font-display text-lg font-bold text-ink-primary">
                      {ch.name}
                    </span>
                    <span className="mt-0.5 block truncate font-mono text-xs text-ink-muted group-hover:text-moon">
                      {ch.handle}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-void py-12">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="flex items-center gap-3">
              <NilavuMark className="h-8 w-8 shrink-0" />
              <div>
                <span className="block font-display text-sm font-extrabold tracking-[0.08em] text-ink-primary">
                  NILAVU
                </span>
                <span className="block font-mono text-[11px] text-ink-muted">
                  Independent AI Research Lab · India
                </span>
              </div>
            </div>

            <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2.5 text-sm text-ink-muted">
              <a href="#paradigm" className="transition-colors hover:text-ink-primary">
                Paradigm
              </a>
              <a href="#architecture" className="transition-colors hover:text-ink-primary">
                Architecture
              </a>
              <a href="#data" className="transition-colors hover:text-ink-primary">
                Open Data
              </a>
              <a href="#roadmap" className="transition-colors hover:text-ink-primary">
                Roadmap
              </a>
              <a
                href="https://github.com/nilavuresearch"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-moon"
              >
                GitHub
              </a>
              <a
                href="https://huggingface.co/nilavuresearch"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-moon"
              >
                Hugging Face
              </a>
              <a
                href="https://x.com/nilavuresearch"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-moon"
              >
                X
              </a>
            </nav>
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-white/8 pt-6 font-mono text-[11.5px] text-ink-faint sm:flex-row sm:items-center">
            <p>© 2026 Nilavu. All rights reserved.</p>
            <p>100% Owned · Zero Debt · Transparent Attribution</p>
          </div>
        </div>
      </footer>
    </>
  );
}
