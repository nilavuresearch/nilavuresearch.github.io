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
        eyebrow="Post-LLM & Verifiable Reasoning"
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
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <div className="rounded-2xl border border-border bg-card p-7 shadow-paper sm:p-10">
            <div className="flex flex-col justify-between gap-6 border-b border-border pb-7 md:flex-row md:items-end">
              <div>
                <p className="kicker text-subtle">Intuition · Conceptual Contrast</p>
                <h2 className="mt-2.5 text-3xl font-medium text-foreground sm:text-4xl">
                  Words one-by-one vs. ideas in parallel.
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2">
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
                    className={`cursor-pointer rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                      sampleIdx === idx
                        ? "bg-foreground text-background"
                        : "border border-border bg-background text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={startDemo}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-foreground px-5 py-2 text-xs font-medium text-background transition-opacity hover:opacity-85"
                >
                  {tokenStep > 0 ? <RotateCcw className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  <span>{tokenStep > 0 ? "Replay" : "Compare"}</span>
                </button>
              </div>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <div className="rounded-xl border border-border bg-background p-6">
                <p className="kicker text-subtle">Sequential Token-by-Token</p>
                <div className="mt-4 min-h-[84px] font-[family-name:var(--font-mono)] text-sm leading-[1.9] text-foreground">
                  {tokenStep === 0 ? (
                    <span className="text-muted-foreground">
                      Press &ldquo;Compare&rdquo; to step through sequential output.
                    </span>
                  ) : (
                    sample.tokens.slice(0, tokenStep).map((tok, i) => (
                      <span
                        key={i}
                        className={tok.trim() ? "mr-0.5 inline-block rounded bg-surface px-1.5 py-0.5" : ""}
                      >
                        {tok}
                      </span>
                    ))
                  )}
                </div>
                <p className="mt-4 font-[family-name:var(--font-mono)] text-[11px] text-subtle tabular-nums">
                  Steps taken: {tokenStep} / {sample.tokens.length}
                </p>
              </div>

              <div className="rounded-xl border border-border bg-surface/65 p-6">
                <p className="kicker text-foreground">Conceptual Direction (Coarse → Fine)</p>
                <div className="mt-4 flex min-h-[84px] flex-wrap content-start gap-2">
                  {conceptPhase === 0 ? (
                    <span className="text-sm text-muted-foreground">
                      Sketches coordinated idea units before realizing surface text.
                    </span>
                  ) : (
                    sample.concepts.map((c, idx) => (
                      <span
                        key={c}
                        className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all duration-300 ${
                          conceptPhase >= 2
                            ? "border-foreground bg-foreground text-background"
                            : "border-border-strong bg-card text-foreground"
                        }`}
                      >
                        <span className="font-[family-name:var(--font-mono)] text-[10px] opacity-60">
                          C{idx + 1}
                        </span>
                        {c}
                      </span>
                    ))
                  )}
                </div>
                <p className="mt-4 font-[family-name:var(--font-mono)] text-[11px] text-subtle tabular-nums">
                  Illustrative passes: {conceptPhase === 0 ? "0" : conceptPhase} / 2 · Non-empirical demo
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Track Switcher */}
      <section className="border-t border-border bg-surface/55 py-20 sm:py-24">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <div className="mb-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
            <h2 className="text-3xl font-medium text-foreground">Explore each track.</h2>
            <div
              className="inline-flex flex-wrap gap-1 rounded-full border border-border bg-card p-1"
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
                    className={`cursor-pointer rounded-full px-4 py-1.5 font-[family-name:var(--font-mono)] text-xs font-medium transition-colors ${
                      selected
                        ? "bg-foreground text-background"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {t.code}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
            <div className="flex flex-col rounded-2xl border border-border bg-card p-8 shadow-paper lg:col-span-5">
              <p className="kicker text-subtle">{track.category}</p>
              <h3 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-medium text-foreground">
                {track.name}
              </h3>

              <dl className="mt-7 flex-1 space-y-5 border-t border-border pt-6">
                <div>
                  <dt className="kicker text-subtle">The Question</dt>
                  <dd className="mt-1.5 text-[15px] leading-relaxed font-medium text-foreground">
                    {track.question}
                  </dd>
                </div>
                <div>
                  <dt className="kicker text-subtle">Current Direction</dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {track.direction}
                  </dd>
                </div>
                <div>
                  <dt className="kicker text-subtle">Status</dt>
                  <dd className="mt-1.5 font-[family-name:var(--font-mono)] text-xs text-foreground">
                    {track.status}
                  </dd>
                </div>
                <div>
                  <dt className="kicker text-subtle">Honesty Note</dt>
                  <dd className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                    {track.limitation}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="flex flex-col justify-between gap-6 lg:col-span-7">
              <div className="obsidian-surface flex flex-1 flex-col justify-between overflow-hidden rounded-2xl p-7 text-background shadow-float sm:p-8">
                <div>
                  <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
                    <span className="font-[family-name:var(--font-mono)] text-[10.5px] tracking-[0.14em] text-white/55 uppercase">
                      Interactive Flow · Click Any Stage
                    </span>
                    <span className="rounded-full border border-white/18 px-3 py-0.5 font-[family-name:var(--font-mono)] text-[10px] text-white/70 uppercase">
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
                          className={`flex cursor-pointer flex-col justify-between rounded-xl border p-4 text-left transition-all ${
                            isSel
                              ? "border-background bg-background text-foreground shadow-md"
                              : "border-white/14 bg-white/[0.04] text-background hover:border-white/30 hover:bg-white/[0.08]"
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span
                              className={`font-[family-name:var(--font-mono)] text-[10px] ${
                                isSel ? "text-subtle" : "text-white/50"
                              }`}
                            >
                              0{idx + 1}
                            </span>
                            {idx < track.nodes.length - 1 && (
                              <ArrowRight
                                className={`hidden h-3 w-3 lg:block ${
                                  isSel ? "text-foreground/45" : "text-white/25"
                                }`}
                              />
                            )}
                          </div>
                          <div className="mt-5 flex flex-1 flex-col justify-between">
                            <span className="block text-[13px] leading-snug font-medium">
                              {node.label}
                            </span>
                            <span
                              className={`mt-2 block font-[family-name:var(--font-mono)] text-[10px] leading-snug ${
                                isSel ? "text-muted-foreground" : "text-white/55"
                              }`}
                            >
                              {node.sub}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-6 rounded-xl border border-white/12 bg-white/[0.04] p-5">
                  <p className="font-[family-name:var(--font-mono)] text-[10.5px] tracking-[0.1em] text-white/55 uppercase">
                    Stage Detail — {selectedNode.label}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-white/85">
                    {selectedNode.role}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-card px-6 py-4 shadow-paper sm:flex-nowrap">
                <p className="text-sm text-muted-foreground">
                  Next: inspect audited training datasets &amp; attribution.
                </p>
                <RouteLink
                  to="/data"
                  className="inline-flex shrink-0 items-center gap-2 rounded-full bg-foreground px-5 py-2 text-xs font-medium text-background transition-opacity hover:opacity-85"
                >
                  <span>Open Data Ledger</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </RouteLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
