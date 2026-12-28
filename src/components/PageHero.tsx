import { ChevronRight } from "lucide-react";
import { RouteLink } from "../lib/router.tsx";

export interface HeroStatChip {
  value: string;
  label: string;
}

interface PageHeroProps {
  breadcrumb: string;
  eyebrow: string;
  titlePrefix: string;
  titleAccent: string;
  description: string;
  stats: HeroStatChip[];
}

export function PageHero({
  breadcrumb,
  eyebrow,
  titlePrefix,
  titleAccent,
  description,
  stats,
}: PageHeroProps) {
  return (
    <section className="gradient-ink grain-veil overflow-hidden pt-[116px] pb-16 text-primary-foreground sm:pt-[132px] sm:pb-20">
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-1.5 text-xs text-primary-foreground/65">
          <RouteLink to="/" className="transition-colors hover:text-gold">
            Home
          </RouteLink>
          <ChevronRight className="h-3.5 w-3.5 text-gold/70" />
          <span className="font-medium text-primary-foreground">{breadcrumb}</span>
        </nav>

        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="eyebrow-dash text-gold">{eyebrow}</p>
            <h1 className="mt-4 text-4xl leading-[1.03] font-semibold tracking-[-0.03em] text-primary-foreground sm:text-5xl lg:text-[3.75rem]">
              {titlePrefix}{" "}
              <span className="italic font-normal text-gold-soft">{titleAccent}</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-primary-foreground/75 sm:text-lg">
              {description}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:col-span-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/12 bg-white/[0.06] px-4 py-3.5 backdrop-blur-sm"
              >
                <p className="font-[family-name:var(--font-display)] text-2xl font-semibold text-primary-foreground tabular-nums">
                  {stat.value}
                </p>
                <p className="mt-0.5 text-[11px] font-medium tracking-[0.04em] text-primary-foreground/65">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
