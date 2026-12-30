import { useState } from "react";
import { ArrowLeft, ArrowRight, BookOpen, Check, Copy } from "lucide-react";
import { RouteLink } from "../lib/router.tsx";
import { PageHero } from "../components/PageHero.tsx";

interface NoteEssay {
  id: string;
  number: string;
  category: "Foundations" | "Architecture" | "Data" | "Verification";
  readTime: string;
  title: string;
  summary: string;
  body: string[];
  takeaway: string;
}

const NOTES: NoteEssay[] = [
  {
    id: "more-than-a-few-places",
    number: "01",
    category: "Foundations",
    readTime: "3 min read",
    title: "Why AI must be built in more than a few places",
    summary:
      "Frontier intelligence is rapidly becoming core civilizational infrastructure. Relying on APIs built in only a handful of cities narrows who shapes what intelligence values.",
    body: [
      "Whenever a foundational technology arrives—electricity, computing, the internet—the countries and communities that merely consume it end up adapting their education, law, and industry to someone else's defaults. Artificial intelligence is no different, except its defaults touch language, reasoning, and knowledge itself.",
      "Building from India is not about nationalism for its own sake. It is about scientific pluralism. Languages, problems, legal systems, and scientific traditions outside Silicon Valley and a few coastal hubs deserve labs that build from scratch rather than wrapping foreign checkpoints.",
      "That work does not begin with loud launch videos or inflated leaderboard claims. It begins with ownership, patience, clean data, and the willingness to understand every layer from random initialization upward.",
    ],
    takeaway: "Independence means retaining the ability to ask different scientific questions—not just renting faster answers.",
  },
  {
    id: "beyond-next-token",
    number: "02",
    category: "Architecture",
    readTime: "4 min read",
    title: "The quiet limits of next-token prediction",
    summary:
      "Predicting the next subword token unlocked remarkable fluency. Yet fluency is not planning, and word-by-word decoding forces every decision through a narrow bottleneck.",
    body: [
      "Standard autoregressive language models emit one subword at a time, spending roughly the same mechanical process on filler punctuation as on the decisive step of a proof. They lack an explicit separation between choosing what idea comes next and choosing how to phrase it.",
      "Humans rarely think purely token-by-token. When explaining an idea or solving an equation, we sketch coarse structure first, compare alternative plans in concept space, and only then realize the surface words.",
      "That intuition motivates Nilavu's interest in post-LLM directions—Next-Concept Modeling (NCM), Large Concept Models (LCM), and Joint-Embedding Predictive Architectures (LLM-JEPA). We treat them as testable hypotheses to compare against clean baselines, not foregone conclusions.",
    ],
    takeaway: "Scale solves many problems—but better representations and planning units may solve them more cleanly.",
  },
  {
    id: "provenance-is-science",
    number: "03",
    category: "Data",
    readTime: "3 min read",
    title: "Provenance is a scientific variable",
    summary:
      "In chemistry or physics, nobody takes an experiment seriously if the inputs are unknown. In AI, opaque scrapes are still treated as normal. That should change.",
    body: [
      "When a model learns from undocumented data mixtures, downstream errors become impossible to diagnose cleanly. Did a capability emerge from architecture, from test-set contamination, or from a hidden copyrighted source?",
      "There is also a critical legal and ethical distinction that gets blurred online: openly accessible is not identical to unrestricted public domain. CC-BY corpora, permissive code licenses, public-domain archives, and sovereign repositories each carry distinct attribution rules.",
      "Tracking provenance subset by subset—and publishing a clear Data Card with every public release—turns data curation into reproducible science rather than guesswork.",
    ],
    takeaway: "If you cannot account for what your model trained on, you cannot fully explain what it does.",
  },
  {
    id: "verifiable-rewards",
    number: "04",
    category: "Verification",
    readTime: "3 min read",
    title: "Verifiable rewards vs. subjective preference",
    summary:
      "Preference optimization teaches models what sounds convincing to a rater. Verifiable rewards teach models what actually survives an objective check.",
    body: [
      "Human preference scores play a useful role in tone and usability, yet they are noisy and easy to game. A model rewarded for looking confident often becomes more polished at being wrong—a failure mode commonly seen as sycophancy or plausible hallucination.",
      "In domains where correctness can be executed or formally checked—mathematics, logical deduction, compilers, unit tests—reinforcement learning with verifiable rewards (RLVR) replaces vague taste with binary or exact feedback.",
      "The hard open problem is extending verifiable discipline beyond formal domains into messier real-world reasoning. That boundary between checkable truth and open-ended judgment is where some of the most meaningful AI research now lives.",
    ],
    takeaway: "Reward correctness where truth is checkable, and disclose uncertainty everywhere else.",
  },
];

const CATEGORIES = ["All", "Foundations", "Architecture", "Data", "Verification"] as const;

export function NotesPage() {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [openNoteId, setOpenNoteId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const visible = NOTES.filter((n) => category === "All" || n.category === category);
  const activeNote = NOTES.find((n) => n.id === openNoteId) ?? null;

  const copyCitation = async (note: NoteEssay) => {
    const text = `Nilavu. "${note.title}." Nilavu Research Notes (${note.category}), https://nilavuresearch.github.io/notes`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(note.id);
      setTimeout(() => setCopiedId((curr) => (curr === note.id ? null : curr)), 1800);
    } catch {
      // Clipboard may be unavailable
    }
  };

  return (
    <>
      <PageHero
        breadcrumb="Notes"
        eyebrow="Research Notes · First-Principles Essays"
        titlePrefix="Thinking out loud,"
        titleAccent="without the hype."
        description="Short, readable essays explaining why Nilavu exists, what questions drive our research, and how we think about data and verification."
        stats={[
          { value: "4", label: "Essays" },
          { value: "13m", label: "Total reading" },
          { value: "0", label: "Buzzwords" },
          { value: "Open", label: "Public notes" },
        ]}
      />

      <section className="bg-background py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          {activeNote ? (
            <article className="mx-auto max-w-3xl">
              <button
                type="button"
                onClick={() => setOpenNoteId(null)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-xs font-semibold text-foreground shadow-sm transition-colors hover:bg-secondary"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>All research notes</span>
              </button>

              <div className="mt-8 rounded-[2rem] border border-border bg-card p-7 shadow-soft sm:p-11">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-accent px-3.5 py-1 text-[11px] font-semibold text-foreground">
                    {activeNote.category}
                  </span>
                  <span className="font-[family-name:var(--font-mono)] text-[11px] text-muted-foreground">
                    Note {activeNote.number} · {activeNote.readTime}
                  </span>
                </div>

                <h2 className="mt-5 text-3xl leading-[1.12] font-semibold tracking-[-0.025em] text-foreground sm:text-4xl">
                  {activeNote.title}
                </h2>

                <p className="mt-4 text-base leading-relaxed font-medium text-muted-foreground sm:text-lg">
                  {activeNote.summary}
                </p>

                <div className="diamond-rule my-8 text-foreground">
                  <span className="h-1.5 w-1.5 rotate-45 bg-gold" aria-hidden="true" />
                </div>

                <div className="space-y-5 text-[15.5px] leading-[1.78] text-foreground/90">
                  {activeNote.body.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>

                <div className="mt-8 rounded-2xl border border-gold/35 bg-accent/55 p-5">
                  <p className="font-[family-name:var(--font-mono)] text-[10.5px] font-semibold tracking-[0.14em] text-gold-ink uppercase">
                    Key Takeaway
                  </p>
                  <p className="mt-1.5 text-sm font-semibold text-foreground">
                    {activeNote.takeaway}
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
                  <button
                    type="button"
                    onClick={() => copyCitation(activeNote)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-border bg-background px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:bg-secondary"
                  >
                    {copiedId === activeNote.id ? (
                      <Check className="h-3.5 w-3.5 text-gold-ink" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    <span>{copiedId === activeNote.id ? "Citation copied" : "Copy citation"}</span>
                  </button>

                  <RouteLink
                    to="/research"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground transition-colors hover:text-gold-ink"
                  >
                    <span>Explore technical tracks</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </RouteLink>
                </div>
              </div>
            </article>
          ) : (
            <>
              <div
                className="mb-10 inline-flex flex-wrap gap-1.5 rounded-full border border-border bg-secondary p-1.5"
                role="group"
                aria-label="Filter research notes"
              >
                {CATEGORIES.map((cat) => {
                  const active = category === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategory(cat)}
                      className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                        active
                          ? "bg-primary text-primary-foreground shadow-sm"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                {visible.map((note) => (
                  <button
                    key={note.id}
                    type="button"
                    onClick={() => {
                      setOpenNoteId(note.id);
                      window.scrollTo({ top: 0, behavior: "auto" });
                    }}
                    className="group flex h-full cursor-pointer flex-col justify-between rounded-3xl border border-border bg-card p-7 text-left shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:border-foreground/25 hover:shadow-lift"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-4">
                        <span className="rounded-full bg-accent px-3.5 py-1 text-[11px] font-semibold text-foreground">
                          {note.category}
                        </span>
                        <span className="font-[family-name:var(--font-mono)] text-[11px] text-muted-foreground">
                          {note.number} · {note.readTime}
                        </span>
                      </div>

                      <h2 className="mt-5 font-[family-name:var(--font-display)] text-2xl font-semibold text-foreground">
                        {note.title}
                      </h2>
                      <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                        {note.summary}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center gap-1.5 text-xs font-semibold text-foreground transition-colors group-hover:text-gold-ink">
                      <BookOpen className="h-3.5 w-3.5" />
                      <span>Read essay</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </div>
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
