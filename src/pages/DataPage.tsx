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
        breadcrumb="Data Ledger"
        eyebrow="Provenance & Permissions Ledger"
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
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <div className="mb-10 border-l-2 border-foreground pl-5">
            <p className="kicker text-subtle">Provenance Standard</p>
            <p className="mt-1.5 max-w-3xl text-[15px] leading-relaxed text-foreground">
              <strong>Openly accessible</strong> is not the same as{" "}
              <strong>unrestricted public domain</strong>. Nilavu tracks attribution and license
              obligations separately for every subset rather than treating all open data as identical.
            </p>
          </div>

          <div
            className="mb-8 inline-flex flex-wrap gap-1 rounded-full border border-border bg-card p-1"
            role="group"
            aria-label="Filter data sources"
          >
            {FILTERS.map((f) => {
              const active = filter === f.id;
              const count = DATA_SOURCES.filter(
                (s) => f.id === "all" || s.categoryTags.includes(f.id)
              ).length;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? "bg-foreground text-background"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <span>{f.label}</span>
                  <span
                    className={`font-[family-name:var(--font-mono)] text-[10px] tabular-nums ${
                      active ? "text-background/70" : "text-subtle"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card shadow-paper">
            {visible.map((source) => {
              const open = expandedId === source.id;
              return (
                <article key={source.id}>
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setExpandedId(open ? "" : source.id)}
                    className="grid w-full cursor-pointer gap-3 p-6 text-left transition-colors hover:bg-surface/45 sm:p-7 lg:grid-cols-12 lg:items-center"
                  >
                    <div className="lg:col-span-4">
                      <h2 className="font-[family-name:var(--font-display)] text-2xl font-medium text-foreground">
                        {source.name}
                      </h2>
                      <p className="mt-1 text-xs text-muted-foreground">{source.steward}</p>
                    </div>
                    <p className="font-[family-name:var(--font-mono)] text-xs text-foreground lg:col-span-3 tabular-nums">
                      {source.scale}
                    </p>
                    <p className="inline-flex items-center gap-2 text-xs text-muted-foreground lg:col-span-4">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/65" aria-hidden="true" />
                      <span>{source.reviewStatus}</span>
                    </p>
                    <div className="flex lg:col-span-1 lg:justify-end">
                      <ChevronDown
                        className={`h-4 w-4 text-foreground transition-transform duration-200 ${
                          open ? "rotate-180" : ""
                        }`}
                      />
                    </div>
                  </button>

                  {open && (
                    <div className="grid gap-8 border-t border-l-2 border-t-border border-l-foreground bg-background/75 p-6 sm:p-8 lg:grid-cols-12">
                      <div className="lg:col-span-7">
                        <p className="kicker text-subtle">Overview</p>
                        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-foreground sm:text-[15px]">
                          {source.summary}
                        </p>
                      </div>
                      <div className="lg:col-span-5">
                        <p className="kicker text-subtle">License &amp; Attribution</p>
                        <p className="mt-2 text-sm font-medium text-foreground">
                          {source.classification}
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                          {source.attributionNote}
                        </p>
                        <a
                          href={source.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-card px-4 py-2 text-xs font-medium text-foreground transition-colors hover:bg-foreground hover:text-background"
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

          <div className="mt-14 grid gap-6 border-t border-border pt-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="kicker text-subtle">Attribution Pledge</p>
              <p className="mt-3 font-[family-name:var(--font-display)] text-2xl leading-snug font-medium text-foreground sm:text-3xl">
                Every public model release from Nilavu will publish a clear Data Card crediting its
                upstream open sources, licensing boundaries, and filtering notes.
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <RouteLink
                to="/roadmap"
                className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-85"
              >
                <span>Two-year roadmap</span>
                <ArrowRight className="h-4 w-4" />
              </RouteLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
