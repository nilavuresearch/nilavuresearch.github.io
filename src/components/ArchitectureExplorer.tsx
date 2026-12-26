import { useState, type KeyboardEvent } from "react";
import { motion } from "motion/react";

type PillarId = "ncm" | "lcm" | "jepa" | "rlvr";

interface PillarSpec {
  id: PillarId;
  short: string;
  fullName: string;
  tagline: string;
  summary: string;
  unit: string;
  mechanism: string;
  goal: string;
}

const PILLARS: PillarSpec[] = [
  {
    id: "ncm",
    short: "NCM",
    fullName: "Next-Concept Modeling",
    tagline: "Hierarchical coarse-to-fine parallel generation",
    summary:
      "Represents language through a hierarchy of learned concepts and discrete semantic codes—generating structure coarse-to-fine and in parallel rather than choking through strictly sequential left-to-right token decoding.",
    unit: "Hierarchical Concept Codes",
    mechanism: "Coarse-to-fine parallel decoding",
    goal: "Break autoregressive latency & planning bottlenecks",
  },
  {
    id: "lcm",
    short: "LCM",
    fullName: "Large Concept Models",
    tagline: "Reasoning directly in continuous semantic space",
    summary:
      "Maps utterances into higher-level semantic concept vectors and predicts Concept → Concept rather than Token → Token. Decoupling abstract reasoning from surface subword phrasing opens cleaner multilingual and long-horizon thought.",
    unit: "Continuous Semantic Vectors",
    mechanism: "Concept-space transition backbone",
    goal: "Plan ideas before realizing surface text",
  },
  {
    id: "jepa",
    short: "LLM-JEPA",
    fullName: "Joint-Embedding Predictive Architecture",
    tagline: "Predict abstract meaning, not raw surface noise",
    summary:
      "Pairs language modeling with predictive alignment inside embedding space across paired views. By predicting target representations instead of memorizing exact lexical noise, models build more robust and structured semantic geometry.",
    unit: "Latent Embedding Representations",
    mechanism: "Dual-view generative + JEPA alignment loss",
    goal: "Meaning invariance & higher data efficiency",
  },
  {
    id: "rlvr",
    short: "RLVR / Self-Play",
    fullName: "Reinforcement Learning with Verifiable Rewards",
    tagline: "Ground-truth verification over subjective preference",
    summary:
      "Replaces noisy preference guesswork with deterministic, programmatically or mathematically verifiable rewards—formal checks, code execution, and structured self-play loops that optimize true correctness.",
    unit: "Verifiable Reasoning Trajectories",
    mechanism: "Deterministic reward checks + self-play",
    goal: "Reliable, non-sycophantic multi-step reasoning",
  },
];

function DiagramSVG({ active }: { active: PillarId }) {
  if (active === "ncm") {
    return (
      <svg
        viewBox="0 0 860 230"
        fill="none"
        className="h-auto w-full min-w-[640px]"
        role="img"
        aria-label="Conceptual diagram of Next-Concept Modeling hierarchical coarse-to-fine generation"
      >
        <defs>
          <marker id="arr-blue-ncm" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#60A5FA" />
          </marker>
        </defs>
        <g transform="translate(36,80)">
          <rect width="142" height="68" rx="12" fill="#0F172A" stroke="#334155" strokeWidth="1.25" />
          <text x="71" y="30" textAnchor="middle" fill="#F8FAFC" fontFamily="JetBrains Mono, monospace" fontSize="13" fontWeight="600">Input Context</text>
          <text x="71" y="50" textAnchor="middle" fill="#8B9BB4" fontFamily="JetBrains Mono, monospace" fontSize="10.5">raw signal / text</text>
        </g>
        <g transform="translate(226,42)">
          <rect width="166" height="64" rx="12" fill="#132242" stroke="#3B82F6" strokeOpacity="0.8" strokeWidth="1.4" />
          <text x="83" y="29" textAnchor="middle" fill="#DBEAFE" fontFamily="JetBrains Mono, monospace" fontSize="12.5" fontWeight="600">Level 0 · Coarse</text>
          <text x="83" y="48" textAnchor="middle" fill="#93C5FD" fontFamily="JetBrains Mono, monospace" fontSize="10.5">global concept plan</text>
        </g>
        <g transform="translate(226,126)">
          <rect width="166" height="64" rx="12" fill="#132242" stroke="#60A5FA" strokeOpacity="0.6" strokeWidth="1.25" />
          <text x="83" y="29" textAnchor="middle" fill="#DBEAFE" fontFamily="JetBrains Mono, monospace" fontSize="12.5" fontWeight="600">Level 1 · Mid</text>
          <text x="83" y="48" textAnchor="middle" fill="#A5B4FC" fontFamily="JetBrains Mono, monospace" fontSize="10.5">parallel concept blocks</text>
        </g>
        <g transform="translate(446,66)">
          <rect width="186" height="96" rx="14" fill="#172554" fillOpacity="0.72" stroke="#60A5FA" strokeWidth="1.5" />
          <text x="93" y="34" textAnchor="middle" fill="#F8FAFC" fontFamily="JetBrains Mono, monospace" fontSize="13" fontWeight="600">Parallel Decoder</text>
          <text x="93" y="54" textAnchor="middle" fill="#93C5FD" fontFamily="JetBrains Mono, monospace" fontSize="10.5">coarse-to-fine refinement</text>
          <rect x="34" y="68" width="28" height="10" rx="5" fill="#60A5FA" fillOpacity="0.85" />
          <rect x="70" y="68" width="28" height="10" rx="5" fill="#93C5FD" fillOpacity="0.9" />
          <rect x="106" y="68" width="46" height="10" rx="5" fill="#A5B4FC" fillOpacity="0.85" />
        </g>
        <g transform="translate(684,80)">
          <rect width="142" height="68" rx="12" fill="#0F172A" stroke="#3B82F6" strokeOpacity="0.5" strokeWidth="1.25" />
          <text x="71" y="30" textAnchor="middle" fill="#F8FAFC" fontFamily="JetBrains Mono, monospace" fontSize="13" fontWeight="600">Fine Output</text>
          <text x="71" y="50" textAnchor="middle" fill="#8B9BB4" fontFamily="JetBrains Mono, monospace" fontSize="10.5">realized sequence</text>
        </g>
        <path d="M 178 114 L 202 114 L 202 74 L 222 74" stroke="#60A5FA" strokeWidth="1.5" markerEnd="url(#arr-blue-ncm)" />
        <path d="M 178 114 L 202 114 L 202 158 L 222 158" stroke="#A5B4FC" strokeWidth="1.4" strokeDasharray="4 4" markerEnd="url(#arr-blue-ncm)" />
        <path d="M 392 74 L 420 74 L 420 98 L 442 98" stroke="#60A5FA" strokeWidth="1.5" markerEnd="url(#arr-blue-ncm)" />
        <path d="M 392 158 L 420 158 L 420 132 L 442 132" stroke="#A5B4FC" strokeWidth="1.4" markerEnd="url(#arr-blue-ncm)" />
        <line x1="632" y1="114" x2="680" y2="114" stroke="#60A5FA" strokeWidth="1.6" markerEnd="url(#arr-blue-ncm)" />
      </svg>
    );
  }

  if (active === "lcm") {
    return (
      <svg
        viewBox="0 0 860 230"
        fill="none"
        className="h-auto w-full min-w-[640px]"
        role="img"
        aria-label="Conceptual diagram of Large Concept Model reasoning in continuous semantic space"
      >
        <defs>
          <marker id="arr-blue-lcm" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#60A5FA" />
          </marker>
        </defs>
        <g transform="translate(36,80)">
          <rect width="136" height="68" rx="12" fill="#0F172A" stroke="#334155" strokeWidth="1.25" />
          <text x="68" y="30" textAnchor="middle" fill="#F8FAFC" fontFamily="JetBrains Mono, monospace" fontSize="13" fontWeight="600">Surface Text</text>
          <text x="68" y="50" textAnchor="middle" fill="#8B9BB4" fontFamily="JetBrains Mono, monospace" fontSize="10.5">multilingual input</text>
        </g>
        <g transform="translate(216,80)">
          <rect width="146" height="68" rx="12" fill="#132242" stroke="#3B82F6" strokeOpacity="0.8" strokeWidth="1.4" />
          <text x="73" y="30" textAnchor="middle" fill="#DBEAFE" fontFamily="JetBrains Mono, monospace" fontSize="12.5" fontWeight="600">Concept Enc.</text>
          <text x="73" y="50" textAnchor="middle" fill="#93C5FD" fontFamily="JetBrains Mono, monospace" fontSize="10.5">c₁, c₂, …, cₖ ∈ ℝᵈ</text>
        </g>
        <g transform="translate(408,60)">
          <rect width="218" height="108" rx="14" fill="#172554" fillOpacity="0.72" stroke="#60A5FA" strokeWidth="1.5" />
          <text x="109" y="34" textAnchor="middle" fill="#F8FAFC" fontFamily="JetBrains Mono, monospace" fontSize="13" fontWeight="600">Concept Backbone</text>
          <text x="109" y="54" textAnchor="middle" fill="#93C5FD" fontFamily="JetBrains Mono, monospace" fontSize="10.5">Concept → Concept reasoning</text>
          <circle cx="56" cy="82" r="5" fill="#60A5FA" />
          <circle cx="109" cy="82" r="6" fill="#DBEAFE" />
          <circle cx="162" cy="82" r="5" fill="#A5B4FC" />
          <line x1="63" y1="82" x2="101" y2="82" stroke="#93C5FD" strokeWidth="1.5" />
          <line x1="117" y1="82" x2="155" y2="82" stroke="#A5B4FC" strokeWidth="1.5" />
        </g>
        <g transform="translate(672,80)">
          <rect width="150" height="68" rx="12" fill="#132242" stroke="#3B82F6" strokeOpacity="0.7" strokeWidth="1.35" />
          <text x="75" y="30" textAnchor="middle" fill="#DBEAFE" fontFamily="JetBrains Mono, monospace" fontSize="12.5" fontWeight="600">Concept Dec.</text>
          <text x="75" y="50" textAnchor="middle" fill="#93C5FD" fontFamily="JetBrains Mono, monospace" fontSize="10.5">realize expression</text>
        </g>
        <line x1="172" y1="114" x2="212" y2="114" stroke="#60A5FA" strokeWidth="1.6" markerEnd="url(#arr-blue-lcm)" />
        <line x1="362" y1="114" x2="404" y2="114" stroke="#60A5FA" strokeWidth="1.6" markerEnd="url(#arr-blue-lcm)" />
        <line x1="626" y1="114" x2="668" y2="114" stroke="#60A5FA" strokeWidth="1.6" markerEnd="url(#arr-blue-lcm)" />
      </svg>
    );
  }

  if (active === "jepa") {
    return (
      <svg
        viewBox="0 0 860 240"
        fill="none"
        className="h-auto w-full min-w-[640px]"
        role="img"
        aria-label="Conceptual diagram of LLM-JEPA dual-view embedding prediction"
      >
        <defs>
          <marker id="arr-blue-jepa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#60A5FA" />
          </marker>
        </defs>
        <g transform="translate(32,34)">
          <rect width="136" height="58" rx="12" fill="#0F172A" stroke="#334155" strokeWidth="1.25" />
          <text x="68" y="26" textAnchor="middle" fill="#F8FAFC" fontFamily="JetBrains Mono, monospace" fontSize="12.5" fontWeight="600">View A</text>
          <text x="68" y="44" textAnchor="middle" fill="#8B9BB4" fontFamily="JetBrains Mono, monospace" fontSize="10.5">context sequence</text>
        </g>
        <g transform="translate(216,34)">
          <rect width="146" height="58" rx="12" fill="#132242" stroke="#3B82F6" strokeOpacity="0.85" strokeWidth="1.4" />
          <text x="73" y="26" textAnchor="middle" fill="#DBEAFE" fontFamily="JetBrains Mono, monospace" fontSize="12.5" fontWeight="600">Encoder fθ</text>
          <text x="73" y="44" textAnchor="middle" fill="#93C5FD" fontFamily="JetBrains Mono, monospace" fontSize="10.5">latent state</text>
        </g>
        <g transform="translate(408,34)">
          <rect width="146" height="58" rx="12" fill="#132242" stroke="#60A5FA" strokeWidth="1.4" />
          <text x="73" y="26" textAnchor="middle" fill="#DBEAFE" fontFamily="JetBrains Mono, monospace" fontSize="12.5" fontWeight="600">Predictor gφ</text>
          <text x="73" y="44" textAnchor="middle" fill="#93C5FD" fontFamily="JetBrains Mono, monospace" fontSize="10.5">predict target ẑ</text>
        </g>
        <g transform="translate(606,80)">
          <rect width="218" height="72" rx="14" fill="#172554" fillOpacity="0.78" stroke="#60A5FA" strokeWidth="1.5" />
          <text x="109" y="31" textAnchor="middle" fill="#F8FAFC" fontFamily="JetBrains Mono, monospace" fontSize="13" fontWeight="600">JEPA Alignment Loss</text>
          <text x="109" y="51" textAnchor="middle" fill="#93C5FD" fontFamily="JetBrains Mono, monospace" fontSize="11">D( ẑ_target , z_target )</text>
        </g>
        <g transform="translate(32,146)">
          <rect width="136" height="58" rx="12" fill="#0F172A" stroke="#334155" strokeWidth="1.25" />
          <text x="68" y="26" textAnchor="middle" fill="#F8FAFC" fontFamily="JetBrains Mono, monospace" fontSize="12.5" fontWeight="600">View B</text>
          <text x="68" y="44" textAnchor="middle" fill="#8B9BB4" fontFamily="JetBrains Mono, monospace" fontSize="10.5">paired target view</text>
        </g>
        <g transform="translate(216,146)">
          <rect width="146" height="58" rx="12" fill="#0F172A" stroke="#A5B4FC" strokeOpacity="0.55" strokeWidth="1.25" />
          <text x="73" y="26" textAnchor="middle" fill="#E0E7FF" fontFamily="JetBrains Mono, monospace" fontSize="12.5" fontWeight="600">Target Enc. fξ</text>
          <text x="73" y="44" textAnchor="middle" fill="#A5B4FC" fontFamily="JetBrains Mono, monospace" fontSize="10.5">stop-grad / EMA</text>
        </g>
        <g transform="translate(408,146)">
          <rect width="146" height="58" rx="12" fill="#0F172A" stroke="#334155" strokeWidth="1.25" />
          <text x="73" y="26" textAnchor="middle" fill="#CBD5E1" fontFamily="JetBrains Mono, monospace" fontSize="12.5" fontWeight="600">Generative Head</text>
          <text x="73" y="44" textAnchor="middle" fill="#8B9BB4" fontFamily="JetBrains Mono, monospace" fontSize="10.5">coupled LM loss</text>
        </g>
        <line x1="168" y1="63" x2="212" y2="63" stroke="#60A5FA" strokeWidth="1.5" markerEnd="url(#arr-blue-jepa)" />
        <line x1="362" y1="63" x2="404" y2="63" stroke="#60A5FA" strokeWidth="1.5" markerEnd="url(#arr-blue-jepa)" />
        <path d="M 554 63 L 580 63 L 580 102 L 602 102" stroke="#60A5FA" strokeWidth="1.5" markerEnd="url(#arr-blue-jepa)" />
        <line x1="168" y1="175" x2="212" y2="175" stroke="#A5B4FC" strokeWidth="1.4" markerEnd="url(#arr-blue-jepa)" />
        <path d="M 362 175 L 385 175 L 385 130 L 602 130" stroke="#A5B4FC" strokeWidth="1.4" strokeDasharray="4 4" markerEnd="url(#arr-blue-jepa)" />
        <path d="M 362 78 L 392 78 L 392 175 L 404 175" stroke="#64748B" strokeWidth="1.25" markerEnd="url(#arr-blue-jepa)" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 860 230"
      fill="none"
      className="h-auto w-full min-w-[640px]"
      role="img"
      aria-label="Conceptual diagram of RLVR verifiable reward self-play loop"
    >
      <defs>
        <marker id="arr-blue-rlvr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#60A5FA" />
        </marker>
        <marker id="arr-emerald-rlvr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#34D399" />
        </marker>
      </defs>
      <g transform="translate(36,74)">
        <rect width="144" height="68" rx="12" fill="#0F172A" stroke="#334155" strokeWidth="1.25" />
        <text x="72" y="30" textAnchor="middle" fill="#F8FAFC" fontFamily="JetBrains Mono, monospace" fontSize="13" fontWeight="600">Problem Task</text>
        <text x="72" y="50" textAnchor="middle" fill="#8B9BB4" fontFamily="JetBrains Mono, monospace" fontSize="10.5">math · logic · code</text>
      </g>
      <g transform="translate(228,74)">
        <rect width="166" height="68" rx="12" fill="#132242" stroke="#3B82F6" strokeOpacity="0.85" strokeWidth="1.4" />
        <text x="83" y="30" textAnchor="middle" fill="#DBEAFE" fontFamily="JetBrains Mono, monospace" fontSize="13" fontWeight="600">Policy / Model</text>
        <text x="83" y="50" textAnchor="middle" fill="#93C5FD" fontFamily="JetBrains Mono, monospace" fontSize="10.5">reasoning trajectories</text>
      </g>
      <g transform="translate(444,64)">
        <rect width="186" height="88" rx="14" fill="#06281F" fillOpacity="0.72" stroke="#34D399" strokeOpacity="0.75" strokeWidth="1.5" />
        <text x="93" y="34" textAnchor="middle" fill="#ECFDF5" fontFamily="JetBrains Mono, monospace" fontSize="13" fontWeight="600">Verifier Oracle</text>
        <text x="93" y="54" textAnchor="middle" fill="#6EE7B7" fontFamily="JetBrains Mono, monospace" fontSize="10.5">deterministic check</text>
        <text x="93" y="72" textAnchor="middle" fill="#34D399" fontFamily="JetBrains Mono, monospace" fontSize="10">{"r ∈ {0, 1} exact signal"}</text>
      </g>
      <g transform="translate(680,74)">
        <rect width="144" height="68" rx="12" fill="#172554" fillOpacity="0.72" stroke="#60A5FA" strokeWidth="1.4" />
        <text x="72" y="30" textAnchor="middle" fill="#F8FAFC" fontFamily="JetBrains Mono, monospace" fontSize="13" fontWeight="600">Policy Update</text>
        <text x="72" y="50" textAnchor="middle" fill="#93C5FD" fontFamily="JetBrains Mono, monospace" fontSize="10.5">self-play iteration</text>
      </g>
      <line x1="180" y1="108" x2="224" y2="108" stroke="#60A5FA" strokeWidth="1.5" markerEnd="url(#arr-blue-rlvr)" />
      <line x1="394" y1="108" x2="440" y2="108" stroke="#60A5FA" strokeWidth="1.5" markerEnd="url(#arr-blue-rlvr)" />
      <line x1="630" y1="108" x2="676" y2="108" stroke="#34D399" strokeWidth="1.6" markerEnd="url(#arr-emerald-rlvr)" />
      <path d="M 752 142 L 752 192 L 311 192 L 311 146" stroke="#60A5FA" strokeOpacity="0.75" strokeWidth="1.4" strokeDasharray="5 5" markerEnd="url(#arr-blue-rlvr)" />
      <text x="530" y="184" textAnchor="middle" fill="#93C5FD" fontFamily="JetBrains Mono, monospace" fontSize="10.5">verified gradient update loop</text>
    </svg>
  );
}

export function ArchitectureExplorer() {
  const [activeId, setActiveId] = useState<PillarId>("ncm");
  const current = PILLARS.find((p) => p.id === activeId) ?? PILLARS[0];

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let next = -1;
    if (e.key === "ArrowRight") next = (idx + 1) % PILLARS.length;
    if (e.key === "ArrowLeft") next = (idx - 1 + PILLARS.length) % PILLARS.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = PILLARS.length - 1;
    if (next >= 0) {
      e.preventDefault();
      setActiveId(PILLARS[next].id);
      const btn = document.getElementById(`pillar-tab-${PILLARS[next].id}`);
      btn?.focus();
    }
  };

  return (
    <section
      id="architecture"
      aria-labelledby="architecture-title"
      className="relative scroll-mt-[80px] border-t border-white/8 py-20 sm:py-28"
    >
      <div className="pointer-events-none absolute top-0 left-1/2 h-px w-[min(90%,52rem)] -translate-x-1/2 glow-divider opacity-70" aria-hidden="true" />
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="mb-10 flex flex-col justify-between gap-6 lg:mb-12 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="font-mono text-[11px] font-medium tracking-[0.09em] text-lunar-bright uppercase">
              02 · Core Architecture
            </span>
            <h2
              id="architecture-title"
              className="mt-3 font-display text-[clamp(2rem,4vw,3.35rem)] leading-[1.1] font-extrabold tracking-[-0.03em] text-ink-primary"
            >
              Four Post-LLM Pillars.
            </h2>
            <p className="mt-4 text-base leading-[1.65] text-ink-muted sm:text-lg">
              Each line of research attacks a distinct bottleneck of standard autoregressive language
              models—from how meaning is represented to how reasoning is verified.
            </p>
          </div>

          {/* Sliding Tab Switcher */}
          <div
            role="tablist"
            aria-label="Nilavu research architecture pillars"
            className="inline-flex w-full flex-wrap gap-1 rounded-2xl border border-white/12 bg-elevated/90 p-1.5 sm:w-auto sm:flex-nowrap sm:rounded-full"
          >
            {PILLARS.map((pillar, idx) => {
              const selected = pillar.id === activeId;
              return (
                <button
                  key={pillar.id}
                  id={`pillar-tab-${pillar.id}`}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls={`pillar-panel-${pillar.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveId(pillar.id)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  className={`relative flex-1 cursor-pointer rounded-xl px-4 py-2 font-mono text-xs font-medium whitespace-nowrap transition-colors duration-150 sm:flex-none sm:rounded-full ${
                    selected ? "text-[#030509]" : "text-ink-muted hover:text-ink-primary"
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="arch-tab-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-lunar shadow-[0_0_20px_rgba(59,130,246,0.45)] sm:rounded-full"
                    />
                  )}
                  <span className="relative z-10">{pillar.short}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Explorer Stage */}
        <div className="nilavu-card-accent overflow-hidden rounded-3xl">
          <div className="flex flex-col gap-3 border-b border-white/10 px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-9">
            <div>
              <p className="font-mono text-[10.5px] font-medium tracking-[0.08em] text-lunar-bright uppercase">
                {current.short} · {current.tagline}
              </p>
              <h3 className="mt-1 font-display text-xl font-bold text-ink-primary sm:text-2xl">
                {current.fullName}
              </h3>
            </div>
            <span className="w-fit rounded-full border border-white/14 bg-white/5 px-3 py-1 font-mono text-[10px] tracking-[0.07em] text-ink-muted uppercase">
              Conceptual · Non-Empirical
            </span>
          </div>

          <motion.div
            key={current.id}
            id={`pillar-panel-${current.id}`}
            role="tabpanel"
            aria-labelledby={`pillar-tab-${current.id}`}
            initial={{ opacity: 0.72, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="px-5 py-7 sm:px-9 sm:py-9"
          >
            <p className="mb-6 max-w-[72ch] text-sm leading-[1.68] text-ink-secondary sm:mb-7 sm:text-[15.5px]">
              {current.summary}
            </p>

            {/* Mobile horizontal scroll hint */}
            <p className="mb-2.5 flex items-center justify-end gap-1.5 font-mono text-[10.5px] tracking-[0.06em] text-ink-muted uppercase sm:hidden">
              <span>Swipe diagram horizontally</span>
              <span aria-hidden="true">→</span>
            </p>

            {/* Diagram Viewport */}
            <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#050912]/90 p-4 sm:p-6">
              <DiagramSVG active={current.id} />
            </div>

            {/* 3-Cell Technical Spec Bar */}
            <div className="mt-6 grid gap-4 border-t border-white/10 pt-6 sm:grid-cols-3">
              <div>
                <span className="block font-mono text-[10.5px] tracking-[0.08em] text-ink-muted uppercase">
                  Unit of Computation
                </span>
                <span className="mt-1 block text-sm font-medium text-ink-primary">
                  {current.unit}
                </span>
              </div>
              <div>
                <span className="block font-mono text-[10.5px] tracking-[0.08em] text-ink-muted uppercase">
                  Core Mechanism
                </span>
                <span className="mt-1 block text-sm font-medium text-ink-primary">
                  {current.mechanism}
                </span>
              </div>
              <div>
                <span className="block font-mono text-[10.5px] tracking-[0.08em] text-ink-muted uppercase">
                  Research Goal
                </span>
                <span className="mt-1 block text-sm font-medium text-ink-primary">
                  {current.goal}
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scannable 4-Card Summary Grid */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((p) => {
            const active = p.id === activeId;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setActiveId(p.id)}
                className={`cursor-pointer rounded-2xl border p-5 text-left transition-all duration-150 ${
                  active
                    ? "border-lunar/50 bg-lunar/12 shadow-[inset_0_1px_0_rgba(147,197,253,0.2)]"
                    : "border-white/10 bg-elevated/60 hover:border-white/22 hover:bg-surface/60"
                }`}
              >
                <span className="font-mono text-[11px] font-semibold tracking-[0.06em] text-lunar-bright">
                  {p.short}
                </span>
                <p className="mt-1.5 font-display text-base font-bold text-ink-primary">
                  {p.fullName}
                </p>
                <p className="mt-1.5 text-xs leading-[1.55] text-ink-muted">{p.tagline}</p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
