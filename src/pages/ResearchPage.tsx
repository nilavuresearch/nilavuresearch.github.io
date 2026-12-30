import { useEffect, useState } from "react";
import { ArrowRight, Play, RotateCcw } from "lucide-react";
import { RouteLink } from "../lib/router.tsx";
import { PageHero } from "../components/PageHero.tsx";

type TrackId = "ncm" | "lcm" | "jepa" | "rlvr";

interface DiagramNode {
  id: string;
  label: string;
  sub: string;
  role: string;
}

interface ResearchTrack {
  id: TrackId;
  code: string;
  category: "Post-LLM Architecture" | "Verifiable Reasoning";
  name: string;
  question: string;
  direction: string;
  status: string;
  limitation: string;
  nodes: DiagramNode[];
}

const TRACKS: ResearchTrack[] = [
  {
    id: "ncm",
    code: "NCM",
    category: "Post-LLM Architecture",
    name: "Next-Concept Modeling",
    question: "Can language be generated coarse-to-fine and in parallel, instead of strictly one subword at a time?",
    direction:
      "NCM organizes text through a hierarchy of learned concepts and discrete codes. Higher levels sketch global intent first; lower levels refine detail in parallel—reducing the sequential latency and local myopia of standard autoregression.",
    status: "Research direction · Baseline experiments scoped within Stingray v0.1",
    limitation: "No empirical Nilavu benchmark numbers are published yet. Diagrams represent architectural direction only.",
    nodes: [
      { id: "ctx", label: "Input Context", sub: "raw text / signal", role: "Provides the conditioning context before any hierarchical concept code is predicted." },
      { id: "coarse", label: "Coarse Plan", sub: "level 0 codes", role: "Captures overarching structure and intent across a wide span before local wording begins." },
      { id: "mid", label: "Refined Blocks", sub: "parallel level 1", role: "Expands coarse concept codes into coordinated intermediate blocks simultaneously." },
      { id: "out", label: "Realized Output", sub: "fine sequence", role: "Decodes the final surface expression consistent with the global concept plan." },
    ],
  },
  {
    id: "lcm",
    code: "LCM",
    category: "Post-LLM Architecture",
    name: "Large Concept Models",
    question: "What happens when a model reasons over semantic ideas directly, rather than discrete subword tokens?",
    direction:
      "LCM maps expressions into continuous semantic concept embeddings and predicts Concept → Concept transitions before realizing surface text. Planning meaning independently of exact wording supports cleaner abstraction across languages and long horizons.",
    status: "Research direction · Conceptual architecture study",
    limitation: "Requires high-quality concept encoders and careful evaluation to avoid losing fine lexical precision.",
    nodes: [
      { id: "in", label: "Surface Text", sub: "any script / language", role: "Accepts raw surface phrasing as input before abstracting it away from token boundaries." },
      { id: "enc", label: "Concept Encoder", sub: "c₁ … cₖ ∈ ℝᵈ", role: "Compresses sentences or idea units into continuous semantic vectors." },
      { id: "core", label: "Concept Backbone", sub: "Concept → Concept", role: "Performs high-level reasoning and transition prediction directly in concept space." },
      { id: "dec", label: "Concept Decoder", sub: "surface realization", role: "Translates planned concept vectors back into clear human-readable language." },
    ],
  },
  {
    id: "jepa",
    code: "LLM-JEPA",
    category: "Post-LLM Architecture",
    name: "Joint-Embedding Predictive Architecture",
    question: "Should models learn by reconstructing exact surface words—or by predicting abstract meaning in embedding space?",
    direction:
      "Inspired by joint-embedding predictive learning, LLM-JEPA pairs language modeling with predicting a target view's latent representation from a context view. The objective rewards semantic structure rather than memorizing noisy phrasing.",
    status: "Research direction · Active ablation target in Stingray v0.1",
    limitation: "Avoiding representation collapse and balancing generative vs. latent loss weights require disciplined ablations.",
    nodes: [
      { id: "va", label: "Context View", sub: "View A sequence", role: "Feeds the observed input context through the trainable encoder fθ." },
      { id: "enc_a", label: "Encoder + Predictor", sub: "fθ → gφ(z)", role: "Builds latent state and predicts the abstract embedding of the target view." },
      { id: "vb", label: "Target Encoder", sub: "View B · EMA / stop-grad", role: "Provides the stable target embedding z_target without gradient collapse." },
      { id: "loss", label: "JEPA Alignment", sub: "D(ẑ_target, z_target)", role: "Minimizes distance in embedding space alongside the coupled generative objective." },
    ],
  },
  {
    id: "rlvr",
    code: "RLVR / Self-Play",
    category: "Verifiable Reasoning",
    name: "Reinforcement Learning with Verifiable Rewards",
    question: "How do we improve reasoning without relying on subjective, gameable human preference scores?",
    direction:
      "RLVR shifts post-training toward domains where outputs can be tested objectively—mathematical checks, formal logic, code execution, and deterministic self-play loops—rewarding actual correctness rather than fluent-sounding guesses.",
    status: "Planned phase · Follows core representation baselines",
    limitation: "Verifiable rewards cover formal and testable domains directly; extending verification to open-ended reasoning remains an active challenge.",
    nodes: [
      { id: "task", label: "Verifiable Task", sub: "math · logic · code", role: "Generates or samples structured problems with objective correctness checks." },
      { id: "policy", label: "Reasoning Policy", sub: "candidate traces", role: "Explores step-by-step solutions and alternative strategies." },
      { id: "oracle", label: "Verifier Oracle", sub: "r ∈ {0, 1} check", role: "Runs deterministic tests or proofs to assign exact, non-subjective rewards." },
      { id: "update", label: "Self-Play Update", sub: "iterative improvement", role: "Updates the policy strictly toward trajectories that survive objective verification." },
    ],
  },
];

const DEMO_SAMPLES = [
  {
    label: "Plan an essay",
    tokens: ["To", " ", "explain", " ", "why", " ", "cities", " ", "heat", " ", "up,", " ", "start", " ", "with", " ", "concrete", " ", "absorbing", " ", "sunlight..."],
    concepts: ["Urban heat island", "Thermal retention", "Tree canopy loss", "Mitigation plan"],
  },
  {
    label: "Solve a problem",
    tokens: ["First", " ", "we", " ", "isolate", " ", "the", " ", "variable", " ", "on", " ", "the", " ", "left", " ", "side,", " ", "then", " ", "check", " ", "edge", " ", "cases."],
    concepts: ["Identify constraint", "Isolate unknown", "Transform state", "Verify answer"],
  },
];

export function ResearchPage() {
  const [activeId, setActiveId] = useState<TrackId>("ncm");
  const [selectedNodeId, setSelectedNodeId] = useState<string>("ctx");
  const [sampleIdx, setSampleIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [tokenStep, setTokenStep] = useState(0);
  const [conceptPhase, setConceptPhase] = useState(0);

  const track = TRACKS.find((t) => t.id === activeId) ?? TRACKS[0];
  const selectedNode = track.nodes.find((n) => n.id === selectedNodeId) ?? track.nodes[0];
  const sample = DEMO_SAMPLES[sampleIdx];

  useEffect(() => {
    setSelectedNodeId(track.nodes[0].id);
  }, [activeId, track.nodes]);

  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => {
      setTokenStep((prev) => {
        if (prev >= sample.tokens.length) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 140);
    const c1 = setTimeout(() => setConceptPhase(1), 180);
    const c2 = setTimeout(() => setConceptPhase(2), 520);
    return () => {
      clearInterval(t);
      clearTimeout(c1);
      clearTimeout(c2);
    };
  }, [playing, sample.tokens.length]);

  const startDemo = () => {
    setTokenStep(0);
    setConceptPhase(0);
    setPlaying(true);
  };

  return (
    <>
      <PageHero
        breadcrumb="Research"
        eyebrow="Research · Post-LLM & Verifiable Reasoning"
        titlePrefix="Moving past surface"
        titleAccent="next-token guessing."
        description="Technical research directions pursued at Nilavu. We separate architectural hypotheses from demonstrated results—no invented benchmarks."
        stats={[
          { value: "4", label: "Research tracks" },
          { value: "2", label: "Core pillars" },
          { value: "0", label: "Inflated claims" },
          { value: "v0.1", label: "Stingray active" },
        ]}
      />

      {/* Interactive Token vs Concept Intuition Demo */}
      <section className="bg-background py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="rounded-[2.25rem] border border-border bg-card p-7 shadow-soft sm:p-10">
            <div className="flex flex-col justify-between gap-6 border-b border-border pb-7 md:flex-row md:items-end">
              <div>
                <p className="eyebrow-dash text-gold-ink">Intuition · Conceptual Contrast</p>
                <h2 className="mt-2.5 text-3xl font-semibold text-foreground sm:text-4xl">
                  Words one-by-one vs. ideas in parallel.
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {DEMO_SAMPLES.map((s, idx) => (
                  <button
                    key={s.label}
                    type="button"
                    onClick={() => {
                      setSampleIdx(idx);
                      setPlaying(false);
                      setTokenStep(0);
                      setConceptPhase(0);
                    }}
                    className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                      sampleIdx === idx
                        ? "bg-primary text-primary-foreground"
                        : "border border-border bg-background text-muted-foreground hover:border-foreground/30 hover:text-foreground"
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={startDemo}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-gold px-5 py-2 text-xs font-semibold text-primary-deep transition-colors hover:bg-gold-soft"
                >
                  {tokenStep > 0 ? <RotateCcw className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  <span>{tokenStep > 0 ? "Replay" : "Compare"}</span>
                </button>
              </div>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <div className="rounded-3xl border border-border bg-background p-6">
                <p className="text-[11px] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
                  Sequential Token-by-Token
                </p>
                <div className="mt-4 min-h-[84px] font-[family-name:var(--font-mono)] text-sm leading-[1.9] text-foreground">
                  {tokenStep === 0 ? (
                    <span className="text-muted-foreground">
                      Press &ldquo;Compare&rdquo; to step through sequential output.
                    </span>
                  ) : (
                    sample.tokens.slice(0, tokenStep).map((tok, i) => (
                      <span
                        key={i}
                        className={tok.trim() ? "mr-0.5 inline-block rounded bg-secondary px-1.5 py-0.5" : ""}
                      >
                        {tok}
                      </span>
                    ))
                  )}
                </div>
                <p className="mt-4 font-[family-name:var(--font-mono)] text-[11px] text-muted-foreground tabular-nums">
                  Steps taken: {tokenStep} / {sample.tokens.length}
                </p>
              </div>

              <div className="rounded-3xl border border-border bg-muted/70 p-6">
                <p className="text-[11px] font-semibold tracking-[0.14em] text-gold-ink uppercase">
                  Conceptual Direction (Coarse → Fine)
                </p>
                <div className="mt-4 flex min-h-[84px] flex-wrap content-start gap-2.5">
                  {conceptPhase === 0 ? (
                    <span className="text-sm text-muted-foreground">
                      Sketches coordinated idea units before realizing surface text.
                    </span>
                  ) : (
                    sample.concepts.map((c, idx) => (
                      <span
                        key={c}
                        className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-300 ${
                          conceptPhase >= 2
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border bg-card text-foreground"
                        }`}
                      >
                        <span className="font-[family-name:var(--font-mono)] text-[10px] opacity-65">
                          C{idx + 1}
                        </span>
                        {c}
                      </span>
                    ))
                  )}
                </div>
                <p className="mt-4 font-[family-name:var(--font-mono)] text-[11px] text-gold-ink tabular-nums">
                  Illustrative passes: {conceptPhase === 0 ? "0" : conceptPhase} / 2 · Non-empirical demo
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pill-Tab Switcher for 4 Research Tracks */}
      <section className="border-t border-border bg-muted/55 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
            <h2 className="text-3xl font-semibold text-foreground">Explore each track.</h2>
            <div
              className="inline-flex flex-wrap gap-1.5 rounded-full border border-border bg-secondary p-1.5"
              role="tablist"
              aria-label="Research topics"
            >
              {TRACKS.map((t) => {
                const selected = t.id === activeId;
                return (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveId(t.id)}
                    className={`cursor-pointer rounded-full px-5 py-2 text-xs font-semibold transition-all ${
                      selected
                        ? "bg-primary text-primary-foreground shadow-sm"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {t.code}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-12">
            {/* Left Note Card */}
            <div className="rounded-[2rem] border border-border bg-card p-8 shadow-soft lg:col-span-5">
              <span className="inline-flex rounded-full bg-accent px-3.5 py-1 text-[11px] font-semibold text-foreground">
                {track.category}
              </span>
              <h3 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-semibold text-foreground">
                {track.name}
              </h3>

              <dl className="mt-7 space-y-5 border-t border-border pt-6">
                <div>
                  <dt className="text-[10.5px] font-semibold tracking-[0.14em] text-gold-ink uppercase">
                    The Question
                  </dt>
                  <dd className="mt-1.5 text-[15px] leading-relaxed font-medium text-foreground">
                    {track.question}
                  </dd>
                </div>
                <div>
                  <dt className="text-[10.5px] font-semibold tracking-[0.14em] text-gold-ink uppercase">
                    Current Direction
                  </dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {track.direction}
                  </dd>
                </div>
                <div>
                  <dt className="text-[10.5px] font-semibold tracking-[0.14em] text-gold-ink uppercase">
                    Status
                  </dt>
                  <dd className="mt-1.5 text-xs font-semibold text-foreground">{track.status}</dd>
                </div>
                <div>
                  <dt className="text-[10.5px] font-semibold tracking-[0.14em] text-gold-ink uppercase">
                    Limitations &amp; Honesty Note
                  </dt>
                  <dd className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                    {track.limitation}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Right Interactive Flow Card */}
            <div className="flex flex-col justify-between gap-6 lg:col-span-7">
              <div className="gradient-ink grain-veil overflow-hidden rounded-[2rem] p-7 text-primary-foreground shadow-lift sm:p-8">
                <div className="relative z-10">
                  <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold tracking-[0.16em] text-primary-foreground/65 uppercase">
                      Interactive Flow · Click Any Stage
                    </span>
                    <span className="rounded-full border border-gold/35 bg-white/5 px-3 py-0.5 text-[10px] font-semibold tracking-[0.12em] text-gold uppercase">
                      Conceptual Only
                    </span>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {track.nodes.map((node, idx) => {
                      const isSel = node.id === selectedNode.id;
                      return (
                        <button
                          key={node.id}
                          type="button"
                          onClick={() => setSelectedNodeId(node.id)}
                          className={`flex cursor-pointer flex-col items-start rounded-2xl border p-4 text-left transition-all ${
                            isSel
                              ? "border-gold bg-gold text-primary-deep shadow-md"
                              : "border-white/14 bg-white/[0.06] text-primary-foreground hover:border-white/30"
                          }`}
                        >
                          <span
                            className={`font-[family-name:var(--font-mono)] text-[10px] font-semibold ${
                              isSel ? "text-primary-deep/75" : "text-gold"
                            }`}
                          >
                            0{idx + 1}
                          </span>
                          <span className="mt-2 text-sm font-semibold">{node.label}</span>
                          <span
                            className={`mt-1 font-[family-name:var(--font-mono)] text-[10.5px] ${
                              isSel ? "text-primary-deep/80" : "text-primary-foreground/60"
                            }`}
                          >
                            {node.sub}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-6 rounded-2xl border border-white/12 bg-white/[0.05] p-5">
                    <p className="text-[10.5px] font-semibold tracking-[0.14em] text-gold uppercase">
                      Stage Detail — {selectedNode.label}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-primary-foreground/85">
                      {selectedNode.role}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-border bg-card px-7 py-5 shadow-soft">
                <p className="text-sm text-muted-foreground">
                  Next: inspect how every training dataset is audited and credited.
                </p>
                <RouteLink
                  to="/data"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary-deep"
                >
                  <span>Open Data Ledger</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </RouteLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Conceptual Architecture Comparison Matrix (Zero Fake Metrics) */}
      <section className="border-t border-border bg-background py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="eyebrow-dash text-gold-ink">Comparative Overview</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-foreground sm:text-4xl">
              How these directions differ.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              A conceptual map comparing primary modeling units, training objectives, and key open
              risks—no empirical leaderboard claims.
            </p>
          </div>

          <div className="mt-10 overflow-x-auto rounded-3xl border border-border bg-card shadow-soft">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="border-b border-border bg-secondary/65 font-[family-name:var(--font-mono)] text-[10.5px] tracking-[0.12em] text-gold-ink uppercase">
                <tr>
                  <th className="px-6 py-4 font-semibold">Direction</th>
                  <th className="px-6 py-4 font-semibold">Primary Unit</th>
                  <th className="px-6 py-4 font-semibold">Training Signal</th>
                  <th className="px-6 py-4 font-semibold">Core Open Challenge</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                <tr className="hover:bg-muted/35">
                  <td className="px-6 py-4 font-[family-name:var(--font-display)] text-base font-semibold text-foreground">
                    Standard LLM
                  </td>
                  <td className="px-6 py-4 text-muted-foreground">Discrete subword token</td>
                  <td className="px-6 py-4 text-muted-foreground">Next-token cross-entropy</td>
                  <td className="px-6 py-4 text-muted-foreground">Sequential myopia &amp; surface mimicry</td>
                </tr>
                <tr className="hover:bg-muted/35">
                  <td className="px-6 py-4 font-[family-name:var(--font-display)] text-base font-semibold text-foreground">
                    NCM
                  </td>
                  <td className="px-6 py-4 text-muted-foreground">Hierarchical discrete concepts</td>
                  <td className="px-6 py-4 text-muted-foreground">Coarse-to-fine block prediction</td>
                  <td className="px-6 py-4 text-muted-foreground">Designing stable concept hierarchies</td>
                </tr>
                <tr className="hover:bg-muted/35">
                  <td className="px-6 py-4 font-[family-name:var(--font-display)] text-base font-semibold text-foreground">
                    LCM
                  </td>
                  <td className="px-6 py-4 text-muted-foreground">Continuous semantic vectors</td>
                  <td className="px-6 py-4 text-muted-foreground">Concept → Concept transition</td>
                  <td className="px-6 py-4 text-muted-foreground">Preserving crisp lexical detail</td>
                </tr>
                <tr className="hover:bg-muted/35">
                  <td className="px-6 py-4 font-[family-name:var(--font-display)] text-base font-semibold text-foreground">
                    LLM-JEPA
                  </td>
                  <td className="px-6 py-4 text-muted-foreground">Latent target embedding</td>
                  <td className="px-6 py-4 text-muted-foreground">Paired generative + latent loss</td>
                  <td className="px-6 py-4 text-muted-foreground">Avoiding representation collapse</td>
                </tr>
                <tr className="hover:bg-muted/35">
                  <td className="px-6 py-4 font-[family-name:var(--font-display)] text-base font-semibold text-foreground">
                    RLVR
                  </td>
                  <td className="px-6 py-4 text-muted-foreground">Full reasoning trajectory</td>
                  <td className="px-6 py-4 text-muted-foreground">Deterministic verifier oracle</td>
                  <td className="px-6 py-4 text-muted-foreground">Extending verification beyond formal domains</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
