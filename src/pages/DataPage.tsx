import { useState } from "react";
import { ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import { RouteLink } from "../lib/router.tsx";
import { PageHero } from "../components/PageHero.tsx";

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
      <PageHero
        breadcrumb="Open Data"
        eyebrow="Data · Provenance & Permissions Ledger"
        titlePrefix="Only data we can"
        titleAccent="account for."
        description="Zero pirated scrapes. Zero distillation from closed APIs. Every candidate corpus is reviewed for provenance, licensing clarity, and proper attribution."
        stats={[
          { value: "3", label: "Candidate corpora" },
          { value: "0", label: "Pirated scrapes" },
          { value: "100%", label: "Subset-tracked" },
          { value: "Indic", label: "Sovereign scope" },
        ]}
      />

      <section className="bg-background py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          {/* Distinction Callout */}
          <div className="mb-10 rounded-3xl border border-gold/35 bg-accent/55 p-6 sm:p-8">
            <p className="text-[11px] font-semibold tracking-[0.16em] text-gold-ink uppercase">
              Provenance Standard
            </p>
            <p className="mt-2 max-w-3xl text-[15px] leading-relaxed text-foreground">
              <strong>Openly accessible</strong> is not the same as{" "}
              <strong>unrestricted public domain</strong>. Nilavu tracks attribution and license
              obligations separately for every subset rather than treating all open data as identical.
            </p>
          </div>

          {/* Filter Pills */}
          <div
            className="mb-8 inline-flex flex-wrap gap-1.5 rounded-full border border-border bg-secondary p-1.5"
            role="group"
            aria-label="Filter data sources"
          >
            {FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  className={`cursor-pointer rounded-full px-5 py-2 text-xs font-semibold transition-all ${
                    active
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>

          {/* Accordion Cards */}
          <div className="space-y-4">
            {visible.map((source) => {
              const open = expandedId === source.id;
              return (
                <article
                  key={source.id}
                  className="overflow-hidden rounded-3xl border border-border bg-card shadow-soft transition-colors"
                >
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setExpandedId(open ? "" : source.id)}
                    className="grid w-full cursor-pointer gap-3 p-6 text-left transition-colors hover:bg-muted/40 sm:p-7 lg:grid-cols-12 lg:items-center"
                  >
                    <div className="lg:col-span-4">
                      <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold text-foreground">
                        {source.name}
                      </h2>
                      <p className="mt-1 text-xs font-medium text-muted-foreground">
                        {source.steward}
                      </p>
                    </div>
                    <p className="font-[family-name:var(--font-mono)] text-xs font-medium text-foreground lg:col-span-3 tabular-nums">
                      {source.scale}
                    </p>
                    <div className="lg:col-span-4">
                      <span className="inline-flex rounded-full bg-secondary px-3.5 py-1 text-xs font-medium text-foreground">
                        {source.reviewStatus}
                      </span>
                    </div>
                    <div className="flex lg:col-span-1 lg:justify-end">
                      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-foreground">
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-200 ${
                            open ? "rotate-180" : ""
                          }`}
                        />
                      </span>
                    </div>
                  </button>

                  {open && (
                    <div className="grid gap-8 border-t border-border bg-background/70 p-6 sm:p-8 lg:grid-cols-12">
                      <div className="lg:col-span-7">
                        <p className="text-[10.5px] font-semibold tracking-[0.14em] text-gold-ink uppercase">
                          Overview
                        </p>
                        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-foreground sm:text-[15px]">
                          {source.summary}
                        </p>
                      </div>
                      <div className="lg:col-span-5">
                        <p className="text-[10.5px] font-semibold tracking-[0.14em] text-gold-ink uppercase">
                          License &amp; Attribution
                        </p>
                        <p className="mt-2 text-sm font-semibold text-foreground">
                          {source.classification}
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                          {source.attributionNote}
                        </p>
                        <a
                          href={source.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-5 py-2 text-xs font-semibold text-foreground shadow-sm transition-colors hover:bg-primary hover:text-primary-foreground"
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

          {/* Data Card Schema Preview */}
          <div className="mt-14 overflow-hidden rounded-3xl border border-border bg-card shadow-soft">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-secondary/60 px-6 py-4">
              <p className="font-[family-name:var(--font-mono)] text-[11px] font-semibold tracking-[0.14em] text-gold-ink uppercase">
                Data Card Schema · Published Per Release
              </p>
              <span className="rounded-full bg-accent px-3 py-0.5 text-[10.5px] font-semibold text-foreground">
                Gate G1 Standard
              </span>
            </div>
            <div className="grid gap-5 p-6 sm:grid-cols-2 lg:grid-cols-3 sm:p-7">
              {[
                { field: "source_id", desc: "Canonical dataset name, version tag, and authoritative upstream URL." },
                { field: "license_class", desc: "Exact legal category distinguishing public domain from CC-BY or permissive code." },
                { field: "attribution_rule", desc: "Required upstream credit string preserved verbatim for every included subset." },
                { field: "filtering_pipeline", desc: "Deduplication, language detection, toxicity, and PII scrubbing steps applied." },
                { field: "known_gaps", desc: "Language skew, temporal cutoffs, and domains explicitly excluded." },
                { field: "audit_status", desc: "Internal sign-off state confirming subset review before training ingestion." },
              ].map((item) => (
                <div key={item.field} className="rounded-2xl border border-border bg-background/70 p-4">
                  <p className="font-[family-name:var(--font-mono)] text-xs font-semibold text-foreground">
                    {item.field}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Attribution Pledge Banner */}
          <div className="gradient-ink grain-veil mt-12 overflow-hidden rounded-[2rem] p-8 text-primary-foreground shadow-lift sm:p-10">
            <div className="relative z-10 grid gap-6 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <p className="eyebrow-dash text-gold">Attribution Pledge</p>
                <p className="mt-3 font-[family-name:var(--font-display)] text-2xl leading-snug font-medium text-primary-foreground sm:text-3xl">
                  Every public model release from Nilavu will publish a clear Data Card crediting
                  its upstream open sources, licensing boundaries, and filtering notes.
                </p>
              </div>
              <div className="lg:col-span-4 lg:text-right">
                <RouteLink
                  to="/principles"
                  className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-primary-deep transition-colors hover:bg-gold-soft"
                >
                  <span>Read our principles</span>
                  <ArrowRight className="h-4 w-4" />
                </RouteLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
