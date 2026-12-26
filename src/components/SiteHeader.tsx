import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { RouteLink, type NilavuRoute } from "../lib/router.tsx";
import { NilavuMark } from "./NilavuMark.tsx";

const NAV_ITEMS: { label: string; to: NilavuRoute }[] = [
  { label: "Research", to: "/research" },
  { label: "Data", to: "/data" },
  { label: "Roadmap", to: "/roadmap" },
  { label: "Principles", to: "/principles" },
];

interface SiteHeaderProps {
  route: NilavuRoute;
}

export function SiteHeader({ route }: SiteHeaderProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setProgress(Math.min(1, Math.max(0, y / max)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [route]);

  useEffect(() => {
    setOpen(false);
  }, [route]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header
        className={`fixed top-0 right-0 left-0 z-50 h-[72px] transition-colors duration-300 ${
          scrolled
            ? "border-b border-moon-silver/12 bg-obsidian/90 backdrop-blur-xl"
            : "border-b border-transparent bg-obsidian/55 backdrop-blur-md"
        }`}
      >
        {/* Ultra-fine champagne reading progress hairline */}
        <div
          className="pointer-events-none absolute right-0 bottom-0 left-0 h-px origin-left bg-gold/70"
          style={{ transform: `scaleX(${progress})` }}
          aria-hidden="true"
        />

        <div className="mx-auto flex h-full max-w-[1320px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <RouteLink
            to="/"
            className="group flex items-center gap-2.5 text-moon-silver transition-opacity hover:opacity-90"
            aria-label="Nilavu Home"
          >
            <NilavuMark className="h-7 w-7 shrink-0 transition-transform duration-300 group-hover:scale-105" />
            <span className="font-sans text-[0.95rem] font-semibold tracking-[0.14em] text-[#f5f3ee]">
              NILAVU
            </span>
          </RouteLink>

          <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
            {NAV_ITEMS.map((item) => {
              const active = route === item.to;
              return (
                <RouteLink
                  key={item.to}
                  to={item.to}
                  className={`relative py-1 text-[13.5px] font-medium transition-colors duration-150 ${
                    active ? "text-[#f5f3ee]" : "text-ash hover:text-[#f5f3ee]"
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active-rule"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      className="absolute right-0 -bottom-0.5 left-0 h-px bg-gold"
                    />
                  )}
                </RouteLink>
              );
            })}
          </nav>

          <div className="flex items-center gap-4">
            <a
              href="https://github.com/nilavuresearch"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1 font-mono text-[11.5px] tracking-[0.06em] text-moon-silver/85 uppercase transition-colors hover:text-gold sm:inline-flex"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-moon-silver/20 text-[#f5f3ee] transition-colors hover:border-gold/60 md:hidden"
            >
              {open ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-40 bg-black/65 backdrop-blur-sm md:hidden"
              aria-hidden="true"
            />
            <motion.nav
              id="mobile-nav"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="fixed top-[72px] right-0 left-0 z-50 border-b border-moon-silver/15 bg-obsidian/96 px-6 py-6 backdrop-blur-xl md:hidden"
            >
              <div className="flex flex-col divide-y divide-moon-silver/10">
                <RouteLink
                  to="/"
                  className={`py-3.5 font-editorial-sm text-2xl ${
                    route === "/" ? "text-gold" : "text-[#f5f3ee]"
                  }`}
                >
                  Home
                </RouteLink>
                {NAV_ITEMS.map((item) => (
                  <RouteLink
                    key={item.to}
                    to={item.to}
                    className={`py-3.5 font-editorial-sm text-2xl ${
                      route === item.to ? "text-gold" : "text-[#f5f3ee]"
                    }`}
                  >
                    {item.label}
                  </RouteLink>
                ))}
              </div>
              <div className="mt-5 flex flex-wrap gap-5 pt-4 font-mono text-[11.5px] tracking-[0.06em] text-ash uppercase">
                <a href="https://github.com/nilavuresearch" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-gold">
                  GitHub <ArrowUpRight className="h-3 w-3" />
                </a>
                <a href="https://huggingface.co/nilavuresearch" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-gold">
                  Hugging Face <ArrowUpRight className="h-3 w-3" />
                </a>
                <a href="https://x.com/nilavuresearch" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-gold">
                  X <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
