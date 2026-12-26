import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { RouteLink, type NilavuRoute } from "../lib/router.tsx";
import { LunarEclipse } from "../components/LunarEclipse.tsx";

const ECLIPSE_LINKS: { label: string; to: NilavuRoute; note: string; pos: string }[] = [
  { label: "How AI learns", to: "/research", note: "01", pos: "top-[16%] left-[2%]" },
  { label: "Data sources", to: "/data", note: "02", pos: "top-[38%] left-[-4%]" },
  { label: "Two-year path", to: "/roadmap", note: "03", pos: "top-[62%] left-[-1%]" },
  { label: "Why Nilavu", to: "/principles", note: "04", pos: "top-[82%] left-[12%]" },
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
    index: "I",
    title: "Research",
    desc: "How we move beyond next-token prediction toward richer concepts and verifiable reasoning.",
    to: "/research",
  },
  {
    index: "II",
    title: "Open Data",
    desc: "Every training source we audit, why provenance matters, and our commitment to attribution.",
    to: "/data",
  },
  {
    index: "III",
    title: "Roadmap",
    desc: "Our two-year path from Stingray v0.1 onward—keeping unreleased work quiet until it’s ready.",
    to: "/roadmap",
  },
  {
    index: "IV",
    title: "Principles",
    desc: "Why Nilavu stays 100% owned, debt-free, and committed to building strictly from scratch.",
    to: "/principles",
  },
];

export function HomePage() {
  const heroRef = useRef<HTMLElement | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = heroRef.current;
      if (!el) return;
      const height = Math.max(1, el.offsetHeight);
      const raw = window.scrollY / (height * 0.92);
      setScrollProgress(Math.min(1, Math.max(0, raw)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* =====================================================================
          HERO — Dark Obsidian Observatory with Interactive Lunar Eclipse
          ===================================================================== */}
      <section
        ref={heroRef}
        aria-labelledby="hero-headline"
        className="relative min-h-[100svh] overflow-hidden bg-obsidian text-moon-silver"
      >
        <div className="mx-auto grid min-h-[100svh] max-w-[1320px] grid-cols-1 items-center gap-8 px-5 pt-[104px] pb-14 sm:px-8 lg:grid-cols-12 lg:gap-6 lg:px-12 lg:pt-[84px] lg:pb-10">
          {/* Left Editorial Statement */}
          <div className="relative z-10 lg:col-span-6 xl:col-span-6">
            <p className="font-mono text-[11px] tracking-[0.14em] text-gold uppercase">
              Nilavu · Independent AI Research Lab · India
            </p>

            <h1
              id="hero-headline"
              className="font-editorial mt-6 text-[clamp(2.85rem,6vw,5.4rem)] leading-[1.03] font-normal tracking-[-0.025em] text-[#f5f3ee]"
            >
              The future of AI should belong to{" "}
              <em className="italic text-moon-silver">more than a few places.</em>
            </h1>

            <p className="mt-7 max-w-[46ch] text-[clamp(1rem,1.28vw,1.15rem)] leading-[1.68] text-ash">
              Nilavu is an independent AI research lab in India, building from first principles
              toward a future where frontier intelligence can be imagined and developed here—not
              only elsewhere.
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

          {/* Right Giant Interactive Lunar Eclipse Instrument */}
          <div className="relative flex items-center justify-center lg:col-span-6 lg:justify-end">
            <div className="relative w-full max-w-[440px] sm:max-w-[540px] lg:mr-[-14%] lg:w-[116%] lg:max-w-[740px]">
              <LunarEclipse scrollProgress={scrollProgress} />

              {/* Instrument Annotation Links (Desktop overlay mapped to orbit) */}
              <div className="hidden lg:block" aria-label="Lunar research index">
                {ECLIPSE_LINKS.map((item) => (
                  <RouteLink
                    key={item.to}
                    to={item.to}
                    className={`group absolute ${item.pos} flex items-center gap-2.5 rounded-full border border-moon-silver/15 bg-obsidian/75 px-3.5 py-1.5 backdrop-blur-md transition-all duration-200 hover:border-gold/70 hover:bg-obsidian`}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-gold transition-transform duration-200 group-hover:scale-125" />
                    <span className="font-mono text-[10px] tracking-[0.06em] text-moon-silver/55">
                      {item.note}
                    </span>
                    <span className="text-[12.5px] font-medium whitespace-nowrap text-[#f5f3ee] transition-colors group-hover:text-gold">
                      {item.label}
                    </span>
                  </RouteLink>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Mobile/Tablet Quick Eclipse Index Strip */}
        <div className="relative z-10 mx-auto max-w-[1320px] border-t border-moon-silver/12 px-5 py-5 sm:px-8 lg:hidden">
          <div className="grid grid-cols-2 gap-x-6 gap-y-3">
            {ECLIPSE_LINKS.map((item) => (
              <RouteLink
                key={item.to}
                to={item.to}
                className="flex items-center gap-2 text-sm text-moon-silver transition-colors hover:text-gold"
              >
                <span className="font-mono text-[10px] text-gold">{item.note}</span>
                <span>{item.label}</span>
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
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-9"
            >
              <h2
                id="why-title"
                className="font-editorial max-w-[24ch] text-[clamp(2rem,4.3vw,3.65rem)] leading-[1.15] font-normal tracking-[-0.02em] text-ink"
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
          CHAPTER 02 — Warm Moonmilk Ivory: Start at the Roots (Open Editorial)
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
                className="font-editorial mt-3 text-[clamp(2.2rem,4vw,3.4rem)] leading-[1.08] font-normal tracking-[-0.02em] text-ink"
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
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="grid gap-6 py-10 sm:py-12 lg:grid-cols-12 lg:items-baseline"
              >
                <span className="font-mono text-[12px] tracking-[0.08em] text-gold-ink lg:col-span-2">
                  {item.index}
                </span>
                <h3 className="font-editorial text-[clamp(1.65rem,2.6vw,2.25rem)] leading-[1.15] font-normal text-ink lg:col-span-4">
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
                className="font-editorial mt-5 text-[clamp(2.5rem,5.2vw,4.6rem)] leading-[1.04] font-normal tracking-[-0.025em] text-[#f5f3ee]"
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
            <p className="font-editorial text-[clamp(2.8rem,7.8vw,6.8rem)] leading-[0.98] font-normal tracking-[-0.03em]">
              100% owned.
            </p>
            <p className="font-editorial text-[clamp(2.8rem,7.8vw,6.8rem)] leading-[0.98] font-normal tracking-[-0.03em] text-moon-silver/80">
              Zero debt.
            </p>
            <p className="font-editorial italic text-[clamp(2.8rem,7.8vw,6.8rem)] leading-[0.98] font-normal tracking-[-0.03em] text-gold">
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
            className="font-editorial mt-3 mb-12 text-[clamp(2.2rem,4vw,3.4rem)] leading-[1.08] font-normal tracking-[-0.02em] text-ink"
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
                <span className="font-editorial text-[clamp(1.75rem,3vw,2.6rem)] leading-none text-ink transition-transform duration-200 group-hover:translate-x-1 lg:col-span-4">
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
              <h2 className="font-editorial mt-4 max-w-[20ch] text-[clamp(2.1rem,4.2vw,3.5rem)] leading-[1.1] font-normal tracking-[-0.02em] text-[#f5f3ee]">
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
