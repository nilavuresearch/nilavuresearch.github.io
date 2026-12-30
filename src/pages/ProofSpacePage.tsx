import { useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowDown,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Download,
  GitBranch,
  Globe,
  HelpCircle,
  MessageSquareWarning,
  Network,
  Pencil,
  Play,
  Plus,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Trash2,
  XCircle,
} from "lucide-react";
import { PageHero } from "../components/PageHero.tsx";
import { RouteLink } from "../lib/router.tsx";
import {
  COMPUTE_PRESETS,
  DEFAULT_AUDIT,
  DEFAULT_COMPUTE_A,
  DEFAULT_COMPUTE_B,
  LANG_LABELS,
  RLVR_TASKS,
  buildJsonReceipt,
  buildMarkdownReceipt,
  computeIntegrityMetrics,
  decomposeGoal,
  evaluateAuditGraph,
  evaluateComputeGraph,
  translateLayer,
  translateStatus,
  type AuditAssumptions,
  type ComputeParams,
  type DecomposeDomain,
  type LangCode,
  type NodeLayer,
  type NodeStatus,
  type ProofNode,
  type RlvrTaskId,
} from "../lib/proofspaceData.ts";

type WorkspaceId = "compute" | "audit" | "rlvr" | "custom";
type BranchId = "A" | "B";

const STORAGE_KEY_CUSTOM = "nilavu_proofspace_custom_v1";
const STATUS_CYCLE: NodeStatus[] = ["verified", "assumption", "contested", "failed", "open"];
const LAYERS: NodeLayer[] = ["Goal", "Constraint", "Assumption", "Claim", "Verifier", "Output"];
const DOMAINS: DecomposeDomain[] = ["Research", "Data Audit", "Product", "Math / Logic"];

const CUSTOM_STARTERS: { label: string; goal: string; domain: DecomposeDomain }[] = [
  {
    label: "Check a GPU budget",
    goal: "Train a small language baseline from scratch within a strict ₹15,000 zero-debt compute cap",
    domain: "Research",
  },
  {
    label: "Audit a dataset license",
    goal: "Verify public-domain and open-license provenance before adding a regional text corpus",
    domain: "Data Audit",
  },
  {
    label: "Test a product thesis",
    goal: "Evaluate whether a verifiable reasoning canvas beats a blank chat box for everyday students",
    domain: "Product",
  },
  {
    label: "Plan a math proof",
    goal: "Prove that every integer n > 1 has a unique prime factorization and check boundary cases",
    domain: "Math / Logic",
  },
];

const STATUS_STYLE: Record<NodeStatus, { badge: string; dot: string; ring: string }> = {
  verified: {
    badge: "border-[#b7dcc6] bg-[#edf5f0] text-[#14532d]",
    dot: "bg-[#166534]",
    ring: "border-[#166534]/35",
  },
  assumption: {
    badge: "border-[#e6d1a3] bg-[#faf3e3] text-[#7c4a03]",
    dot: "bg-[#9a5b04]",
    ring: "border-[#9a5b04]/35",
  },
  contested: {
    badge: "border-[#c4cfdc] bg-[#eef1f5] text-[#27384d]",
    dot: "bg-[#334155]",
    ring: "border-[#334155]/35",
  },
  failed: {
    badge: "border-[#e5baba] bg-[#f9eceb] text-[#7f1d1d]",
    dot: "bg-[#991b1b]",
    ring: "border-[#991b1b]/40",
  },
  open: {
    badge: "border-border bg-secondary text-muted-foreground",
    dot: "bg-[#525252]",
    ring: "border-border",
  },
};

const WORKSPACE_META: {
  id: WorkspaceId;
  label: string;
  shortLabel: string;
  receiptTitle: string;
  icon: typeof SlidersHorizontal;
}[] = [
  {
    id: "compute",
    label: "Compute Proof",
    shortLabel: "Compute",
    receiptTitle: "Compute & Budget Proof",
    icon: SlidersHorizontal,
  },
  {
    id: "audit",
    label: "Claim Audit",
    shortLabel: "Audit",
    receiptTitle: "Claim & Assumption Audit",
    icon: ShieldAlert,
  },
  {
    id: "rlvr",
    label: "RLVR Tests",
    shortLabel: "RLVR",
    receiptTitle: "Binary RLVR Verifier Run",
    icon: Play,
  },
  {
    id: "custom",
    label: "Custom Graph",
    shortLabel: "Custom",
    receiptTitle: "Custom Concept Graph",
    icon: Network,
  },
];

function formatInr(value: number): string {
  return `₹${Math.round(value).toLocaleString("en-IN")}`;
}

function StatusIcon({ status, className = "h-3.5 w-3.5" }: { status: NodeStatus; className?: string }) {
  switch (status) {
    case "verified":
      return <CheckCircle2 className={className} />;
    case "assumption":
      return <AlertTriangle className={className} />;
    case "contested":
      return <ShieldAlert className={className} />;
    case "failed":
      return <XCircle className={className} />;
    case "open":
      return <HelpCircle className={className} />;
  }
}

function loadSavedCustomNodes(): ProofNode[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_CUSTOM);
    if (!raw) return decomposeGoal(CUSTOM_STARTERS[0].goal, CUSTOM_STARTERS[0].domain);
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0 && typeof parsed[0]?.id === "string") {
      return parsed as ProofNode[];
    }
  } catch {
    // Ignore storage failures in restricted contexts
  }
  return decomposeGoal(CUSTOM_STARTERS[0].goal, CUSTOM_STARTERS[0].domain);
}

function triggerDownload(filename: string, content: string, mime: string) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function groupNodesIntoLayers(nodes: ProofNode[]): { key: string; title: string; nodes: ProofNode[] }[] {
  const goals = nodes.filter((n) => n.layer === "Goal");
  const premises = nodes.filter((n) => ["Constraint", "Assumption", "Claim"].includes(n.layer));
  const verifiers = nodes.filter((n) => n.layer === "Verifier");
  const outputs = nodes.filter((n) => n.layer === "Output");
  return [
    { key: "goal", title: "01 · Goal", nodes: goals },
    { key: "premises", title: "02 · Constraints, Claims & Assumptions", nodes: premises },
    { key: "verifiers", title: "03 · Deterministic Verifiers", nodes: verifiers },
    { key: "output", title: "04 · Decision Output", nodes: outputs },
  ].filter((tier) => tier.nodes.length > 0);
}

export function ProofSpacePage() {
  const [workspace, setWorkspace] = useState<WorkspaceId>("compute");
  const [lang, setLang] = useState<LangCode>("en");
  const [compareMode, setCompareMode] = useState<"chat" | "proofspace">("proofspace");

  // Workspace 1: Compute Proof (with two independent branches)
  const [branch, setBranch] = useState<BranchId>("A");
  const [computeA, setComputeA] = useState<ComputeParams>(DEFAULT_COMPUTE_A);
  const [computeB, setComputeB] = useState<ComputeParams>(DEFAULT_COMPUTE_B);

  // Workspace 2: Claim Audit
  const [audit, setAudit] = useState<AuditAssumptions>(DEFAULT_AUDIT);

  // Workspace 3: RLVR Binary Verifier
  const [rlvrTaskId, setRlvrTaskId] = useState<RlvrTaskId>("prime");
  const [candidateIdx, setCandidateIdx] = useState<number>(1);
  const [customInput, setCustomInput] = useState<string>(RLVR_TASKS[0].defaultCustom);

  // Workspace 4: Custom Editable Concept Graph
  const [customNodes, setCustomNodes] = useState<ProofNode[]>(() => loadSavedCustomNodes());
  const [customGoal, setCustomGoal] = useState<string>(() => {
    const saved = loadSavedCustomNodes();
    return saved[0]?.id === "u0" ? saved[0].summary : CUSTOM_STARTERS[0].goal;
  });
  const [customDomain, setCustomDomain] = useState<DecomposeDomain>(CUSTOM_STARTERS[0].domain);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newNodeTitle, setNewNodeTitle] = useState("");
  const [newNodeSummary, setNewNodeSummary] = useState("");
  const [newNodeLayer, setNewNodeLayer] = useState<NodeLayer>("Claim");
  const [newNodeBlindSpot, setNewNodeBlindSpot] = useState("");
  const [newNodeDepends, setNewNodeDepends] = useState<string[]>(["u0"]);
  const [editingNodeId, setEditingNodeId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editSummary, setEditSummary] = useState("");

  // Shared UI state
  const [selectedNodeId, setSelectedNodeId] = useState<string>("c3");
  const [copied, setCopied] = useState(false);
  const [feedbackMsg, setFeedbackMsg] = useState("");

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY_CUSTOM, JSON.stringify(customNodes));
    } catch {
      // Ignore storage quota or private-mode errors
    }
  }, [customNodes]);

  const activeCompute = branch === "A" ? computeA : computeB;
  const setActiveCompute = (updater: (prev: ComputeParams) => ComputeParams) => {
    if (branch === "A") setComputeA(updater);
    else setComputeB(updater);
  };

  const computeNodesA = useMemo(() => evaluateComputeGraph(computeA, lang), [computeA, lang]);
  const computeNodesB = useMemo(() => evaluateComputeGraph(computeB, lang), [computeB, lang]);
  const activeComputeNodes = branch === "A" ? computeNodesA : computeNodesB;
  const auditNodes = useMemo(() => evaluateAuditGraph(audit, lang), [audit, lang]);

  const activeTask = useMemo(
    () => RLVR_TASKS.find((t) => t.id === rlvrTaskId) ?? RLVR_TASKS[0],
    [rlvrTaskId]
  );
  const activeCandidate = activeTask.candidates[candidateIdx] ?? activeTask.candidates[0];

  const rlvrResults = useMemo(() => {
    return activeTask.cases.map((tc) => {
      const actual = activeCandidate.run(tc.input);
      const passed = actual === tc.expected;
      return { ...tc, actual, passed, reward: passed ? 1 : 0 };
    });
  }, [activeTask, activeCandidate]);

  const rlvrPassedCount = rlvrResults.filter((r) => r.passed).length;
  const firstFailure = rlvrResults.find((r) => !r.passed);
  const customExpected = useMemo(() => activeTask.oracle(customInput), [activeTask, customInput]);
  const customActual = useMemo(() => activeCandidate.run(customInput), [activeCandidate, customInput]);
  const customPassed = customActual === customExpected;

  const rlvrNodes: ProofNode[] = useMemo(() => {
    const allPassed = rlvrPassedCount === rlvrResults.length;
    const rewardLabel = `r = ${rlvrPassedCount}/${rlvrResults.length}`;
    return [
      {
        id: "r0",
        code: "SPEC",
        layer: "Goal",
        status: "verified",
        title: activeTask.title,
        summary: activeTask.spec,
        method: "Explicit task specification",
        provenance: "Local ProofSpace RLVR harness",
        blindSpot: "Passing a finite test suite proves conformance only on tested edge cases.",
        dependsOn: [],
      },
      {
        id: "r1",
        code: "ORCL",
        layer: "Constraint",
        status: "verified",
        title: `Reference Oracle (${activeTask.cases.length} cases)`,
        summary: `Pure JavaScript oracle checks exact string equality with zero eval() or remote calls.`,
        method: "Deterministic equality oracle",
        provenance: "src/lib/proofspaceData.ts reference implementation",
        blindSpot: "An oracle bug would silently corrupt rewards—keep reference checks tiny and auditable.",
        dependsOn: ["r0"],
        metric: `${activeTask.cases.length} tests`,
      },
      {
        id: "r2",
        code: "CAND",
        layer: "Claim",
        status: activeCandidate.isFlawed ? (allPassed ? "assumption" : "failed") : "verified",
        title: activeCandidate.name,
        summary: activeCandidate.summary,
        method: "Candidate execution against oracle",
        provenance: "Sandboxed pure-JS candidate function",
        blindSpot: "Confident prose can hide classic off-by-one, n=1, or string-sorting bugs.",
        dependsOn: ["r0"],
      },
      {
        id: "r3",
        code: "RLVR",
        layer: "Verifier",
        status: allPassed ? "verified" : "failed",
        title: allPassed ? "All Tests Passed (r = 1)" : `Rejected (${rlvrPassedCount}/${rlvrResults.length} passed)`,
        summary: allPassed
          ? `Binary reward gate passed every boundary case, including '${activeTask.cases[activeTask.cases.length - 1].input}'.`
          : `First counterexample: input '${firstFailure?.input}' produced '${firstFailure?.actual}', expected '${firstFailure?.expected}'.`,
        method: "Binary reward signal r ∈ {0, 1}",
        provenance: "Exact test-suite execution",
        blindSpot: "Real RLVR pipelines add randomized property-based tests to stop reward hacking.",
        dependsOn: ["r1", "r2"],
        metric: rewardLabel,
      },
      {
        id: "r4",
        code: "OUT",
        layer: "Output",
        status: allPassed ? "verified" : "failed",
        title: allPassed ? "Accept Candidate Output" : "Reject & Return Counterexample",
        summary: allPassed
          ? "Ready to promote into a verified trace or training reward buffer."
          : "Do not surface this answer as correct; return the failing input directly to the user or solver.",
        method: "Conjunction over test suite",
        provenance: "Derived strictly from RLVR node",
        blindSpot: "Performance, memory bounds, and adversarial inputs still require separate checks.",
        dependsOn: ["r3"],
      },
    ];
  }, [activeTask, activeCandidate, rlvrPassedCount, rlvrResults.length, firstFailure]);

  const activeNodes: ProofNode[] = useMemo(() => {
    if (workspace === "compute") return activeComputeNodes;
    if (workspace === "audit") return auditNodes;
    if (workspace === "rlvr") return rlvrNodes;
    return customNodes;
  }, [workspace, activeComputeNodes, auditNodes, rlvrNodes, customNodes]);

  // Keep selection valid whenever workspace or nodes change
  const selectedNode = useMemo(() => {
    return activeNodes.find((n) => n.id === selectedNodeId) ?? activeNodes[0];
  }, [activeNodes, selectedNodeId]);

  const downstreamNodes = useMemo(() => {
    if (!selectedNode) return [];
    return activeNodes.filter((n) => n.dependsOn.includes(selectedNode.id));
  }, [activeNodes, selectedNode]);

  const upstreamNodes = useMemo(() => {
    if (!selectedNode) return [];
    return activeNodes.filter((n) => selectedNode.dependsOn.includes(n.id));
  }, [activeNodes, selectedNode]);

  const metrics = useMemo(() => computeIntegrityMetrics(activeNodes), [activeNodes]);
  const tiers = useMemo(() => groupNodesIntoLayers(activeNodes), [activeNodes]);

  const activeMeta = WORKSPACE_META.find((w) => w.id === workspace) ?? WORKSPACE_META[0];
  const branchLabel =
    workspace === "compute"
      ? `Branch ${branch} (${activeCompute.gpuCount}× @ ₹${activeCompute.rateInrPerHour}/hr)`
      : workspace === "rlvr"
        ? `${activeTask.title} · ${activeCandidate.isFlawed ? "Flawed Candidate B" : "Verified Candidate A"}`
        : "Primary Branch";

  const switchWorkspace = (next: WorkspaceId) => {
    setWorkspace(next);
    setEditingNodeId(null);
    if (next === "compute") setSelectedNodeId("c3");
    else if (next === "audit") setSelectedNodeId("a5");
    else if (next === "rlvr") setSelectedNodeId("r3");
    else setSelectedNodeId(customNodes[0]?.id ?? "u0");
  };

  const selectRlvrTask = (id: RlvrTaskId) => {
    const task = RLVR_TASKS.find((t) => t.id === id) ?? RLVR_TASKS[0];
    setRlvrTaskId(id);
    setCustomInput(task.defaultCustom);
    setSelectedNodeId("r3");
  };

  const announce = (msg: string) => {
    setFeedbackMsg(msg);
    window.setTimeout(() => setFeedbackMsg(""), 2400);
  };

  const handleCopyReceipt = async () => {
    const md = buildMarkdownReceipt(activeMeta.receiptTitle, activeNodes, branchLabel);
    try {
      await navigator.clipboard.writeText(md);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = md;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopied(true);
    announce("Markdown Proof Receipt copied.");
    window.setTimeout(() => setCopied(false), 1800);
  };

  const handleDownloadMd = () => {
    const md = buildMarkdownReceipt(activeMeta.receiptTitle, activeNodes, branchLabel);
    triggerDownload(`nilavu-proofspace-${workspace}.md`, md, "text/markdown;charset=utf-8");
    announce("Downloaded Markdown receipt.");
  };

  const handleDownloadJson = () => {
    const json = buildJsonReceipt(activeMeta.receiptTitle, activeNodes, branchLabel);
    triggerDownload(`nilavu-proofspace-${workspace}.json`, json, "application/json;charset=utf-8");
    announce("Downloaded JSON receipt.");
  };

  const handleReset = () => {
    if (workspace === "compute") {
      setComputeA(DEFAULT_COMPUTE_A);
      setComputeB(DEFAULT_COMPUTE_B);
      setBranch("A");
      setSelectedNodeId("c3");
    } else if (workspace === "audit") {
      setAudit(DEFAULT_AUDIT);
      setSelectedNodeId("a5");
    } else if (workspace === "rlvr") {
      setRlvrTaskId("prime");
      setCandidateIdx(1);
      setCustomInput(RLVR_TASKS[0].defaultCustom);
      setSelectedNodeId("r3");
    } else {
      const fresh = decomposeGoal(CUSTOM_STARTERS[0].goal, CUSTOM_STARTERS[0].domain);
      setCustomGoal(CUSTOM_STARTERS[0].goal);
      setCustomDomain(CUSTOM_STARTERS[0].domain);
      setCustomNodes(fresh);
      setSelectedNodeId(fresh[0].id);
      setEditingNodeId(null);
    }
    announce("Workspace reset to defaults.");
  };

  const handleDecompose = (goalText = customGoal, domain = customDomain) => {
    const next = decomposeGoal(goalText, domain);
    setCustomGoal(goalText);
    setCustomDomain(domain);
    setCustomNodes(next);
    setSelectedNodeId(next[0].id);
    setEditingNodeId(null);
    announce("Goal decomposed into editable concept graph.");
  };

  const handleAddNode = (e: React.FormEvent) => {
    e.preventDefault();
    const title = newNodeTitle.trim();
    if (!title) return;
    const id = `u-${Date.now().toString(36)}`;
    const codePrefix =
      newNodeLayer === "Goal"
        ? "N"
        : newNodeLayer === "Constraint"
          ? "C"
          : newNodeLayer === "Assumption"
            ? "A"
            : newNodeLayer === "Verifier"
              ? "V"
              : newNodeLayer === "Output"
                ? "OUT"
                : "CL";
    const count = customNodes.filter((n) => n.layer === newNodeLayer).length + 1;
    const node: ProofNode = {
      id,
      code: `${codePrefix}${count}`,
      layer: newNodeLayer,
      status: "open",
      title,
      summary: newNodeSummary.trim() || "User-added reasoning node awaiting verification.",
      method: "Manual / pending deterministic check",
      provenance: "Local browser session",
      blindSpot: newNodeBlindSpot.trim() || "No failure mode documented yet—challenge this premise before verifying.",
      dependsOn: newNodeDepends.filter((d) => customNodes.some((n) => n.id === d)),
    };
    setCustomNodes((prev) => [...prev, node]);
    setSelectedNodeId(id);
    setNewNodeTitle("");
    setNewNodeSummary("");
    setNewNodeBlindSpot("");
    setShowAddForm(false);
    announce(`Added node ${node.code}.`);
  };

  const cycleNodeStatus = (id: string) => {
    setCustomNodes((prev) =>
      prev.map((n) => {
        if (n.id !== id) return n;
        const nextIdx = (STATUS_CYCLE.indexOf(n.status) + 1) % STATUS_CYCLE.length;
        return { ...n, status: STATUS_CYCLE[nextIdx] };
      })
    );
  };

  const startEditNode = (node: ProofNode) => {
    setEditingNodeId(node.id);
    setEditTitle(node.title);
    setEditSummary(node.summary);
  };

  const saveEditNode = (id: string) => {
    setCustomNodes((prev) =>
      prev.map((n) =>
        n.id === id
          ? {
              ...n,
              title: editTitle.trim() || n.title,
              summary: editSummary.trim() || n.summary,
            }
          : n
      )
    );
    setEditingNodeId(null);
    announce("Node updated.");
  };

  const deleteCustomNode = (id: string) => {
    if (customNodes.length <= 1) return;
    setCustomNodes((prev) => {
      const remaining = prev
        .filter((n) => n.id !== id)
        .map((n) => ({ ...n, dependsOn: n.dependsOn.filter((dep) => dep !== id) }));
      if (selectedNodeId === id && remaining[0]) {
        setSelectedNodeId(remaining[0].id);
      }
      return remaining;
    });
    announce("Node removed.");
  };

  // Compute summary metrics for Branch A vs Branch B diff strip
  const summarizeCompute = (p: ComputeParams) => {
    const total = p.gpuCount * p.hours * p.rateInrPerHour;
    const capPct = p.budgetInr > 0 ? Math.round((total / p.budgetInr) * 100) : 999;
    const optB = (p.paramsMillions * 20) / 1000;
    const ratio = optB > 0 ? p.tokensBillions / optB : 0;
    const ok = total <= p.budgetInr && ratio >= 0.85;
    const blocked = total > p.budgetInr;
    return { total, capPct, ratio, ok, blocked };
  };
  const sumA = summarizeCompute(computeA);
  const sumB = summarizeCompute(computeB);

  return (
    <>
      <PageHero
        breadcrumb="ProofSpace"
        eyebrow="Post-Chatbot Prototype"
        titlePrefix="Think in graphs,"
        titleAccent="verify every claim."
        description="Linear chat hides assumptions and rewards confident fluency. ProofSpace is Nilavu’s deterministic browser prototype for structured concept graphs, multilingual reasoning lenses, binary RLVR checks, and exportable Proof Receipts."
        stats={[
          { value: `${metrics.score}%`, label: "Integrity score" },
          { value: `${metrics.verified}/${metrics.total}`, label: "Verified nodes" },
          { value: `${metrics.assumption + metrics.open + metrics.contested}`, label: "Open / assumed" },
          { value: `${metrics.failed}`, label: "Failed checks" },
        ]}
      />

      {/* Honest Prototype Notice Strip */}
      <div className="border-b border-border bg-secondary/75">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-3 text-xs text-foreground/85 sm:px-8">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="inline-flex items-center gap-1.5 font-semibold text-foreground">
              <ShieldCheck className="h-3.5 w-3.5 text-gold-ink" />
              Interactive Deterministic Prototype
            </span>
            <span className="text-muted-foreground">Runs 100% locally in your browser</span>
            <span className="hidden text-border sm:inline" aria-hidden="true">
              |
            </span>
            <span className="text-muted-foreground">Zero unreleased model claims</span>
          </div>
          <span className="font-[family-name:var(--font-mono)] text-[11px] font-medium text-gold-ink">
            No eval() · No remote APIs
          </span>
        </div>
      </div>

      {/* Chat vs. ProofSpace Comparison */}
      <section className="border-b border-border bg-background py-12 sm:py-14">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow-dash text-gold-ink">Why Move Past Chat</p>
              <h2 className="mt-2.5 text-2xl font-semibold tracking-[-0.025em] text-foreground sm:text-3xl">
                Chat scrolls. Proofs hold their shape.
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                Compare how the same question behaves in a typical linear chatbot versus a
                verifiable concept graph.
              </p>
            </div>

            <div
              role="group"
              aria-label="Compare linear chat and ProofSpace"
              className="inline-flex w-fit flex-wrap gap-1 rounded-2xl border border-border bg-card p-1.5 shadow-sm sm:rounded-full"
            >
              <button
                type="button"
                aria-pressed={compareMode === "chat"}
                onClick={() => setCompareMode("chat")}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                  compareMode === "chat"
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                }`}
              >
                <MessageSquareWarning className="h-3.5 w-3.5" />
                <span>Linear Chat</span>
              </button>
              <button
                type="button"
                aria-pressed={compareMode === "proofspace"}
                onClick={() => setCompareMode("proofspace")}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                  compareMode === "proofspace"
                    ? "bg-gold text-primary-deep shadow-sm"
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                }`}
              >
                <Network className="h-3.5 w-3.5" />
                <span>ProofSpace Graph</span>
              </button>
            </div>
          </div>

          <div className="mt-6 rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
              <div>
                <p className="font-[family-name:var(--font-mono)] text-[10.5px] font-semibold tracking-[0.12em] text-gold-ink uppercase">
                  Prompt Under Test
                </p>
                <p className="mt-1 text-sm font-semibold text-foreground sm:text-base">
                  &ldquo;Can we run an 8× H100 training run for 60 hours on a ₹25,000 budget?&rdquo;
                </p>
              </div>
              <span className="rounded-full border border-border bg-secondary px-3 py-1 text-[11px] font-medium text-muted-foreground">
                {compareMode === "chat"
                  ? "Illustrative typical chatbot failure mode"
                  : "Deterministic ProofSpace check (Branch B)"}
              </span>
            </div>

            {compareMode === "chat" ? (
              <div className="mt-5 grid gap-5 lg:grid-cols-12 lg:items-center">
                <div className="rounded-2xl border border-[#e5baba] bg-[#fcf6f5] p-5 lg:col-span-7">
                  <p className="font-[family-name:var(--font-mono)] text-[10.5px] font-semibold tracking-[0.1em] text-[#7f1d1d] uppercase">
                    Typical Chat Reply (No Verifier)
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/90">
                    &ldquo;That sounds like an ambitious, exciting plan! 8× H100s give you great
                    speed for iterating on a 350M model. Just spin up your cluster, track your loss
                    curve closely, and consider scaling up your data as you go!&rdquo;
                  </p>
                </div>
                <div className="flex flex-col gap-2.5 lg:col-span-5">
                  {[
                    ["Sycophancy bias", "Agrees warmly instead of challenging the impossible premise."],
                    ["Silent arithmetic miss", "Never computes 8 × 60 × ₹153 = ₹73,440 (294% of cap)."],
                    ["Zero audit trail", "No dependency graph, blind spot warning, or exportable receipt."],
                  ].map(([title, body]) => (
                    <div
                      key={title}
                      className="flex items-start gap-2.5 rounded-2xl border border-border bg-muted/60 px-4 py-3"
                    >
                      <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#991b1b]" />
                      <div>
                        <p className="text-xs font-semibold text-foreground">{title}</p>
                        <p className="mt-0.5 text-xs text-muted-foreground">{body}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-2xl border border-[#b7dcc6] bg-[#edf5f0] p-4">
                  <p className="font-[family-name:var(--font-mono)] text-[10.5px] font-semibold text-[#14532d]">
                    N1 · EXACT COST
                  </p>
                  <p className="mt-1.5 font-[family-name:var(--font-display)] text-2xl font-semibold text-[#14532d] tabular-nums">
                    ₹73,440
                  </p>
                  <p className="mt-1 text-xs text-[#14532d]/85">8 × 60 hrs × ₹153/GPU-hr</p>
                </div>
                <div className="rounded-2xl border border-[#e5baba] bg-[#f9eceb] p-4">
                  <p className="font-[family-name:var(--font-mono)] text-[10.5px] font-semibold text-[#7f1d1d]">
                    V1 · BUDGET GATE
                  </p>
                  <p className="mt-1.5 font-[family-name:var(--font-display)] text-2xl font-semibold text-[#7f1d1d] tabular-nums">
                    294% Cap
                  </p>
                  <p className="mt-1 text-xs text-[#7f1d1d]/85">Over budget by ₹48,440</p>
                </div>
                <div className="rounded-2xl border border-[#c4cfdc] bg-[#eef1f5] p-4">
                  <p className="font-[family-name:var(--font-mono)] text-[10.5px] font-semibold text-[#27384d]">
                    V2 · CHINCHILLA RULE
                  </p>
                  <p className="mt-1.5 font-[family-name:var(--font-display)] text-2xl font-semibold text-[#27384d] tabular-nums">
                    0.57× Opt
                  </p>
                  <p className="mt-1 text-xs text-[#27384d]/85">4.0B vs ~7.0B target tokens</p>
                </div>
                <div className="flex flex-col justify-between rounded-2xl border border-border bg-primary-deep p-4 text-primary-foreground">
                  <div>
                    <p className="font-[family-name:var(--font-mono)] text-[10.5px] font-semibold text-gold">
                      OUT · GATE BLOCKED
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-primary-foreground/80">
                      Do not launch. Fork Branch A (1× L4) or re-scope run duration.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setWorkspace("compute");
                      setBranch("B");
                      setSelectedNodeId("c3");
                      document.getElementById("proofspace-studio")?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="mt-3 inline-flex w-fit items-center gap-1.5 rounded-full bg-gold px-3.5 py-1.5 text-[11px] font-semibold text-primary-deep transition-colors hover:bg-gold-soft"
                  >
                    <span>Inspect Branch B</span>
                    <ArrowRight className="h-3 w-3" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Main Interactive ProofSpace Studio */}
      <section id="proofspace-studio" className="bg-muted/45 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          {/* Toolbar Row 1: Workspaces + LCM Multilingual Concept Lens */}
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="tablist"
              aria-label="ProofSpace workspaces"
              className="grid w-full grid-cols-2 gap-1 rounded-2xl border border-border bg-card p-1.5 shadow-sm sm:inline-flex sm:w-auto sm:flex-wrap sm:rounded-full"
            >
              {WORKSPACE_META.map((item) => {
                const Icon = item.icon;
                const active = workspace === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => switchWorkspace(item.id)}
                    className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors sm:rounded-full sm:px-4 ${
                      active
                        ? "bg-gold text-primary-deep shadow-sm"
                        : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" />
                    <span className="hidden sm:inline">{item.label}</span>
                    <span className="sm:hidden">{item.shortLabel}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <div
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-2 py-1 shadow-sm"
                role="group"
                aria-label="LCM concept language lens"
              >
                <Globe className="ml-1.5 h-3.5 w-3.5 text-gold-ink" aria-hidden="true" />
                {(["en", "ta", "hi"] as LangCode[]).map((code) => (
                  <button
                    key={code}
                    type="button"
                    aria-pressed={lang === code}
                    onClick={() => setLang(code)}
                    title={`View concept labels in ${LANG_LABELS[code].name}`}
                    className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                      lang === code
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                    }`}
                  >
                    {LANG_LABELS[code].native}
                  </button>
                ))}
              </div>
              <span className="hidden text-[11px] font-medium text-muted-foreground xl:inline">
                LCM concept lens · 1 graph, 3 scripts
              </span>
            </div>
          </div>

          {/* Toolbar Row 2: Live Integrity Bar + Export & Reset */}
          <div className="mt-4 flex flex-col gap-4 rounded-3xl border border-border bg-card p-4 shadow-soft sm:p-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-[family-name:var(--font-mono)] text-[10.5px] font-semibold tracking-[0.14em] text-gold-ink uppercase">
                    Graph Integrity
                  </span>
                  <span className="font-[family-name:var(--font-display)] text-xl font-semibold text-foreground tabular-nums">
                    {metrics.score}%
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-medium text-muted-foreground">
                  <span className="inline-flex items-center gap-1">
                    <span className="h-2 w-2 rounded-full bg-[#166534]" />
                    {metrics.verified} verified
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span className="h-2 w-2 rounded-full bg-[#9a5b04]" />
                    {metrics.assumption} assumed
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span className="h-2 w-2 rounded-full bg-[#334155]" />
                    {metrics.contested} contested
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span className="h-2 w-2 rounded-full bg-[#991b1b]" />
                    {metrics.failed} failed
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span className="h-2 w-2 rounded-full bg-[#525252]" />
                    {metrics.open} open
                  </span>
                </div>
              </div>
              <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-secondary">
                <div
                  className="bg-gold h-full rounded-full transition-all duration-300"
                  style={{ width: `${metrics.score}%` }}
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 lg:shrink-0">
              <button
                type="button"
                onClick={handleCopyReceipt}
                className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary-deep"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? "Copied!" : "Copy Receipt"}</span>
              </button>
              <button
                type="button"
                onClick={handleDownloadMd}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3.5 py-2 text-xs font-semibold text-foreground transition-colors hover:bg-secondary"
              >
                <Download className="h-3.5 w-3.5" />
                <span>.md</span>
              </button>
              <button
                type="button"
                onClick={handleDownloadJson}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3.5 py-2 text-xs font-semibold text-foreground transition-colors hover:bg-secondary"
              >
                <Download className="h-3.5 w-3.5" />
                <span>.json</span>
              </button>
              <button
                type="button"
                onClick={handleReset}
                aria-label="Reset current workspace"
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3.5 py-2 text-xs font-semibold text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset</span>
              </button>
            </div>
          </div>

          <div aria-live="polite" className="min-h-5 pt-2 text-right text-xs font-medium text-gold-ink">
            {feedbackMsg}
          </div>

          {/* Two-Pane Studio Layout */}
          <div className="mt-2 grid items-start gap-6 lg:grid-cols-12">
            {/* LEFT / MAIN PANE */}
            <div className="min-w-0 space-y-6 lg:col-span-8">
              {/* -------------------- WORKSPACE 1: COMPUTE PROOF -------------------- */}
              {workspace === "compute" && (
                <div className="space-y-6">
                  {/* Branch A vs Branch B Fork Comparison */}
                  <div className="grid gap-3 sm:grid-cols-2">
                    {[
                      { id: "A" as BranchId, label: "Branch A", params: computeA, sum: sumA },
                      { id: "B" as BranchId, label: "Branch B (Fork)", params: computeB, sum: sumB },
                    ].map((b) => {
                      const active = branch === b.id;
                      return (
                        <button
                          key={b.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setBranch(b.id)}
                          className={`flex flex-col rounded-2xl border p-4 text-left transition-all ${
                            active
                              ? "border-primary bg-card shadow-lift ring-1 ring-primary"
                              : "border-border bg-card/80 shadow-sm hover:border-foreground/30 hover:bg-card"
                          }`}
                        >
                          <div className="flex w-full items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground">
                              <GitBranch className="h-3.5 w-3.5 text-gold-ink" />
                              {b.label}
                            </span>
                            <span
                              className={`rounded-full border px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase ${
                                b.sum.ok
                                  ? STATUS_STYLE.verified.badge
                                  : b.sum.blocked
                                    ? STATUS_STYLE.failed.badge
                                    : STATUS_STYLE.contested.badge
                              }`}
                            >
                              {b.sum.ok ? "Pass" : b.sum.blocked ? "Blocked" : "Under-trained"}
                            </span>
                          </div>
                          <div className="mt-2.5 flex flex-wrap items-baseline justify-between gap-2">
                            <span className="font-[family-name:var(--font-display)] text-2xl font-semibold text-foreground tabular-nums">
                              {formatInr(b.sum.total)}
                            </span>
                            <span className="text-xs text-muted-foreground tabular-nums">
                              {b.sum.capPct}% cap · {b.sum.ratio.toFixed(2)}× tokens
                            </span>
                          </div>
                          <p className="mt-1 text-[11px] text-muted-foreground">
                            {b.params.gpuCount}× GPU · {b.params.hours} hrs · {b.params.paramsMillions}M params ·{" "}
                            {b.params.tokensBillions.toFixed(1)}B tok
                          </p>
                        </button>
                      );
                    })}
                  </div>

                  {/* Parameter Sliders Card */}
                  <div className="rounded-3xl border border-border bg-card p-5 shadow-soft sm:p-6">
                    <div className="flex flex-col gap-3 border-b border-border pb-4 xl:flex-row xl:items-center xl:justify-between">
                      <div>
                        <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-foreground">
                          Editing Branch {branch}
                        </h3>
                        <p className="mt-0.5 text-xs text-muted-foreground">
                          Reference presets reflect IndiaAI Compute Portal published rates (Mar 2026); adjust freely.
                        </p>
                      </div>
                      <div className="flex shrink-0 flex-wrap gap-1.5 xl:flex-nowrap">
                        {COMPUTE_PRESETS.map((preset) => (
                          <button
                            key={preset.id}
                            type="button"
                            title={preset.note}
                            onClick={() =>
                              setActiveCompute((prev) => ({
                                ...prev,
                                gpuCount: preset.gpuCount,
                                rateInrPerHour: preset.rate,
                              }))
                            }
                            className="whitespace-nowrap rounded-full border border-border bg-secondary px-3 py-1.5 text-[11px] font-semibold text-foreground transition-colors hover:border-primary/40 hover:bg-accent"
                          >
                            {preset.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                      <label className="block">
                        <div className="flex items-baseline justify-between text-xs">
                          <span className="font-semibold text-foreground">GPU Count</span>
                          <span className="font-[family-name:var(--font-mono)] font-medium text-gold-ink tabular-nums">
                            {activeCompute.gpuCount}×
                          </span>
                        </div>
                        <input
                          type="range"
                          min={1}
                          max={16}
                          step={1}
                          value={activeCompute.gpuCount}
                          onChange={(e) =>
                            setActiveCompute((p) => ({ ...p, gpuCount: Number(e.target.value) }))
                          }
                          className="mt-2 w-full accent-[#0d0d0d]"
                        />
                      </label>

                      <label className="block">
                        <div className="flex items-baseline justify-between text-xs">
                          <span className="font-semibold text-foreground">Rate (₹ / GPU-hr)</span>
                          <span className="font-[family-name:var(--font-mono)] font-medium text-gold-ink tabular-nums">
                            ₹{activeCompute.rateInrPerHour}
                          </span>
                        </div>
                        <input
                          type="number"
                          min={1}
                          max={1000}
                          step="0.01"
                          value={activeCompute.rateInrPerHour}
                          onChange={(e) =>
                            setActiveCompute((p) => ({
                              ...p,
                              rateInrPerHour: Math.max(0, Number(e.target.value) || 0),
                            }))
                          }
                          className="mt-2 w-full rounded-xl border border-border bg-background px-3 py-1.5 font-[family-name:var(--font-mono)] text-xs text-foreground tabular-nums focus:border-primary focus:outline-none"
                        />
                      </label>

                      <label className="block">
                        <div className="flex items-baseline justify-between text-xs">
                          <span className="font-semibold text-foreground">Duration (hours)</span>
                          <span className="font-[family-name:var(--font-mono)] font-medium text-gold-ink tabular-nums">
                            {activeCompute.hours}h
                          </span>
                        </div>
                        <input
                          type="range"
                          min={1}
                          max={240}
                          step={1}
                          value={activeCompute.hours}
                          onChange={(e) =>
                            setActiveCompute((p) => ({ ...p, hours: Number(e.target.value) }))
                          }
                          className="mt-2 w-full accent-[#0d0d0d]"
                        />
                      </label>

                      <label className="block">
                        <div className="flex items-baseline justify-between text-xs">
                          <span className="font-semibold text-foreground">Budget Cap (₹)</span>
                          <span className="font-[family-name:var(--font-mono)] font-medium text-gold-ink tabular-nums">
                            {formatInr(activeCompute.budgetInr)}
                          </span>
                        </div>
                        <input
                          type="number"
                          min={500}
                          max={500000}
                          step={500}
                          value={activeCompute.budgetInr}
                          onChange={(e) =>
                            setActiveCompute((p) => ({
                              ...p,
                              budgetInr: Math.max(0, Number(e.target.value) || 0),
                            }))
                          }
                          className="mt-2 w-full rounded-xl border border-border bg-background px-3 py-1.5 font-[family-name:var(--font-mono)] text-xs text-foreground tabular-nums focus:border-primary focus:outline-none"
                        />
                      </label>

                      <label className="block">
                        <div className="flex items-baseline justify-between text-xs">
                          <span className="font-semibold text-foreground">Model Size (M params)</span>
                          <span className="font-[family-name:var(--font-mono)] font-medium text-gold-ink tabular-nums">
                            {activeCompute.paramsMillions}M
                          </span>
                        </div>
                        <input
                          type="range"
                          min={20}
                          max={1000}
                          step={10}
                          value={activeCompute.paramsMillions}
                          onChange={(e) =>
                            setActiveCompute((p) => ({ ...p, paramsMillions: Number(e.target.value) }))
                          }
                          className="mt-2 w-full accent-[#0d0d0d]"
                        />
                      </label>

                      <label className="block">
                        <div className="flex items-baseline justify-between text-xs">
                          <span className="font-semibold text-foreground">Tokens (Billions)</span>
                          <span className="font-[family-name:var(--font-mono)] font-medium text-gold-ink tabular-nums">
                            {activeCompute.tokensBillions.toFixed(1)}B
                          </span>
                        </div>
                        <input
                          type="range"
                          min={0.5}
                          max={25}
                          step={0.5}
                          value={activeCompute.tokensBillions}
                          onChange={(e) =>
                            setActiveCompute((p) => ({ ...p, tokensBillions: Number(e.target.value) }))
                          }
                          className="mt-2 w-full accent-[#0d0d0d]"
                        />
                      </label>
                    </div>
                  </div>
                </div>
              )}

              {/* -------------------- WORKSPACE 2: CLAIM AUDIT -------------------- */}
              {workspace === "audit" && (
                <div className="rounded-3xl border border-border bg-card p-5 shadow-soft sm:p-6">
                  <div className="flex flex-col gap-4 border-b border-border pb-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-foreground">
                        Premise Toggles &amp; Anti-Sycophancy Critic
                      </h3>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        Flip assumptions below to watch the strategy conclusion and risk critique update immediately.
                      </p>
                    </div>

                    <button
                      type="button"
                      aria-pressed={audit.challengeTriggered}
                      onClick={() => {
                        setAudit((prev) => ({ ...prev, challengeTriggered: !prev.challengeTriggered }));
                        setSelectedNodeId("a5");
                      }}
                      className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition-colors ${
                        audit.challengeTriggered
                          ? "bg-gold text-primary-deep shadow-sm hover:bg-gold-soft"
                          : "bg-primary text-primary-foreground shadow-sm hover:bg-primary-deep"
                      }`}
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>
                        {audit.challengeTriggered ? "Critic Active" : "Challenge Me"}
                      </span>
                    </button>
                  </div>

                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {(
                      [
                        {
                          key: "hasHundredMillionFunding",
                          title: "Mega VC Compute Funding",
                          desc: "Assume $100M+ cluster access exists today.",
                        },
                        {
                          key: "hasPrivateUserTurnMoat",
                          title: "Proprietary Chat-Log Moat",
                          desc: "Assume billions of private user turns already owned.",
                        },
                        {
                          key: "domainIsVerifiable",
                          title: "Deterministic Checks Possible",
                          desc: "Math, code, logic, rules admit objective grading.",
                        },
                        {
                          key: "indicSovereignFocus",
                          title: "Multilingual Indic Concept Focus",
                          desc: "Separate meaning from script across Indic languages.",
                        },
                      ] as { key: keyof Omit<AuditAssumptions, "challengeTriggered">; title: string; desc: string }[]
                    ).map((item) => {
                      const val = audit[item.key];
                      return (
                        <button
                          key={item.key}
                          type="button"
                          aria-pressed={val}
                          onClick={() => setAudit((prev) => ({ ...prev, [item.key]: !prev[item.key] }))}
                          className={`flex items-start justify-between gap-3 rounded-2xl border p-4 text-left transition-all ${
                            val
                              ? "border-primary bg-muted/70 shadow-sm"
                              : "border-border bg-background hover:border-foreground/25"
                          }`}
                        >
                          <div>
                            <p className="text-sm font-semibold text-foreground">{item.title}</p>
                            <p className="mt-1 text-xs text-muted-foreground">{item.desc}</p>
                          </div>
                          <span
                            className={`mt-0.5 shrink-0 rounded-full px-2.5 py-1 font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase ${
                              val
                                ? "bg-primary text-primary-foreground"
                                : "border border-border bg-card text-muted-foreground"
                            }`}
                          >
                            {val ? "YES" : "NO"}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* -------------------- WORKSPACE 3: RLVR BINARY TESTS -------------------- */}
              {workspace === "rlvr" && (
                <div className="space-y-5 rounded-3xl border border-border bg-card p-5 shadow-soft sm:p-6">
                  <div className="flex flex-col gap-3 border-b border-border pb-4 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-foreground">
                        Deterministic RLVR Oracle (r ∈ {"{0, 1}"})
                      </h3>
                      <p className="mt-1 text-xs text-muted-foreground">
                        Pure JavaScript test suites—zero <code className="font-[family-name:var(--font-mono)]">eval()</code>. Toggle candidates to see binary verification catch confident bugs.
                      </p>
                    </div>
                    <span
                      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 font-[family-name:var(--font-mono)] text-xs font-semibold ${
                        rlvrPassedCount === rlvrResults.length
                          ? STATUS_STYLE.verified.badge
                          : STATUS_STYLE.failed.badge
                      }`}
                    >
                      {rlvrPassedCount === rlvrResults.length ? (
                        <CheckCircle2 className="h-3.5 w-3.5" />
                      ) : (
                        <XCircle className="h-3.5 w-3.5" />
                      )}
                      <span>
                        r = {rlvrPassedCount}/{rlvrResults.length}
                      </span>
                    </span>
                  </div>

                  {/* Task Pills */}
                  <div className="flex flex-wrap gap-2">
                    {RLVR_TASKS.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        aria-pressed={rlvrTaskId === t.id}
                        onClick={() => selectRlvrTask(t.id)}
                        className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                          rlvrTaskId === t.id
                            ? "bg-primary text-primary-foreground"
                            : "border border-border bg-secondary text-foreground hover:bg-accent"
                        }`}
                      >
                        {t.title}
                      </button>
                    ))}
                  </div>

                  {/* Candidate Switcher */}
                  <div className="grid gap-3 sm:grid-cols-2">
                    {activeTask.candidates.map((cand, idx) => {
                      const active = candidateIdx === idx;
                      return (
                        <button
                          key={cand.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setCandidateIdx(idx)}
                          className={`flex flex-col rounded-2xl border p-4 text-left transition-all ${
                            active
                              ? "border-primary bg-muted/65 ring-1 ring-primary"
                              : "border-border bg-background hover:border-foreground/30"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-semibold text-foreground">{cand.name}</span>
                            {cand.isFlawed && (
                              <span className="shrink-0 rounded-full border border-[#e5baba] bg-[#f9eceb] px-2 py-0.5 font-[family-name:var(--font-mono)] text-[9.5px] font-semibold text-[#7f1d1d] uppercase">
                                Buggy
                              </span>
                            )}
                          </div>
                          <p className="mt-1.5 text-xs text-muted-foreground">{cand.summary}</p>
                        </button>
                      );
                    })}
                  </div>

                  {/* Custom Test Input Runner */}
                  <div className="rounded-2xl border border-border bg-muted/55 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <label
                        htmlFor="rlvr-custom-input"
                        className="font-[family-name:var(--font-mono)] text-[10.5px] font-semibold tracking-[0.12em] text-gold-ink uppercase"
                      >
                        Custom Input Check
                      </label>
                      {firstFailure && (
                        <button
                          type="button"
                          onClick={() => setCustomInput(firstFailure.input)}
                          className="text-[11px] font-semibold text-[#7f1d1d] underline underline-offset-2 hover:text-foreground"
                        >
                          Load counterexample ({firstFailure.input})
                        </button>
                      )}
                    </div>
                    <div className="mt-2.5 flex flex-col gap-2.5 sm:flex-row sm:items-center">
                      <input
                        id="rlvr-custom-input"
                        type="text"
                        value={customInput}
                        onChange={(e) => setCustomInput(e.target.value)}
                        className="min-w-0 flex-1 rounded-xl border border-border bg-card px-3.5 py-2 font-[family-name:var(--font-mono)] text-xs text-foreground focus:border-primary focus:outline-none"
                      />
                      <span
                        className={`inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 font-[family-name:var(--font-mono)] text-[11px] font-semibold ${
                          customPassed ? STATUS_STYLE.verified.badge : STATUS_STYLE.failed.badge
                        }`}
                      >
                        {customPassed ? "r = 1 · PASS" : "r = 0 · FAIL"}
                      </span>
                    </div>
                    <div className="mt-2.5 flex flex-wrap gap-x-6 gap-y-1 font-[family-name:var(--font-mono)] text-xs">
                      <span className="text-muted-foreground">
                        Expected oracle: <strong className="text-foreground">{customExpected}</strong>
                      </span>
                      <span className="text-muted-foreground">
                        Candidate output:{" "}
                        <strong className={customPassed ? "text-[#14532d]" : "text-[#7f1d1d]"}>
                          {customActual}
                        </strong>
                      </span>
                    </div>
                  </div>

                  {/* Test Suite Table */}
                  <div className="overflow-x-auto rounded-2xl border border-border">
                    <table className="w-full min-w-[520px] border-collapse text-left text-xs">
                      <thead className="bg-secondary/80 text-[10.5px] font-semibold tracking-[0.08em] text-muted-foreground uppercase">
                        <tr>
                          <th className="px-4 py-3">Input</th>
                          <th className="px-4 py-3">Expected</th>
                          <th className="px-4 py-3">Candidate</th>
                          <th className="px-4 py-3">Note</th>
                          <th className="px-4 py-3 text-right">Reward</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border bg-card">
                        {rlvrResults.map((row) => (
                          <tr
                            key={row.input}
                            onClick={() => setCustomInput(row.input)}
                            className="cursor-pointer transition-colors hover:bg-muted/50"
                          >
                            <td className="px-4 py-3 font-[family-name:var(--font-mono)] font-medium text-foreground">
                              {row.input}
                            </td>
                            <td className="px-4 py-3 font-[family-name:var(--font-mono)] text-foreground">
                              {row.expected}
                            </td>
                            <td
                              className={`px-4 py-3 font-[family-name:var(--font-mono)] font-semibold ${
                                row.passed ? "text-[#14532d]" : "text-[#7f1d1d]"
                              }`}
                            >
                              {row.actual}
                            </td>
                            <td className="px-4 py-3 text-muted-foreground">{row.note}</td>
                            <td className="px-4 py-3 text-right">
                              <span
                                className={`inline-flex rounded-full border px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[10.5px] font-semibold ${
                                  row.passed ? STATUS_STYLE.verified.badge : STATUS_STYLE.failed.badge
                                }`}
                              >
                                r={row.reward}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* -------------------- WORKSPACE 4: CUSTOM GRAPH DECOMPOSER -------------------- */}
              {workspace === "custom" && (
                <div className="rounded-3xl border border-border bg-card p-5 shadow-soft sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
                    <div>
                      <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-foreground">
                        Local-First Goal Decomposer
                      </h3>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        Saved automatically in browser <code className="font-[family-name:var(--font-mono)]">localStorage</code>. Click status badges to cycle states or add custom verification nodes.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowAddForm((v) => !v)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-gold px-4 py-2 text-xs font-semibold text-primary-deep transition-colors hover:bg-gold-soft"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>{showAddForm ? "Close Form" : "Add Node"}</span>
                    </button>
                  </div>

                  {/* 1-Click Starter Templates */}
                  <div className="mt-4">
                    <p className="text-[11px] font-semibold tracking-[0.1em] text-muted-foreground uppercase">
                      1-Click Starters
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {CUSTOM_STARTERS.map((s) => (
                        <button
                          key={s.label}
                          type="button"
                          onClick={() => handleDecompose(s.goal, s.domain)}
                          className="rounded-full border border-border bg-secondary px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-primary/40 hover:bg-accent"
                        >
                          {s.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Decompose Goal Form */}
                  <div className="mt-5 grid gap-3 sm:grid-cols-12">
                    <div className="sm:col-span-7">
                      <label htmlFor="custom-goal-input" className="text-xs font-semibold text-foreground">
                        Goal / Question
                      </label>
                      <input
                        id="custom-goal-input"
                        type="text"
                        value={customGoal}
                        onChange={(e) => setCustomGoal(e.target.value)}
                        placeholder="Describe a goal, proof, or claim to decompose..."
                        className="mt-1.5 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-xs text-foreground focus:border-primary focus:outline-none"
                      />
                    </div>
                    <div className="sm:col-span-3">
                      <label htmlFor="custom-domain-select" className="text-xs font-semibold text-foreground">
                        Domain Template
                      </label>
                      <select
                        id="custom-domain-select"
                        value={customDomain}
                        onChange={(e) => setCustomDomain(e.target.value as DecomposeDomain)}
                        className="mt-1.5 w-full rounded-xl border border-border bg-background px-3 py-2.5 text-xs text-foreground focus:border-primary focus:outline-none"
                      >
                        {DOMAINS.map((d) => (
                          <option key={d} value={d}>
                            {d}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="flex items-end sm:col-span-2">
                      <button
                        type="button"
                        onClick={() => handleDecompose(customGoal, customDomain)}
                        className="w-full rounded-xl bg-primary px-4 py-2.5 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary-deep"
                      >
                        Decompose
                      </button>
                    </div>
                  </div>

                  {/* Add Custom Node Form */}
                  {showAddForm && (
                    <form
                      onSubmit={handleAddNode}
                      className="mt-5 space-y-3 rounded-2xl border border-border bg-muted/60 p-4"
                    >
                      <p className="font-[family-name:var(--font-mono)] text-[10.5px] font-semibold tracking-[0.12em] text-gold-ink uppercase">
                        New Concept Node
                      </p>
                      <div className="grid gap-3 sm:grid-cols-3">
                        <input
                          type="text"
                          required
                          placeholder="Node title (e.g., Check citation DOI)"
                          value={newNodeTitle}
                          onChange={(e) => setNewNodeTitle(e.target.value)}
                          className="rounded-xl border border-border bg-card px-3 py-2 text-xs text-foreground focus:border-primary focus:outline-none sm:col-span-2"
                        />
                        <select
                          aria-label="Node layer"
                          value={newNodeLayer}
                          onChange={(e) => setNewNodeLayer(e.target.value as NodeLayer)}
                          className="rounded-xl border border-border bg-card px-3 py-2 text-xs text-foreground focus:border-primary focus:outline-none"
                        >
                          {LAYERS.map((l) => (
                            <option key={l} value={l}>
                              {l}
                            </option>
                          ))}
                        </select>
                      </div>
                      <input
                        type="text"
                        placeholder="Summary / verification rule..."
                        value={newNodeSummary}
                        onChange={(e) => setNewNodeSummary(e.target.value)}
                        className="w-full rounded-xl border border-border bg-card px-3 py-2 text-xs text-foreground focus:border-primary focus:outline-none"
                      />
                      <input
                        type="text"
                        placeholder="Known blind spot or counterexample to watch for..."
                        value={newNodeBlindSpot}
                        onChange={(e) => setNewNodeBlindSpot(e.target.value)}
                        className="w-full rounded-xl border border-border bg-card px-3 py-2 text-xs text-foreground focus:border-primary focus:outline-none"
                      />
                      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                        <div className="flex flex-wrap items-center gap-2 text-[11px] text-muted-foreground">
                          <span className="font-semibold text-foreground">Depends on:</span>
                          {customNodes.slice(0, 6).map((n) => {
                            const checked = newNodeDepends.includes(n.id);
                            return (
                              <label key={n.id} className="inline-flex cursor-pointer items-center gap-1">
                                <input
                                  type="checkbox"
                                  checked={checked}
                                  onChange={() =>
                                    setNewNodeDepends((prev) =>
                                      checked ? prev.filter((x) => x !== n.id) : [...prev, n.id]
                                    )
                                  }
                                  className="accent-[#0d0d0d]"
                                />
                                <span className="font-[family-name:var(--font-mono)]">{n.code}</span>
                              </label>
                            );
                          })}
                        </div>
                        <button
                          type="submit"
                          className="rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary-deep"
                        >
                          Save Node
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              )}

              {/* -------------------- LAYERED DIRECTED CONCEPT GRAPH -------------------- */}
              <div className="space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2 px-1">
                  <p className="eyebrow-dash text-gold-ink">Directed Concept Graph</p>
                  <p className="text-xs text-muted-foreground">
                    Click any node to inspect provenance, dependencies, and blind spots
                  </p>
                </div>

                {tiers.map((tier, tierIdx) => (
                  <div key={tier.key}>
                    <p className="mb-2.5 px-1 font-[family-name:var(--font-mono)] text-[10.5px] font-semibold tracking-[0.12em] text-muted-foreground uppercase">
                      {tier.title}
                    </p>
                    <div
                      className={`grid gap-3 ${
                        tier.nodes.length === 1
                          ? "grid-cols-1"
                          : tier.nodes.length === 2
                            ? "grid-cols-1 sm:grid-cols-2"
                            : "grid-cols-1 sm:grid-cols-2"
                      }`}
                    >
                      {tier.nodes.map((node) => {
                        const isSelected = selectedNode?.id === node.id;
                        const isUpstream = selectedNode?.dependsOn.includes(node.id);
                        const isDownstream = node.dependsOn.includes(selectedNode?.id ?? "");
                        const st = STATUS_STYLE[node.status];
                        const isEditing = workspace === "custom" && editingNodeId === node.id;

                        return (
                          <article
                            key={node.id}
                            className={`flex flex-col rounded-2xl border bg-card p-4 transition-all ${
                              isSelected
                                ? "border-primary shadow-lift ring-1 ring-primary"
                                : isUpstream
                                  ? "border-gold-ink/60 bg-card shadow-soft"
                                  : isDownstream
                                    ? "border-foreground/35 bg-card shadow-soft"
                                    : `${st.ring} shadow-sm hover:-translate-y-0.5 hover:border-foreground/30 hover:shadow-soft`
                            }`}
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <button
                                type="button"
                                aria-pressed={isSelected}
                                onClick={() => setSelectedNodeId(node.id)}
                                className="flex cursor-pointer items-center gap-2 text-left"
                              >
                                <span className="rounded-md bg-primary px-2 py-0.5 font-[family-name:var(--font-mono)] text-[10.5px] font-semibold text-primary-foreground">
                                  {node.code}
                                </span>
                                <span className="text-[11px] font-medium text-muted-foreground">
                                  {translateLayer(node.layer, lang)}
                                </span>
                                {isUpstream && (
                                  <span className="rounded-full bg-accent px-2 py-0.5 font-[family-name:var(--font-mono)] text-[9.5px] font-semibold text-gold-ink uppercase">
                                    Upstream
                                  </span>
                                )}
                                {isDownstream && (
                                  <span className="rounded-full bg-secondary px-2 py-0.5 font-[family-name:var(--font-mono)] text-[9.5px] font-semibold text-foreground/75 uppercase">
                                    Feeds Next
                                  </span>
                                )}
                              </button>

                              {workspace === "custom" ? (
                                <button
                                  type="button"
                                  title="Click to cycle verification status"
                                  onClick={() => cycleNodeStatus(node.id)}
                                  className={`inline-flex cursor-pointer items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10.5px] font-semibold transition-opacity hover:opacity-85 ${st.badge}`}
                                >
                                  <StatusIcon status={node.status} className="h-3 w-3" />
                                  <span>{translateStatus(node.status, lang)}</span>
                                </button>
                              ) : (
                                <span
                                  className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10.5px] font-semibold ${st.badge}`}
                                >
                                  <StatusIcon status={node.status} className="h-3 w-3" />
                                  <span>{translateStatus(node.status, lang)}</span>
                                </span>
                              )}
                            </div>

                            {isEditing ? (
                              <div className="mt-3 space-y-2">
                                <input
                                  type="text"
                                  value={editTitle}
                                  onChange={(e) => setEditTitle(e.target.value)}
                                  className="w-full rounded-lg border border-border bg-background px-2.5 py-1.5 text-xs font-semibold text-foreground focus:border-primary focus:outline-none"
                                />
                                <textarea
                                  rows={2}
                                  value={editSummary}
                                  onChange={(e) => setEditSummary(e.target.value)}
                                  className="w-full rounded-lg border border-border bg-background px-2.5 py-1.5 text-xs text-foreground focus:border-primary focus:outline-none"
                                />
                                <div className="flex items-center gap-2">
                                  <button
                                    type="button"
                                    onClick={() => saveEditNode(node.id)}
                                    className="rounded-full bg-primary px-3 py-1 text-[11px] font-semibold text-primary-foreground"
                                  >
                                    Save
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setEditingNodeId(null)}
                                    className="rounded-full border border-border px-3 py-1 text-[11px] font-medium text-muted-foreground"
                                  >
                                    Cancel
                                  </button>
                                </div>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setSelectedNodeId(node.id)}
                                className="mt-2.5 block w-full cursor-pointer text-left"
                              >
                                <div className="flex items-baseline justify-between gap-2">
                                  <h4 className="font-[family-name:var(--font-display)] text-lg leading-snug font-semibold text-foreground">
                                    {node.title}
                                  </h4>
                                  {node.metric && (
                                    <span className="shrink-0 font-[family-name:var(--font-mono)] text-xs font-semibold text-gold-ink tabular-nums">
                                      {node.metric}
                                    </span>
                                  )}
                                </div>
                                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                                  {node.summary}
                                </p>
                              </button>
                            )}

                            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-border/80 pt-2.5 text-[11px] text-muted-foreground">
                              <span className="truncate font-[family-name:var(--font-mono)] text-[10px]">
                                {node.dependsOn.length > 0
                                  ? `← ${node.dependsOn
                                      .map((d) => activeNodes.find((x) => x.id === d)?.code ?? d)
                                      .join(", ")}`
                                  : "Root node"}
                              </span>

                              {workspace === "custom" && !isEditing && (
                                <div className="flex items-center gap-1.5">
                                  <button
                                    type="button"
                                    aria-label={`Edit ${node.title}`}
                                    onClick={() => startEditNode(node)}
                                    className="cursor-pointer rounded-full p-1 text-muted-foreground hover:bg-secondary hover:text-foreground"
                                  >
                                    <Pencil className="h-3.5 w-3.5" />
                                  </button>
                                  {node.id !== "u0" && (
                                    <button
                                      type="button"
                                      aria-label={`Delete ${node.title}`}
                                      onClick={() => deleteCustomNode(node.id)}
                                      className="cursor-pointer rounded-full p-1 text-muted-foreground hover:bg-[#f9eceb] hover:text-[#7f1d1d]"
                                    >
                                      <Trash2 className="h-3.5 w-3.5" />
                                    </button>
                                  )}
                                </div>
                              )}
                            </div>
                          </article>
                        );
                      })}
                    </div>

                    {tierIdx < tiers.length - 1 && (
                      <div className="flex items-center justify-center py-2" aria-hidden="true">
                        <div className="flex items-center gap-2 text-muted-foreground/60">
                          <span className="h-px w-10 bg-border" />
                          <ArrowDown className="h-3.5 w-3.5 text-gold-ink" />
                          <span className="h-px w-10 bg-border" />
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT PANE: STICKY NODE INSPECTOR */}
            <aside className="min-w-0 lg:sticky lg:top-24 lg:col-span-4" aria-label="Selected node inspector">
              {selectedNode && (
                <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-lift">
                  <div className="gradient-ink grain-veil p-5 text-primary-foreground sm:p-6">
                    <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2">
                        <span className="rounded-md bg-gold px-2 py-0.5 font-[family-name:var(--font-mono)] text-[11px] font-semibold text-primary-deep">
                          {selectedNode.code}
                        </span>
                        <span className="text-xs font-medium text-primary-foreground/70">
                          {translateLayer(selectedNode.layer, lang)}
                        </span>
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10.5px] font-semibold ${
                          STATUS_STYLE[selectedNode.status].badge
                        }`}
                      >
                        <StatusIcon status={selectedNode.status} className="h-3 w-3" />
                        <span>{translateStatus(selectedNode.status, lang)}</span>
                      </span>
                    </div>

                    <h3 className="relative z-10 mt-4 font-[family-name:var(--font-display)] text-2xl leading-snug font-semibold text-primary-foreground">
                      {selectedNode.title}
                    </h3>
                    {selectedNode.metric && (
                      <p className="relative z-10 mt-1 font-[family-name:var(--font-mono)] text-xs font-medium text-gold tabular-nums">
                        {selectedNode.metric}
                      </p>
                    )}
                  </div>

                  <div className="space-y-5 p-5 sm:p-6">
                    <div>
                      <p className="font-[family-name:var(--font-mono)] text-[10px] font-semibold tracking-[0.14em] text-gold-ink uppercase">
                        Summary
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-foreground/90">
                        {selectedNode.summary}
                      </p>
                    </div>

                    <div className="grid gap-4 border-t border-border pt-4">
                      <div>
                        <p className="font-[family-name:var(--font-mono)] text-[10px] font-semibold tracking-[0.14em] text-gold-ink uppercase">
                          Verification Method
                        </p>
                        <p className="mt-1 text-xs font-medium text-foreground">{selectedNode.method}</p>
                      </div>
                      <div>
                        <p className="font-[family-name:var(--font-mono)] text-[10px] font-semibold tracking-[0.14em] text-gold-ink uppercase">
                          Provenance / Source
                        </p>
                        <p className="mt-1 text-xs text-muted-foreground">{selectedNode.provenance}</p>
                      </div>
                    </div>

                    {/* Anti-Sycophancy Blind Spot Callout */}
                    <div className="rounded-2xl border border-[#e6d1a3] bg-[#faf3e3] p-4">
                      <p className="inline-flex items-center gap-1.5 font-[family-name:var(--font-mono)] text-[10px] font-semibold tracking-[0.12em] text-[#7c4a03] uppercase">
                        <AlertTriangle className="h-3.5 w-3.5" />
                        <span>Blind Spot</span>
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#5c3602]">
                        {selectedNode.blindSpot}
                      </p>
                    </div>

                    {/* Dependency Navigation Chips */}
                    <div className="space-y-3 border-t border-border pt-4">
                      <div>
                        <p className="font-[family-name:var(--font-mono)] text-[10px] font-semibold tracking-[0.12em] text-muted-foreground uppercase">
                          Depends On (Upstream)
                        </p>
                        {upstreamNodes.length > 0 ? (
                          <div className="mt-2 flex flex-wrap gap-1.5">
                            {upstreamNodes.map((u) => (
                              <button
                                key={u.id}
                                type="button"
                                onClick={() => setSelectedNodeId(u.id)}
                                className="inline-flex items-center gap-1 rounded-full border border-border bg-secondary px-3 py-1 font-[family-name:var(--font-mono)] text-[11px] font-semibold text-foreground transition-colors hover:border-primary"
                              >
                                <span>{u.code}</span>
                              </button>
                            ))}
                          </div>
                        ) : (
                          <p className="mt-1 text-xs text-muted-foreground">None — root node.</p>
                        )}
                      </div>

                      <div>
                        <p className="font-[family-name:var(--font-mono)] text-[10px] font-semibold tracking-[0.12em] text-muted-foreground uppercase">
                          Feeds Into (Downstream)
                        </p>
                        {downstreamNodes.length > 0 ? (
                          <div className="mt-2 flex flex-wrap gap-1.5">
                            {downstreamNodes.map((d) => (
                              <button
                                key={d.id}
                                type="button"
                                onClick={() => setSelectedNodeId(d.id)}
                                className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-3 py-1 font-[family-name:var(--font-mono)] text-[11px] font-semibold text-foreground transition-colors hover:border-primary hover:bg-secondary"
                              >
                                <span>{d.code}</span>
                              </button>
                            ))}
                          </div>
                        ) : (
                          <p className="mt-1 text-xs text-muted-foreground">Terminal decision node.</p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </aside>
          </div>
        </div>
      </section>

      {/* Architectural Tie-In Band */}
      <section className="bg-background py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="gradient-ink grain-veil overflow-hidden rounded-[2.25rem] p-8 text-primary-foreground shadow-lift sm:p-12">
            <div className="relative z-10 grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="eyebrow-dash text-gold">Research Alignment</p>
                <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-primary-foreground sm:text-4xl">
                  One interface uniting all four Nilavu tracks.
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-primary-foreground/75 sm:text-base">
                  ProofSpace translates coarse-to-fine Next-Concept graphs, multilingual Large
                  Concept views, abstract JEPA state tracking, and binary RLVR verification into a
                  concrete workspace you can audit today. As models mature, deterministic checks
                  remain the anchor.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
                <RouteLink
                  to="/research"
                  className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-primary-deep transition-colors hover:bg-gold-soft"
                >
                  <span>Research Tracks</span>
                  <ArrowRight className="h-4 w-4" />
                </RouteLink>
                <RouteLink
                  to="/safety"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/8 px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-white/15"
                >
                  <span>Verification Gates</span>
                </RouteLink>
                <RouteLink
                  to="/models"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/8 px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-white/15"
                >
                  <span>Stingray v0.1</span>
                </RouteLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
