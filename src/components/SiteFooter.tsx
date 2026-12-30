import { ArrowUpRight, Globe, MapPin, ShieldCheck } from "lucide-react";
import { RouteLink } from "../lib/router.tsx";
import { NilavuMark } from "./NilavuMark.tsx";

export function SiteFooter() {
  return (
    <footer className="gradient-ink grain-veil overflow-hidden text-primary-foreground">
      <div className="relative z-10 mx-auto max-w-7xl px-5 pt-20 pb-10 sm:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          {/* Column 1: Brand / Crest + Motto Badge */}
          <div className="md:col-span-4">
            <RouteLink to="/" className="inline-flex items-center gap-3 text-primary-foreground">
              <NilavuMark className="h-10 w-10" tone="light" />
              <div className="flex flex-col leading-none">
                <span className="font-[family-name:var(--font-display)] text-xl font-semibold tracking-[-0.01em]">
                  Nilavu
                </span>
                <span className="mt-1 text-[9.5px] font-semibold tracking-[0.18em] text-primary-foreground/60 uppercase">
                  Independent AI Lab · India
                </span>
              </div>
            </RouteLink>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-primary-foreground/70">
              An independent AI research lab in India, building frontier intelligence from first
              principles and audited open data.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-gold/35 bg-white/5 px-4 py-1.5 text-[10.5px] font-semibold tracking-[0.16em] text-gold uppercase">
              <span className="h-1.5 w-1.5 rotate-45 bg-gold" aria-hidden="true" />
              <span>100% Owned · Zero Debt</span>
            </div>
          </div>

          {/* Column 2: Research */}
          <div className="md:col-span-2">
            <p className="text-[11px] font-semibold tracking-[0.18em] text-gold uppercase">
              Science
            </p>
            <ul className="mt-5 space-y-3 text-sm text-primary-foreground/75">
              <li>
                <RouteLink to="/research" className="transition-colors hover:text-primary-foreground">
                  Research
                </RouteLink>
              </li>
              <li>
                <RouteLink to="/models" className="transition-colors hover:text-primary-foreground">
                  Models
                </RouteLink>
              </li>
              <li>
                <RouteLink to="/proofspace" className="transition-colors hover:text-primary-foreground">
                  ProofSpace
                </RouteLink>
              </li>
              <li>
                <RouteLink to="/data" className="transition-colors hover:text-primary-foreground">
                  Open Data
                </RouteLink>
              </li>
              <li>
                <RouteLink to="/safety" className="transition-colors hover:text-primary-foreground">
                  Safety
                </RouteLink>
              </li>
            </ul>
          </div>

          {/* Column 3: Lab */}
          <div className="md:col-span-3">
            <p className="text-[11px] font-semibold tracking-[0.18em] text-gold uppercase">
              Organization
            </p>
            <ul className="mt-5 space-y-3 text-sm text-primary-foreground/75">
              <li>
                <RouteLink to="/notes" className="transition-colors hover:text-primary-foreground">
                  Research Notes
                </RouteLink>
              </li>
              <li>
                <RouteLink to="/about" className="transition-colors hover:text-primary-foreground">
                  About &amp; Brand Kit
                </RouteLink>
              </li>
              <li>
                <RouteLink to="/principles" className="transition-colors hover:text-primary-foreground">
                  Principles
                </RouteLink>
              </li>
              <li className="flex items-start gap-2 pt-1 text-xs text-primary-foreground/55">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
                <span>Rooted in India · Global standard</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Official Channels */}
          <div className="md:col-span-3">
            <p className="text-[11px] font-semibold tracking-[0.18em] text-gold uppercase">
              Official Channels
            </p>
            <ul className="mt-5 space-y-3 text-sm text-primary-foreground/75">
              <li>
                <a
                  href="https://github.com/nilavuresearch"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-gold"
                >
                  <span>github.com/nilavuresearch</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-gold/80" />
                </a>
              </li>
              <li>
                <a
                  href="https://huggingface.co/nilavuresearch"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-gold"
                >
                  <span>huggingface.co/nilavuresearch</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-gold/80" />
                </a>
              </li>
              <li>
                <a
                  href="https://x.com/nilavuresearch"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-gold"
                >
                  <span>x.com/nilavuresearch</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-gold/80" />
                </a>
              </li>
              <li className="flex items-start gap-2 pt-1 text-xs text-primary-foreground/55">
                <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
                <span>Audited open data · <Globe className="inline h-3 w-3" /> Stingray v0.1</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Hairline Divider with Centered Metallic Silver Diamond */}
        <div className="diamond-rule mt-16 mb-7 text-primary-foreground">
          <span className="h-2 w-2 rotate-45 bg-gold" aria-hidden="true" />
        </div>

        <div className="flex flex-col items-start justify-between gap-2 text-xs text-primary-foreground/55 sm:flex-row sm:items-center">
          <p>© 2026 Nilavu. All rights reserved.</p>
          <p className="font-medium tracking-[0.06em] uppercase">
            Est. December 2026 · Built from scratch
          </p>
        </div>
      </div>
    </footer>
  );
}
