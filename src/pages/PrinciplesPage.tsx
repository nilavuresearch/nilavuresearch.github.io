import { useState } from "react";
import { ArrowUpRight, Check, ChevronDown, Copy } from "lucide-react";
import { PageHero } from "../components/PageHero.tsx";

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

const CHANNELS = [
  {
    id: "github",
    name: "GitHub",
    handle: "github.com/nilavuresearch",
    url: "https://github.com/nilavuresearch",
    note: "Source code, tooling, and future public releases.",
  },
  {
    id: "huggingface",
    name: "Hugging Face",
    handle: "huggingface.co/nilavuresearch",
    url: "https://huggingface.co/nilavuresearch",
    note: "Future model weights, datasets, and Data Cards.",
  },
  {
    id: "x",
    name: "X",
    handle: "x.com/nilavuresearch",
    url: "https://x.com/nilavuresearch",
    note: "Research notes and quiet milestone updates.",
  },
];

export function PrinciplesPage() {
  const [openId, setOpenId] = useState("ownership");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 1800);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  return (
    <>
      <PageHero
        breadcrumb="Principles"
        eyebrow="How Nilavu Operates"
        titlePrefix="Independent by design,"
        titleAccent="rooted in India."
        description="Building frontier intelligence from India means holding ourselves to global scientific standards without taking shortcuts on ownership, data, or honesty."
        stats={[
          { value: "100%", label: "Owned" },
          { value: "₹0", label: "External debt" },
          { value: "0", label: "Borrowed weights" },
          { value: "3", label: "Official channels" },
        ]}
      />

      <section className="bg-background py-20 sm:py-24">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <div className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card shadow-paper">
            {COMMITMENTS.map((item) => {
              const open = openId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenId(open ? "" : item.id)}
                    className="grid w-full cursor-pointer gap-4 p-6 text-left transition-colors hover:bg-surface/45 sm:p-8 lg:grid-cols-12 lg:items-center"
                  >
                    <span className="font-[family-name:var(--font-mono)] text-xs text-subtle lg:col-span-1">
                      {item.index}
                    </span>
                    <span className="font-[family-name:var(--font-display)] text-2xl font-medium text-foreground sm:text-3xl lg:col-span-4">
                      {item.title}
                    </span>
                    <span className="text-sm text-muted-foreground sm:text-[15px] lg:col-span-6">
                      {item.short}
                    </span>
                    <span className="flex lg:col-span-1 lg:justify-end">
                      <ChevronDown
                        className={`h-4 w-4 text-foreground transition-transform duration-200 ${
                          open ? "rotate-180" : ""
                        }`}
                      />
                    </span>
                  </button>
                  {open && (
                    <div className="border-t border-border bg-background/70 px-6 py-6 sm:px-8 lg:grid lg:grid-cols-12">
                      <p className="max-w-2xl text-sm leading-relaxed text-foreground sm:text-[15.5px] lg:col-start-6 lg:col-span-7">
                        {item.detail}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-20">
            <p className="kicker text-subtle">Official Channels</p>
            <h2 className="mt-3 text-3xl font-medium text-foreground sm:text-4xl">
              Only verified public homes.
            </h2>

            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {CHANNELS.map((ch) => {
                const copied = copiedId === ch.id;
                return (
                  <div
                    key={ch.id}
                    className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-paper"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <h3 className="font-[family-name:var(--font-display)] text-2xl font-medium text-foreground">
                          {ch.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => handleCopy(ch.id, ch.url)}
                          className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-border bg-background px-3 py-1 text-[11px] font-medium text-foreground transition-colors hover:bg-surface"
                        >
                          {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                          <span>{copied ? "Copied" : "Copy"}</span>
                        </button>
                      </div>
                      <p className="mt-2 font-[family-name:var(--font-mono)] text-xs text-subtle">
                        {ch.handle}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                        {ch.note}
                      </p>
                    </div>

                    <a
                      href={ch.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex items-center justify-center gap-1.5 rounded-full bg-foreground px-5 py-2.5 text-xs font-medium text-background transition-opacity hover:opacity-85"
                    >
                      <span>Open {ch.name}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
