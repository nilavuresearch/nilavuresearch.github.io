import { useState } from "react";
import { ArrowRight, ArrowUpRight, ChevronDown, Download } from "lucide-react";
import { RouteLink } from "../lib/router.tsx";
import { PageHero } from "../components/PageHero.tsx";

const FAQS = [
  {
    q: "What is Nilavu?",
    a: "Nilavu is an independent AI research lab based in India, founded in December 2026 to research and build frontier intelligence from first principles—100% owned, debt-free, and grounded in audited open data.",
  },
  {
    q: "Is Stingray v0.1 available to download or use yet?",
    a: "Not yet. Stingray v0.1 is currently in progress. We do not publish unverified claims or premature releases; when an artifact is ready, it will ship with its Data Card and reproducible evaluations on our official GitHub and Hugging Face channels.",
  },
  {
    q: "Does Nilavu fine-tune or distill other companies' models?",
    a: "No. Core Nilavu models are initialized randomly and built strictly from scratch, with zero wrappers over third-party weights and zero synthetic distillation from proprietary APIs.",
  },
  {
    q: "How does Nilavu treat training data licensing?",
    a: "Openly accessible does not automatically mean unrestricted public domain. Every candidate corpus and subset is audited individually for license rules, PII hygiene, and upstream attribution before use.",
  },
  {
    q: "Where are Nilavu's official public accounts?",
    a: "Only three official channels exist: github.com/nilavuresearch, huggingface.co/nilavuresearch, and x.com/nilavuresearch.",
  },
];

const BRAND_ASSETS = [
  {
    name: "Master Avatar",
    spec: "1024×1024 · 1:1 PNG · 691 KB",
    href: "/brand/nilavu-avatar-1024.png",
  },
  {
    name: "GitHub Avatar",
    spec: "500×500 · 1:1 PNG · 180 KB",
    href: "/brand/nilavu-github-500.png",
  },
  {
    name: "Hugging Face Avatar",
    spec: "512×512 · 1:1 PNG · 189 KB",
    href: "/brand/nilavu-huggingface-512.png",
  },
  {
    name: "X Profile Avatar",
    spec: "400×400 · 1:1 PNG · 115 KB",
    href: "/brand/nilavu-x-avatar-400.png",
  },
  {
    name: "X Header Banner",
    spec: "1500×500 · 3:1 PNG · 71 KB",
    href: "/brand/nilavu-x-header-1500x500.png",
  },
];

export function AboutPage() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <>
      <PageHero
        breadcrumb="About"
        eyebrow="About Nilavu · India"
        titlePrefix="A quiet lab with"
        titleAccent="long-term conviction."
        description="Founded in December 2026 in India to prove that frontier AI research can be imagined, understood, and owned independently—without shortcuts."
        stats={[
          { value: "2026", label: "Established" },
          { value: "India", label: "Home base" },
          { value: "100%", label: "Independently owned" },
          { value: "3", label: "Official channels" },
        ]}
      />

      {/* Story */}
      <section className="bg-background py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow-dash text-gold-ink">Why The Name &ldquo;Nilavu&rdquo;</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-foreground sm:text-4xl">
              Steady light, built independently.
            </h2>
          </div>
          <div className="space-y-5 text-[16px] leading-[1.78] text-muted-foreground lg:col-span-8">
            <p className="text-foreground">
              The word <strong className="font-semibold">Nilavu</strong> carries quiet clarity—the
              calm steadiness of moonlight. It reflects how we approach research: patient,
              deliberate, and unbothered by noisy weekly hype cycles.
            </p>
            <p>
              Too much of modern AI assumes that frontier research can only happen in two or three
              cities, backed by massive debt and opaque training scrapes. Nilavu exists to test the
              opposite hypothesis: that disciplined engineering, clean open data, verifiable
              reasoning, and 100% independent ownership can build genuinely enduring intelligence
              from India.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <RouteLink
                to="/principles"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-soft transition-colors hover:bg-primary-deep"
              >
                <span>Read our principles</span>
                <ArrowRight className="h-4 w-4" />
              </RouteLink>
              <RouteLink
                to="/notes"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground shadow-soft transition-colors hover:bg-secondary"
              >
                <span>Read research notes</span>
              </RouteLink>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="border-t border-border bg-muted/55 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-xl">
            <p className="eyebrow-dash text-gold-ink">FAQ</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-foreground sm:text-4xl">
              Clear answers, no spin.
            </h2>
          </div>

          <div className="mt-10 space-y-3">
            {FAQS.map((item, idx) => {
              const open = openIdx === idx;
              return (
                <div
                  key={item.q}
                  className="overflow-hidden rounded-3xl border border-border bg-card shadow-soft"
                >
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenIdx(open ? -1 : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 p-6 text-left transition-colors hover:bg-muted/35 sm:p-7"
                  >
                    <span className="font-[family-name:var(--font-display)] text-xl font-semibold text-foreground sm:text-2xl">
                      {item.q}
                    </span>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border text-foreground">
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          open ? "rotate-180" : ""
                        }`}
                      />
                    </span>
                  </button>
                  {open && (
                    <div className="border-t border-border bg-background/70 px-6 py-5 sm:px-7">
                      <p className="max-w-3xl text-sm leading-relaxed text-foreground sm:text-[15px]">
                        {item.a}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Official Brand Kit Downloads */}
      <section className="border-t border-border bg-background py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow-dash text-gold-ink">Brand Kit</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-foreground sm:text-4xl">
                Official Nilavu logo assets.
              </h2>
            </div>
            <p className="text-xs font-medium text-muted-foreground">
              Every asset sized cleanly &amp; under 1 MB.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {BRAND_ASSETS.map((asset) => (
              <a
                key={asset.name}
                href={asset.href}
                download
                className="group flex flex-col justify-between rounded-3xl border border-border bg-card p-5 shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:border-foreground/25 hover:shadow-lift"
              >
                <div>
                  <div className="flex h-16 items-center justify-center rounded-2xl bg-[#0e151f] p-2">
                    <img
                      src={asset.href}
                      alt={asset.name}
                      loading="lazy"
                      decoding="async"
                      className="max-h-full max-w-full rounded-lg object-contain"
                    />
                  </div>
                  <p className="mt-4 font-[family-name:var(--font-display)] text-lg font-semibold text-foreground">
                    {asset.name}
                  </p>
                  <p className="mt-1 font-[family-name:var(--font-mono)] text-[10.5px] text-muted-foreground">
                    {asset.spec}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-foreground group-hover:text-gold-ink">
                  <Download className="h-3.5 w-3.5" />
                  <span>Download</span>
                </span>
              </a>
            ))}
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-border bg-muted/65 px-7 py-5">
            <p className="text-sm text-muted-foreground">
              Verify any Nilavu release against our official GitHub organization.
            </p>
            <a
              href="https://github.com/nilavuresearch"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary-deep"
            >
              <span>github.com/nilavuresearch</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
