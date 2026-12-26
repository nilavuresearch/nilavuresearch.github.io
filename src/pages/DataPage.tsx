import { useState } from "react";
import { ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import { RouteLink } from "../lib/router.tsx";

type DataCategory = "all" | "public_domain" | "open_license" | "sovereign";

interface DataSource {
  id: string;
  name: string;
  steward: string;
  scale: string;
  categoryTags: DataCategory[];
  classification: string;
  reviewStatus: string;
  summary: string;
  attributionNote: string;
  url: string;
}

const DATA_SOURCES: DataSource[] = [
  {
    id: "common-pile",
    name: "The Common Pile v0.1",
    steward: "EleutherAI & Partners",
    scale: "8 TB text · 30 domains",
    categoryTags: ["public_domain", "open_license"],
    classification: "Public Domain & Open Licenses (Open Def. 2.1)",
    reviewStatus: "Source-audited candidate corpus",
    summary:
      "Curated exclusively from materials in the public domain or carrying explicit open licenses permitting access, use, modification, and sharing—spanning academic papers, code, government/legal records, encyclopedias, and education.",
    attributionNote:
      "Mixed open corpus: public-domain subsets and open-licensed subsets carry distinct upstream attribution rules. Tracked per-source before ingestion.",
    url: "https://www.eleuther.ai/",
  },
  {
    id: "common-corpus",
    name: "Common Corpus",
    steward: "PleIAs",
    scale: "2.2T–2.5T+ tokens · Multilingual",
    categoryTags: ["public_domain", "open_license"],
    classification: "Public Domain (1.1T+ tokens) & Permissive (CC-BY, CC0, MIT, Apache 2.0, BSD)",
    reviewStatus: "Source-audited candidate corpus",
    summary:
      "Large multilingual dataset built with explicit legal lineage tracking—including Berne Convention status checks, PII scrubbing, and toxicity filtering—designed for transparent and verifiable pretraining.",
    attributionNote:
      "Distinguishes pure public-domain documents from CC-BY and permissive code licenses so upstream attribution requirements are preserved accurately.",
    url: "https://huggingface.co/PleIAs/common_corpus",
  },
  {
    id: "aikosh",
    name: "AIKosh",
    steward: "IndiaAI Mission · MeitY",
    scale: "National public & Indic repository",
    categoryTags: ["sovereign", "open_license"],
    classification: "Sovereign Public Digital Infrastructure (Per-dataset terms apply)",
    reviewStatus: "Reviewed per individual dataset",
    summary:
      "India's unified national platform for AI-ready datasets across governance, agriculture, law, healthcare, and Indic languages (with Bhashini speech and text integration).",
    attributionNote:
      "Important distinction: openly accessible on AIKosh does NOT automatically mean unrestricted public domain. Every dataset is audited individually for license terms before use.",
    url: "https://aikosh.indiaai.gov.in/",
  },
];

const FILTERS: { id: DataCategory; label: string }[] = [
  { id: "all", label: "All Sources" },
  { id: "public_domain", label: "Public Domain" },
  { id: "open_license", label: "Open Licenses" },
  { id: "sovereign", label: "Sovereign India" },
];

export function DataPage() {
  const [filter, setFilter] = useState<DataCategory>("all");
  const [expandedId, setExpandedId] = useState<string>("common-pile");

  const visible = DATA_SOURCES.filter(
    (s) => filter === "all" || s.categoryTags.includes(filter)
  );

  return (
    <>
      <section className="bg-obsidian pt-[132px] pb-20 text-moon-silver sm:pt-[152px] sm:pb-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <p className="font-mono text-[11px] tracking-[0.12em] text-gold uppercase">
            Data · Provenance &amp; Permissions Ledger
          </p>
          <h1 className="font-editorial mt-5 max-w-[18ch] text-[clamp(2.6rem,5.8vw,5rem)] leading-[1.03] font-normal tracking-[-0.025em] text-[#f5f3ee]">
            Only data we can <em className="italic text-moon-silver">account for.</em>
          </h1>
          <p className="mt-6 max-w-[58ch] text-[17px] leading-[1.68] text-ash">
            Zero pirated scrapes. Zero distillation from closed APIs. Every candidate corpus is
            reviewed for provenance, licensing clarity, and proper attribution.
          </p>
        </div>
      </section>

      <section className="bg-ivory py-20 text-ink sm:py-28">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          {/* Distinction Callout */}
          <div className="mb-12 border-l-2 border-gold-ink pl-5">
            <p className="font-mono text-[11px] tracking-[0.08em] text-gold-ink uppercase">
              Provenance Standard
            </p>
            <p className="mt-1.5 max-w-[68ch] text-[15.5px] leading-[1.65] text-ink-soft">
              <strong className="font-semibold text-ink">Openly accessible</strong> is not the same
              as <strong className="font-semibold text-ink">unrestricted public domain</strong>.
              Nilavu tracks attribution and license obligations separately for every subset rather
              than treating all open data as identical.
            </p>
          </div>

          {/* Filters */}
          <div className="mb-8 flex flex-wrap gap-2.5" role="group" aria-label="Filter data sources">
            {FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  className={`cursor-pointer rounded-full px-4 py-1.5 font-mono text-[11px] tracking-[0.04em] transition-colors ${
                    active
                      ? "bg-ink text-ivory"
                      : "border border-ivory-rule text-ink-soft hover:border-ink/40"
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>

          {/* Ledger Table / Accordion */}
          <div className="divide-y divide-ivory-rule border-t border-b border-ivory-rule">
            {visible.map((source) => {
              const open = expandedId === source.id;
              return (
                <article key={source.id}>
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setExpandedId(open ? "" : source.id)}
                    className="grid w-full cursor-pointer gap-3 py-7 text-left transition-colors hover:bg-ivory-soft/50 sm:px-3 lg:grid-cols-12 lg:items-center"
                  >
                    <div className="lg:col-span-4">
                      <h2 className="font-editorial text-[1.8rem] leading-[1.15] text-ink">
                        {source.name}
                      </h2>
                      <p className="mt-1 font-mono text-[11px] text-ink-soft">{source.steward}</p>
                    </div>
                    <p className="font-mono text-xs text-ink lg:col-span-3 tabular-nums">
                      {source.scale}
                    </p>
                    <p className="text-sm text-ink-soft lg:col-span-4">{source.reviewStatus}</p>
                    <div className="flex lg:col-span-1 lg:justify-end">
                      <ChevronDown
                        className={`h-5 w-5 text-ink transition-transform duration-200 ${
                          open ? "rotate-180" : ""
                        }`}
                      />
                    </div>
                  </button>

                  {open && (
                    <div className="grid gap-8 border-t border-ivory-rule/60 bg-ivory-soft/45 px-4 py-7 sm:px-6 lg:grid-cols-12">
                      <div className="lg:col-span-7">
                        <p className="font-mono text-[10.5px] tracking-[0.08em] text-gold-ink uppercase">
                          Overview
                        </p>
                        <p className="mt-2 max-w-[60ch] text-[15px] leading-[1.68] text-ink">
                          {source.summary}
                        </p>
                      </div>
                      <div className="lg:col-span-5">
                        <p className="font-mono text-[10.5px] tracking-[0.08em] text-gold-ink uppercase">
                          License &amp; Attribution
                        </p>
                        <p className="mt-2 text-sm font-medium text-ink">{source.classification}</p>
                        <p className="mt-2 text-sm leading-[1.62] text-ink-soft">
                          {source.attributionNote}
                        </p>
                        <a
                          href={source.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="link-underline mt-4 text-sm font-medium text-ink hover:text-gold-ink"
                        >
                          <span>Authoritative source</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>

          {/* Attribution Pledge */}
          <div className="mt-16 grid gap-6 border-t border-ivory-rule pt-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-[11px] tracking-[0.12em] text-gold-ink uppercase">
                Attribution Pledge
              </p>
            </div>
            <div className="lg:col-span-8">
              <p className="font-editorial text-[clamp(1.5rem,2.7vw,2.2rem)] leading-[1.3] text-ink">
                Every public model release from Nilavu will publish a clear Data Card crediting its
                upstream open sources, licensing boundaries, and filtering notes.
              </p>
              <RouteLink
                to="/roadmap"
                className="link-underline mt-7 text-sm font-medium text-ink hover:text-gold-ink"
              >
                <span>See the two-year roadmap</span>
                <ArrowRight className="h-4 w-4" />
              </RouteLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
