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
      setScrolled(y > 16);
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
        className={`fixed inset-x-0 top-0 z-50 h-[68px] transition-colors duration-200 ${
          scrolled
            ? "border-b border-white/12 bg-[#0c0c0b]/96 shadow-[0_8px_30px_-18px_rgba(0,0,0,0.65)] backdrop-blur-xl"
            : "border-b border-white/8 bg-[#0f0f0e]"
        }`}
      >
        {/* Hairline reading progress bar along bottom edge */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-0 left-0 h-[1.5px] origin-left bg-[#faf8f3]/70"
          style={{ transform: `scaleX(${progress})` }}
        />

        <div className="mx-auto flex h-full max-w-[1220px] items-center justify-between px-5 sm:px-8">
          <RouteLink
            to="/"
            className="group flex items-center gap-2.5 text-[#faf8f3] transition-opacity hover:opacity-90"
            aria-label="Nilavu Home"
          >
            <NilavuMark
              className="h-7 w-7 transition-transform duration-300 group-hover:rotate-[-8deg]"
              tone="light"
            />
            <span className="font-[family-name:var(--font-sans)] text-[15px] font-semibold tracking-[0.02em]">
              Nilavu
            </span>
          </RouteLink>

          <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
            {NAV_ITEMS.map((item) => {
              const active = route === item.to;
              return (
                <RouteLink
                  key={item.to}
                  to={item.to}
                  className={`relative py-1.5 text-[13.5px] font-medium transition-colors ${
                    active ? "text-[#faf8f3]" : "text-[#faf8f3]/62 hover:text-[#faf8f3]"
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nilavu-nav-underline"
                      transition={{ type: "spring", stiffness: 460, damping: 36 }}
                      className="absolute right-0 -bottom-0.5 left-0 h-[1.5px] bg-[#faf8f3]"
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
              className="hidden items-center gap-1 rounded-full bg-[#faf8f3] px-4 py-1.5 text-[12.5px] font-semibold text-[#111110] transition-colors hover:bg-white sm:inline-flex"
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
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/18 bg-white/[0.06] text-[#faf8f3] transition-colors hover:border-white/35 md:hidden"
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
              className="fixed inset-0 z-40 bg-black/55 backdrop-blur-xs md:hidden"
              aria-hidden="true"
            />
            <motion.nav
              id="mobile-nav"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="fixed top-[68px] right-0 left-0 z-50 border-b border-white/12 bg-[#0f0f0e] px-6 py-6 shadow-2xl md:hidden"
            >
              <div className="flex flex-col divide-y divide-white/10">
                <RouteLink
                  to="/"
                  className={`py-3.5 font-[family-name:var(--font-display)] text-2xl ${
                    route === "/" ? "italic text-[#faf8f3]" : "text-[#faf8f3]/65"
                  }`}
                >
                  Home
                </RouteLink>
                {NAV_ITEMS.map((item) => (
                  <RouteLink
                    key={item.to}
                    to={item.to}
                    className={`py-3.5 font-[family-name:var(--font-display)] text-2xl ${
                      route === item.to ? "italic text-[#faf8f3]" : "text-[#faf8f3]/65"
                    }`}
                  >
                    {item.label}
                  </RouteLink>
                ))}
              </div>
              <div className="mt-5 flex flex-wrap gap-2.5 pt-2 text-xs font-medium">
                <a
                  href="https://github.com/nilavuresearch"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full bg-[#faf8f3] px-4 py-2 font-semibold text-[#111110]"
                >
                  GitHub <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href="https://huggingface.co/nilavuresearch"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-white/20 px-4 py-2 text-[#faf8f3]"
                >
                  Hugging Face <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href="https://x.com/nilavuresearch"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-white/20 px-4 py-2 text-[#faf8f3]"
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
