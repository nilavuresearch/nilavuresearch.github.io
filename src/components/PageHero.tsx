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
    <section className="border-b border-border bg-background pt-[128px] pb-14 text-foreground sm:pt-[144px] sm:pb-16">
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        <div className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-[11px] text-subtle">
          <RouteLink to="/" className="transition-colors hover:text-foreground">
            nilavu
          </RouteLink>
          <span>/</span>
          <span className="text-foreground">{breadcrumb.toLowerCase().replace(/\s+/g, "-")}</span>
        </div>

        <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="kicker text-subtle">{eyebrow}</p>
            <h1 className="mt-3 text-4xl leading-[1.06] font-medium tracking-[-0.028em] text-foreground sm:text-5xl lg:text-[3.75rem]">
              {titlePrefix}{" "}
              <span className="italic font-normal text-ink-soft">{titleAccent}</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {description}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-5 border-t border-border pt-6 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-[family-name:var(--font-display)] text-3xl font-medium tracking-[-0.02em] text-foreground tabular-nums">
                  {stat.value}
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
