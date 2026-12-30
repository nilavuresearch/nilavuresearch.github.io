import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { RouteLink, type NilavuRoute } from "../lib/router.tsx";
import { NilavuMark } from "./NilavuMark.tsx";

const DESKTOP_NAV: { label: string; to: NilavuRoute }[] = [
  { label: "Home", to: "/" },
  { label: "Research", to: "/research" },
  { label: "Models", to: "/models" },
  { label: "ProofSpace", to: "/proofspace" },
  { label: "Data", to: "/data" },
  { label: "About", to: "/about" },
];

const MOBILE_NAV: { label: string; to: NilavuRoute }[] = [
  { label: "Home", to: "/" },
  { label: "Research", to: "/research" },
  { label: "Models", to: "/models" },
  { label: "ProofSpace", to: "/proofspace" },
  { label: "Open Data", to: "/data" },
  { label: "Verification & Safety", to: "/safety" },
  { label: "Research Notes", to: "/notes" },
  { label: "About", to: "/about" },
  { label: "Principles", to: "/principles" },
];

interface SiteHeaderProps {
  route: NilavuRoute;
}

export function SiteHeader({ route }: SiteHeaderProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const progressRef = useRef<HTMLDivElement | null>(null);
  const scrolledRef = useRef(false);

  useEffect(() => {
    let rafId = 0;
    let maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);

    const measure = () => {
      maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    };

    const update = () => {
      rafId = 0;
      const y = window.scrollY;
      const nextScrolled = y > 28;
      if (nextScrolled !== scrolledRef.current) {
        scrolledRef.current = nextScrolled;
        setScrolled(nextScrolled);
      }
      if (progressRef.current) {
        const p = Math.min(1, Math.max(0, y / maxScroll));
        progressRef.current.style.transform = `scaleX(${p})`;
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    measure();
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [route]);

  useEffect(() => {
    setOpen(false);
  }, [route]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <div
          className={`relative h-[4.5rem] border-b bg-primary-deep transition-shadow duration-200 ${
            scrolled ? "border-white/12 shadow-lg" : "border-white/8"
          }`}
        >
          <div
            ref={progressRef}
            className="pointer-events-none absolute right-0 bottom-0 left-0 h-[2px] origin-left bg-gold will-change-transform"
            style={{ transform: "scaleX(0)" }}
            aria-hidden="true"
          />

          <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-5 sm:px-8">
            <RouteLink
              to="/"
              className="group flex items-center gap-3 text-primary-foreground transition-opacity hover:opacity-95"
              aria-label="Nilavu Home"
            >
              <NilavuMark
                className="h-9 w-9 shrink-0 transition-transform duration-300 group-hover:scale-105"
                tone="light"
              />
              <div className="flex flex-col leading-none">
                <span className="font-[family-name:var(--font-display)] text-[1.15rem] font-semibold tracking-[-0.01em] text-primary-foreground">
                  Nilavu
                </span>
                <span className="mt-0.5 text-[9.5px] font-semibold tracking-[0.18em] text-primary-foreground/60 uppercase">
                  AI Research Lab · India
                </span>
              </div>
            </RouteLink>

            <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
              {DESKTOP_NAV.map((item) => {
                const active = route === item.to;
                return (
                  <RouteLink
                    key={item.to}
                    to={item.to}
                    className={`relative rounded-full px-4 py-2 text-[13.5px] font-medium transition-colors duration-150 ${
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

      {open && (
        <>
          <div
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-40 bg-black/60 lg:hidden"
            aria-hidden="true"
          />
          <nav
            id="mobile-nav"
            aria-label="Mobile navigation"
            className="fixed top-[4.5rem] right-0 left-0 z-50 max-h-[calc(100svh-4.5rem)] overflow-y-auto border-b border-gold/25 bg-primary-deep px-6 py-5 shadow-2xl lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {MOBILE_NAV.map((item) => {
                const active = route === item.to;
                return (
                  <RouteLink
                    key={item.to}
                    to={item.to}
                    className={`rounded-2xl px-4 py-2.5 font-[family-name:var(--font-display)] text-lg font-medium transition-colors ${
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
            <div className="mt-4 flex flex-wrap gap-2.5 border-t border-white/10 pt-4">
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
          </nav>
        </>
      )}
    </>
  );
}
