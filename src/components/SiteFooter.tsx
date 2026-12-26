import { ArrowUpRight } from "lucide-react";
import { RouteLink } from "../lib/router.tsx";
import { NilavuMark } from "./NilavuMark.tsx";

export function SiteFooter() {
  return (
    <footer className="overflow-hidden border-t border-moon-silver/12 bg-obsidian text-ash">
      <div className="mx-auto max-w-[1320px] px-5 pt-16 pb-10 sm:px-8 lg:px-12 lg:pt-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <RouteLink to="/" className="inline-flex items-center gap-2.5 text-[#f5f3ee]">
              <NilavuMark className="h-7 w-7" />
              <span className="font-sans text-[0.95rem] font-semibold tracking-[0.14em]">
                NILAVU
              </span>
            </RouteLink>
            <p className="mt-4 max-w-[38ch] text-sm leading-[1.68] text-ash">
              An independent AI research lab in India, building frontier intelligence from first
              principles.
            </p>
            <p className="mt-5 font-mono text-[11px] tracking-[0.08em] text-gold uppercase">
              Est. December 2026 · India
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 md:col-span-7 md:justify-items-end">
            <div>
              <p className="font-mono text-[10.5px] tracking-[0.12em] text-moon-silver/50 uppercase">
                Explore
              </p>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <RouteLink to="/" className="transition-colors hover:text-[#f5f3ee]">
                    Home
                  </RouteLink>
                </li>
                <li>
                  <RouteLink to="/research" className="transition-colors hover:text-[#f5f3ee]">
                    Research
                  </RouteLink>
                </li>
                <li>
                  <RouteLink to="/data" className="transition-colors hover:text-[#f5f3ee]">
                    Open Data
                  </RouteLink>
                </li>
                <li>
                  <RouteLink to="/roadmap" className="transition-colors hover:text-[#f5f3ee]">
                    Roadmap
                  </RouteLink>
                </li>
                <li>
                  <RouteLink to="/principles" className="transition-colors hover:text-[#f5f3ee]">
                    Principles
                  </RouteLink>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-mono text-[10.5px] tracking-[0.12em] text-moon-silver/50 uppercase">
                Official Channels
              </p>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a
                    href="https://github.com/nilavuresearch"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-[#f5f3ee]"
                  >
                    GitHub <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://huggingface.co/nilavuresearch"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-[#f5f3ee]"
                  >
                    Hugging Face <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://x.com/nilavuresearch"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-[#f5f3ee]"
                  >
                    X <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-2 border-t border-moon-silver/10 pt-6 font-mono text-[11px] text-moon-silver/45 sm:flex-row sm:items-center">
          <p>© 2026 Nilavu</p>
          <p>100% Owned · Zero Debt · Built from Scratch</p>
        </div>
      </div>

      {/* Monumental quiet watermark echoing frontier-lab editorial craft */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none overflow-hidden px-2 pt-2 leading-[0.76]"
      >
        <p className="font-editorial text-center text-[clamp(5rem,23vw,18rem)] tracking-[0.06em] text-moon-silver/[0.035]">
          NILAVU
        </p>
      </div>
    </footer>
  );
}
