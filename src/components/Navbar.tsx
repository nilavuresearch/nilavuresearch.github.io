import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { NilavuMark } from "./NilavuMark.tsx";

const NAV_LINKS = [
  { label: "Paradigm", href: "#paradigm" },
  { label: "Architecture", href: "#architecture" },
  { label: "Open Data", href: "#data" },
  { label: "Roadmap", href: "#roadmap" },
  { label: "Principles", href: "#principles" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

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
      <header className="nilavu-glass-nav fixed top-0 right-0 left-0 z-50 h-[70px]">
        <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between px-5 sm:px-8">
          <a
            href="#top"
            className="group flex items-center gap-2.5 text-ink-primary transition-opacity hover:opacity-90"
            aria-label="Nilavu Home"
          >
            <NilavuMark className="h-8 w-8 shrink-0 transition-transform duration-300 group-hover:scale-105" />
            <span className="font-display text-[1.08rem] font-extrabold tracking-[0.06em] text-ink-primary">
              NILAVU
            </span>
          </a>

          <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-ink-muted transition-colors duration-150 hover:text-ink-primary"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href="https://github.com/nilavuresearch"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 rounded-full border border-lunar/35 bg-lunar/10 px-4 py-2 font-mono text-xs font-medium tracking-[0.04em] text-moon transition-all duration-150 hover:border-lunar-bright/60 hover:bg-lunar/20 sm:inline-flex"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setOpen((prev) => !prev)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-surface/75 text-ink-primary transition-colors hover:border-white/25 md:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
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
              id="mobile-menu"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="nilavu-card fixed top-[82px] right-4 left-4 z-50 flex flex-col gap-1 rounded-2xl p-3 md:hidden"
            >
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-4 py-3 text-sm font-medium text-ink-secondary transition-colors hover:bg-white/6 hover:text-ink-primary"
                >
                  {item.label}
                </a>
              ))}
              <div className="my-1.5 h-px bg-white/10" />
              <div className="grid grid-cols-3 gap-2 p-1">
                <a
                  href="https://github.com/nilavuresearch"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center gap-1 rounded-xl border border-lunar/35 bg-lunar/10 px-2 py-2.5 font-mono text-[11px] font-medium text-moon"
                >
                  GitHub <ArrowUpRight className="h-3 w-3" />
                </a>
                <a
                  href="https://huggingface.co/nilavuresearch"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center gap-1 rounded-xl border border-white/12 bg-white/5 px-2 py-2.5 font-mono text-[11px] font-medium text-ink-secondary"
                >
                  HF <ArrowUpRight className="h-3 w-3" />
                </a>
                <a
                  href="https://x.com/nilavuresearch"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center gap-1 rounded-xl border border-white/12 bg-white/5 px-2 py-2.5 font-mono text-[11px] font-medium text-ink-secondary"
                >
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
