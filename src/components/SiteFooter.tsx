import { ArrowUpRight } from "lucide-react";
import { RouteLink } from "../lib/router.tsx";
import { NilavuMark } from "./NilavuMark.tsx";

export function SiteFooter() {
  return (
    <footer className="overflow-hidden border-t border-border bg-background text-foreground">
      <div className="mx-auto max-w-[1220px] px-5 pt-16 pb-8 sm:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-6">
            <RouteLink to="/" className="inline-flex items-center gap-2.5 text-foreground">
              <NilavuMark className="h-7 w-7" tone="dark" />
              <span className="text-[15px] font-semibold tracking-[0.015em]">Nilavu</span>
            </RouteLink>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              An independent AI research lab in India, building frontier intelligence from first
              principles with audited open data.
            </p>
            <p className="kicker mt-5 text-subtle">Est. December 2026 · India</p>
          </div>

          <div className="grid grid-cols-2 gap-12 sm:gap-16 md:col-span-6 md:justify-self-end">
            <div>
              <p className="kicker text-subtle">Index</p>
              <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
                <li>
                  <RouteLink to="/" className="transition-colors hover:text-foreground">
                    Overview
                  </RouteLink>
                </li>
                <li>
                  <RouteLink to="/research" className="transition-colors hover:text-foreground">
                    Research
                  </RouteLink>
                </li>
                <li>
                  <RouteLink to="/data" className="transition-colors hover:text-foreground">
                    Data Ledger
                  </RouteLink>
                </li>
                <li>
                  <RouteLink to="/roadmap" className="transition-colors hover:text-foreground">
                    Roadmap
                  </RouteLink>
                </li>
                <li>
                  <RouteLink to="/principles" className="transition-colors hover:text-foreground">
                    Principles
                  </RouteLink>
                </li>
              </ul>
            </div>

            <div>
              <p className="kicker text-subtle">Channels</p>
              <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
                <li>
                  <a
                    href="https://github.com/nilavuresearch"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-foreground"
                  >
                    GitHub <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://huggingface.co/nilavuresearch"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-foreground"
                  >
                    Hugging Face <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://x.com/nilavuresearch"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-foreground"
                  >
                    X <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-2 border-t border-border pt-6 text-xs text-subtle sm:flex-row sm:items-center">
          <p>© 2026 Nilavu</p>
          <p className="font-[family-name:var(--font-mono)] text-[11px]">
            100% Owned · Zero Debt · From Scratch
          </p>
        </div>
      </div>

      {/* Balanced edge-to-edge architectural wordmark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none overflow-hidden px-2 pt-1 pb-2 leading-[0.78]"
      >
        <p className="text-center font-[family-name:var(--font-display)] text-[clamp(5.2rem,21.5vw,16.5rem)] font-medium tracking-[-0.045em] text-foreground/[0.065]">
          Nilavu
        </p>
      </div>
    </footer>
  );
}
