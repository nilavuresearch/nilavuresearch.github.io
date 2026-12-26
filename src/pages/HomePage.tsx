import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { RouteLink, type NilavuRoute } from "../lib/router.tsx";

const HERO_INDEX: { index: string; label: string; sub: string; to: NilavuRoute }[] = [
  { index: "01", label: "How AI learns", sub: "Post-LLM research & reasoning", to: "/research" },
  { index: "02", label: "Data sources", sub: "Audited open & public corpora", to: "/data" },
  { index: "03", label: "Two-year path", sub: "Stingray v0.1 & lab horizon", to: "/roadmap" },
  { index: "04", label: "Why Nilavu", sub: "Ownership, ethics & channels", to: "/principles" },
];

const HOME_STATEMENTS = [
  {
    index: "01",
    title: "Rethink how AI learns.",
    body: "We’re exploring ways for AI to build richer understanding, not just guess the next word.",
    cta: "Read how we research",
    to: "/research" as NilavuRoute,
  },
  {
    index: "02",
    title: "Make reasoning checkable.",
    body: "We want answers to be easier to test, so people can see when they hold up.",
    cta: "See our reasoning approach",
    to: "/research" as NilavuRoute,
  },
  {
    index: "03",
    title: "Build from the ground up.",
    body: "We’re doing the foundational work ourselves, with choices we can understand and stand behind.",
    cta: "Inspect our data sources",
    to: "/data" as NilavuRoute,
  },
];

const INDEX_PAGES: { index: string; title: string; desc: string; to: NilavuRoute }[] = [
  {
    index: "01",
    title: "Research",
    desc: "How we move beyond next-token prediction toward richer concepts and verifiable reasoning.",
    to: "/research",
  },
  {
    index: "02",
    title: "Open Data",
    desc: "Every training source we audit, why provenance matters, and our commitment to attribution.",
    to: "/data",
  },
  {
    index: "03",
    title: "Roadmap",
    desc: "Our two-year path from Stingray v0.1 onward—keeping unreleased work quiet until it’s ready.",
    to: "/roadmap",
  },
  {
    index: "04",
    title: "Principles",
    desc: "Why Nilavu stays 100% owned, debt-free, and committed to building strictly from scratch.",
    to: "/principles",
  },
];

export function HomePage() {
  return (
    <>
      {/* =====================================================================
          HERO — Clean Minimal Monumental Obsidian (Zero Eclipse, Zero Serif)
          ===================================================================== */}
      <section
        aria-labelledby="hero-headline"
        className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-obsidian text-moon-silver"
      >
        {/* Subtle hairline atmospheric top sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[62%] bg-[radial-gradient(ellipse_75%_55%_at_50%_0%,rgba(216,224,235,0.065),transparent_70%)]"
        />

        <div className="relative z-10 mx-auto flex w-full max-w-[1320px] flex-1 flex-col justify-center px-5 pt-[118px] pb-14 sm:px-8 lg:px-12">
          <p className="font-mono text-[11px] tracking-[0.14em] text-gold uppercase">
            Nilavu · Independent AI Research Lab · India
          </p>

          <h1
            id="hero-headline"
            className="mt-7 max-w-[17ch] font-sans text-[clamp(2.7rem,6.4vw,5.6rem)] leading-[1.03] font-medium tracking-[-0.038em] text-[#f5f3ee]"
          >
            The future of AI should belong to more than a few places.
          </h1>

          <p className="mt-8 max-w-[56ch] text-[clamp(1.04rem,1.35vw,1.22rem)] leading-[1.65] font-normal text-ash">
            Nilavu is an independent AI research lab in India, building from first principles toward
            a future where frontier intelligence can be imagined and developed here—not only
            elsewhere.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-x-9 gap-y-4">
            <a
              href="#why"
              className="link-underline text-[15px] font-medium text-[#f5f3ee] transition-colors hover:text-gold"
            >
              <span>Why Nilavu exists</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <RouteLink
              to="/research"
              className="link-underline text-[15px] font-medium text-moon-silver/80 transition-colors hover:text-[#f5f3ee]"
            >
              <span>Explore our research</span>
              <ArrowRight className="h-4 w-4" />
            </RouteLink>
          </div>
        </div>

        {/* Clean 4-Column Hairline Index Strip pinned at bottom of hero fold */}
        <div className="relative z-10 border-t border-moon-silver/12">
          <div className="mx-auto grid max-w-[1320px] grid-cols-1 divide-y divide-moon-silver/10 px-5 sm:grid-cols-2 sm:divide-y-0 sm:px-8 lg:grid-cols-4 lg:divide-x lg:px-12">
            {HERO_INDEX.map((item) => (
              <RouteLink
                key={item.to}
                to={item.to}
                className="group flex flex-col justify-between gap-2 py-6 transition-colors hover:bg-white/[0.02] sm:px-5 lg:first:pl-0 lg:last:pr-0"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] tracking-[0.08em] text-gold">
                    {item.index}
                  </span>
                  <ArrowRight className="h-4 w-4 text-moon-silver/45 transition-all duration-200 group-hover:translate-x-1 group-hover:text-gold" />
                </div>
                <div>
                  <span className="block text-[15px] font-medium text-[#f5f3ee] transition-colors group-hover:text-gold">
                    {item.label}
                  </span>
                  <span className="mt-0.5 block text-[13px] text-ash">{item.sub}</span>
                </div>
              </RouteLink>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          CHAPTER 01 — Warm Moonmilk Ivory: Why This Matters (Plain Human Story)
          ===================================================================== */}
      <section
        id="why"
        aria-labelledby="why-title"
        className="scroll-mt-[80px] bg-ivory py-24 text-ink sm:py-32 lg:py-40"
      >
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <p className="font-mono text-[11px] tracking-[0.12em] text-gold-ink uppercase">
                Why This Matters
              </p>
            </div>
            <motion.div
              initial={{ y: 18 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-9"
            >
              <h2
                id="why-title"
                className="max-w-[26ch] font-sans text-[clamp(1.95rem,4vw,3.35rem)] leading-[1.15] font-medium tracking-[-0.03em] text-ink"
              >
                AI will shape how people learn, work, discover, and create. The ability to build it
                should not be concentrated in only a few places.
              </h2>
              <p className="mt-8 max-w-[54ch] text-[17px] leading-[1.7] text-ink-soft">
                Nilavu exists so world-class intelligence can be researched, understood, and built
                independently from India—not merely rented from elsewhere.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          CHAPTER 02 — Warm Moonmilk Ivory: Start at the Roots
          ===================================================================== */}
      <section
        aria-labelledby="roots-title"
        className="border-t border-ivory-rule bg-ivory py-20 text-ink sm:py-28 lg:py-32"
      >
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="mb-14 flex flex-col justify-between gap-4 sm:mb-16 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-[11px] tracking-[0.12em] text-gold-ink uppercase">
                Our Approach
              </p>
              <h2
                id="roots-title"
                className="mt-3 font-sans text-[clamp(2.1rem,3.8vw,3.2rem)] leading-[1.08] font-medium tracking-[-0.03em] text-ink"
              >
                Start at the roots.
              </h2>
            </div>
            <p className="max-w-[38ch] text-sm leading-[1.65] text-ink-soft">
              No buzzwords here. The technical details live on our dedicated research and data pages.
            </p>
          </div>

          <div className="divide-y divide-ivory-rule border-t border-b border-ivory-rule">
            {HOME_STATEMENTS.map((item) => (
              <motion.div
                key={item.index}
                initial={{ y: 14 }}
                whileInView={{ y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                className="grid gap-6 py-10 sm:py-12 lg:grid-cols-12 lg:items-baseline"
              >
                <span className="font-mono text-[12px] tracking-[0.08em] text-gold-ink lg:col-span-2">
                  {item.index}
                </span>
                <h3 className="font-sans text-[clamp(1.55rem,2.4vw,2.05rem)] leading-[1.18] font-medium tracking-[-0.025em] text-ink lg:col-span-4">
                  {item.title}
                </h3>
                <div className="lg:col-span-6">
                  <p className="max-w-[50ch] text-[16.5px] leading-[1.68] text-ink-soft">
                    {item.body}
                  </p>
                  <RouteLink
                    to={item.to}
                    className="link-underline mt-4 text-sm font-medium text-ink transition-colors hover:text-gold-ink"
                  >
                    <span>{item.cta}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </RouteLink>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          CHAPTER 03 — Dark Graphite: Calm Stingray v0.1 Spotlight
          ===================================================================== */}
      <section
        aria-labelledby="stingray-title"
        className="bg-graphite py-24 text-moon-silver sm:py-32"
      >
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-10 border-t border-moon-silver/14 pt-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2.5">
                <span className="h-2 w-2 rounded-full bg-gold" aria-hidden="true" />
                <span className="font-mono text-[11px] tracking-[0.12em] text-gold uppercase">
                  Work Underway · In Progress
                </span>
              </div>
              <h2
                id="stingray-title"
                className="mt-5 font-sans text-[clamp(2.4rem,5vw,4.3rem)] leading-[1.04] font-medium tracking-[-0.035em] text-[#f5f3ee]"
              >
                Stingray v0.1
              </h2>
              <p className="mt-5 max-w-[50ch] text-[18px] leading-[1.65] text-ash">
                Stingray v0.1 is in progress—not a finished release. It is the only work we name
                publicly while we build, test, and verify the foundations underneath.
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <RouteLink
                to="/roadmap"
                className="link-underline text-[15px] font-medium text-[#f5f3ee] transition-colors hover:text-gold"
              >
                <span>View the two-year roadmap</span>
                <ArrowRight className="h-4 w-4" />
              </RouteLink>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          CHAPTER 04 — Full-Bleed Obsidian Interlude: Independence Stated Plainly
          ===================================================================== */}
      <section
        aria-label="Nilavu independence statement"
        className="border-t border-moon-silver/10 bg-obsidian py-28 text-[#f5f3ee] sm:py-36 lg:py-44"
      >
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="space-y-2 sm:space-y-3">
            <p className="font-sans text-[clamp(2.6rem,7.2vw,6.2rem)] leading-[1.0] font-medium tracking-[-0.04em]">
              100% owned.
            </p>
            <p className="font-sans text-[clamp(2.6rem,7.2vw,6.2rem)] leading-[1.0] font-medium tracking-[-0.04em] text-moon-silver/75">
              Zero debt.
            </p>
            <p className="font-sans text-[clamp(2.6rem,7.2vw,6.2rem)] leading-[1.0] font-medium tracking-[-0.04em] text-gold">
              Built from scratch.
            </p>
          </div>
          <div className="mt-12 flex flex-col gap-4 border-t border-moon-silver/12 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-[56ch] text-base leading-[1.65] text-ash">
              No outside pressure to ship shortcuts. Every line of research stays accountable to
              long-term truth.
            </p>
            <RouteLink
              to="/principles"
              className="link-underline shrink-0 text-sm font-medium text-[#f5f3ee] transition-colors hover:text-gold"
            >
              <span>Read our principles</span>
              <ArrowRight className="h-4 w-4" />
            </RouteLink>
          </div>
        </div>
      </section>

      {/* =====================================================================
          CHAPTER 05 — Warm Moonmilk Ivory: Follow a Question Deeper
          ===================================================================== */}
      <section
        aria-labelledby="deeper-title"
        className="bg-ivory py-24 text-ink sm:py-32"
      >
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <p className="font-mono text-[11px] tracking-[0.12em] text-gold-ink uppercase">
            Go Deeper
          </p>
          <h2
            id="deeper-title"
            className="mt-3 mb-12 font-sans text-[clamp(2.1rem,3.8vw,3.2rem)] leading-[1.08] font-medium tracking-[-0.03em] text-ink"
          >
            Follow a question deeper.
          </h2>

          <div className="divide-y divide-ivory-rule border-t border-b border-ivory-rule">
            {INDEX_PAGES.map((page) => (
              <RouteLink
                key={page.to}
                to={page.to}
                className="group grid gap-4 py-8 transition-colors duration-200 hover:bg-ivory-soft/70 sm:px-4 lg:grid-cols-12 lg:items-center"
              >
                <span className="font-mono text-xs text-gold-ink lg:col-span-1">{page.index}</span>
                <span className="font-sans text-[clamp(1.65rem,2.6vw,2.25rem)] leading-none font-medium tracking-[-0.025em] text-ink transition-transform duration-200 group-hover:translate-x-1 lg:col-span-4">
                  {page.title}
                </span>
                <span className="max-w-[52ch] text-[15.5px] leading-[1.6] text-ink-soft lg:col-span-6">
                  {page.desc}
                </span>
                <span className="flex lg:col-span-1 lg:justify-end">
                  <ArrowRight className="h-5 w-5 text-ink transition-transform duration-200 group-hover:translate-x-1.5 group-hover:text-gold-ink" />
                </span>
              </RouteLink>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          CHAPTER 06 — Dark Obsidian Closing Invitation
          ===================================================================== */}
      <section className="bg-obsidian py-24 text-moon-silver sm:py-28">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-[11px] tracking-[0.12em] text-gold uppercase">
                Stay Close to the Work
              </p>
              <h2 className="mt-4 max-w-[22ch] font-sans text-[clamp(2rem,4vw,3.3rem)] leading-[1.1] font-medium tracking-[-0.03em] text-[#f5f3ee]">
                No loud launches. Follow the work as it matures.
              </h2>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:gap-8">
              <a
                href="https://github.com/nilavuresearch"
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline text-[15px] font-medium text-[#f5f3ee] transition-colors hover:text-gold"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="https://huggingface.co/nilavuresearch"
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline text-[15px] font-medium text-[#f5f3ee] transition-colors hover:text-gold"
              >
                <span>Hugging Face</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="https://x.com/nilavuresearch"
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline text-[15px] font-medium text-[#f5f3ee] transition-colors hover:text-gold"
              >
                <span>X</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
