import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { RouteLink, type NilavuRoute } from "../lib/router.tsx";
import { NilavuMark } from "./NilavuMark.tsx";

const NAV_ITEMS: { label: string; to: NilavuRoute }[] = [
  { label: "Home", to: "/" },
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
      setScrolled(y > 28);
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
      <header className="fixed inset-x-0 top-0 z-50">
        {/* Top Utility Strip (collapses cleanly on scroll) */}
        <div
          className={`overflow-hidden border-b border-gold/20 bg-primary-deep text-primary-foreground/85 transition-all duration-300 ${
            scrolled ? "max-h-0 border-b-0 opacity-0" : "max-h-10 opacity-100"
          }`}
        >
          <div className="mx-auto flex h-9 max-w-7xl items-center justify-between px-5 text-[11px] font-medium tracking-[0.04em] sm:px-8">
            <span className="truncate">
              Est. December 2026 <span className="mx-1.5 text-gold">·</span> Independent AI Research Lab · India
            </span>
            <RouteLink
              to="/roadmap"
              className="hidden shrink-0 items-center gap-1 text-gold transition-colors hover:text-gold-soft sm:inline-flex"
            >
              <span>Stingray v0.1 in progress</span>
              <ArrowUpRight className="h-3 w-3" />
            </RouteLink>
          </div>
        </div>

        {/* Primary Navbar */}
        <div
          className={`relative h-[4.5rem] border-b transition-colors duration-300 ${
            scrolled
              ? "border-white/10 bg-primary-deep/95 shadow-lg backdrop-blur-xl"
              : "border-white/8 bg-primary-deep/92 backdrop-blur-md"
          }`}
        >
          {/* Thin gold scroll progress hairline */}
          <div
            className="pointer-events-none absolute right-0 bottom-0 left-0 h-[2px] origin-left bg-gold"
            style={{ transform: `scaleX(${progress})` }}
            aria-hidden="true"
          />

          <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-5 sm:px-8">
            {/* Crest + Two-Line Fraunces Wordmark */}
            <RouteLink
              to="/"
              className="group flex items-center gap-3 text-primary-foreground transition-opacity hover:opacity-95"
              aria-label="Nilavu Home"
            >
              <NilavuMark className="h-9 w-9 shrink-0 transition-transform duration-300 group-hover:scale-105" tone="light" />
              <div className="flex flex-col leading-none">
                <span className="font-[family-name:var(--font-display)] text-[1.15rem] font-semibold tracking-[-0.01em] text-primary-foreground">
                  Nilavu
                </span>
                <span className="mt-0.5 text-[9.5px] font-semibold tracking-[0.18em] text-primary-foreground/60 uppercase">
                  AI Research Lab · India
                </span>
              </div>
            </RouteLink>

            {/* Desktop Navigation */}
            <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
              {NAV_ITEMS.map((item) => {
                const active = route === item.to;
                return (
                  <RouteLink
                    key={item.to}
                    to={item.to}
                    className={`relative rounded-full px-4 py-2 text-[13.5px] font-medium transition-all duration-200 ${
                      active
                        ? "bg-gold font-semibold text-primary-deep shadow-sm"
                        : "text-primary-foreground/80 hover:bg-white/8 hover:text-primary-foreground"
                    }`}
                  >
                    {item.label}
                  </RouteLink>
                );
              })}
            </nav>

            {/* Far Right CTA Pill + Mobile Menu Button */}
            <div className="flex items-center gap-3">
              <a
                href="https://github.com/nilavuresearch"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden items-center gap-1.5 rounded-full border border-gold/40 bg-gold px-5 py-2.5 text-[13px] font-semibold text-primary-deep shadow-sm transition-colors hover:bg-gold-soft sm:inline-flex"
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
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-primary-foreground transition-colors hover:border-gold lg:hidden"
              >
                {open ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
              aria-hidden="true"
            />
            <motion.nav
              id="mobile-nav"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="fixed top-[4.5rem] right-0 left-0 z-50 border-b border-gold/25 bg-primary-deep px-6 py-6 shadow-2xl lg:hidden"
            >
              <div className="flex flex-col gap-1.5">
                {NAV_ITEMS.map((item) => {
                  const active = route === item.to;
                  return (
                    <RouteLink
                      key={item.to}
                      to={item.to}
                      className={`rounded-2xl px-4 py-3 font-[family-name:var(--font-display)] text-xl font-medium transition-colors ${
                        active
                          ? "bg-gold text-primary-deep"
                          : "text-primary-foreground/90 hover:bg-white/6"
                      }`}
                    >
                      {item.label}
                    </RouteLink>
                  );
                })}
              </div>
              <div className="mt-5 flex flex-wrap gap-3 border-t border-white/10 pt-5">
                <a
                  href="https://github.com/nilavuresearch"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-gold px-4 py-2 text-xs font-semibold text-primary-deep"
                >
                  GitHub <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href="https://huggingface.co/nilavuresearch"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-xs font-medium text-primary-foreground"
                >
                  Hugging Face <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href="https://x.com/nilavuresearch"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-xs font-medium text-primary-foreground"
                >
                  X <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
