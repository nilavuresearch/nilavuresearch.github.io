import { useEffect, useState } from "react";
import { ArrowRight, Play, RotateCcw } from "lucide-react";
import { RouteLink } from "../lib/router.tsx";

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
      {/* Dark Opening Header */}
      <section className="bg-obsidian pt-[132px] pb-20 text-moon-silver sm:pt-[152px] sm:pb-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <p className="font-mono text-[11px] tracking-[0.12em] text-gold uppercase">
            Research · Post-LLM &amp; Verifiable Reasoning
          </p>
          <h1 className="font-editorial mt-5 max-w-[18ch] text-[clamp(2.6rem,5.8vw,5rem)] leading-[1.03] font-normal tracking-[-0.025em] text-[#f5f3ee]">
            Moving past surface <em className="italic text-moon-silver">next-token guessing.</em>
          </h1>
          <p className="mt-6 max-w-[58ch] text-[17px] leading-[1.68] text-ash">
            This page documents the technical research directions pursued at Nilavu. We separate
            architectural hypotheses from demonstrated results—no invented benchmarks.
          </p>
        </div>
      </section>

      {/* Ivory Interactive Token vs Concept Intuition Demo */}
      <section className="bg-ivory py-20 text-ink sm:py-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-6 border-b border-ivory-rule pb-8 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-[11px] tracking-[0.12em] text-gold-ink uppercase">
                Intuition · Conceptual Contrast
              </p>
              <h2 className="font-editorial mt-2 text-[clamp(1.9rem,3.4vw,2.9rem)] leading-[1.1] text-ink">
                Words one-by-one vs. ideas in parallel.
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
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
                  className={`cursor-pointer rounded-full px-4 py-1.5 font-mono text-[11px] transition-colors ${
                    sampleIdx === idx
                      ? "bg-ink text-ivory"
                      : "border border-ivory-rule text-ink-soft hover:border-ink/40"
                  }`}
                >
                  {s.label}
                </button>
              ))}
              <button
                type="button"
                onClick={startDemo}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-gold-ink px-4 py-1.5 font-mono text-[11px] font-medium text-ivory transition-opacity hover:opacity-90"
              >
                {tokenStep > 0 ? <RotateCcw className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                <span>{tokenStep > 0 ? "Replay" : "Compare"}</span>
              </button>
            </div>
          </div>

          <div className="mt-8 grid gap-8 md:grid-cols-2">
            {/* Sequential tokens */}
            <div className="border-b border-ivory-rule pb-6 md:border-r md:border-b-0 md:pr-8">
              <p className="font-mono text-[11px] tracking-[0.08em] text-ink-soft uppercase">
                Sequential Token-by-Token
              </p>
              <div className="mt-5 min-h-[76px] font-mono text-sm leading-[1.9] text-ink">
                {tokenStep === 0 ? (
                  <span className="text-ink-soft">Press &ldquo;Compare&rdquo; to step through sequential output.</span>
                ) : (
                  sample.tokens.slice(0, tokenStep).map((tok, i) => (
                    <span
                      key={i}
                      className={tok.trim() ? "mr-0.5 inline-block border-b border-ink/25 bg-ivory-soft px-1" : ""}
                    >
                      {tok}
                    </span>
                  ))
                )}
              </div>
              <p className="mt-4 font-mono text-[11px] text-ink-soft tabular-nums">
                Steps taken: {tokenStep} / {sample.tokens.length}
              </p>
            </div>

            {/* Parallel concepts */}
            <div className="pb-6">
              <p className="font-mono text-[11px] tracking-[0.08em] text-gold-ink uppercase">
                Conceptual Direction (Coarse → Fine)
              </p>
              <div className="mt-5 flex min-h-[76px] flex-wrap content-start gap-2.5">
                {conceptPhase === 0 ? (
                  <span className="font-mono text-sm text-ink-soft">
                    Sketches coordinated idea units before realizing surface text.
                  </span>
                ) : (
                  sample.concepts.map((c, idx) => (
                    <span
                      key={c}
                      className={`inline-flex items-center gap-2 border px-3.5 py-2 text-sm font-medium transition-all duration-300 ${
                        conceptPhase >= 2
                          ? "border-ink bg-ink text-ivory"
                          : "border-ink/30 bg-ivory-soft text-ink"
                      }`}
                    >
                      <span className="font-mono text-[10px] opacity-65">C{idx + 1}</span>
                      {c}
                    </span>
                  ))
                )}
              </div>
              <p className="mt-4 font-mono text-[11px] text-gold-ink tabular-nums">
                Illustrative concept passes: {conceptPhase === 0 ? "0" : conceptPhase} / 2 · Non-empirical demo
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Dark Interactive Research Lenses */}
      <section className="bg-graphite py-20 text-moon-silver sm:py-28">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-wrap gap-3 border-b border-moon-silver/14 pb-6" role="tablist" aria-label="Research topics">
            {TRACKS.map((t) => {
              const selected = t.id === activeId;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveId(t.id)}
                  className={`cursor-pointer border px-4 py-2 font-mono text-xs tracking-[0.06em] transition-colors ${
                    selected
                      ? "border-gold bg-gold text-obsidian font-medium"
                      : "border-moon-silver/20 text-ash hover:border-moon-silver/45 hover:text-[#f5f3ee]"
                  }`}
                >
                  {t.code}
                </button>
              );
            })}
          </div>

          <div className="mt-12 grid gap-12 lg:grid-cols-12">
            {/* Structured Research Note */}
            <div className="lg:col-span-5">
              <p className="font-mono text-[10.5px] tracking-[0.12em] text-gold uppercase">
                {track.category}
              </p>
              <h2 className="font-editorial mt-3 text-[clamp(2rem,3.6vw,3rem)] leading-[1.1] text-[#f5f3ee]">
                {track.name}
              </h2>

              <dl className="mt-8 space-y-6 border-t border-moon-silver/12 pt-6">
                <div>
                  <dt className="font-mono text-[10.5px] tracking-[0.1em] text-moon-silver/50 uppercase">
                    The Question
                  </dt>
                  <dd className="mt-1.5 text-[15.5px] leading-[1.65] text-[#f5f3ee]">
                    {track.question}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10.5px] tracking-[0.1em] text-moon-silver/50 uppercase">
                    Current Direction
                  </dt>
                  <dd className="mt-1.5 text-[15px] leading-[1.68] text-ash">{track.direction}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[10.5px] tracking-[0.1em] text-moon-silver/50 uppercase">
                    Status
                  </dt>
                  <dd className="mt-1.5 font-mono text-xs text-gold">{track.status}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[10.5px] tracking-[0.1em] text-moon-silver/50 uppercase">
                    Limitations &amp; Honesty Note
                  </dt>
                  <dd className="mt-1.5 text-sm leading-[1.6] text-moon-silver/65">
                    {track.limitation}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Interactive Annotated Diagram */}
            <div className="lg:col-span-7">
              <div className="border border-moon-silver/15 bg-obsidian/70 p-6 sm:p-8">
                <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[10.5px] tracking-[0.1em] text-moon-silver/60 uppercase">
                    Interactive Flow · Click Any Stage
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.08em] text-gold uppercase">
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
                        className={`flex cursor-pointer flex-col items-start border p-4 text-left transition-colors ${
                          isSel
                            ? "border-gold bg-gold/10 text-[#f5f3ee]"
                            : "border-moon-silver/14 bg-graphite/60 text-ash hover:border-moon-silver/35"
                        }`}
                      >
                        <span className="font-mono text-[10px] text-gold">0{idx + 1}</span>
                        <span className="mt-2 font-sans text-sm font-semibold text-[#f5f3ee]">
                          {node.label}
                        </span>
                        <span className="mt-1 font-mono text-[10.5px] text-moon-silver/60">
                          {node.sub}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-6 border-t border-moon-silver/12 pt-5">
                  <p className="font-mono text-[10.5px] tracking-[0.08em] text-gold uppercase">
                    Stage Detail — {selectedNode.label}
                  </p>
                  <p className="mt-2 text-sm leading-[1.68] text-moon-silver/90">
                    {selectedNode.role}
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-moon-silver/12 pt-6">
                <p className="text-sm text-ash">
                  Next: inspect how every training dataset is audited and credited.
                </p>
                <RouteLink
                  to="/data"
                  className="link-underline text-sm font-medium text-[#f5f3ee] hover:text-gold"
                >
                  <span>Open Data Ledger</span>
                  <ArrowRight className="h-4 w-4" />
                </RouteLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
