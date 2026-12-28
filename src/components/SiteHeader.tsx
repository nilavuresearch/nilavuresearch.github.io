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

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
        className={`fixed inset-x-0 top-0 z-50 h-[68px] transition-all duration-200 ${
          scrolled
            ? "border-b border-border bg-background/92 backdrop-blur-xl"
            : "border-b border-transparent bg-background/70 backdrop-blur-md"
        }`}
      >
        <div className="mx-auto flex h-full max-w-[1220px] items-center justify-between px-5 sm:px-8">
          <RouteLink
            to="/"
            className="group flex items-center gap-2.5 text-foreground"
            aria-label="Nilavu Home"
          >
            <NilavuMark className="h-7 w-7 transition-transform duration-300 group-hover:rotate-[-8deg]" tone="dark" />
            <span className="font-[family-name:var(--font-sans)] text-[15px] font-semibold tracking-[-0.015em]">
              Nilavu
            </span>
          </RouteLink>

          <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
            {NAV_ITEMS.map((item) => {
              const active = route === item.to;
              return (
                <RouteLink
                  key={item.to}
                  to={item.to}
                  className={`relative py-1 text-[13.5px] font-medium transition-colors ${
                    active ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nilavu-nav-dot"
                      transition={{ type: "spring", stiffness: 450, damping: 34 }}
                      className="absolute right-0 -bottom-1 left-0 h-[1.5px] bg-foreground"
                    />
                  )}
                </RouteLink>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="https://github.com/nilavuresearch"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1 rounded-full bg-foreground px-4 py-1.5 text-[12.5px] font-medium text-background transition-opacity hover:opacity-85 sm:inline-flex"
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
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-foreground md:hidden"
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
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
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-40 bg-foreground/20 backdrop-blur-xs md:hidden"
              aria-hidden="true"
            />
            <motion.nav
              id="mobile-nav"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="fixed top-[68px] right-0 left-0 z-50 border-b border-border bg-background px-6 py-6 shadow-float md:hidden"
            >
              <div className="flex flex-col divide-y divide-border">
                <RouteLink
                  to="/"
                  className={`py-3.5 font-[family-name:var(--font-display)] text-2xl ${
                    route === "/" ? "italic text-foreground" : "text-muted-foreground"
                  }`}
                >
                  Home
                </RouteLink>
                {NAV_ITEMS.map((item) => (
                  <RouteLink
                    key={item.to}
                    to={item.to}
                    className={`py-3.5 font-[family-name:var(--font-display)] text-2xl ${
                      route === item.to ? "italic text-foreground" : "text-muted-foreground"
                    }`}
                  >
                    {item.label}
                  </RouteLink>
                ))}
              </div>
              <div className="mt-5 flex flex-wrap gap-3 pt-2 text-xs font-medium">
                <a
                  href="https://github.com/nilavuresearch"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full bg-foreground px-4 py-2 text-background"
                >
                  GitHub <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href="https://huggingface.co/nilavuresearch"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-4 py-2 text-foreground"
                >
                  Hugging Face <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href="https://x.com/nilavuresearch"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-4 py-2 text-foreground"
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
