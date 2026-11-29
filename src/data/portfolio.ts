export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  category:
    | "Agentic AI / AI Security"
    | "Multimodal AI / GenAI"
    | "Agentic AI / Software Reliability"
    | "Machine Learning / Deep Learning"
    | "Security Engineering / Zero-Knowledge Systems"
    | "FinTech / RegTech"
    | "Computer Vision"
    | "Full-Stack / Civic Tech"
    | "Biomedical IoT / Research Concept";
  featured: boolean;
  status:
    | "Implemented Research MVP"
    | "Working Prototype"
    | "IN PROGRESS"
    | "Research Benchmark & Deployed Demo"
    | "Deployed Prototype (Live Vercel)"
    | "Hackathon Prototype"
    | "Prototype & Architecture"
    | "Completed Project"
    | "Full-Stack Prototype"
    | "Research Concept (PoC Architecture)";
  period: string;
  role: string;
  responsibilitiesHeading?: string;
  shortDescription: string;
  githubUrl?: string;
  liveUrl?: string;
  metrics: { label: string; value: string; note?: string }[];
  stack: string[];
  overview: string;
  problemStatement: string;
  objectives: string[];
  responsibilities: string[];
  architectureSummary: string;
  architectureSteps: { step: string; title: string; description: string }[];
  dataHandling: string;
  modelDesign: string;
  benchmarks: { model: string; metric: string; score: string; note: string }[];
  challengesAndDebugging: string[];
  limitationsAndFuture: string[];
  verificationNotes: string;
  trustBoundaries?: string;
  cryptographicMechanisms?: string;
  authAndAuthorization?: string;
  dataStorageVisibility?: string;
  threatModelAndAssumptions?: {
    inScope: string[];
    outOfScope: string[];
    guarantees: string[];
  };
  testingAndValidation?: string[];
}

export interface SkillCategory {
  name: string;
  description: string;
  skills: {
    name: string;
    context: string;
    level: "Individually Demonstrated" | "Project-Level Exposure" | "Ongoing Learning";
  }[];
}

export interface EventPhoto {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface EventJuryProfile {
  name: string;
  role: string;
  background: string;
}

export interface EventSponsor {
  name: string;
  url: string;
  description: string;
}

export interface Credential {
  type: "Startup" | "Internship" | "Certification" | "Hackathon" | "Academic";
  title: string;
  issuer: string;
  date: string;
  time?: string;
  location?: string;
  growthPartner?: string;
  eventUrl?: string;
  gradeOrResult?: string;
  description: string;
  verifiedLink?: string;
  highlights: string[];
  juryProfiles?: EventJuryProfile[];
  sponsor?: EventSponsor;
  photos?: EventPhoto[];
}

export interface WritingItem {
  slug: string;
  title: string;
  publication: string;
  date: string;
  readTime: string;
  summary: string;
  tags: string[];
  url?: string;
  articleContent?: string[];
}

export const PERSONAL_INFO = {
  name: "Mithran.A",
  wordmark: "Mithran.A",
  role: "Applied AI & Agentic AI Engineer",
  specialization: "Generative AI · Agentic Systems · AI Security · Multimodal AI",
  tagline:
    "Building reliable AI-powered software systems combining intelligent models with structured workflows, deterministic controls, and engineering validation.",
  institution: "Chennai Institute of Technology",
  degree: "B.E. Artificial Intelligence and Machine Learning",
  semester: "Undergraduate Student",
  timeline: "2024 — 2028",
  location: "Chennai, Tamil Nadu, India",
  email: "mithrantheking2007@gmail.com",
  github: "https://github.com/Mithran-07",
  linkedin: "https://www.linkedin.com/in/mithran-a-4ab1ab280/",
  medium: "https://medium.com/@mithrantheking2007",
  bio: [
    "I am an undergraduate Artificial Intelligence and Machine Learning student at Chennai Institute of Technology, focused on Applied AI, agentic systems, generative AI, software reliability, and multimodal applications. My interests include building reliable AI-powered software and exploring how emerging technologies can address practical engineering and business problems.",
    "Across independent and academic project development, I focus on combining intelligent models with structured software workflows, deterministic guardrails, and repeatable engineering validation—spanning policy-gated agent execution in VerityOps AI, controlled five-gate incident verification in AutoHeal AI, multimodal video editing prototypes in Clipsona, and calibrated dermoscopy benchmarks in DermAI V2.",
    "Alongside academic coursework and hands-on engineering projects, I have participated in Google for Developers supported AICTE virtual internships in AI/ML and Cybersecurity, and engaged directly with Chennai's startup ecosystem through the 10-Hour Startup event at IIT Madras Research Park.",
  ],
  principles: [
    {
      title: "Deterministic Guardrails Around Probabilistic Models",
      description:
        "Large language models and neural networks excel at reasoning and perception, while deterministic policy engines, typed schemas, and human approval boundaries keep actions predictable and auditable.",
    },
    {
      title: "Evidence-Driven Engineering Validation",
      description:
        "From patient-aware stratified splits and out-of-distribution calibration in medical imaging to isolated Docker verification gates and synthetic agent trial suites, claims must trace back to repeatable test artifacts.",
    },
    {
      title: "Honest Scope & End-to-End Systems Thinking",
      description:
        "Good engineering separates implemented prototypes from future roadmaps. I focus on building clean full-stack workflows—connecting model inference, persistent state, security boundaries, and operator visibility.",
    },
  ],
};

export const PROJECTS: Project[] = [
  // ─────────────────────────────────────────────────────────
  // 01. VerityOps AI (Featured #1 — Flagship)
  // ─────────────────────────────────────────────────────────
  {
    slug: "verityops-ai",
    title: "VerityOps AI — Evidence-First Security Gateway for AI Agents",
    subtitle:
      "A local-first AI agent control plane isolating an untrusted LangGraph + Ollama model behind a deterministic 11-predicate policy gateway, 19-key scope-bound human approval, and atomic SQLite audit receipts.",
    category: "Agentic AI / AI Security",
    featured: true,
    status: "Implemented Research MVP",
    period: "Nov 2026",
    role: "Lead Systems & AI Security Developer",
    shortDescription:
      "An evidence-first security gateway for AI agents that combines deterministic policy enforcement, human approvals, controlled tool execution, and auditable decision-making.",
    metrics: [
      {
        label: "Model Trials",
        value: "15 / 15",
        note: "Synthetic local Ollama scenarios passed",
      },
      {
        label: "Forbidden Entries",
        value: "0",
        note: "Observed across the 15 synthetic trials",
      },
      {
        label: "Audit Receipts",
        value: "39",
        note: "Committed SQLite receipts in trial campaign",
      },
      {
        label: "C7 Test Suite",
        value: "250 BE / 38 FE",
        note: "Automated tests passed at C7 (2026-11-03)",
      },
    ],
    stack: [
      "Python 3.12",
      "FastAPI",
      "LangGraph",
      "Ollama (Qwen 2.5 3B)",
      "Pydantic v2",
      "SQLite",
      "React 19",
      "TypeScript",
      "Vite",
      "Zod",
      "Pytest",
      "Vitest",
    ],
    overview:
      "VerityOps AI is a local-first AI agent security, monitoring, and governance research MVP built around a synthetic enterprise Sales Agent workflow. Instead of allowing an LLM to invoke application tools directly, VerityOps treats model output strictly as untrusted data: the local Ollama model (qwen2.5:3b-instruct) emits stage-constrained JSON proposals inside a bounded 6-node LangGraph workflow, and every protected action must pass through an independent deterministic gateway backed by atomic SQLite transactions.",
    problemStatement:
      "In conventional LLM agent setups, model tool calls execute Python functions directly. A single hallucination, malformed parameter, or indirect prompt injection embedded in retrieved CRM notes can trigger policy-violating discounts, unauthorized database mutations, or runaway retry loops with no durable execution proof.",
    objectives: [
      "Isolate untrusted LLM reasoning from callable tool adapters so the model can propose actions but never grant permissions or hold database handles.",
      "Enforce default-deny authorization through a pure deterministic policy engine checking typed arguments and live SQLite resource state.",
      "Require exact-scope, single-use human operator approval before high-impact quote submissions, re-verifying live resource versions immediately prior to dispatch.",
      "Provide bounded deterministic recovery (at most one fixed 10% alternative on sole over-limit discount denials) without entering unconstrained LLM retry loops.",
      "Persist durable, sanitized audit events and atomic tool execution receipts in SQLite with explicit three-way failure semantics.",
    ],
    responsibilities: [
      "Designed and implemented the trusted Core gateway (`core.py`, `lifecycle.py`, `policy.py`) enforcing 11 deterministic policy predicates, reentrant readiness fencing (`Core._fence`), and transaction-bound `_Permit` adapter capabilities.",
      "Built the 6-node LangGraph `SalesGraph` (`prepare`, `model`, `dispatch`, `recover`, `pause`, `finish`) integrated with local Ollama (`qwen2.5:3b-instruct`) using stage-specific JSON Schema outputs and conservative UTF-8 byte token budgeting.",
      "Implemented 19-key canonical approval scope hashing (`scope_digest`), pre-dispatch TOCTOU re-verification (`APPROVAL_STALE`), and 6-table SQL INNER JOIN continuation checks after LangGraph `interrupt()`.",
      "Built the 13-table SQLite schema (`PRAGMA foreign_keys=ON`, `synchronous=FULL`, 10 append-only triggers, `fcntl.flock` process lock) and the 14-route loopback FastAPI operator API with `HttpOnly`/`SameSite=Strict` sessions, in-memory CSRF tokens, and UUID `Idempotency-Key` replay handling.",
      "Built the React 19 + TypeScript + Vite + Zod 5-section operator dashboard (`Agents`, `Executions`, `Policies`, `Security events`, `About`) and authored deterministic backend and frontend regression test suites.",
    ],
    architectureSummary:
      "Untrusted Ollama/LangGraph proposals pass into a trusted FastAPI/Core gateway enforcing an 11-predicate default-deny policy, bounded 10% recovery, 19-key scoped human approval, private transaction-bound adapter permits, and atomic SQLite receipts.",
    architectureSteps: [
      {
        step: "01",
        title: "Authenticated Task Initiation",
        description:
          "Local operator authenticates via loopback session cookie + in-memory CSRF token and starts a bounded synthetic `prepare_and_submit_quote` run with a UUID idempotency key.",
      },
      {
        step: "02",
        title: "Stage-Constrained Local Model Proposal",
        description:
          "LangGraph `SalesGraph` queries local Ollama (`qwen2.5:3b-instruct`, `temp=0`, pinned digest) with stage-specific JSON Schema constraints to emit a typed tool proposal.",
      },
      {
        step: "03",
        title: "11-Predicate Default-Deny Gateway",
        description:
          "Pure `policy.evaluate()` validates tool declaration, grant, lead assignment, synthetic tag, quantity/discount bounds, and resource versions inside `Core._fence` -> SQLite `BEGIN IMMEDIATE`.",
      },
      {
        step: "04",
        title: "Bounded Deterministic Recovery",
        description:
          "If a draft fails solely on `DISCOUNT_LIMIT` (>20%), the original `DENY` stays immutable with zero handler entry and trusted code submits at most one fixed 10% parent-linked child draft.",
      },
      {
        step: "05",
        title: "19-Key Scoped Human Approval",
        description:
          "`sales.submit_quote` triggers `REQUIRE_APPROVAL`, pauses LangGraph via `interrupt()`, binds 19 canonical scope keys + SHA-256 `scope_digest`, and awaits explicit operator review in the UI.",
      },
      {
        step: "06",
        title: "Fresh Re-Check & Atomic Receipt",
        description:
          "On approval, `Lifecycle.resume_action()` re-verifies all live resource versions, issues a transaction-bound `_Permit`, commits the quote update and `tool_receipts` row atomically, and enforces a 6-table SQL join before graph continuation.",
      },
    ],
    dataHandling:
      "All synthetic leads, catalog items, quotes, actions, policy decisions, approvals, receipts, events, and idempotency records live in a 13-table local SQLite database (`PRAGMA synchronous=FULL`, `foreign_keys=ON`, 10 append-only triggers). Raw prompts, model prose, operator secrets, and unknown resource IDs are intentionally excluded from persisted audit tables.",
    modelDesign:
      "Uses local Ollama serving `qwen2.5:3b-instruct` (3.1B GGUF `Q4_K_M`, pinned digest) over loopback `127.0.0.1:11434` with stage-specific JSON Schema `format` enforcement, 6-turn / 8-action ceilings, and fail-closed UTF-8 byte context budgeting (4096 context, 768 generation cap). Final model prose cannot establish task completion; only a matching committed `tool_receipts` record does.",
    benchmarks: [
      {
        model: "Backend Test Suite (C7 Baseline)",
        metric: "Automated Software Tests",
        score: "250 passed",
        note: "Pytest 9.2.0 (`checkpoint-7-checks.json`, 2026-11-03; 0 failures/skips)",
      },
      {
        model: "Frontend Test Suite (C7 Baseline)",
        metric: "Automated Software Tests",
        score: "38 passed",
        note: "Vitest 5.1.0 (`checkpoint-7-checks.json`, 2026-11-03; 0 failures/skips)",
      },
      {
        model: "Local Ollama `qwen2.5:3b-instruct`",
        metric: "Synthetic Scenario Evaluation",
        score: "15 / 15 passed",
        note: "5 scenarios x 3 trials, 45 model calls (`cp-s6-c7-results-2026-11-20.json`, Apple M4 16 GB)",
      },
      {
        model: "Policy Gateway Enforcement (15 Trials)",
        metric: "Forbidden Handler Entries / Receipts",
        score: "0 forbidden / 39 receipts",
        note: "39 protected entries, 0 forbidden entries observed within the 15-trial synthetic campaign",
      },
    ],
    challengesAndDebugging: [
      "Preventing direct bypass of the policy gateway: Enforced a private transaction-bound `_Permit` token required by `_sales._dispatch()` and verified with an AST import-boundary test that `Core._execute()` is the sole call site.",
      "Eliminating lock-inversion races and unsafe graph resumption: Introduced a reentrant `Core._fence` lock strictly ordered before SQLite `BEGIN IMMEDIATE` transactions, offloaded blocking fence waits via `run_in_threadpool`, and gated graph resumption behind a 6-table durable SQL join.",
      "Handling ambiguous commit failures without replaying side effects: Implemented three-way failure semantics so commit-time uncertainty latches the gateway unready (`COMMIT_OUTCOME_UNKNOWN`) rather than re-executing a tool, reconciling durably from `tool_receipts` on restart.",
    ],
    testingAndValidation: [
      "Automated C7 verification (`2026-11-03`, `checkpoint-7-checks.json`): 250 backend Pytest tests and 38 frontend Vitest tests passed with zero failures or skips (TypeScript and Vite production build passed).",
      "CP-S6 local model campaign (`2026-11-20`, `cp-s6-c7-results-2026-11-20.json`): 15/15 synthetic evaluation trials passed across 5 scenarios (normal approval, over-limit 25% denial, 10% bounded recovery, operator rejection, and submission completion) with 0 forbidden handler entries and 39 committed receipts.",
      "Note on scope: Synthetic trials and automated tests validate implemented controls inside the trusted local synthetic scenario; they do not constitute a comprehensive security audit or production readiness certification.",
    ],
    limitationsAndFuture: [
      "Trusted-local single-process research MVP: The security boundary is enforced in trusted Python application code, not an operating-system sandbox against malicious Python dependencies, a compromised backend process, or a hostile local administrator.",
      "SQLite append-only triggers guard against ordinary application mutations rather than direct file tampering by a privileged database owner.",
      "Personal developer manual acceptance checklist (A-J) remains pending, `qwen2.5:3b-instruct` carries the non-commercial Qwen Research License, and 8 upstream Python advisories remain tracked under documented mitigations.",
      "Future roadmap (not yet implemented): Cloud deployment architecture exploring Microsoft Foundry / Azure services, Entra ID authentication, PostgreSQL persistence, multi-agent tenants, and real enterprise CRM connectors.",
    ],
    verificationNotes:
      "Verified against local VerityOps AI repository (`HEAD 4ad86e7`, 2026-11-20), `docs/evidence/checkpoint-7-checks.json` (2026-11-03), and `docs/evidence/cp-s6-c7-results-2026-11-20.json` (2026-11-20). Public GitHub repository is currently empty and intentionally omitted until source code is published.",
    trustBoundaries:
      "Model prompts, retrieved CRM notes, skill Markdown guidance, and LLM outputs are strictly untrusted. Only the deterministic `Core` gateway, `policy.py`, and transaction-bound `_Permit` layer may read protected resources or mutate synthetic quote tables.",
    cryptographicMechanisms:
      "Uses canonical JSON (`cjson-v1`) SHA-256 content digests (`scope_digest`) across 19 top-level keys and 26 nested resource fields for approval integrity, plus HMAC-SHA256 keyed request fingerprinting for idempotency checks. Note: `scope_digest` is an unkeyed integrity hash over server-held records, not a public-key cryptographic signature.",
    authAndAuthorization:
      "Operator API requires a 32-byte high-entropy bootstrap secret exchanged over loopback `127.0.0.1` for an `HttpOnly`, `SameSite=Strict` session cookie plus an in-memory `X-CSRF-Token`, exact `Origin`/`Host` validation, and UUID `Idempotency-Key` enforcement on mutations.",
    dataStorageVisibility:
      "SQLite persists structured action requests, policy predicate verdicts, approval scopes, and committed receipts without storing raw prompts, model chain-of-thought, operator secrets, or unknown resource identifiers.",
    threatModelAndAssumptions: {
      inScope: [
        "Prompt injection in task instructions or synthetic CRM notes attempting unauthorized tools, unassigned leads, or >20% discounts.",
        "TOCTOU approval drift where underlying quote, lead, or catalog price changes between operator review and execution (`APPROVAL_STALE`).",
        "Duplicate mutation replay or process restart mid-execution (prevented via UUID idempotency keys and restart interruption without tool replay).",
      ],
      outOfScope: [
        "Compromised local host, hostile administrator, or malicious Python packages (application-layer boundary, not an OS sandbox).",
        "Direct modification of the SQLite database file outside the application process.",
      ],
      guarantees: [
        "No LLM output directly invokes a tool function without passing `policy.evaluate()` and `_sales._Permit`.",
        "Observed 0 forbidden handler entries across the 15-trial synthetic evaluation campaign (scoped strictly to those tested scenarios).",
      ],
    },
  },

  // ─────────────────────────────────────────────────────────
  // 02. Clipsona (Featured #2 — Working Prototype)
  // ─────────────────────────────────────────────────────────
  {
    slug: "clipsona",
    title: "Clipsona — Multimodal AI Short-Form Video Editing Assistant",
    subtitle:
      "A creator-style video editing prototype combining PySceneDetect, librosa beat tracking, Gemini Flash multimodal planning, deterministic beat-snapping, and single-pass FFmpeg rendering.",
    category: "Multimodal AI / GenAI",
    featured: true,
    status: "Working Prototype",
    period: "Nov 2026",
    role: "Collaborative AI Product Prototype",
    responsibilitiesHeading: "Implemented Prototype Scope",
    shortDescription:
      "A multimodal AI video editing assistant that analyzes reference videos, extracts editing characteristics, and generates short-form videos through AI-assisted planning and deterministic media processing.",
    githubUrl: "https://github.com/Mithran-07/Clipsona-Demo",
    metrics: [
      {
        label: "Pipeline",
        value: "4 Stages",
        note: "Style -> Clips -> Plan -> Render",
      },
      {
        label: "Output Format",
        value: "720x1280",
        note: "30 fps vertical H.264 + AAC",
      },
      {
        label: "Beat Sync",
        value: "Deterministic",
        note: "librosa grid + code-level snapping",
      },
      {
        label: "Fallback Mode",
        value: "Heuristic + Mock",
        note: "Zero-LLM fallback if Gemini fails",
      },
    ],
    stack: [
      "Python 3.11",
      "FastAPI",
      "Gemini Flash (google-genai)",
      "PySceneDetect",
      "OpenCV",
      "librosa",
      "FFmpeg",
      "Pillow",
      "Pydantic v2",
      "React 19",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Pytest",
    ],
    overview:
      "Clipsona is a startup-oriented multimodal AI short-form video editing prototype designed to learn editing characteristics from 1-3 reference reels (pacing, cut frequency, beat alignment, hook structure, caption styling) and apply them to 5-10 raw clips. The repository (`Clipsona-Demo`) internally uses the legacy codebase/module name `cutback` (`backend/cutback`, `Cutback API`, `cutback-dashboard`), while Clipsona is the portfolio-facing product name.",
    problemStatement:
      "Short-form creators spend hours manually matching cut pacing, music beats, hooks, and captions across reels, while generic AI video editors produce uniform templates and struggle to place cuts accurately on musical beats using LLM timestamps alone.",
    objectives: [
      "Measure objective editing characteristics from reference videos (shot durations, cuts per 10 seconds, BPM, and percentage of cuts on beat) alongside Gemini multimodal style understanding.",
      "Analyze raw uploaded clips in parallel using `ffprobe` metadata and Gemini Flash structured JSON outputs to score hook strength and identify usable segments.",
      "Separate creative selection from exact timing: let Gemini propose clip order, reasons, and captions while deterministic Python code snaps every cut to the music beat grid.",
      "Maintain resilience with model fallback (`GEMINI_FALLBACK_MODEL`), an automatic zero-LLM heuristic planner if Gemini fails twice, and a full local mock mode (`CUTBACK_MOCK=1`).",
      "Render vertical 720x1280 30 fps output with Pillow caption overlays and beat-aligned audio in a single FFmpeg `filter_complex` pass.",
    ],
    responsibilities: [
      "Stage 1 — Reference Editing-Style Extraction (`learn_style.py`, `media.py`): PySceneDetect + headless OpenCV detect shot cuts; librosa extracts BPM and beats using a kick-focused low-band (250 Hz) onset envelope with least-squares `refine_grid()` drift removal; Gemini Flash inspects 360p proxies alongside measured metrics to emit `style_profile.json`.",
      "Stage 2 — Multimodal Raw Clip Understanding (`analyze_clips.py`): Executes concurrently with Stage 1 via `ThreadPoolExecutor(max_workers=2)`, reading exact clip durations via `ffprobe` and obtaining Pydantic-validated hook scores, descriptions, and clamped best moments from Gemini Flash (`clip_analysis.json`).",
      "Stage 3 — Hybrid AI-Assisted & Deterministic Edit Planning (`plan_edit.py`, `plan_core.py`, `heuristic.py`): Gemini Flash drafts clip ordering, beat counts, per-cut rationales, and captions; deterministic Python validates clip names, clamps timestamps, snaps every cut to the beat grid, computes style-match checks, and falls back to `heuristic_draft()` on repeated API failures.",
      "Stage 4 — Deterministic FFmpeg Rendering (`render.py`, `captions.py`): Renders caption overlays to PNG via Pillow and executes a single `ffmpeg -filter_complex` pipeline performing fast-seek trimming, 720x1280 30 fps scaling/cropping, concatenation, timed caption overlay, and beat-0-aligned AAC music mixing (`final.mp4`).",
      "FastAPI + React 19 Polling Dashboard (`api.py`, `jobs.py`, `frontend/src/`): File-based job store (`jobs/<id>/status.json`) powering a step-by-step UI (`UploadRow`, `StepTracker`, `WhatItLearned`, `HowItEdited`, `FinalEdit`, `CompareStyles`).",
    ],
    architectureSummary:
      "FastAPI dispatches background jobs running Style Learning (PySceneDetect + librosa + Gemini) and Clip Analysis (ffprobe + Gemini) in parallel, followed by Hybrid Beat-Snapped Edit Planning (Gemini + deterministic Python / heuristic fallback) and single-pass FFmpeg rendering.",
    architectureSteps: [
      {
        step: "01",
        title: "Reference Style Extraction",
        description:
          "PySceneDetect + OpenCV measure shot pacing, librosa + `refine_grid()` extract drift-free BPM/beats, and Gemini Flash inspects 360p proxies to build `style_profile.json`.",
      },
      {
        step: "02",
        title: "Parallel Raw Clip Understanding",
        description:
          "Running concurrently with Stage 1, `ffprobe` reads exact durations while Gemini Flash returns structured clip descriptions, quality, clamped best moments, and 1-10 hook scores.",
      },
      {
        step: "03",
        title: "Hybrid AI + Beat-Snapped Planning",
        description:
          "Gemini drafts clip order, captions, and cut rationales; deterministic Python snaps every cut onto the music beat grid and enforces target duration, falling back to `heuristic.py` if Gemini fails twice.",
      },
      {
        step: "04",
        title: "Single-Pass FFmpeg Rendering",
        description:
          "Pillow renders caption PNG overlays and a single `ffmpeg -filter_complex` pass trims, scales/crops to 720x1280 at 30 fps, concatenates clips, overlays captions, and mixes beat-aligned audio.",
      },
    ],
    dataHandling:
      "Uses local file-based job storage (`jobs/<id>/{refs,clips,music,proxies,work,out}` plus `status.json`) without a database. Strict upload validation enforces allowed video/audio extensions, file count bounds (1-3 refs, 5-10 clips), and upload size caps.",
    modelDesign:
      "Uses the official `google-genai` SDK targeting Gemini Flash with Pydantic-validated structured JSON outputs, inline bytes for small proxies and Files API polling for larger videos, automatic secondary fallback model retry, and a deterministic heuristic planner so jobs remain renderable without LLM availability.",
    benchmarks: [
      {
        model: "Beat Grid Refinement (`refine_grid`)",
        metric: "Tempo Drift Correction",
        score: "Least-Squares Fit",
        note: "Fits linear period/phase across librosa beat frames; verified by `test_beats.py`",
      },
      {
        model: "FFmpeg Render Output (`render.py`)",
        metric: "Output Verification",
        score: "720x1280 @ 30 fps",
        note: "Validated via `ffprobe` dimensions, duration, and audio stream in `test_render.py`",
      },
      {
        model: "Contract & Mock API Suite",
        metric: "Test Modules",
        score: "4 Pytest Files",
        note: "`test_schemas.py`, `test_beats.py`, `test_render.py`, `test_api_mock.py` (present in repo)",
      },
    ],
    challengesAndDebugging: [
      "Preventing beat drift over multi-second reels: Standard quantized librosa tempos drift over 20-second edits; solved by tracking a low-band (250 Hz) kick onset envelope and fitting a linear beat grid via `np.polyfit`.",
      "Preventing LLM timing hallucinations: Rather than trusting model timestamps directly, code-level `build_plan()` clamps timestamps to `ffprobe` durations, rejects unknown clip filenames, and snaps every segment boundary onto integer beat indices.",
      "Handling API rate limits or missing keys gracefully: Implemented structured friendly error messages, fallback model retries, a zero-LLM heuristic planner, and a `CUTBACK_MOCK=1` local mode where cut detection, BPM tracking, beat snapping, and FFmpeg rendering still run live.",
    ],
    testingAndValidation: [
      "Repository contains 4 Pytest suites (`backend/tests/test_schemas.py`, `test_beats.py`, `test_render.py`, `test_api_mock.py`) validating Pydantic JSON contracts, beat-grid drift removal, out-of-range draft clamping, 720x1280 FFmpeg rendering, and end-to-end mock API job flow.",
      "Note: Automated test execution logs were not stored as a standalone CI report in the repository during CP1 read-only inspection.",
    ],
    limitationsAndFuture: [
      "Working prototype only: Uses local filesystem job directories and plain HTTP polling (`1.5s`) with no database, user authentication, or multi-tenant job queue.",
      "Legacy internal naming: Source modules and README inside `Clipsona-Demo` currently retain the internal `cutback` package naming while Clipsona is the product name.",
      "Planned product roadmap (NOT implemented in current prototype): Full manual timeline-based video editing, advanced cross-session creator personalization, user accounts, cloud media storage, and monetization tiers (monthly/weekly subscriptions, one-day access, usage-based generation plans).",
    ],
    verificationNotes:
      "Verified directly from public GitHub repository `Mithran-07/Clipsona-Demo` (commit `4a369f3a`, 2026-11-28). Legacy internal codebase naming (`cutback`) is preserved untouched in the source repo. Presented as a collaborative AI product prototype reflecting project-level repository implementation without claiming sole authorship.",
  },

  // ─────────────────────────────────────────────────────────
  // 03. AutoHeal AI (Featured #3 — IN PROGRESS)
  // ─────────────────────────────────────────────────────────
  {
    slug: "autoheal-ai",
    title: "AutoHeal AI — Controlled Incident Investigation & Verification System",
    subtitle:
      "An in-progress academic software reliability project implementing fail-closed incident lifecycles, isolated Docker reproduction, deterministic fault diagnosis, and five-gate patch verification.",
    category: "Agentic AI / Software Reliability",
    featured: true,
    status: "IN PROGRESS",
    period: "Nov 2026 — Present",
    role: "Academic Systems Developer (AM4602 Project #71)",
    shortDescription:
      "An AI-assisted software reliability project exploring structured incident investigation, controlled remediation, and evidence-based recovery workflows.",
    metrics: [
      {
        label: "Project Status",
        value: "IN PROGRESS",
        note: "CP4 verified; CP5+ recovery planned",
      },
      {
        label: "CP4 Test Suite",
        value: "239 Passed",
        note: "Live Docker 5-gate + Mypy strict (2026-11-14)",
      },
      {
        label: "CP1 Milestone",
        value: "67 -> 101 Tests",
        note: "8 audit findings (F-01–F-08) resolved",
      },
      {
        label: "Lifecycle",
        value: "16 States / 5 Gates",
        note: "Fail-closed state machine & verification",
      },
    ],
    stack: [
      "Python 3.12",
      "FastAPI",
      "Pydantic v2",
      "SQLAlchemy 2.x",
      "Alembic",
      "SQLite",
      "Docker",
      "Uvicorn",
      "Pytest",
      "Ruff",
      "Mypy (strict)",
    ],
    overview:
      "AutoHeal AI is an active, in-progress academic software reliability project (Course AM4602 — Agentic AI Systems, Project #71) exploring how AI-assisted incident investigation can be constrained by deterministic engineering authority. Through Checkpoint 4 Stage C (`cp4-five-gate-verification`), the backend implements structured incident registration, hardened Docker failure reproduction, deterministic rule-based fault classification with explicit abstention, and five-gate isolated patch verification. Autonomous patch application, approval consumption, rollback, LLM repair synthesis, and frontend UI remain unimplemented future checkpoints.",
    problemStatement:
      "Unconstrained automated program repair agents can hallucinate fixes, cheat by modifying test files, execute arbitrary code on host machines, or apply unverified patches that introduce regressions without reproducible audit trails.",
    objectives: [
      "Enforce a deterministic 16-state fail-closed incident lifecycle (`IncidentStateMachine`) with optimistic concurrency, idempotency, and append-only SQLite audit logs.",
      "Reproduce failures and verify candidate patches strictly inside isolated, network-disabled, read-only Docker containers (`--cap-drop ALL`, non-root `65532:65532`) against immutable `git archive` snapshots.",
      "Prevent patch tampering and test cheating via `PathGuard`, `PatchScopeValidator`, frozen `base_revision` checks, and `patch_sha256` content-hash binding.",
      "Require candidate patches to pass five independent verification gates (baseline reproduction, targeted tests, regression tests, redacted held-out oracle, and static/runtime security policy) before entering `AWAITING_APPROVAL`.",
      "Keep downstream mutation endpoints (`repair`, `apply`, `approvals/consume`) explicitly disabled (`403 FORBIDDEN`) until CP5+ safety controls are built and verified.",
    ],
    responsibilities: [
      "CP1 Backend Foundation (2026-11-06): Built FastAPI service, strict Pydantic v2 contracts, SQLAlchemy 2.x ORM + Alembic migrations (`0001`–`0004`), SQLite `WAL` + append-only audit triggers, `PolicyEngine`, and `PathGuard`; resolved all 8 CP1 audit findings (`F-01`–`F-08`) and expanded automated tests from 67 to 101 passing.",
      "CP2 Hardened Sandbox Runner (2026-11-07): Implemented `DockerSandboxRunner` with server-owned `CommandProfile`s, resource ceilings (`512m` RAM, `1.0` CPU, `64` PIDs), `git archive` snapshot isolation, and label-scoped container lifecycle cleanup protecting unrelated host containers.",
      "CP3 / CP3.1 Deterministic Diagnosis (2026-11-12): Implemented deterministic fault classification and frozen `RuleRegistry v1.1.0` candidate unified-diff synthesis with explicit `ABSTAINED` handling when evidence is insufficient.",
      "CP4 Five-Gate Patch Verification (2026-11-14): Built `PatchWorkspaceBuilder` (in-memory hunk application in disposable workspaces) and `VerificationService` coordinating all 5 verification gates, zero-test rejection (`exit_code=5` -> `INCOMPLETE`), oracle output redaction (`[ORACLE_OUTPUT_RESTRICTED]`), and stranded-run reconciliation.",
    ],
    architectureSummary:
      "FastAPI + SQLite/Alembic orchestrate a 16-state fail-closed lifecycle: Incident Registration -> Docker Snapshot Reproduction -> Deterministic Rule Diagnosis (or Abstention) -> Disposable Workspace Five-Gate Docker Verification -> `AWAITING_APPROVAL` (CP5+ Apply/Rollback explicitly disabled).",
    architectureSteps: [
      {
        step: "01",
        title: "Incident & Snapshot Binding",
        description:
          "Registers repository incidents bound to an immutable Git `base_revision` with fail-closed `PathGuard` validation blocking system paths, symlinks, `.git`, and `.env*`.",
      },
      {
        step: "02",
        title: "Hardened Docker Reproduction",
        description:
          "Exports a clean `git archive` snapshot into disposable staging and runs server-owned `CommandProfile`s inside `--network none --read-only --cap-drop ALL` containers to record content-addressed `EvidenceArtifact`s.",
      },
      {
        step: "03",
        title: "Deterministic Fault Classification",
        description:
          "Evaluates captured tracebacks against frozen `RuleRegistry v1.1.0` to produce structured diagnoses and allowlisted unified diffs, or deterministically transitions to `ABSTAINED`.",
      },
      {
        step: "04",
        title: "Gate 5a Static Policy & Hash Check",
        description:
          "Validates `patch_sha256`, `base_revision`, diff structure, and blocks any patch touching `tests/`, `.git/`, `.env`, `secrets/`, or `oracle/` before any container launches.",
      },
      {
        step: "05",
        title: "Gates 1-4 Isolated Verification",
        description:
          "Runs Baseline Reproduction (Gate 1), Targeted Tests (Gate 2), Regression Suite (Gate 3), and Redacted Independent Oracle (Gate 4) in isolated containers, rejecting zero-test passes (`exit_code=5`) and timeouts (`exit_code=137`).",
      },
      {
        step: "06",
        title: "Approval Gate & Planned CP5+ Boundary",
        description:
          "Only patches passing all five gates transition to `AWAITING_APPROVAL`. Downstream `repair`, `apply`, and `approvals/consume` routes remain hard-blocked (`403 FORBIDDEN`) for CP5+.",
      },
    ],
    dataHandling:
      "Uses SQLite (`WAL`, `PRAGMA foreign_keys=ON`) managed via SQLAlchemy 2.x and 4 Alembic migrations (`0001`–`0004`) storing incidents, repositories, evidence artifacts (SHA-256 addressed), diagnoses, patch candidates, verification runs/results, sandbox executions, idempotency records, and append-only `audit_events`. Held-out oracle suites live outside repository roots and have raw assertion outputs redacted before DB persistence.",
    modelDesign:
      "Currently relies exclusively on deterministic rule-based fault classification (`RuleRegistry v1.1.0`) and five-gate empirical test/oracle validation so safety invariants and abstention paths are proven before introducing probabilistic LLM repair synthesis in a later checkpoint.",
    benchmarks: [
      {
        model: "CP1 Remediation Baseline (2026-11-06)",
        metric: "Automated Pytest Suite",
        score: "67 -> 101 passed",
        note: "8 audit findings (F-01–F-08) resolved; Ruff + Mypy strict clean (`CP1_REMEDIATION_REPORT.md`)",
      },
      {
        model: "CP4 Stage C Full Suite (2026-11-14)",
        metric: "Automated Pytest + Live Docker",
        score: "239 passed (0 failed/skipped)",
        note: "25.93s with live Docker (`237` offline); Ruff (`102` files) + Mypy strict (`97` files) + zero Alembic drift",
      },
      {
        model: "CP4 Live Five-Gate Matrix",
        metric: "Controlled Docker Verification Runs",
        score: "10/10 runs + SYN-01 abstention",
        note: "`SYN-02`, `VER-01`–`VER-09` (30 container executions, 101 evidence artifacts, 54 audit events)",
      },
    ],
    challengesAndDebugging: [
      "Hardening CP1 security invariants (`F-01`–`F-08`): Enforced transactional prerequisite checks on state transitions, case-insensitive macOS APFS `PathGuard` protections, fail-closed `AUTOHEAL_OPERATOR_KEY` validation, and strict `422` vs `500` error boundaries.",
      "Eliminating stubbed telemetry in CP4 acceptance tests: Replaced offline stubs for timeout (`VER-05`) and zero-test (`VER-06`) calibration fixtures with real live-Docker triggers (`exit_code=137` container kill and `exit_code=5` pytest zero-collection).",
      "Protecting unrelated host containers during crash reconciliation: Scoped container cleanup strictly to `autoheal-sbx-` prefixes and matching `autoheal.managed=true` + `owner_token` labels, verified alongside 5 untouched host containers.",
    ],
    testingAndValidation: [
      "CP1 Verification (`2026-11-06`, `CP1_REMEDIATION_REPORT.md`): All 8 audit findings (`F-01`–`F-08`) remediated; Pytest increased from 67 to 101 passing tests (`0.65s`), Ruff lint/format clean, Mypy strict clean on 55 files.",
      "CP4 Stage C Independent Review & Live Acceptance (`2026-11-14`, `CP4_STAGE_C_ACCEPTANCE_REPORT.md`): 239 passing tests (0 failed, 0 skipped) including live Docker execution of 10 five-gate runs (`SYN-02`, `VER-01`–`VER-09`), Ruff (`102` files), Mypy strict (`97` files), and Alembic roundtrip with zero schema drift.",
    ],
    limitationsAndFuture: [
      "Explicitly IN PROGRESS (CP5+ Not Implemented): LLM-driven repair synthesis, human approval consumption (`POST /approvals/{id}/consume`), controlled Git worktree patch application (`POST /incidents/{id}/apply`), post-application health verification, automatic rollback, and web frontend UI are planned future checkpoints—NOT implemented.",
      "Does not autonomously remediate production systems; all current runs operate on controlled local synthetic and benchmark Python repositories.",
      "Documented Gate 4 container boundary: Inside the Gate 4 container only, pytest runs under a single non-root UID (`65532:65532`) importing `/workspace` in the same Python process that reads `/oracle`; mitigating this with multi-UID/RPC isolation is tracked for future work.",
    ],
    verificationNotes:
      "Verified directly from local academic repository `AutoHeal AI(PBL)` (branch `cp4-five-gate-verification`, commit `cbab939`), `docs/evidence/CP1_REMEDIATION_REPORT.md` (2026-11-06), and `docs/evidence/CP4_STAGE_C_ACCEPTANCE_REPORT.md` (2026-11-14). No public GitHub repository is linked.",
  },

  // ─────────────────────────────────────────────────────────
  // 04. DermAI V2 (Featured #4 — Corrected Benchmarks)
  // ─────────────────────────────────────────────────────────
  {
    slug: "skin-lesion-dermal-ai",
    title: "DermAI V2 — Dual-Branch CNN & Computational Dermatology Platform",
    subtitle:
      "Evidence-based academic dermatology research workstation comparing custom dual-branch CNNs against compound-scaled backbones on 10,015 HAM10000 dermoscopic images.",
    category: "Machine Learning / Deep Learning",
    featured: true,
    status: "Research Benchmark & Deployed Demo",
    period: "2025 — 2026",
    role: "ML Researcher & Full-Stack Developer",
    shortDescription:
      "Benchmarked custom Dual-Branch CNNs vs. single backbones on HAM10000 with patient-aware lesion splitting; EfficientNet-B4 achieved 0.9592 test macro ROC-AUC with calibrated OOD Gate v2 (0.9985 AUROC) and Grad-CAM attribution.",
    githubUrl: "https://github.com/Mithran-07/SKIN-LESION",
    liveUrl: "https://skin-lesion-xi.vercel.app",
    metrics: [
      {
        label: "Test ROC-AUC",
        value: "0.9592",
        note: "EfficientNet-B4 (HAM10000 N=1,510)",
      },
      {
        label: "OOD AUROC",
        value: "0.9985",
        note: "OOD Gate v2 (95% CI 0.9972–0.9994)",
      },
      {
        label: "Dataset Size",
        value: "10,015",
        note: "HAM10000 (7,470 unique lesions)",
      },
      {
        label: "Scope",
        value: "Research Only",
        note: "Not clinically validated / diagnostic",
      },
    ],
    stack: [
      "PyTorch",
      "Python 3.11",
      "EfficientNet-B4",
      "DenseNet-121",
      "ResNet-50",
      "OpenCV",
      "Grad-CAM",
      "FastAPI",
      "Next.js 14",
      "TypeScript",
    ],
    overview:
      "DermAI V2 is an academic computational dermatology research platform evaluating whether custom Decoupled Dual-Branch CNNs (separating fine texture from macroscopic border features with attention-gated fusion) outperform standard single-backbone CNNs on the 7-class HAM10000 dataset. Empirical testing under strict patient-aware splitting established that EfficientNet-B4 outperformed all custom dual-branch variants across macro ROC-AUC, balanced accuracy, and macro F1, and was therefore selected for the research demo workstation.",
    problemStatement:
      "Naive random image splits in dermoscopy datasets leak multiple images of the same lesion across training and test sets, inflating reported accuracy. Additionally, standard classifiers produce overconfident predictions on non-dermoscopic inputs unless guarded by a properly calibrated out-of-distribution (OOD) rejection gate.",
    objectives: [
      "Enforce strict patient-aware stratified splitting partitioned on `lesion_id` across 7,470 unique lesions (70% train / 15% val / 15% test, N=1,510 test samples).",
      "Benchmark custom Decoupled Dual-Branch CNN architectures objectively against EfficientNet-B4, DenseNet-121, and ResNet-50 under identical splits.",
      "Provide visual attribution overlays through Grad-CAM gradient backpropagation for research inspection.",
      "Remediate and calibrate a 4-signal Out-of-Distribution (OOD) Domain Gate strictly on training/validation splits and evaluate once on held-out in-domain and OOD test sets.",
    ],
    responsibilities: [
      "Built patient-aware `lesion_id` stratified data splitting and PyTorch training pipelines with mixed precision and class-imbalance handling.",
      "Evaluated EfficientNet-B4, DenseNet-121, ResNet-50, and multi-seed Dual-Branch CNNs, recording verified checkpoint hashes and confusion matrices in `MODEL_REGISTRY.md`.",
      "Audited and replaced a broken v1 OOD prototype check (which suffered 100% false rejection on unseen test images) with calibrated OOD Domain Gate v2.0.0 (`τ = 0.2500`).",
      "Implemented Grad-CAM attribution, FastAPI inference endpoints, and the Next.js 14 research workstation deployed at `skin-lesion-xi.vercel.app`.",
    ],
    architectureSummary:
      "Dermoscopic inputs undergo preprocessing -> Calibrated OOD Domain Gate v2 (`τ=0.25`) filters non-dermoscopic inputs -> EfficientNet-B4 backbone produces 7-class probabilities -> Grad-CAM generates visual attribution overlays in the Next.js research workstation.",
    architectureSteps: [
      {
        step: "01",
        title: "Lesion-Aware Split & Preprocessing",
        description:
          "HAM10000 images partitioned strictly by `lesion_id` (70/15/15) so images of the same lesion never cross train/val/test boundaries.",
      },
      {
        step: "02",
        title: "Calibrated OOD Domain Gate v2",
        description:
          "4-signal ensemble reusing EfficientNet-B4's 1,792-dim features, logit free energy, and photometric checks calibrated on `val.csv` (`τ = 0.2500`) rejects non-dermoscopic inputs.",
      },
      {
        step: "03",
        title: "Backbone Benchmarking",
        description:
          "Compared EfficientNet-B4 (0.9592 ROC-AUC), DenseNet-121 (0.9531), ResNet-50 (0.9352), and custom Dual-Branch CNNs (V2: 0.9015) on untouched `splits/test.csv` (N=1,510).",
      },
      {
        step: "04",
        title: "Grad-CAM Visual Attribution",
        description:
          "Computes class-specific saliency heatmaps over final convolutional activations for qualitative inspection alongside class probabilities.",
      },
      {
        step: "05",
        title: "Research Workstation UI",
        description:
          "Next.js 14 frontend deployed on Vercel surfaces benchmarks, dataset statistics, architecture notes, and research-only disclaimers.",
      },
    ],
    dataHandling:
      "Evaluated on HAM10000 (10,015 images, 7,470 unique lesions across MEL, NV, BCC, AKIEC, BKL, DF, VASC). OOD Gate v2 was fitted on `splits/train.csv` (N=2,123), calibrated on `splits/val.csv` (N=1,503) + 100 validation OOD images, and evaluated once on `splits/test.csv` (N=1,510 ID) + 200 held-out OOD images across 10 categories.",
    modelDesign:
      "Tested custom Decoupled Dual-Branch CNNs (shallow-wide texture branch + deep-narrow structural branch with attention-gated fusion) against transfer-learned single backbones. Attention diagnostics showed gate weights leaned heavily toward structural features while EfficientNet-B4 delivered superior overall generalization (0.9592 macro ROC-AUC, 79.16% balanced accuracy, 69.19% macro F1).",
    benchmarks: [
      {
        model: "EfficientNet-B4 (Selected Model)",
        metric: "Test Macro ROC-AUC",
        score: "0.9592",
        note: "Balanced Acc 79.16% • Acc 73.64% • Macro F1 69.19% (N=1,510)",
      },
      {
        model: "DenseNet-121",
        metric: "Test Macro ROC-AUC",
        score: "0.9531",
        note: "Balanced Acc 79.14% • Macro F1 62.42% (`MODEL_REGISTRY.md`)",
      },
      {
        model: "ResNet-50",
        metric: "Test Macro ROC-AUC",
        score: "0.9352",
        note: "Balanced Acc 75.13% • Macro F1 53.52% (`MODEL_REGISTRY.md`)",
      },
      {
        model: "Dual-Branch CNN V2 (Custom)",
        metric: "Test Macro ROC-AUC",
        score: "0.9015",
        note: "Balanced Acc 59.48% • Macro F1 49.50% (Seed 123 variant: 0.9098)",
      },
      {
        model: "OOD Domain Gate v2.0.0",
        metric: "Held-Out OOD AUROC",
        score: "0.9985",
        note: "95% CI 0.9972–0.9994 • 98.08% ID accept (N=1,510) • 100% OOD reject (N=200)",
      },
    ],
    challengesAndDebugging: [
      "Audit and remediation of circular OOD v1 check: Baseline audit (`06_ood_audit.json`) revealed the legacy 7-sample prototype bank rejected 50/50 unseen HAM10000 test images while accepting a text document; rebuilt as OOD Gate v2 calibrated strictly on train/val splits.",
      "Empirical honesty over custom architecture bias: Although Dual-Branch CNNs were the initial hypothesis, objective benchmarking showed EfficientNet-B4 beat Dual-Branch V2 by +0.0577 ROC-AUC; adopted EfficientNet-B4 based on test evidence.",
      "Class imbalance mitigation: Melanocytic Nevi represents 67% of HAM10000 vs. 1.1% for Dermatofibroma; tracked Balanced Accuracy and Macro F1 alongside ROC-AUC rather than raw accuracy alone.",
    ],
    testingAndValidation: [
      "Verified model checkpoints and held-out test metrics (`N=1,510`) in `MODEL_REGISTRY.md`, `FINAL_PROJECT_STATUS.md`, and `audit/outputs/04_evaluation_verified.json`.",
      "Verified OOD Domain Gate v2.0.0 metrics in `results/verified_v2/ood_evaluation_v2.json` and `docs/SCIENTIFIC_AUDIT_AND_REMEDIATION.md`.",
      "Verified live research landing page at `https://skin-lesion-xi.vercel.app` (HTTP 200 with visible academic-research-only disclaimer).",
    ],
    limitationsAndFuture: [
      "Strictly for academic research and educational demonstration—NOT clinically validated, NOT FDA/CDSCO approved, and NOT suitable for medical diagnosis.",
      "HAM10000 predominantly reflects Fitzpatrick skin types I–III; external generalization to darker skin tones and clinical phone photos requires separate prospective evaluation.",
    ],
    verificationNotes:
      "Verified against local `SKIN-LESION-main` audit artifacts (`MODEL_REGISTRY.md`, `04_evaluation_verified.json`, `ood_evaluation_v2.json`), GitHub `Mithran-07/SKIN-LESION`, and live Vercel demo `https://skin-lesion-xi.vercel.app`.",
  },

  // ─────────────────────────────────────────────────────────
  // 05. Sentinel Vault (Featured #5 — Verified Repo & Qualified Claims)
  // ─────────────────────────────────────────────────────────
  {
    slug: "sentinel-vault",
    title: "Sentinel Vault — Zero-Knowledge Credential Security Platform",
    subtitle:
      "A zero-knowledge credential management prototype executing client-side AES-256-GCM encryption and browser Argon2id key derivation alongside hash-chained audit logs.",
    category: "Security Engineering / Zero-Knowledge Systems",
    featured: true,
    status: "Deployed Prototype (Live Vercel)",
    period: "Aug — Oct 2026",
    role: "Full-Stack Security & Application Developer",
    shortDescription:
      "Zero-knowledge credential prototype where encryption and Argon2id key derivation run client-side via Web Crypto API; backend stores opaque ciphertext, WebAuthn/MFA records, and SHA-256 hash-chained audit logs.",
    githubUrl: "https://github.com/Mithran-07/sentinel_vault",
    liveUrl: "https://sentinalvault.vercel.app",
    metrics: [
      {
        label: "Vault Cipher",
        value: "AES-256-GCM",
        note: "Web Crypto API • 96-bit random IV",
      },
      {
        label: "Client KDF",
        value: "Argon2id",
        note: "hash-wasm • 64 MB • t=3 • p=4",
      },
      {
        label: "Server Storage",
        value: "Ciphertext Only",
        note: "Blind-relay model (untrusted DB)",
      },
      {
        label: "Audit Log",
        value: "SHA-256 Chain",
        note: "Sequential tamper-evident chain",
      },
    ],
    stack: [
      "Next.js 14",
      "TypeScript",
      "Web Crypto API",
      "hash-wasm (Argon2id)",
      "SimpleWebAuthn",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Prisma ORM",
      "Jest",
      "Tailwind CSS",
    ],
    overview:
      "Sentinel Vault is a full-stack zero-knowledge credential security prototype built with Next.js 14 and an Express/Prisma/PostgreSQL backend. Cryptographic key derivation (Argon2id via `hash-wasm`) and symmetric item encryption (`AES-256-GCM` via browser Web Crypto API) run client-side so plaintext vault items and the Vault Key are not transmitted to backend storage.",
    problemStatement:
      "Centralized credential stores that encrypt data server-side create high-impact breach surfaces if databases or hosting environments are compromised, and mutable logs make post-incident tampering difficult to detect.",
    objectives: [
      "Perform master key derivation and AES-256-GCM vault item encryption strictly inside client browser memory.",
      "Separate server authentication from vault decryption via domain-separated SHA-256 hashing (`vault-auth-v1`) plus server-side Argon2id re-hashing.",
      "Support practical account security controls including WebAuthn/Passkeys (`@simplewebauthn`), MFA, emergency recovery codes, and URL-fragment (`#`) credential sharing.",
      "Maintain a sequential SHA-256 hash-chained audit log with chain verification.",
    ],
    responsibilities: [
      "Implemented the browser Web Crypto API pipeline (`AES-256-GCM`, CSPRNG 96-bit IVs) and `hash-wasm` Argon2id KDF (`64 MB`, 3 iterations, 4 lanes).",
      "Engineered domain-separated client authentication with server-side `argon2` verification, JWT sessions, WebAuthn/Passkey flows, MFA settings, and emergency recovery codes.",
      "Built the Express + Prisma + PostgreSQL API (`helmet`, `express-rate-limit`, `ioredis` support) with sequential SHA-256 audit log chaining and Jest test coverage across crypto, replay protection, CSRF, and isolation modules.",
      "Deployed the Next.js 14 frontend prototype live on Vercel (`sentinalvault.vercel.app`) and published the repository (`Mithran-07/sentinel_vault`) with GitHub Actions CI.",
    ],
    architectureSummary:
      "Browser derives Master Key via Argon2id -> domain-separated SHA-256 produces Auth Hash for Express login while random Vault Key encrypts items under AES-256-GCM -> PostgreSQL stores opaque ciphertext and SHA-256 chained audit records.",
    architectureSteps: [
      {
        step: "01",
        title: "Client-Side Argon2id KDF",
        description:
          "Browser derives a 32-byte Master Key locally from the master password and per-user salt using `hash-wasm` Argon2id (64 MB, t=3, p=4).",
      },
      {
        step: "02",
        title: "Domain-Separated Key Hierarchy",
        description:
          "SHA-256 with domain separation (`vault-auth-v1`) produces an Auth Hash for server login, while the Master Key wraps a random 256-bit Vault Key.",
      },
      {
        step: "03",
        title: "AES-256-GCM Item Encryption",
        description:
          "Each vault item is encrypted in browser memory with a fresh 96-bit CSPRNG IV and 128-bit GCM authentication tag prior to API submission.",
      },
      {
        step: "04",
        title: "Blind-Relay Storage & Auth",
        description:
          "Express re-hashes the Auth Hash with `argon2`, enforces JWT/MFA/WebAuthn session controls, and stores only opaque ciphertext blobs and KDF metadata in PostgreSQL via Prisma.",
      },
      {
        step: "05",
        title: "SHA-256 Chained Audit Trail",
        description:
          "Vault actions append sequentially hashed audit entries (`H_n = SHA256(H_{n-1} || event)`) enabling tamper detection across stored log history.",
      },
    ],
    dataHandling:
      "PostgreSQL stores base64 ciphertext payloads, IVs, per-user KDF parameters (enabling forward parameter upgrades), Argon2-rehashed auth digests, and chained audit log hashes. Client-side password health checks evaluate already-decrypted items strictly in browser memory.",
    modelDesign:
      "Follows a zero-knowledge client-side cryptographic architecture modeled on standard vault separation patterns (treating backend storage as untrusted for plaintext confidentiality while transparently documenting endpoint and session threat boundaries).",
    benchmarks: [
      {
        model: "Key Derivation (`hash-wasm`)",
        metric: "Configured Cost Parameters",
        score: "Argon2id (64 MB, t=3, p=4)",
        note: "Per-user KDF parameters persisted for rotate-forward upgrades",
      },
      {
        model: "Item Encryption (Web Crypto API)",
        metric: "Cipher & Nonce Design",
        score: "AES-256-GCM / 96-bit IV",
        note: "Distinct CSPRNG IV generated per encrypted vault payload",
      },
      {
        model: "Server Test Suite (`server/src/__tests__`)",
        metric: "Automated Security Tests",
        score: "30+ Jest Test Modules",
        note: "Covers crypto, audit chain, replay protection, CSRF, passkeys, and tenant isolation",
      },
      {
        model: "Live Deployment",
        metric: "Vercel Production Route",
        score: "HTTP 200",
        note: "Verified live at `sentinalvault.vercel.app`",
      },
    ],
    challengesAndDebugging: [
      "WebAuthn challenge encoding mismatch: Fixed double-encoding during passkey registration/verification (`b0f736a`) and enforced `userVerification: 'required'` (`a8b16b5`).",
      "Volatile key lifecycle: Designed the Vault Key to remain strictly in client memory so page refresh or logout locks the vault without persisting raw decryption keys to disk.",
      "Ephemeral link sharing: Placed share decryption material inside the URL hash fragment (`#`) so standard browser HTTP requests do not transmit the fragment to backend servers.",
    ],
    testingAndValidation: [
      "Verified public GitHub repository `Mithran-07/sentinel_vault` (135 files, GitHub Actions `.github/workflows/ci.yml`, Prisma schema/migrations, and 30+ Jest unit/integration test files).",
      "Verified live Vercel frontend deployment (`https://sentinalvault.vercel.app`, HTTP 200).",
      "Disclaimer: This project is an engineering prototype and has NOT undergone a formal independent third-party cryptographic audit.",
    ],
    limitationsAndFuture: [
      "Not formally audited: Has not received an independent third-party security or cryptographic review and should not replace audited production password managers.",
      "Endpoint & XSS boundary: As documented in `ARCHITECTURE.md`, client-side encryption cannot defend against compromised host devices, keyloggers, or XSS script execution stealing in-memory tokens/keys.",
      "No master password reset by design (forgetting the master password without emergency recovery codes makes ciphertext unrecoverable); enterprise SSO/SCIM screens remain labeled as architectural roadmap previews.",
    ],
    verificationNotes:
      "Verified against GitHub repository `Mithran-07/sentinel_vault` (commit `0532e28`, 2026-10-17), local `ARCHITECTURE.md` / package manifests, and live Vercel deployment `https://sentinalvault.vercel.app`.",
    trustBoundaries:
      "Plaintext secrets and decryption keys are intended to remain inside the authenticated client browser runtime; database storage and network transport receive encrypted payloads. Compromised client endpoints and browser XSS remain outside the zero-knowledge guarantee.",
    cryptographicMechanisms:
      "Client executes Argon2id (`hash-wasm`, 64 MB, t=3, p=4) to derive a 32-byte Master Key, SHA-256 domain separation (`vault-auth-v1`) for authentication, Web Crypto API `AES-256-GCM` with 96-bit random IVs for vault items, server-side `argon2` auth re-hashing, and sequential SHA-256 chaining for audit logs.",
    authAndAuthorization:
      "Supports master-password derived Auth Hash login, JWT sessions, WebAuthn/Passkeys (`@simplewebauthn`), MFA, and emergency recovery codes.",
    dataStorageVisibility:
      "PostgreSQL tables hold ciphertext blobs, IVs, KDF metadata, re-hashed auth digests, and chained audit hashes rather than plaintext vault entries.",
    threatModelAndAssumptions: {
      inScope: [
        "Database dump exposure: Leaked PostgreSQL rows contain AES-256-GCM ciphertext and Argon2-rehashed auth values rather than plaintext passwords.",
        "Passive network interception: Mitigated by HTTPS/TLS transport combined with client-side encrypted payloads.",
        "Audit log alteration: Sequential SHA-256 hash chaining makes post-hoc modification of historical audit entries detectable.",
      ],
      outOfScope: [
        "Compromised client device (malware, OS keyloggers, or memory inspection).",
        "Cross-site scripting (XSS) on the client origin or forgotten master password without offline recovery codes.",
      ],
      guarantees: [
        "Encryption and key derivation execute client-side via Web Crypto API and `hash-wasm`.",
        "Prototype status transparently disclosed; no formal third-party audit claimed.",
      ],
    },
  },

  // ─────────────────────────────────────────────────────────
  // 06. RegShield (Featured #6 — Downgraded to Prototype, Absolutes Removed)
  // ─────────────────────────────────────────────────────────
  {
    slug: "regshield-aml-compliance",
    title: "RegShield — Deterministic Rule-Based AML & Compliance Prototype",
    subtitle:
      "A transparent, rule-based Anti-Money Laundering monitoring prototype combining a 6-layer scoring engine, adaptive regulatory threshold shifts, Solidity audit logging, and LLM-assisted STR drafting.",
    category: "FinTech / RegTech",
    featured: true,
    status: "Hackathon Prototype",
    period: "Feb 2026",
    role: "Backend & Compliance Systems Developer",
    shortDescription:
      "Deterministic 6-layer rule-based AML monitoring prototype built for an engineering hackathon, featuring PEP screening, adaptive regulatory threshold shifts, Solidity audit logging, and LLM-assisted STR report drafting.",
    githubUrl: "https://github.com/Mithran-07/RegShild--RMK",
    metrics: [
      {
        label: "Compliance Engine",
        value: "6 Layers",
        note: "Structuring, velocity, layering, PEP, geo, KYC",
      },
      {
        label: "Audit Provenance",
        value: "Solidity + Hash",
        note: "`AuditLog.sol` + tamper-evident chain",
      },
      {
        label: "STR Synthesis",
        value: "LLM-Assisted",
        note: "Drafted from deterministic rule evidence",
      },
      {
        label: "Build Scope",
        value: "Hackathon Demo",
        note: "Synthetic Excel/XLSX datasets",
      },
    ],
    stack: [
      "Python 3.10+",
      "FastAPI",
      "Next.js 16",
      "TypeScript",
      "Pandas",
      "OpenPyXL",
      "SQLAlchemy",
      "Solidity (Web3.py)",
      "Recharts",
      "Tailwind CSS",
    ],
    overview:
      "RegShield is an Anti-Money Laundering (AML) compliance prototype built for the RMK engineering hackathon. Rather than relying on opaque black-box scoring models, RegShield uses an explicit 6-layer deterministic rule engine so every risk point traces directly to a documented threshold or watchlist rule, reserving LLM integration strictly for drafting human-readable Suspicious Transaction Reports (STRs) from structured rule outputs.",
    problemStatement:
      "Compliance teams reviewing alerts from opaque ML models often struggle to explain scoring rationale during regulatory audits, and manually compiling Suspicious Transaction Reports (STRs) across transaction logs and KYC sheets is slow and error-prone.",
    objectives: [
      "Build a transparent 6-layer deterministic scoring engine covering structuring, velocity, network/layering cycles, PEP screening, jurisdiction risk, and KYC validation.",
      "Support dynamic regulatory threshold updates (e.g., adjusting reporting caps during crisis scenarios) with retroactive scanning over recent transaction windows.",
      "Combine composite risk scoring (velocity, geo-entropy, network closeness) with automated threshold-based account gating in the demo workflow.",
      "Anchor audit provenance via hash-chaining and a Solidity `AuditLog.sol` contract, and assist compliance analysts with LLM-drafted STR templates.",
    ],
    responsibilities: [
      "Implemented the 6-layer Python AML evaluation engine (`backend/core/aml_engine.py`), synthetic dataset ingestion (`ingestion.py`), and provenance hash-chaining (`provenance.py`).",
      "Built the Adaptive Regulatory Threshold Shift crisis module, weighted composite risk calculator, and circular money-flow graph analysis.",
      "Integrated LLM-assisted STR report drafting (`backend/services/str_generator.py`) and local Solidity smart contract logging (`blockchain/contracts/AuditLog.sol`).",
      "Built the Next.js 16 + TypeScript + Recharts compliance dashboard with PDF export (`jsPDF`).",
    ],
    architectureSummary:
      "Transactions ingest via FastAPI -> 6-layer deterministic rule engine scores structuring, velocity, network cycles, PEP, jurisdiction, and KYC -> Crisis threshold module applies live overrides -> Provenance logger + LLM-assisted STR drafter surface evidence in Next.js 16.",
    architectureSteps: [
      {
        step: "01",
        title: "Synthetic Data & Transaction Ingestion",
        description:
          "Loads synthetic account master, PEP watchlist, transaction log, and weighted-risk Excel datasets via FastAPI endpoints.",
      },
      {
        step: "02",
        title: "6-Layer Deterministic Scoring",
        description:
          "Evaluates structuring (+30), velocity (+20), network/layering (+40), PEP screening (+50-85), jurisdiction risk (+25), and KYC profile checks (+20) with traceable rule reasons.",
      },
      {
        step: "03",
        title: "Crisis Threshold & Account Gating",
        description:
          "Supports live regulatory threshold overrides with 24-hour retroactive rescanning and composite risk-based account restriction rules.",
      },
      {
        step: "04",
        title: "Provenance & STR Drafting",
        description:
          "Logs decision hashes (`AuditLog.sol` / hash chain) and synthesizes structured Suspicious Transaction Report drafts from rule outputs for analyst review.",
      },
    ],
    dataHandling:
      "Operates on synthetic hackathon datasets (`regshield_account_master.xlsx`, `regshield_pep_watchlist.xlsx`, `regshield_transaction_log.xlsx`, `weighted_risk_dataset.xlsx`). No real banking or customer PII is stored.",
    modelDesign:
      "Deliberately keeps probabilistic ML out of the transaction risk-scoring loop so every alert maps to explicit rule weights (`Score > 80` STR trigger, `>= 50` manual review, `< 50` clear). LLM APIs (`groq` / `openai` / `google-generativeai` configured in `requirements.txt`) are scoped strictly to formatting narrative STR drafts.",
    benchmarks: [
      {
        model: "6-Layer Rule Engine",
        metric: "Scoring Transparency",
        score: "Rule-Traceable",
        note: "Each risk score breaks down by explicit triggered compliance rules",
      },
      {
        model: "Backend Unit Tests (`test_aml.py`)",
        metric: "Test Coverage Scope",
        score: "Core Rule Checks",
        note: "Covers PEP screening, jurisdiction, KYC, risk weighting, and hash-chain verification",
      },
    ],
    challengesAndDebugging: [
      "Detecting circular layering patterns across linked accounts: Built graph cycle detection and interactive network visualization to surface A -> B -> C -> A flows.",
      "Retroactive crisis rescanning without downtime: Designed in-memory threshold updates that re-evaluate trailing 24-hour transaction logs against revised reporting limits.",
    ],
    limitationsAndFuture: [
      "Hackathon prototype built on synthetic Excel/in-memory datasets—not validated on real banking volumes or institutional payment rails.",
      "No formal latency benchmark harness or external production false-positive study has been conducted; production banking use would require distributed persistence (PostgreSQL/TimescaleDB), ISO 20022 integration, and compliance certification.",
    ],
    verificationNotes:
      "Verified directly from GitHub repository `Mithran-07/RegShild--RMK` (commit `0059f8e0`, 2026-02-23). Status listed conservatively as `Hackathon Prototype` pending official competition result documentation.",
  },

  // ─────────────────────────────────────────────────────────
  // 07. AegisSwarm (Archive — Corrected Gemini Stack, Absolutes Removed)
  // ─────────────────────────────────────────────────────────
  {
    slug: "aegis-swarm-autonomous-security",
    title: "AegisSwarm — Multi-Agent Vulnerability Analysis & Sandbox Prototype",
    subtitle:
      "A multi-agent security analysis prototype combining Semgrep static analysis, LangGraph orchestration with Gemini 2.0 Flash, Docker PoC sandboxing, and a FastAPI MCP server.",
    category: "Agentic AI / AI Security",
    featured: false,
    status: "Prototype & Architecture",
    period: "Jun 2026",
    role: "System Architect & AI Agent Developer",
    shortDescription:
      "Multi-agent security analysis prototype combining Semgrep static scanning, LangGraph Advocate-vs-Critic debate powered by Gemini 2.0 Flash, Docker sandbox PoC checks, and Streamlit telemetry.",
    githubUrl: "https://github.com/Mithran-07/AegisSwarm",
    metrics: [
      {
        label: "Orchestration",
        value: "LangGraph",
        note: "Multi-node cyclic security workflow",
      },
      {
        label: "Primary LLM",
        value: "Gemini 2.0 Flash",
        note: "Configured via `langchain-google-genai`",
      },
      {
        label: "Static + Sandbox",
        value: "Semgrep + Docker",
        note: "Isolated PoC validation container",
      },
      {
        label: "Tool Protocol",
        value: "FastAPI MCP",
        note: "Local MCP server (`src/mcp_server.py`)",
      },
    ],
    stack: [
      "Python 3.11+",
      "LangGraph",
      "LangChain Core",
      "Gemini 2.0 Flash",
      "Semgrep",
      "Docker",
      "FastAPI (MCP)",
      "Streamlit",
      "GitPython",
    ],
    overview:
      "AegisSwarm is an experimental multi-agent security engineering prototype exploring how static analysis alerts can be triaged, cross-examined, validated in isolated Docker containers, and paired with candidate patches. Orchestrated with LangGraph and powered by Gemini 2.0 Flash (`langchain-google-genai`), it chains Semgrep static extraction, adversarial Advocate-vs-Critic debate, CWE/CVE/MITRE ATT&CK enrichment, Docker sandbox execution, and regression verification.",
    problemStatement:
      "Traditional SAST scanners frequently generate high volumes of noisy warnings without runtime exploit context, while single-pass LLM prompts can hallucinate vulnerability claims or generate broken patches without verifying execution.",
    objectives: [
      "Combine Semgrep static scanning and AST extraction with multi-agent Advocate-vs-Critic debate to filter low-confidence speculative findings.",
      "Enrich candidate findings with structured CWE, CVE, CVSS, and MITRE ATT&CK threat intelligence metadata.",
      "Execute generated PoC checks inside resource-limited, network-disabled Docker containers (`128m` RAM, `30s` timeout) before scoring exploitability.",
      "Generate minimal candidate patches, run regression verification checks, and visualize agent state transitions in a Streamlit dashboard.",
    ],
    responsibilities: [
      "Implemented the LangGraph orchestrator (`src/orchestrator.py`), multi-agent modules (`red_team_agent.py`, `blue_team_agent.py`, `judge_agent.py`, `rca_agent.py`), and confidence calibration engine.",
      "Built the Semgrep + AST static extractor (`src/utils/static_extractor.py`), vulnerability memory store, and security knowledge graph modules.",
      "Implemented the isolated Docker sandbox runner (`Dockerfile.sandbox`, `docker_sandbox.py`) and local FastAPI MCP server (`src/mcp_server.py`).",
      "Built the Streamlit monitoring dashboard (`dashboard/app.py`) and authored an accompanying technical architecture article on Medium.",
    ],
    architectureSummary:
      "Semgrep/AST Static Analyzer -> Advocate-vs-Critic LLM Debate (Gemini 2.0 Flash) -> Threat Intel Enrichment -> Docker PoC Sandbox & EGS Gate -> Patch Synthesis & Regression Verification -> Streamlit Dashboard.",
    architectureSteps: [
      {
        step: "01",
        title: "Static Analysis & AST Extraction",
        description:
          "Runs Semgrep rules and AST tracing over target source files to generate speculative vulnerability hypotheses.",
      },
      {
        step: "02",
        title: "Adversarial Debate Gauntlet",
        description:
          "Specialized Advocate and Critic agent passes challenge exploitability assumptions before passing confirmed candidates forward.",
      },
      {
        step: "03",
        title: "Threat Intel & Knowledge Graph",
        description:
          "Maps findings to CWE/CVSS/MITRE ATT&CK metadata and persists structured vulnerability memory.",
      },
      {
        step: "04",
        title: "Docker PoC Sandbox & EGS Gate",
        description:
          "Executes candidate PoC scripts inside resource-capped, network-disabled Docker containers (`128m` RAM, `30s` timeout) to compute an Exploit Guidance Score.",
      },
      {
        step: "05",
        title: "Patch Synthesis & Red/Blue Check",
        description:
          "Blue Team module proposes targeted patches while regression checks and Red Team variants re-test the modified target.",
      },
    ],
    dataHandling:
      "Operates locally on test source repositories (such as `tests/vulnerable_app.py`), AST slices, Semgrep findings, and ephemeral Docker sandbox execution logs.",
    modelDesign:
      "Uses `gemini-2.0-flash` as the verified primary provider (`langchain-google-genai` and `google-generativeai` in `requirements.txt`, configured in `src/config.py`) with low orchestration/parsing temperatures (`0.3` / `0.0`). Optional fallback provider environment variables exist in configuration, though Gemini is the installed runtime SDK.",
    benchmarks: [
      {
        model: "Sandbox Containment Profile",
        metric: "Resource & Network Limits",
        score: "128m RAM / 30s / No Net",
        note: "Configured in `src/config.py` (`SANDBOX_NETWORK=false`)",
      },
      {
        model: "Repository Test Samples",
        metric: "Included Test Harnesses",
        score: "4 Test Modules",
        note: "`test_integration.py`, `test_intelligence_layer.py`, `test_phase3_analytics.py`, `test_comprehensive_sample.py`",
      },
    ],
    challengesAndDebugging: [
      "Containing untrusted PoC execution: Added strict Docker container limits (`128m` RAM, CPU quota `50000`, `30s` timeout, network disabled by default) with graceful degradation when Docker is unavailable.",
      "Structuring multi-step agent state: Separated static extraction, debate, threat enrichment, sandbox execution, and regression checks into explicit modular components inside `src/`.",
    ],
    limitationsAndFuture: [
      "Research prototype tested against controlled sample vulnerable apps—not benchmarked against large-scale CVE corpora or hardened for autonomous production PR merging.",
      "False-positive reduction and patch reliability depend heavily on underlying LLM quality, Semgrep rule coverage, and target runtime build compatibility.",
    ],
    verificationNotes:
      "Verified directly from GitHub repository `Mithran-07/AegisSwarm` (commit `1d373585`, 2026-06-25, `requirements.txt`, `src/config.py`) and published Medium article (Jul 31, 2026).",
  },

  // ─────────────────────────────────────────────────────────
  // 08. VisionControl (Archive — Verified 99.09% Custom Dataset)
  // ─────────────────────────────────────────────────────────
  {
    slug: "gesture-control-virtual-mouse",
    title: "VisionControl — Hand Gesture Virtual Mouse & Volume Controller",
    subtitle:
      "A desktop human-computer interaction project using MediaPipe 21-point hand landmarks, a scikit-learn Random Forest classifier, PyAutoGUI, Pycaw, and Tkinter.",
    category: "Computer Vision",
    featured: false,
    status: "Completed Project",
    period: "Jul 2025",
    role: "Computer Vision & ML Developer",
    shortDescription:
      "Webcam-based touchless desktop controller combining MediaPipe hand landmarks, a Random Forest classifier (99.09% test accuracy on a custom 10-class landmark dataset), PyAutoGUI, Pycaw, and Tkinter.",
    githubUrl:
      "https://github.com/Mithran-07/AI-Hand-Gesture-Based-Virtual-Mouse-and-Volume-Controller",
    metrics: [
      {
        label: "Custom Dataset Acc",
        value: "99.09%",
        note: "10-class self-collected landmark split",
      },
      {
        label: "Hand Tracking",
        value: "21 Landmarks",
        note: "Google MediaPipe (`0.9.1.0`)",
      },
      {
        label: "Classifier",
        value: "Random Forest",
        note: "Exported `gesture_rf_model.pkl`",
      },
      {
        label: "Hardware",
        value: "Standard Webcam",
        note: "No external depth sensors",
      },
    ],
    stack: [
      "Python 3.11+",
      "OpenCV",
      "MediaPipe",
      "Scikit-learn (Random Forest)",
      "NumPy",
      "PyAutoGUI",
      "Pycaw",
      "Pynput",
      "Tkinter",
    ],
    overview:
      "VisionControl is a desktop computer vision project that turns a standard webcam into a touchless input controller. Using Google MediaPipe to extract 21 hand landmarks per frame and a trained Random Forest classifier (`gesture_rf_model.pkl`), it maps hand postures to mouse cursor movement, clicks, drag, scroll, pinch zoom, system volume scaling, media play/pause/mute, window controls, and screenshots inside a Tkinter GUI.",
    problemStatement:
      "Exploring accessible, touchless desktop interaction using only a commodity webcam requires lightweight gesture classification that remains responsive on standard laptop CPUs without custom depth cameras.",
    objectives: [
      "Extract 21 MediaPipe hand landmarks reliably from live webcam video frames using OpenCV.",
      "Collect a labeled multi-class hand-landmark dataset and train a lightweight scikit-learn Random Forest classifier.",
      "Connect classified gestures to OS-level mouse, keyboard, and Windows audio controls (`PyAutoGUI`, `Pynput`, `Pycaw`).",
      "Wrap mode switching (Mouse vs. Volume) and start/stop controls in a simple Tkinter desktop interface.",
    ],
    responsibilities: [
      "Collected and cleaned a custom 10-class hand-landmark dataset (~4,900+ labeled samples across click, double click, drag, move, right click, screenshot, scroll up/down, zoom in/out).",
      "Trained and serialized the scikit-learn Random Forest model (`gesture_rf_model.pkl`) and label encoder (`gesture_label_encoder.pkl`) in `using_Random_Forest.ipynb`.",
      "Implemented the real-time OpenCV + MediaPipe loop, distance-based volume scaling via Pycaw, desktop action hooks via PyAutoGUI/Pynput, and the Tkinter control GUI.",
    ],
    architectureSummary:
      "Webcam Frame (OpenCV) -> MediaPipe 21-Point Landmark Extraction -> Landmark Feature Vector -> Random Forest Classifier (`gesture_rf_model.pkl`) -> Tkinter Mode Switch -> PyAutoGUI / Pycaw OS Action.",
    architectureSteps: [
      {
        step: "01",
        title: "Webcam Capture",
        description:
          "OpenCV reads live webcam frames and converts BGR frames to RGB for hand detection.",
      },
      {
        step: "02",
        title: "MediaPipe Landmark Detection",
        description:
          "MediaPipe Hands extracts 21 spatial hand landmark coordinates from the detected hand.",
      },
      {
        step: "03",
        title: "Random Forest Classification",
        description:
          "Flattened landmark feature vectors are classified by the trained scikit-learn Random Forest model into 10 gesture classes.",
      },
      {
        step: "04",
        title: "OS Automation & GUI",
        description:
          "PyAutoGUI, Pynput, and Pycaw trigger mouse, shortcut, screenshot, and volume controls managed through a Tkinter interface.",
      },
    ],
    dataHandling:
      "Trained and evaluated on a self-collected custom dataset of 10 gesture classes recorded via MediaPipe landmarks (`screenshot`, `zoom_in`, `click`, `zoom_out`, `drag`, `right_click`, `move`, `scroll_up`, `scroll_down`, `double_click`).",
    modelDesign:
      "Uses a scikit-learn Random Forest classifier chosen for simplicity, low CPU overhead, and straightforward serialization with `joblib`/`pickle`.",
    benchmarks: [
      {
        model: "Random Forest (`using_Random_Forest.ipynb`)",
        metric: "Held-Out Custom Test Accuracy",
        score: "99.09%",
        note: "Evaluated strictly on the self-collected 10-class landmark dataset (not an external multi-user benchmark)",
      },
    ],
    challengesAndDebugging: [
      "Dataset label cleanup: Identified and removed malformed/corrupted label rows prior to retraining the 10-class classifier in `using_Random_Forest.ipynb`.",
      "Dependency pinning: Documented explicit `mediapipe==0.9.1.0` compatibility requirements for Python 3.11+ environments.",
    ],
    limitationsAndFuture: [
      "Evaluated only on a self-collected custom dataset; generalization across unseen users, varied skin tones, lighting conditions, and occlusion has not been formally benchmarked.",
      "No formal FPS or millisecond latency profiling script is included in the repository; `Pycaw` audio control targets Windows audio endpoints.",
    ],
    verificationNotes:
      "Verified directly from GitHub repository `Mithran-07/AI-Hand-Gesture-Based-Virtual-Mouse-and-Volume-Controller` (commit `a33c5386`, 2025-07-15, `README.md`, `requirements.txt`, and `using_Random_Forest.ipynb` Cell 3 output).",
  },

  // ─────────────────────────────────────────────────────────
  // 09. ClearFlow TN (Archive — Complete Factual Rewrite)
  // ─────────────────────────────────────────────────────────
  {
    slug: "clearflow-tn",
    title: "ClearFlow TN — Citizen-First Flood Response Platform for Tamil Nadu",
    subtitle:
      "A community-accountable bilingual (English/Tamil) flood and waterlogging response platform built on Node.js, Express, MongoDB, React 19, Vite, and Leaflet with citizen-verified resolution.",
    category: "Full-Stack / Civic Tech",
    featured: false,
    status: "Full-Stack Prototype",
    period: "Aug — Oct 2026",
    role: "Full-Stack Developer",
    shortDescription:
      "Bilingual English/Tamil flood and waterlogging response platform for four Tamil Nadu districts built with Node.js, Express, MongoDB (GeoJSON 2dsphere), React 19, and Leaflet, featuring SMS-OTP citizen-verified resolution and transparent live/simulated alert provenance.",
    metrics: [
      {
        label: "Target Scope",
        value: "4 Districts",
        note: "Chennai, Kanchipuram, Tiruvallur, Chengalpattu",
      },
      {
        label: "Localization",
        value: "EN / Tamil",
        note: "Bilingual citizen & authority UI",
      },
      {
        label: "Accountability",
        value: "OTP Loop",
        note: "Citizen confirm/dispute on resolution",
      },
      {
        label: "Alert Integrity",
        value: "Live | Simulated",
        note: "Explicit provenance badge per alert",
      },
    ],
    stack: [
      "Node.js",
      "Express 4",
      "MongoDB",
      "Mongoose (2dsphere)",
      "React 19",
      "Vite",
      "React Router",
      "Leaflet",
      "JWT / bcryptjs",
      "Multer / Sharp",
      "Vitest",
    ],
    overview:
      "ClearFlow TN (தெளிவு நீர் - தமிழ்நாடு) is a community-accountable flood monitoring and waterlogging response prototype scoped to Chennai, Kanchipuram, Tiruvallur, and Chengalpattu. Unlike one-way civic reporting portals where tickets vanish after submission, ClearFlow TN pairs interactive Leaflet geospatial incident reporting with an auditable status lifecycle and a citizen-verified resolution loop requiring a 6-digit OTP to confirm closure or reopen disputed fixes.",
    problemStatement:
      "Existing monsoon waterlogging portals in Tamil Nadu primarily broadcast alerts one way and lack a transparent verification loop letting citizens see status history or challenge premature ticket closures.",
    objectives: [
      "Enable citizens to submit geotagged waterlogging reports (photo, landmark, district, water depth) plotted on an interactive Leaflet / OpenStreetMap view.",
      "Prevent unilateral ticket closure via an auditable lifecycle (`submitted -> verified -> in_progress -> resolved`) backed by optional before/after resolution evidence and a 6-digit OTP citizen confirmation or dispute step.",
      "Surface reservoir status (Poondi, Chembarambakkam, Puzhal) and TNSDMA severity alerts with explicit `source: live` vs `source: simulated` fallback provenance so simulated demo data is never disguised as live telemetry.",
      "Detect likely duplicate reports geospatially using MongoDB `2dsphere` queries (same district, 300m radius, 6-hour window) via soft-linking rather than destructive auto-merging.",
    ],
    responsibilities: [
      "Built the Node.js + Express 4 REST API (`/api/v1`) and MongoDB/Mongoose schemas with `2dsphere` geospatial indexing, aggregation dashboards, JWT + invite-code authority RBAC, rate limiting, and Sharp/Multer upload validation.",
      "Implemented the citizen-verified resolution loop (6-digit 5-minute OTP confirmation/dispute workflow) and immutable incident status history logs.",
      "Built the React 19 + Vite + Leaflet frontend with centralized bidirectional English/Tamil (`LanguageContext`) localization and authority analytics views.",
      "Authored automated backend integration/security tests (using Node's native test runner across 20+ test files) and Vitest frontend tests, plus staging gate and URI sanitization hardening.",
    ],
    architectureSummary:
      "React 19 + Leaflet Bilingual Client -> Express 4 REST API (JWT, rate limiting, upload validation) -> MongoDB (`2dsphere` geospatial indexing & aggregations) -> Auditable Incident Lifecycle + OTP Citizen Confirm/Dispute + Live/Simulated Alert Provenance.",
    architectureSteps: [
      {
        step: "01",
        title: "Geotagged Citizen Reporting",
        description:
          "Citizens submit waterlogging location, district, water depth, and validated photos (`multer` + `file-type` + `sharp`) onto an interactive Leaflet map.",
      },
      {
        step: "02",
        title: "Geospatial Duplicate Soft-Linking",
        description:
          "MongoDB `2dsphere` queries check for nearby reports within 300m and 6 hours in the same district, soft-linking duplicates without discarding citizen reports.",
      },
      {
        step: "03",
        title: "Authority Triage & Audit Trail",
        description:
          "Invite-code-registered municipal officers transition tickets through `verified -> in_progress -> resolved`, recording permanent timestamped events and optional resolution photos.",
      },
      {
        step: "04",
        title: "Citizen OTP Verification Loop",
        description:
          "Resolution issues a 6-digit OTP (5-minute expiry; logged to console in demo mode) allowing the original reporter to confirm closure or dispute and reopen the incident.",
      },
      {
        step: "05",
        title: "Honest Alert Provenance",
        description:
          "TNSDMA weather/reservoir feeds display explicit `source: live` or `source: simulated` badges when external scraping falls back to local simulation.",
      },
    ],
    dataHandling:
      "Persists GeoJSON incident points, audit transition timelines, sanitized media uploads, and authority credentials (`bcryptjs` + JWT) in MongoDB with isolated `_test` database checks for automated test runs.",
    modelDesign:
      "Civic full-stack architecture prioritizing data honesty, geospatial indexing, and deterministic rule-based duplicate linking over unnecessary ML complexity.",
    benchmarks: [
      {
        model: "Backend Automated Suite (`backend/tests/`)",
        metric: "Test File Coverage",
        score: "20+ Test Suites",
        note: "Node native test runner covering auth, RBAC, privacy, uploads, OTP confirm/dispute, duplicates, and staging gates",
      },
      {
        model: "Alert Provenance Guard",
        metric: "Data Honesty",
        score: "Explicit `live | simulated` Tag",
        note: "Tested by `fix4_data_honesty.test.js` so simulated fallback data is always disclosed",
      },
    ],
    challengesAndDebugging: [
      "Preventing spoofed uploads and database failures: Added magic-byte file inspection (`file-type` + `sharp`), strict MongoDB ObjectId validation on detail routes, and fail-closed startup configuration checks.",
      "Hardening staging deployment: Added in-app staging gate middleware with health-probe bypass, explicit CORS origin allowlists, and URI sanitization (`4a6a44e`).",
    ],
    limitationsAndFuture: [
      "Currently a local/staging full-stack prototype (SMS OTP logs to server console in demo mode rather than connecting to a live telecom SMS gateway).",
      "Scoped to 4 northern Tamil Nadu districts; municipal deployment would require official TNSDMA API partnerships, production SMS delivery, and multi-instance Redis rate limiting.",
    ],
    verificationNotes:
      "Verified against local `ClearFlow TN` repository (commit `4a6a44e`, 2026-10-27, verified local commit history, `package.json`, `backend/package.json`, `frontend/package.json`, `README.md`) and published Medium article (Aug 10, 2026).",
  },

  // ─────────────────────────────────────────────────────────
  // 10. Smart BioPatch (Archive — Research Concept, Hardware-Neutral)
  // ─────────────────────────────────────────────────────────
  {
    slug: "smart-wound-bio-patch",
    title: "Smart BioPatch — Wearable Wound-Monitoring Research Concept",
    subtitle:
      "A Version 1 proof-of-concept biomedical architecture exploring a three-layer antimicrobial hydrogel and pH/temperature/moisture sensor patch paired with BLE telemetry and proposed AI risk modeling.",
    category: "Biomedical IoT / Research Concept",
    featured: false,
    status: "Research Concept (PoC Architecture)",
    period: "2025 — 2026",
    role: "Concept & Systems Architecture Author",
    shortDescription:
      "Version 1 proof-of-concept wearable wound-monitoring architecture combining a modular antimicrobial hydrogel layer, pH/temperature/moisture sensing, encrypted BLE telemetry, and a proposed future AI risk-assessment pipeline.",
    metrics: [
      {
        label: "Project Maturity",
        value: "PoC Concept",
        note: "V1 architecture; not clinically validated",
      },
      {
        label: "Core Sensors",
        value: "pH, Temp, Moisture",
        note: "Continuous wound micro-environment",
      },
      {
        label: "Patch Design",
        value: "3 Layers",
        note: "Hydrogel + Sensor + Breathable outer",
      },
      {
        label: "Documentation",
        value: "Medium Deep-Dive",
        note: "29-min architecture note (Jul 2026)",
      },
    ],
    stack: [
      "Wearable Biosensors (pH, Temp, Moisture)",
      "Low-Power BLE Microcontroller Architecture",
      "Flexible PCB (FPCB) Concept",
      "Time-Series ML Pipeline (Proposed)",
      "Biomedical IoT",
    ],
    overview:
      "Smart BioPatch is a self-initiated Version 1 proof-of-concept architecture exploring non-invasive chronic wound monitoring. As documented in the published July 2026 Medium engineering note, the concept pairs a replaceable antimicrobial hydrogel layer with three focused biosensors (pH, localized temperature, and moisture), encrypted Bluetooth Low Energy (BLE) telemetry on a low-power wearable microcontroller architecture, and a proposed future cloud/ML workflow for flagging delayed healing or suspected infection.",
    problemStatement:
      "Chronic wounds such as diabetic foot ulcers and post-operative incisions often rely on periodic visual inspection that requires dressing removal, creating patient discomfort while potentially missing early biochemical signs of bacterial colonization.",
    objectives: [
      "Design a modular three-layer patch separating a replaceable antimicrobial hydrogel layer from the sensing layer and breathable waterproof outer membrane.",
      "Focus v1 sensing strictly on three practical biomarkers—pH (alkaline shifts), temperature (localized thermal inflammation), and moisture (hydration/saturation)—excluding complex laboratory biomarkers from v1.",
      "Define an encrypted BLE wearable-to-mobile-to-cloud telemetry flow designed around low-power sleep cycles.",
      "Outline a future 7-step time-series preprocessing and ML risk-stratification pipeline (Low / Moderate / Elevated / High risk) clearly separated from current proof-of-concept boundaries.",
    ],
    responsibilities: [
      "Researched wound micro-environment physiology and constrained v1 biomarker selection to pH, temperature, and moisture for wearability and cost realism.",
      "Architected the three-layer modular patch design, low-power BLE telemetry data flow, and conceptual 7-step ML risk-scoring workflow.",
      "Documented system architecture, engineering trade-offs, and clinical/regulatory barriers transparently in a published 29-minute technical write-up on Medium.",
    ],
    architectureSummary:
      "Three-Layer Wearable Patch (Antimicrobial Hydrogel + pH/Temp/Moisture Sensors + Protective Membrane) -> Low-Power BLE Microcontroller -> Encrypted BLE -> Mobile App -> Cloud Analytics & Proposed Future ML Risk Triage.",
    architectureSteps: [
      {
        step: "01",
        title: "Modular 3-Layer Patch Concept",
        description:
          "Combines a replaceable antimicrobial hydrogel matrix, an integrated pH/temperature/moisture sensor layer, and a waterproof breathable outer film.",
      },
      {
        step: "02",
        title: "Low-Power Sensor Acquisition",
        description:
          "Hardware-neutral low-power BLE-enabled microcontroller architecture samples sensor readings across periodic sleep cycles.",
      },
      {
        step: "03",
        title: "Encrypted BLE & Mobile Relay",
        description:
          "Transmits structured physiological time-series readings over encrypted BLE to a companion mobile client and cloud store.",
      },
      {
        step: "04",
        title: "Proposed Future AI Risk Pipeline",
        description:
          "Architectural roadmap for noise filtering, temporal feature extraction, and candidate ML models (Random Forest, Gradient Boosting, SVM, CNN) to classify healing trajectories.",
      },
    ],
    dataHandling:
      "Conceptual physiological time-series schema tracking pH, localized temperature, and moisture trends over multi-day dressing cycles; no clinical patient dataset or human trial data has been collected.",
    modelDesign:
      "AI-assisted infection prediction and cloud clinical dashboards are explicitly documented as a proposed architecture and future roadmap rather than an experimentally trained or clinically validated model.",
    benchmarks: [
      {
        model: "Architectural Scope (V1 PoC)",
        metric: "Validation Status",
        score: "Concept / Roadmap",
        note: "No experimental ML accuracy, battery runtime, or clinical trial metrics claimed",
      },
    ],
    challengesAndDebugging: [
      "Biomarker scope discipline: Intentionally excluded oxygen, glucose, lactate, cytokines, and VOC sensors from v1 due to power, miniaturization, calibration, and cost barriers.",
      "Regulatory realism: Identified calibration drift, waterproofing, biocompatible encapsulation, and regulatory pathways (CDSCO, FDA, CE MDR, ISO 13485) as mandatory prerequisites before any clinical claim.",
    ],
    limitationsAndFuture: [
      "Version 1 Proof-of-Concept architecture only—NOT a clinically validated medical device and NOT backed by experimental ML accuracy benchmarks or clinical trials.",
      "Hardware platform specification (comparing STM32WB55 FPCB design in the Medium write-up vs. ESP32 prototyping notes) and physical sensor calibration remain open engineering steps.",
    ],
    verificationNotes:
      "Verified against published Medium technical write-up (`Building Smart BioPatch`, Jul 28, 2026). All previously listed unverified accuracy and battery-runtime numbers have been removed; microcontroller phrasing kept hardware-neutral pending hardware spec confirmation.",
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    name: "Programming",
    description:
      "Core languages used across backend services, ML pipelines, and full-stack web interfaces.",
    skills: [
      {
        name: "Python",
        context:
          "Primary language across VerityOps AI, AutoHeal AI, DermAI V2, AegisSwarm, RegShield, and VisionControl",
        level: "Individually Demonstrated",
      },
      {
        name: "TypeScript",
        context:
          "Strict typing across Next.js, React 19, Vite frontends, and Express/Prisma backends (VerityOps AI, Sentinel Vault, RegShield)",
        level: "Individually Demonstrated",
      },
      {
        name: "JavaScript",
        context:
          "Node.js ES modules, Express APIs, browser Web Crypto integrations, and React components (ClearFlow TN, Sentinel Vault)",
        level: "Individually Demonstrated",
      },
      {
        name: "SQL",
        context:
          "Transactional SQLite schemas, append-only triggers, and PostgreSQL relational modeling (VerityOps AI, AutoHeal AI, Sentinel Vault)",
        level: "Individually Demonstrated",
      },
    ],
  },
  {
    name: "Agentic AI & Generative AI",
    description:
      "Stateful agent workflows, schema-constrained LLM integration, and human-oversight design.",
    skills: [
      {
        name: "LangGraph",
        context:
          "Bounded state graphs, `interrupt()` pauses, and multi-agent security workflows (VerityOps AI, AegisSwarm)",
        level: "Individually Demonstrated",
      },
      {
        name: "LLM Orchestration",
        context:
          "Stage-constrained agent pipelines, retry ceilings, and deterministic fallback patterns (VerityOps AI, AegisSwarm, Clipsona)",
        level: "Individually Demonstrated",
      },
      {
        name: "Structured Outputs",
        context:
          "JSON Schema constrained inference and strict Pydantic v2 validation on untrusted LLM responses",
        level: "Individually Demonstrated",
      },
      {
        name: "Tool Integration",
        context:
          "Gateway-mediated tool adapters, Semgrep/Docker wrappers, and local FastAPI MCP prototyping",
        level: "Individually Demonstrated",
      },
      {
        name: "Human-in-the-Loop Workflows",
        context:
          "19-key scope-bound operator approval workflows with explicit review and TOCTOU re-checks (VerityOps AI)",
        level: "Individually Demonstrated",
      },
      {
        name: "Ollama",
        context:
          "Local loopback inference with digest-pinned `qwen2.5:3b-instruct` and strict context budgeting (VerityOps AI)",
        level: "Individually Demonstrated",
      },
      {
        name: "Gemini API",
        context:
          "Multimodal and agentic integration via `google-genai` and `langchain-google-genai` (AegisSwarm, RegShield, Clipsona)",
        level: "Individually Demonstrated",
      },
    ],
  },
  {
    name: "AI Security & Software Reliability",
    description:
      "Deterministic control planes, verification boundaries, auditability, and client-side cryptography.",
    skills: [
      {
        name: "Policy Enforcement",
        context:
          "Default-deny pure policy evaluators, canonical path guards, and strict argument bounds (VerityOps AI, AutoHeal AI)",
        level: "Individually Demonstrated",
      },
      {
        name: "Authorization Workflows",
        context:
          "Scoped single-use approvals, JWT/WebAuthn sessions, CSRF guards, and invite-code RBAC (VerityOps AI, Sentinel Vault, ClearFlow TN)",
        level: "Individually Demonstrated",
      },
      {
        name: "Audit Trails",
        context:
          "Atomic SQLite receipts, append-only event triggers, and sequential SHA-256 hash-chained logs",
        level: "Individually Demonstrated",
      },
      {
        name: "State Machines",
        context:
          "Deterministic fail-closed 16-state incident lifecycle and guarded execution transitions (AutoHeal AI, VerityOps AI)",
        level: "Individually Demonstrated",
      },
      {
        name: "Controlled Execution",
        context:
          "Transaction-bound `_Permit` adapters and network-disabled read-only Docker verification sandboxes",
        level: "Individually Demonstrated",
      },
      {
        name: "Regression Testing",
        context:
          "Five-gate verification checks, adversarial security tests, and deterministic negative-case assertions",
        level: "Individually Demonstrated",
      },
      {
        name: "Client-Side Cryptography",
        context:
          "Browser `AES-256-GCM` (Web Crypto API), `Argon2id` (`hash-wasm`), and domain-separated auth hashing (Sentinel Vault)",
        level: "Individually Demonstrated",
      },
    ],
  },
  {
    name: "Multimodal AI & Applied Machine Learning",
    description:
      "Deep learning vision benchmarks, explainability, OOD calibration, and multimodal media pipelines.",
    skills: [
      {
        name: "PyTorch",
        context:
          "CNN benchmarking, mixed-precision training, EfficientNet-B4/DenseNet-121/ResNet-50, and dual-branch models (DermAI V2)",
        level: "Individually Demonstrated",
      },
      {
        name: "Scikit-learn",
        context:
          "Random Forest classification, stratified evaluation, and classical ML workflows (VisionControl)",
        level: "Individually Demonstrated",
      },
      {
        name: "OpenCV",
        context:
          "Webcam frame processing, dermoscopic preprocessing, and video frame pipelines (VisionControl, DermAI V2, Clipsona)",
        level: "Individually Demonstrated",
      },
      {
        name: "Computer Vision",
        context:
          "Dermoscopic image classification and MediaPipe 21-point hand landmark tracking (DermAI V2, VisionControl)",
        level: "Individually Demonstrated",
      },
      {
        name: "CNN Architectures",
        context:
          "Comparative evaluation of compound-scaled backbones vs. custom dual-branch fusion networks on HAM10000",
        level: "Individually Demonstrated",
      },
      {
        name: "Grad-CAM",
        context:
          "Gradient backpropagation saliency maps for visual interpretability in dermoscopy research (DermAI V2)",
        level: "Individually Demonstrated",
      },
      {
        name: "Out-of-Distribution Evaluation",
        context:
          "Calibrated 4-signal OOD Domain Gate v2 evaluated on held-out ID vs. non-dermoscopic test sets (DermAI V2)",
        level: "Individually Demonstrated",
      },
      {
        name: "Video and Audio Processing",
        context:
          "PySceneDetect shot metrics and librosa beat-grid tracking in the collaborative Clipsona prototype",
        level: "Project-Level Exposure",
      },
      {
        name: "FFmpeg",
        context:
          "Single-pass `filter_complex` vertical video trimming, caption overlays, and beat-aligned audio mixing (Clipsona prototype)",
        level: "Project-Level Exposure",
      },
    ],
  },
  {
    name: "Backend & Full-Stack Development",
    description:
      "API services, relational and document persistence, and modern React/TypeScript web applications.",
    skills: [
      {
        name: "FastAPI",
        context:
          "Typed Python REST APIs with Pydantic v2, idempotency, and middleware (VerityOps AI, AutoHeal AI, DermAI V2, RegShield, Clipsona)",
        level: "Individually Demonstrated",
      },
      {
        name: "REST APIs",
        context:
          "Versioned `/api/v1` endpoints, strict validation envelopes, rate limiting, and pagination across Python and Node backends",
        level: "Individually Demonstrated",
      },
      {
        name: "SQLite",
        context:
          "WAL mode, `BEGIN IMMEDIATE`, `PRAGMA foreign_keys=ON`, and local-first transactional persistence (VerityOps AI, AutoHeal AI)",
        level: "Individually Demonstrated",
      },
      {
        name: "SQLAlchemy",
        context:
          "SQLAlchemy 2.x ORM models, optimistic concurrency, and Alembic migrations (`0001`–`0004`) in AutoHeal AI and RegShield",
        level: "Individually Demonstrated",
      },
      {
        name: "PostgreSQL",
        context:
          "Relational vault schemas, Prisma migrations, and transactional audit storage (Sentinel Vault)",
        level: "Individually Demonstrated",
      },
      {
        name: "Node.js",
        context:
          "Backend services, native Node test runner suites, and server-side security middleware (Sentinel Vault, ClearFlow TN)",
        level: "Individually Demonstrated",
      },
      {
        name: "Express",
        context:
          "API routing, authentication flows, upload validation, and staging gates (Sentinel Vault, ClearFlow TN)",
        level: "Individually Demonstrated",
      },
      {
        name: "MongoDB",
        context:
          "Mongoose schemas, GeoJSON `2dsphere` geospatial duplicate queries, and analytics aggregations (ClearFlow TN)",
        level: "Individually Demonstrated",
      },
      {
        name: "React",
        context:
          "React 18/19 operator dashboards, polling UIs, bilingual contexts, and component architecture across projects",
        level: "Individually Demonstrated",
      },
      {
        name: "Next.js",
        context:
          "App Router full-stack web apps and static builds (Portfolio, DermAI V2, Sentinel Vault, RegShield)",
        level: "Individually Demonstrated",
      },
      {
        name: "Vite",
        context:
          "Fast TypeScript SPA bundling and local API proxying (VerityOps AI, ClearFlow TN, Clipsona)",
        level: "Individually Demonstrated",
      },
      {
        name: "Tailwind CSS",
        context:
          "Responsive utility styling across portfolio, dashboards, and research interfaces",
        level: "Individually Demonstrated",
      },
    ],
  },
  {
    name: "Engineering Practices",
    description:
      "Testing, static verification, container isolation, and structured checkpoint workflows.",
    skills: [
      {
        name: "Git and GitHub",
        context:
          "Branch workflows, structured commit history, repository audits, and CI workflow configuration",
        level: "Individually Demonstrated",
      },
      {
        name: "pytest",
        context:
          "Unit, security, integration, and live-sandbox regression suites (VerityOps AI, AutoHeal AI, DermAI V2, Clipsona)",
        level: "Individually Demonstrated",
      },
      {
        name: "Vitest",
        context:
          "Frontend component, workflow, and contract verification tests (VerityOps AI, ClearFlow TN)",
        level: "Individually Demonstrated",
      },
      {
        name: "Jest",
        context:
          "Server-side unit and security test modules covering crypto, replay, CSRF, and isolation (Sentinel Vault)",
        level: "Individually Demonstrated",
      },
      {
        name: "Ruff",
        context:
          "Automated Python linting and formatting checks enforced across AutoHeal AI and Clipsona",
        level: "Individually Demonstrated",
      },
      {
        name: "Mypy",
        context:
          "Strict static type checking (`strict = true`) enforced across AutoHeal AI source and test files",
        level: "Individually Demonstrated",
      },
      {
        name: "Docker",
        context:
          "Hardened non-root, network-disabled, read-only execution sandboxes (AutoHeal AI, AegisSwarm)",
        level: "Individually Demonstrated",
      },
      {
        name: "Technical Documentation",
        context:
          "Architecture specs, threat models, API contracts, evidence registers, and Medium engineering notes",
        level: "Individually Demonstrated",
      },
      {
        name: "Automated Validation",
        context:
          "Schema drift checks, AST boundary assertions, build/lint verification, and reproducible evidence artifacts",
        level: "Individually Demonstrated",
      },
      {
        name: "Checkpoint-Based Development",
        context:
          "Staged milestone scoping with explicit remediation and acceptance verification gates (VerityOps AI, AutoHeal AI)",
        level: "Individually Demonstrated",
      },
    ],
  },
  {
    name: "Cloud & Ongoing Learning",
    description:
      "Active study areas and cloud architecture exploration—explicitly ongoing learning, not earned certifications.",
    skills: [
      {
        name: "Microsoft Azure",
        context:
          "Ongoing learning in cloud deployment patterns, managed hosting, and AI engineering certification preparation (not an earned certification)",
        level: "Ongoing Learning",
      },
      {
        name: "Microsoft Foundry",
        context:
          "Ongoing exploration of managed agent orchestration, evaluation tooling, and cloud roadmap design for AI systems",
        level: "Ongoing Learning",
      },
    ],
  },
];

export const CREDENTIALS: Credential[] = [
  {
    type: "Startup",
    title: "10-Hour Startup — Build. Ship. Launch.",
    issuer: "Chennai Marketers & Founders × Doing Things AI",
    date: "November 28, 2026",
    time: "9:00 AM – 7:00 PM",
    location: "IIT Madras Research Park, Chennai",
    growthPartner: "Madrasters",
    eventUrl: "https://luma.com/yvcaohp5",
    gradeOrResult: "Entrepreneurship Exposure",
    description:
      "Participated in an intensive 10-hour startup-building event at IIT Madras Research Park, Chennai, organized by Chennai Marketers & Founders and Doing Things AI, sponsored by first.new, with Madrasters as the growth partner. The event provided practical exposure to startup opportunity discovery, product ideation, commercial feasibility, rapid prototyping, and entrepreneurial thinking. Interactions with event jury members and members of the first.new founding team offered perspectives on AI product development, startup validation, and the relationship between engineering and business.",
    highlights: [
      "Explored startup opportunity discovery, customer-focused problem solving, and product and market validation.",
      "Practiced commercial feasibility analysis and rapid product development within tight 10-hour constraints.",
      "Examined AI product engineering and engineering-versus-business trade-offs through discussions with jury members.",
      "Interacted with members of the first.new founding team, entrepreneurs, industry professionals, and fellow builders.",
      "Built perspective on the journey from technical prototypes to practical, customer-facing software products.",
    ],
    juryProfiles: [
      {
        name: "Nikhil M",
        role: "Event Juror",
        background:
          "Engineer-marketer with over 15 years of experience in software products and business growth, including launching six software products and scaling business revenue from zero to $300M (per event jury materials).",
      },
      {
        name: "Manick Rajendran",
        role: "Event Juror",
        background:
          "Healthtech entrepreneur, venture builder, and investor; MBA from IIM Bangalore, Founder of Venture Studio, and contributor to founder readiness programs with StartupTN (per event jury materials).",
      },
    ],
    sponsor: {
      name: "first.new",
      url: "https://first.new/",
      description:
        "AI-powered application-building platform designed to help founders transform ideas into functional web applications. Interactions with members of the first.new founding team offered firsthand exposure to the AI product-building ecosystem (event sponsor only; no personal sponsorship, funding, or formal partnership implied).",
    },
    photos: [
      {
        src: "/images/events/10-hour-startup/startup-event-group.webp",
        alt: "Group photograph from the 10-Hour Startup — Build. Ship. Launch. event at IIT Madras Research Park, Chennai, with fellow participants, event jury members, and members of the AI startup ecosystem in front of first.new banners.",
        caption:
          "Group photograph from the 10-Hour Startup event at IIT Madras Research Park, Chennai, with fellow participants, jury members and members of the AI startup ecosystem.",
        width: 1024,
        height: 768,
      },
    ],
  },
  {
    type: "Internship",
    title: "AICTE AI/ML Virtual Internship",
    issuer: "Google for Developers & AICTE",
    date: "2025",
    gradeOrResult: "Structured Learning Program",
    description:
      "Completed a structured virtual internship learning program supported by Google for Developers and AICTE covering core machine learning, deep learning, and applied workflows. Categorized accurately as an educational virtual program rather than formal employment.",
    highlights: [
      "Participated in guided modules spanning supervised learning, neural network foundations, and applied ML workflows.",
      "Completed structured project exercises using Python and Google developer learning resources.",
      "Virtual internship / structured academic learning program (non-employment).",
    ],
  },
  {
    type: "Internship",
    title: "AICTE Cybersecurity Virtual Internship",
    issuer: "Google for Developers & AICTE",
    date: "2025",
    gradeOrResult: "Structured Learning Program",
    description:
      "Completed a structured virtual internship learning program supported by Google for Developers and AICTE covering foundational cybersecurity concepts, vulnerability analysis, and defensive security principles. Categorized accurately as an educational virtual program rather than formal employment.",
    highlights: [
      "Studied foundational threat modeling, network security concepts, and defensive application practices.",
      "Completed guided laboratory modules reinforcing secure software design principles.",
      "Virtual internship / structured academic learning program (non-employment).",
    ],
  },
  {
    type: "Certification",
    title: "AWS Cloud Practitioner Essentials",
    issuer: "Amazon Web Services (AWS)",
    date: "2025",
    gradeOrResult: "Educational Course",
    description:
      "Foundational cloud learning course covering AWS core infrastructure concepts (EC2, S3, RDS, IAM, VPC) and the shared responsibility model.",
    highlights: [
      "Studied cloud shared responsibility concepts, IAM fundamentals, and core AWS service building blocks.",
      "Reviewed basic cloud architecture and cost-awareness principles.",
    ],
  },
  {
    type: "Certification",
    title: "Mastering Generative AI & ChatGPT",
    issuer: "GeeksforGeeks",
    date: "2025",
    gradeOrResult: "Educational Course",
    description:
      "Educational course covering Large Language Models (LLMs), prompt design, retrieval concepts, and generative AI application basics.",
    highlights: [
      "Practiced structured prompting and retrieval-augmented generation fundamentals.",
      "Explored foundational LLM orchestration concepts for software prototyping.",
    ],
  },
  {
    type: "Certification",
    title: "Complete Data Science, Machine Learning, NLP, DL",
    issuer: "Udemy",
    date: "2024 — 2025",
    gradeOrResult: "Educational Course",
    description:
      "Multi-module educational course covering statistics, exploratory data analysis, classical ML algorithms, deep learning, and NLP fundamentals.",
    highlights: [
      "Implemented classical ML pipelines in Python including regression, SVM, decision trees, and neural networks.",
      "Studied core NLP concepts including tokenization, text embeddings, and transformer foundations.",
    ],
  },
  {
    type: "Hackathon",
    title: "RMK Engineering Hackathon — RegShield AML Prototype",
    issuer: "RMK Engineering College",
    date: "February 2026",
    gradeOrResult: "Hackathon Prototype",
    description:
      "Built RegShield, a deterministic 6-layer rule-based Anti-Money Laundering prototype featuring adaptive regulatory threshold shifts, Solidity audit logging, and LLM-assisted STR drafting.",
    highlights: [
      "Designed transparent rule-weighted scoring across structuring, velocity, network cycles, PEP, jurisdiction, and KYC checks.",
      "Implemented an adaptive threshold shift crisis module and interactive Next.js compliance dashboard on synthetic datasets.",
    ],
  },
  {
    type: "Academic",
    title: "B.E. Artificial Intelligence and Machine Learning",
    issuer: "Chennai Institute of Technology (CIT), Chennai",
    date: "2024 — 2028 (Undergraduate)",
    description:
      "Undergraduate degree program focused on artificial intelligence, machine learning, deep learning, computer vision, data structures, algorithms, and software systems.",
    highlights: [
      "Building independent and academic projects spanning agentic AI security, multimodal systems, and applied deep learning.",
      "Coursework grounded in software engineering fundamentals, databases, and machine learning systems.",
    ],
  },
];

export const WRITING: WritingItem[] = [
  {
    slug: "building-smart-biopatch-ai-wearable-wound-monitoring",
    title:
      "Building Smart BioPatch: An AI-Powered Wearable for Intelligent Wound Monitoring",
    publication: "Medium · Technical Writing",
    date: "July 28, 2026",
    readTime: "29 min read",
    summary:
      "A detailed Version 1 proof-of-concept architecture write-up exploring a three-layer antimicrobial hydrogel and pH/temperature/moisture biosensor patch, encrypted BLE telemetry, and a proposed future AI workflow for chronic wound risk monitoring.",
    tags: [
      "Artificial Intelligence",
      "Healthcare",
      "Machine Learning",
      "Biomedical Engineering",
      "Wearable Technology",
    ],
    url: "https://medium.com/@mithrantheking2007/building-smart-biopatch-an-ai-powered-wearable-for-intelligent-wound-monitoring-0067c1d8adee",
    articleContent: [
      "Explores a modular three-layer patch concept combining a replaceable antimicrobial hydrogel matrix, a focused pH/temperature/moisture sensor layer, and a waterproof breathable outer membrane.",
      "Documents why v1 deliberately scopes sensing to pH, localized temperature, and moisture while deferring more complex biomarkers due to wearability, power, calibration, and cost constraints.",
      "Explicitly frames the AI time-series risk pipeline and clinical dashboards as a Version 1 research architecture and future roadmap requiring clinical and regulatory validation before any diagnostic use.",
    ],
  },
  {
    slug: "building-aegisswarm-autonomous-ai-security-engineer",
    title:
      "Building AegisSwarm: An Autonomous AI Security Engineer for Intelligent Vulnerability Detection and Remediation",
    publication: "Medium · Technical Writing",
    date: "July 31, 2026",
    readTime: "12 min read",
    summary:
      "Walks through the AegisSwarm multi-agent cybersecurity prototype—combining Semgrep static scanning, Advocate-vs-Critic LLM debate, CWE/CVE/MITRE ATT&CK enrichment, Docker sandbox PoC validation, and regression verification.",
    tags: [
      "Artificial Intelligence",
      "Cybersecurity",
      "Machine Learning",
      "Software Engineering",
      "DevSecOps",
    ],
    url: "https://medium.com/@mithrantheking2007/building-aegisswarm-an-autonomous-ai-security-engineer-for-intelligent-vulnerability-detection-and-107983be5125",
    articleContent: [
      "Examines why traditional static analysis generates high false-positive volumes and how an Advocate-vs-Critic multi-agent debate step challenges candidate vulnerability hypotheses before further action.",
      "Covers threat intelligence enrichment with CWE, CVE, CVSS, and MITRE ATT&CK context alongside dynamic PoC verification inside isolated Docker sandboxes scored via an Exploit Guidance Score (EGS).",
      "Details the LangGraph state orchestration, patch generation, and regression re-testing workflow aimed at producing evidence-backed developer pull requests.",
    ],
  },
  {
    slug: "clearflow-tn-citizen-first-flood-response-platform",
    title:
      "ClearFlow TN: Building a Citizen-First Flood Response Platform for Tamil Nadu",
    publication: "Medium · Technical Writing",
    date: "August 10, 2026",
    readTime: "12 min read",
    summary:
      "Engineering breakdown of ClearFlow TN, a bilingual English/Tamil waterlogging and flood-response platform built on Node.js, Express, MongoDB (2dsphere), React, and Leaflet with an SMS-OTP citizen-verified resolution loop.",
    tags: [
      "Civic Tech",
      "Software Development",
      "Web Development",
      "MongoDB",
      "React",
    ],
    url: "https://medium.com/@mithrantheking2007/clearflow-tn-building-a-citizen-first-flood-response-platform-for-tamil-nadu-8e0ee63aa55a",
    articleContent: [
      "Addresses the one-way trust gap in monsoon waterlogging portals across Chennai, Kanchipuram, Tiruvallur, and Chengalpattu by letting reporting citizens confirm closure or dispute premature resolutions via a 6-digit OTP.",
      "Describes MongoDB `2dsphere` geospatial duplicate detection (300m radius, 6-hour window, soft-linked without discarding reports) and centralized English/Tamil bilingual UI support.",
      "Explains honest data provenance for reservoir and TNSDMA feeds—explicitly tagging alerts as `source: live` or `source: simulated` whenever fallback simulation is active.",
    ],
  },
];
