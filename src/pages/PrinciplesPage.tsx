import { useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";

const COMMITMENTS = [
  {
    id: "ownership",
    index: "01",
    title: "100% Ownership",
    short: "Every model weight, pipeline, and line of code belongs outright to Nilavu.",
    detail:
      "Independent ownership removes pressure to chase quarterly demos, hype cycles, or outside agendas. Research direction is decided strictly by scientific merit.",
  },
  {
    id: "debt",
    index: "02",
    title: "Zero Debt",
    short: "Built with discipline, not burn-rate theater.",
    detail:
      "Operating without debt keeps the lab resilient across market cycles and forces careful engineering efficiency—treating compute and data quality as first-class variables.",
  },
  {
    id: "scratch",
    index: "03",
    title: "Strictly From Scratch",
    short: "Random initialization for core models—zero borrowed foundations.",
    detail:
      "No fine-tuning wrappers over third-party weights and no synthetic distillation from proprietary APIs. Understanding every layer means building every layer.",
  },
];

export function PrinciplesPage() {
  const [openId, setOpenId] = useState("ownership");

  return (
    <>
      <section className="bg-obsidian pt-[132px] pb-20 text-moon-silver sm:pt-[152px] sm:pb-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <p className="font-mono text-[11px] tracking-[0.12em] text-gold uppercase">
            Principles · How Nilavu Operates
          </p>
          <h1 className="font-editorial mt-5 max-w-[18ch] text-[clamp(2.6rem,5.8vw,5rem)] leading-[1.03] font-normal tracking-[-0.025em] text-[#f5f3ee]">
            Independent by design, <em className="italic text-moon-silver">rooted in India.</em>
          </h1>
          <p className="mt-6 max-w-[58ch] text-[17px] leading-[1.68] text-ash">
            Building frontier intelligence from India means holding ourselves to global scientific
            standards without taking shortcuts on ownership, data, or honesty.
          </p>
        </div>
      </section>

      <section className="bg-ivory py-20 text-ink sm:py-28">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="divide-y divide-ivory-rule border-t border-b border-ivory-rule">
            {COMMITMENTS.map((item) => {
              const open = openId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenId(open ? "" : item.id)}
                    className="grid w-full cursor-pointer gap-4 py-8 text-left transition-colors hover:bg-ivory-soft/50 sm:px-3 lg:grid-cols-12 lg:items-center"
                  >
                    <span className="font-mono text-xs text-gold-ink lg:col-span-1">
                      {item.index}
                    </span>
                    <span className="font-editorial text-[clamp(1.8rem,3vw,2.6rem)] leading-[1.08] text-ink lg:col-span-4">
                      {item.title}
                    </span>
                    <span className="text-[16px] text-ink-soft lg:col-span-6">{item.short}</span>
                    <span className="flex lg:col-span-1 lg:justify-end">
                      <ChevronDown
                        className={`h-5 w-5 text-ink transition-transform duration-200 ${
                          open ? "rotate-180" : ""
                        }`}
                      />
                    </span>
                  </button>
                  {open && (
                    <div className="grid border-t border-ivory-rule/60 bg-ivory-soft/45 px-4 py-6 sm:px-6 lg:grid-cols-12">
                      <p className="max-w-[60ch] text-[15.5px] leading-[1.7] text-ink lg:col-start-6 lg:col-span-7">
                        {item.detail}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Official Channels */}
          <div className="mt-20 grid gap-8 border-t border-ivory-rule pt-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-[11px] tracking-[0.12em] text-gold-ink uppercase">
                Official Channels
              </p>
              <p className="mt-3 text-sm leading-[1.65] text-ink-soft">
                The only verified public homes for Nilavu code, future weights, and research notes.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-3 lg:col-span-8">
              <a
                href="https://github.com/nilavuresearch"
                target="_blank"
                rel="noopener noreferrer"
                className="group border-t border-ivory-rule pt-4 transition-colors hover:border-ink"
              >
                <span className="flex items-center justify-between font-editorial text-2xl text-ink">
                  GitHub <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
                <span className="mt-1 block font-mono text-[11px] text-ink-soft">
                  github.com/nilavuresearch
                </span>
              </a>
              <a
                href="https://huggingface.co/nilavuresearch"
                target="_blank"
                rel="noopener noreferrer"
                className="group border-t border-ivory-rule pt-4 transition-colors hover:border-ink"
              >
                <span className="flex items-center justify-between font-editorial text-2xl text-ink">
                  Hugging Face <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
                <span className="mt-1 block font-mono text-[11px] text-ink-soft">
                  huggingface.co/nilavuresearch
                </span>
              </a>
              <a
                href="https://x.com/nilavuresearch"
                target="_blank"
                rel="noopener noreferrer"
                className="group border-t border-ivory-rule pt-4 transition-colors hover:border-ink"
              >
                <span className="flex items-center justify-between font-editorial text-2xl text-ink">
                  X <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
                <span className="mt-1 block font-mono text-[11px] text-ink-soft">
                  x.com/nilavuresearch
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
