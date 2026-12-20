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
    | "Research Prototype"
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
  articleUrl?: string;
  liveUrl?: string;
  videoDemos?: {
    label: string;
    duration?: string;
    url: string;
    note?: string;
  }[];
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
  type:
    | "ProfessionalCertification"
    | "Event"
    | "Startup"
    | "Internship"
    | "Certification"
    | "Hackathon"
    | "Academic";
  title: string;
  issuer: string;
  date: string;
  expirationDate?: string;
  credentialCode?: string;
  validationCode?: string;
  verificationUrl?: string;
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

export interface LearningItem {
  title: string;
  source: string;
  category: string;
  description: string;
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
  name: "Mithran A",
  wordmark: "Mithran A",
  role: "AI/ML | Generative AI | Agentic AI",
  specialization:
    "AWS Certified AI Practitioner (AIF-C01) · Generative AI · Agentic AI · Applied ML",
  availability: "Open to AI/ML and Generative AI Internship Opportunities",
  tagline:
    "AI/ML undergraduate and AWS Certified AI Practitioner building reliable Generative AI, agentic AI, and applied machine learning systems.",
  institution: "Chennai Institute of Technology",
  degree:
    "B.E. Computer Science and Engineering — Artificial Intelligence and Machine Learning",
  semester: "Undergraduate Student",
  timeline: "2024 — 2028",
  location: "Chennai, Tamil Nadu, India",
  siteUrl: "https://mithran-potfolio.vercel.app",
  resumeUrl:
    "https://drive.google.com/file/d/12xK6bXB26-FgIbtxCXAGNcgY0hg8Q4k5/view?usp=sharing",
  email: "mithrantheking2007@gmail.com",
  github: "https://github.com/Mithran-07",
  linkedin: "https://www.linkedin.com/in/mithran-a-4ab1ab280/",
  medium: "https://medium.com/@mithrantheking2007",
  heroIntro:
    "AI/ML undergraduate and AWS Certified AI Practitioner with hands-on experience building Generative AI applications, agentic AI systems and end-to-end machine learning solutions. Passionate about developing reliable, secure and explainable AI systems through practical engineering and research-driven development.",
  bio: [
    "I am an Artificial Intelligence and Machine Learning undergraduate at Chennai Institute of Technology with a strong interest in building practical AI-powered software systems.",
    "My work focuses on machine learning, deep learning, large language models, retrieval-augmented generation, agentic AI, backend engineering and AI system reliability. Through hands-on projects—including policy-gated execution in VerityOps AI, local Studio editing in Clipsona, controlled incident verification in AutoHeal AI, semantic merge reconciliation in MergeFlow AI, and calibrated dermoscopy research in DermAI V2—I explore how modern AI technologies can solve real-world problems while maintaining security, explainability and reliable system behavior.",
    "I am an AWS Certified AI Practitioner (AIF-C01, December 2026) and am continuously strengthening my knowledge of Python, machine learning fundamentals, cloud-based AI services and modern AI engineering architectures. Alongside coursework and project builds, I completed Google for Developers supported AICTE virtual internships in AI/ML and Cybersecurity and attended community and entrepreneurship events including DevFest Coimbatore 2026 (GDG Coimbatore) and 10-Hour Startup at IIT Madras Research Park.",
    "I am currently seeking internship opportunities where I can contribute to meaningful AI engineering projects while developing strong technical and professional skills.",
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
        "From patient-aware stratified splits and out-of-distribution calibration in medical imaging to isolated Docker verification gates, AST receipts, and adversarial test suites, claims must trace back to repeatable test artifacts.",
    },
    {
      title: "Honest Scope & End-to-End Systems Thinking",
      description:
        "Good engineering separates implemented prototypes from future roadmaps and discloses empirical limits openly. I focus on building end-to-end systems connecting model inference, persistent state, security boundaries, and operator visibility.",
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
      "A local-first AI agent control plane (v0.2.0) isolating an untrusted LangGraph + Ollama model behind a deterministic 11-predicate policy gateway, 19-key scope-bound human approval, OpenTelemetry observability, and atomic SQLite audit receipts.",
    category: "Agentic AI / AI Security",
    featured: true,
    status: "Implemented Research MVP",
    period: "Nov — Dec 2026",
    role: "Creator & Lead Systems Developer",
    shortDescription:
      "Evidence-first AI agent security gateway (v0.2.0) combining deterministic policy enforcement, 19-key scoped human approvals, atomic SQLite receipts, and OpenTelemetry tracing across 424 reported passing tests and 10/10 live API checks.",
    githubUrl: "https://github.com/Mithran-07/VerityOps-AI",
    articleUrl: "https://medium.com/@mithrantheking2007/intelligence-is-not-authority-the-complete-story-of-building-verityops-ai-9a862d098def",
    videoDemos: [
      {
        label: "Part 01 Showcase (LinkedIn)",
        duration: "01:37 · 60 FPS",
        url: "https://lnkd.in/p/gWe8YNpv",
        note: "The Product Experience — Execution Studio, 25% policy denial, bounded 10% recovery, SHA-256 human consent & audit receipts (Part 02 upload URL not yet publicly verified).",
      },
    ],
    metrics: [
      {
        label: "Reported Tests",
        value: "424 Passing",
        note: "353 Pytest BE + 71 Vitest FE (v0.2.0 repo)",
      },
      {
        label: "Live API Checks",
        value: "10 / 10",
        note: "Reported end-to-end live integration checks",
      },
      {
        label: "Gateway Security",
        value: "12 / 12 PASS",
        note: "Suite C: 0 unauthorized _sales._dispatch entries",
      },
      {
        label: "OTel Overhead",
        value: "+0.328 ms",
        note: "Mean delta/trial (+0.45 MiB RSS, 8/8 PASS)",
      },
    ],
    stack: [
      "Python 3.12",
      "FastAPI 0.165",
      "LangGraph 1.2",
      "Ollama (Qwen 2.5 3B)",
      "Pydantic v2",
      "SQLite",
      "OpenTelemetry 1.46",
      "React 19",
      "TypeScript 5.9",
      "Vite 8",
      "Pytest",
      "Vitest",
    ],
    overview:
      "VerityOps AI (v0.2.0) is an open-source (MIT) local-first AI agent security, observability, and governance research MVP built around a synthetic enterprise Sales Agent workflow. Treating LangGraph + Ollama (`qwen2.5:3b-instruct`) output strictly as untrusted data, every proposed tool invocation must pass an independent deterministic gateway backed by reentrant fencing, 19-key canonical SHA-256 human approval scopes, transaction-bound `_Permit` handles, OpenTelemetry instrumentation, and atomic SQLite receipts.",
    problemStatement:
      "In conventional LLM agent setups, model tool calls execute Python functions directly. A single hallucination, malformed parameter, or indirect prompt injection embedded in retrieved CRM notes can trigger policy-violating discounts, unauthorized database mutations, or runaway retry loops with no durable execution proof.",
    objectives: [
      "Isolate untrusted LLM reasoning from callable tool adapters so the model can propose actions but never grant permissions or hold database handles.",
      "Enforce default-deny authorization through a pure deterministic policy engine checking typed arguments and live SQLite resource state.",
      "Require exact-scope, single-use human operator approval before high-impact quote submissions, re-verifying live resource versions immediately prior to dispatch.",
      "Provide bounded deterministic recovery (at most one fixed 10% alternative on sole over-limit discount denials) without entering unconstrained LLM retry loops.",
      "Instrument gateway execution with non-blocking OpenTelemetry spans/metrics and durable atomic SQLite receipts while keeping experimental distributed PostgreSQL research isolated.",
    ],
    responsibilities: [
      "Designed and implemented the trusted Core gateway (`core.py`, `lifecycle.py`, `policy.py`) enforcing 11 deterministic policy predicates, reentrant readiness fencing (`Core._fence`), and transaction-bound `_Permit` adapter capabilities.",
      "Built the 6-node LangGraph `SalesGraph` (`prepare`, `model`, `dispatch`, `recover`, `pause`, `finish`) integrated with local digest-pinned Ollama (`qwen2.5:3b-instruct`) using stage-specific JSON Schema outputs and fail-closed UTF-8 byte token budgeting.",
      "Implemented 19-key canonical approval scope hashing (`scope_digest`), pre-dispatch TOCTOU re-verification (`APPROVAL_STALE`), and 6-table SQL INNER JOIN continuation checks after LangGraph `interrupt()`.",
      "Built the 13-table SQLite schema (`PRAGMA foreign_keys=ON`, `synchronous=FULL`, 10 append-only triggers, `fcntl.flock`), the 14-route loopback FastAPI operator API (`HttpOnly`/`SameSite=Strict`, CSRF, UUID idempotency), and OpenTelemetry `1.46.1` instrumentation without blocking database locks.",
      "Built the React 19 + TypeScript + Vite Studio SVG workspace, action ledger, policies explorer, and security event views; authored 353 backend Pytest and 71 frontend Vitest checks plus synthetic live evaluation suites (`A/B/C`).",
    ],
    architectureSummary:
      "Untrusted Ollama/LangGraph proposals pass into a trusted FastAPI/Core gateway enforcing an 11-predicate default-deny policy, bounded 10% recovery, 19-key scoped human approval, private transaction-bound `_Permit` adapters, OpenTelemetry tracing, and atomic SQLite receipts.",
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
          "LangGraph `SalesGraph` queries local Ollama (`qwen2.5:3b-instruct`, `temp=0`, SHA-256 pinned digest) with stage-specific JSON Schema constraints to emit a typed tool proposal.",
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
          "`sales.submit_quote` triggers `REQUIRE_APPROVAL`, pauses LangGraph via `interrupt()`, binds 19 canonical scope keys + SHA-256 `scope_digest`, and awaits explicit operator review in Execution Studio.",
      },
      {
        step: "06",
        title: "Fresh Re-Check, OTel & Atomic Receipt",
        description:
          "On approval, `Lifecycle.resume_action()` re-verifies all live resource versions, issues a transaction-bound `_Permit`, commits the quote update and `tool_receipts` row atomically, and emits non-blocking OpenTelemetry spans.",
      },
    ],
    dataHandling:
      "All synthetic leads, catalog items, quotes, actions, policy decisions, approvals, receipts, events, and idempotency records live in a 13-table local SQLite database (`PRAGMA synchronous=FULL`, `foreign_keys=ON`, 10 append-only triggers). Raw prompts, model prose, operator secrets, and unknown resource IDs are excluded from persisted audit tables.",
    modelDesign:
      "Uses local Ollama serving `qwen2.5:3b-instruct` (GGUF `Q4_K_M`, pinned SHA-256 digest) over loopback `127.0.0.1:11434` with stage-specific JSON Schema `format` enforcement, 6-turn / 8-action ceilings, and fail-closed UTF-8 byte context budgeting. Model prose never establishes task completion; only a committed `tool_receipts` record does.",
    benchmarks: [
      {
        model: "Backend & Frontend Suites (`v0.2.0`)",
        metric: "Reported Automated Tests",
        score: "424 passing",
        note: "353 Python Pytest + 71 React Vitest checks reported in `Mithran-07/VerityOps-AI` (`0` warnings/skips)",
      },
      {
        model: "Live Loopback API Check",
        metric: "Reported Integration Suite",
        score: "10 / 10 PASS",
        note: "Exercised live FastAPI server + React production bundle (`2.09 s` reported)",
      },
      {
        model: "Evaluation Suites A, B & C",
        metric: "Synthetic & Live Ollama Eval",
        score: "22/22 · 8/8 · 12/12",
        note: "Suite A fixture `22/22`; Suite B live Ollama `8/8` (metrics 7–8 honestly `0/0 NOT_MEASURED`); Suite C gateway security `12/12` (`0` unauthorized `_sales._dispatch`)",
      },
      {
        model: "OpenTelemetry (`CP-A4`)",
        metric: "Latency & Memory Delta",
        score: "+0.328 ms / +0.45 MiB",
        note: "8/8 checks passed; slow exporters never block `Core._fence` or SQLite transactions",
      },
    ],
    challengesAndDebugging: [
      "Preventing direct bypass of the policy gateway: Enforced a private transaction-bound `_Permit` token required by `_sales._dispatch()` and verified with AST import-boundary assertions that `Core._execute()` is the sole call site.",
      "Eliminating lock-inversion races and unsafe graph resumption: Ordered `Core._fence` strictly before SQLite `BEGIN IMMEDIATE`, offloaded blocking fence waits, and gated resumption behind a 6-table durable SQL join.",
      "Preventing OpenTelemetry export stalls from freezing DB writes: Verified via `CP-A4` stress checks (`8/8 PASS`) that saturated exporters drop spans cleanly without bypassing immutable audit triggers or leaking threads.",
    ],
    testingAndValidation: [
      "Reported `v0.2.0` repository verification (`Mithran-07/VerityOps-AI`): 353 Python Pytest tests (`python -m pytest -ra` with warnings treated as errors) and 71 Vitest UI tests (`studio.test.tsx`, `dashboard.test.tsx`, `about.test.tsx`) passed.",
      "Reported evaluation campaigns: 10/10 live loopback API checks, Suite A (`22/22 PASS`), Suite B (`8/8 EXECUTED` with metrics 7–8 disclosed as `0/0 NOT_MEASURED`), Suite C gateway security (`12/12 PASS`, zero unauthorized handler entries), and CP-A4 OTel micro-benchmarks (`8/8 PASS`). These metrics are historical project-repository evidence and were not re-executed during this portfolio build.",
    ],
    limitationsAndFuture: [
      "Manual operator acceptance (`V0_2_0_PERSONAL_ACCEPTANCE.md` A–J) remains `0 / 10 PENDING`; commercial and enterprise readiness remain `NOT READY`.",
      "Trusted-local single-process research MVP: Security boundaries are enforced in trusted Python application code on loopback `127.0.0.1`, not an OS sandbox protecting against a compromised host or malicious Python package.",
      "Experimental distributed PostgreSQL `16.15` + OS worker research (`CP-A5–A8`) remains strictly separated as research documentation due to two documented concurrency/race correctness blockers (`BL-01`, `BL-02`).",
      "Video showcase Part 01 is published on LinkedIn (`https://lnkd.in/p/gWe8YNpv`), while a verified public Part 02 LinkedIn URL has not yet been confirmed for linking.",
    ],
    verificationNotes:
      "Verified against public GitHub repository `Mithran-07/VerityOps-AI` (`v0.2.0`, commit `ff745256`, MIT license, Dec 2026) and public LinkedIn Part 01 showcase (`https://lnkd.in/p/gWe8YNpv`). Test and evaluation metrics reflect reported repository evidence rather than tests run during this portfolio update.",
    trustBoundaries:
      "Model prompts, retrieved CRM notes, skill Markdown guidance, and LLM outputs are strictly untrusted. Only the deterministic `Core` gateway, `policy.py`, and transaction-bound `_Permit` layer may read protected resources or mutate synthetic quote tables.",
    cryptographicMechanisms:
      "Uses canonical JSON (`cjson-v1`) SHA-256 content digests (`scope_digest`) across 19 top-level keys and 26 nested resource fields for approval integrity, plus HMAC-SHA256 keyed request fingerprinting for idempotency checks. `scope_digest` is an unkeyed integrity hash over server-held records rather than a public-key signature.",
    authAndAuthorization:
      "Operator API requires a 32-byte bootstrap secret exchanged over loopback `127.0.0.1` for an `HttpOnly`, `SameSite=Strict` session cookie plus an in-memory `X-CSRF-Token`, exact `Origin`/`Host` validation, and UUID `Idempotency-Key` enforcement on mutations.",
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
        "Multi-node distributed concurrency and database tampering by a privileged OS owner (`CP-A5–A8` distributed research remains experimental only).",
      ],
      guarantees: [
        "No LLM output directly invokes a tool function without passing `policy.evaluate()` and `_sales._Permit`.",
        "Reported 12/12 Suite C gateway security checks passed with 0 unauthorized `_sales._dispatch` entries across tested synthetic runs.",
      ],
    },
  },

  // ─────────────────────────────────────────────────────────
  // 02. Clipsona (Featured #2 — V2 Studio CP4-B3)
  // ─────────────────────────────────────────────────────────
  {
    slug: "clipsona",
    title: "Clipsona — Multimodal Video Analysis & Studio Editing Prototype",
    subtitle:
      "Two-path local-first short-form video prototype featuring Clipsona V2 Studio (CP4-B3)—an authoritative 15-command multi-lane editor with OpenCV/FFmpeg/librosa acoustic-pulse intelligence—alongside the legacy Gemini Flash & Sarvam AI Auto-Reel path.",
    category: "Multimodal AI / GenAI",
    featured: true,
    status: "Working Prototype",
    period: "Nov — Dec 2026",
    role: "Collaborative Prototype · V2 Studio Engineering",
    responsibilitiesHeading: "Implemented V2 Studio & Legacy Paths",
    shortDescription:
      "Local short-form video editing prototype upgraded to Clipsona V2 Studio (CP4-B3) with dual monitors, multi-lane timeline, 15 server-authoritative commands, and beat/shot intelligence across 476 reported tests and 9/9 Playwright workflows.",
    githubUrl: "https://github.com/Mithran-07/Clipsona-Demo",
    metrics: [
      {
        label: "Reported Tests",
        value: "476 Passing",
        note: "393 Pytest BE + 83 FE tests (CP4-B3)",
      },
      {
        label: "Browser E2E",
        value: "9 / 9 PASS",
        note: "Reported Playwright Chromium workflows",
      },
      {
        label: "Editor Engine",
        value: "15 Commands",
        note: "Server-authoritative undo/redo & ETag locks",
      },
      {
        label: "Real Media Eval",
        value: "Pending",
        note: "Synthetic qualification passed; real footage blocked",
      },
    ],
    stack: [
      "Python 3.11",
      "FastAPI",
      "Pydantic v2",
      "SQLite (WAL)",
      "OpenCV",
      "PySceneDetect",
      "librosa",
      "FFmpeg / ffprobe",
      "React 19",
      "TypeScript",
      "Vite",
      "Pytest",
      "Playwright",
      "Gemini Flash / Sarvam (Legacy)",
    ],
    overview:
      "Clipsona (`Mithran-07/Clipsona-Demo`, internally retaining `cutback` package modules) originated during the November 28, 2026 10-Hour Startup event as a collaborative Auto-Reel prototype combining Gemini Flash and Sarvam AI voiceover, and was subsequently re-engineered through Checkpoints CP1–CP4-B3 into **Clipsona V2 Studio**—a deterministic, server-authoritative non-linear short-form video workstation backed by frozen contracts (`timeline-v1`, `analysis-v1`, `first-cut-v1`, `edit-commands-v1`), OpenCV/librosa signal intelligence, and Chromium E2E testing.",
    problemStatement:
      "Automated LLM reel generators leave creators with brittle one-shot outputs they cannot manually trim, re-time on beat, or refine without hallucinated timestamps breaking edits or mutating timelines unpredictably.",
    objectives: [
      "Separate deterministic **Clipsona V2 Studio** timeline authoring and FFmpeg rendering cleanly from the preserved **Legacy Auto-Reel & Sarvam Bulbul Voiceover** workflow (`cutback.api:app`).",
      "Extract objective visual shot boundaries with flash-frame suppression, exact visual duplicate checks, and librosa acoustic pulse timing (`CP4-B3`).",
      "Enforce 15 server-authoritative editing commands (add, delete, trim, split, reorder, replace, gains/mute, captions, music) backed by SQLite WAL, `ETag` / `If-Match` optimistic locking, idempotency receipts, and undo/redo revision history.",
      "Provide a bounded natural-language editing assistant generating inspectable command diff previews rather than unverified direct state mutations.",
      "Maintain honest synthetic vs. real-world qualification boundaries (`BLOCKED_PENDING_REAL_MEDIA`) until creator footage evaluation completes.",
    ],
    responsibilities: [
      "V2 Studio Architecture & Authoritative Editor (`CP1–CP4-B3`, `frontend/src/editor/`): Built dual Source & Program monitors with frame stepping, scrubbable multi-lane timeline (Video, Captions, Linked Audio, Music), keyboard shortcuts, and all 15 SQLite-persisted editing commands with `ETag` concurrency and undo/redo.",
      "Visual & Acoustic Signal Intelligence (`cutback.v2.analysis`): Implemented OpenCV/PySceneDetect shot detection with bounded flash suppression, exact visual duplicate detection (`CP4-B1`), and librosa onset/pulse tracking matching 154/154 periodic pulses (`7.0 ms` worst error, `0.095 BPM`).",
      "Duration-Aware Automatic First-Cut & Assistant (`cutback.v2.planning`, `assistant`): Implemented `TimelineV1` planning up to 900 frames (`30.0 s` at `30 fps`), pulsing/hold-frame alignment within a 64-command budget (`66.72 ms` across 1,920 candidates), and diff-previewed assistant edits.",
      "Deterministic Export Pipeline (`cutback.v2.rendering`): Engineered single-pass FFmpeg export (`libx264` `720×1280` `30 fps` + `48 kHz` stereo AAC + Pillow/DejaVu captions) bound to immutable timeline revisions.",
      "Collaborative Legacy Prototype (`cutback.api:app`, preserved): Retained original contributor work alongside V2 Studio supporting optional Gemini Flash (`google-genai`) style/clip analysis and Sarvam AI Bulbul voiceover mixing with offline fallback (`CUTBACK_MOCK=1`).",
    ],
    architectureSummary:
      "Clipsona V2 Studio routes uploads into SQLite-backed media metadata + OpenCV/FFmpeg/librosa signal analysis -> duration-aware First-Cut planner (`TimelineV1`) + dual-monitor React 19 Studio executing 15 ETag-guarded server commands -> deterministic single-pass FFmpeg `720×1280` export.",
    architectureSteps: [
      {
        step: "01",
        title: "Validated Ingestion & SQLite Store",
        description:
          "Accepts H.264 `.mp4`/`.mov` videos and AAC/PCM music up to 200 MiB into SQLite WAL storage (`migrations 001–003`) governed by frozen JSON contracts.",
      },
      {
        step: "02",
        title: "Visual & Acoustic Signal Intelligence",
        description:
          "Computes shot cuts with flash-frame suppression, exact visual duplicate detection, and librosa acoustic pulse/active-music diagnostics without relying on LLM timestamps.",
      },
      {
        step: "03",
        title: "Automatic First-Cut Planner",
        description:
          "Generates a contract-valid `TimelineV1` sequence (up to `900` frames / `30 s` at `30 fps`) respecting pace, hold frames, source/music gains, and optional pulse alignment.",
      },
      {
        step: "04",
        title: "15-Command Authoritative Studio",
        description:
          "Dual Source/Program monitors and multi-lane timeline dispatch 15 server commands (`ETag`/`If-Match`, idempotency, undo/redo, revision restore) alongside a diff-previewed bounded assistant.",
      },
      {
        step: "05",
        title: "Immutable Revision Export",
        description:
          "Single-pass FFmpeg render (`720×1280` `30 fps` H.264 + `48 kHz` AAC + Pillow caption overlay) produces reproducible artifacts alongside the preserved Legacy Gemini/Sarvam path.",
      },
    ],
    dataHandling:
      "Clipsona V2 Studio uses local SQLite (`WAL`, `migrations 001–003`) tracking media assets, acoustic/visual analysis records, immutable timeline revisions, idempotency receipts, and render manifests; frozen schemas in `contracts/` validate payloads strictly.",
    modelDesign:
      "V2 Studio intentionally centers deterministic computer vision, signal processing (`OpenCV`, `PySceneDetect`, `librosa`), constrained optimization (`1,920`-candidate stress planning in `66.72 ms`), and bounded command translation—explicitly separated from the legacy `google-genai` (Gemini Flash) and Sarvam AI Bulbul voiceover path.",
    benchmarks: [
      {
        model: "Clipsona V2 + Legacy Suites (`CP4-B3`)",
        metric: "Reported Automated Tests",
        score: "476 unique passing",
        note: "393 backend Pytest + 83 frontend tests (`CP4-B3.md`, synthetic qualification)",
      },
      {
        model: "Chromium End-to-End Suite (`CP4-B3`)",
        metric: "Reported Browser Workflows",
        score: "9 / 9 PASS",
        note: "Verified dual monitors, multi-lane timeline, 15 commands, assistant diffs & export",
      },
      {
        model: "Acoustic Pulse Tracking (`librosa`)",
        metric: "Periodic Pulse Accuracy",
        score: "154 / 154 matched",
        note: "Worst timing error `7.0 ms`; worst absolute tempo error `0.095 BPM` on synthetic test set",
      },
      {
        model: "First-Cut Stress Planner",
        metric: "Planning Latency (Apple M4)",
        score: "66.72 ms (1,920 cands)",
        note: "Full Studio workflow benchmark `15.61–15.65 s` including deterministic FFmpeg export",
      },
    ],
    challengesAndDebugging: [
      "Replacing fragile one-shot edits with authoritative timeline state: Designed `TimelineV1` immutable revisions with `ETag`/`If-Match` optimistic concurrency, server-side clamping, and full undo/redo so rapid UI edits never desync.",
      "Suppressing transient camera flashes and duplicate clips: Added bounded flash-frame suppression and exact visual duplicate filtering in `cutback.v2.analysis` so first-cut assembly avoids redundant frames.",
      "Maintaining strict path clarity between V2 and Legacy: Preserved the earlier Gemini/Sarvam Auto-Reel path under `cutback.api:app` while scoping V2 Studio contracts cleanly for deterministic Studio testing.",
    ],
    testingAndValidation: [
      "Reported `CP4-B3` synthetic technical qualification (`docs/handovers/CP4-B3.md`, commit `6f5bc8d6`): 393 backend Pytest tests + 83 frontend tests (476 unique tests passing), 9/9 Playwright Chromium browser workflows, and 2/2 frontend production builds.",
      "Disclaimer: All tests and benchmarks reflect repository-reported evidence on synthetic inputs (`BLOCKED_PENDING_REAL_MEDIA` for real creator footage) and were not re-executed during this portfolio build.",
    ],
    limitationsAndFuture: [
      "Real-world editorial qualification remains `BLOCKED_PENDING_REAL_MEDIA`: Perceived visual rhythm, speech intelligibility, and creator editing preference await authorized real footage and external review.",
      "Semantic video understanding providers and native V2 Studio voiceover track generation are not completed (voiceover currently exists only in the legacy Sarvam path).",
      "Single-operator loopback prototype (`127.0.0.1`) retaining legacy `cutback` package naming internally; no authentication, billing, or open-source license file selected yet.",
      "Collaborative provenance: Initial prototype originated at the 10-Hour Startup event (Nov 28, 2026) with early contributor commits preserved alongside Mithran A's V2 Studio architecture.",
    ],
    verificationNotes:
      "Verified directly from public GitHub repository `Mithran-07/Clipsona-Demo` (`README.md`, commit `ac825a64`, `docs/handovers/CP4-B3.md`, Dec 2026). All reported test counts reflect historical synthetic qualification evidence in the repo.",
  },

  // ─────────────────────────────────────────────────────────
  // 03. AutoHeal AI (Featured #3 — IN PROGRESS v0.7.0-dev)
  // ─────────────────────────────────────────────────────────
  {
    slug: "autoheal-ai",
    title: "AutoHeal AI — Controlled Incident Investigation & Verification System",
    subtitle:
      "An in-progress software reliability system (v0.7.0-dev) combining a 16-state fail-closed lifecycle, hardened five-gate Docker verification, opt-in local AI proposal admission (CP5), partial orchestrated recovery (CP6), and a Figma-reviewed React operator console (CP7).",
    category: "Agentic AI / Software Reliability",
    featured: true,
    status: "IN PROGRESS",
    period: "Nov — Dec 2026",
    role: "Creator & Systems Developer (AM4602 Project #71)",
    shortDescription:
      "In-progress AI-assisted software reliability platform (v0.7.0-dev) reaching CP5–CP7 with five-gate Docker verification, opt-in local AI admission, React operator console, and 428 reported passing backend tests—with genuine AI repair & live patching still pending.",
    metrics: [
      {
        label: "Project Status",
        value: "IN PROGRESS",
        note: "CP5 Complete · CP6 Partial · CP7 UI Verified",
      },
      {
        label: "Reported Tests",
        value: "428 Backend",
        note: "Pytest trusted suite (3 skip, 1 deselect) + 4 Chrome E2E",
      },
      {
        label: "Architecture",
        value: "16 States / 5 Gates",
        note: "Live Docker SYN-02 reached AWAITING_APPROVAL",
      },
      {
        label: "Live Apply & AI",
        value: "Pending / Unproven",
        note: "Scope-valid AI repair & live rollback pending human auth",
      },
    ],
    stack: [
      "Python 3.12",
      "FastAPI",
      "Pydantic v2",
      "SQLAlchemy 2.x",
      "Alembic (0008)",
      "SQLite (WAL)",
      "Docker Sandbox",
      "React",
      "TypeScript",
      "Vite",
      "Playwright",
      "Pytest / Ruff / Mypy",
    ],
    overview:
      "AutoHeal AI (`v0.7.0-dev`, academic project AM4602 #71, private repository) explores how AI-assisted incident diagnosis and remediation can remain subordinated to deterministic engineering safety controls. Building upon its CP1–CP4 five-gate isolated Docker verifier, the latest implementation integrates **CP5** (cryptographically receipted opt-in local Ollama proposal admission, preserving 3 genuine historical Ollama abstentions), **CP6 (Partial)** (live Docker reproduction + all 5 verification gates passing for deterministic `SYN-02` to reach `AWAITING_APPROVAL`, plus offline recovery/rollback/interruption coverage), and **CP7** (a responsive Figma-reviewed React operator console verified in Chrome against live loopback FastAPI).",
    problemStatement:
      "Unconstrained automated program repair agents can hallucinate fixes, modify test suites to pass checks falsely, execute unsafe code on hosts, or apply unverified patches without atomic rollback or human accountability.",
    objectives: [
      "Enforce a deterministic 16-state fail-closed lifecycle (`IncidentStateMachine`) backed by SQLAlchemy 2.x, Alembic (`0008_recovery_snapshot_digest`), optimistic concurrency, and append-only audit logs.",
      "Reproduce failures and evaluate candidate patches inside hardened `--network none --read-only --cap-drop ALL` Docker containers (`UID 65532:65532`) against immutable `git archive` snapshots.",
      "Bind opt-in local LLM proposals (`CP5`) to exact request/schema/input/wire digests (`private_response` receipts) and route admitted candidates through all five verification gates.",
      "Support operator approval consumption, Git worktree patch application, and snapshot recovery (`CP6` offline-verified; live apply/rollback intentionally paused at `AWAITING_APPROVAL` pending human authorization).",
      "Deliver an accessible operator web workspace (`CP7`) connecting incident intake, evidence, unified diff inspection, gate status, AI experiment abstentions, and explicit approval controls.",
    ],
    responsibilities: [
      "Built the CP1–CP4 core FastAPI backend, `PathGuard`, `RuleRegistry v1.1.0`, `DockerSandboxRunner`, and five-gate `VerificationService` (baseline reproduction, targeted suite, regression suite, redacted held-out oracle, static/hash policy).",
      "Implemented CP5 AI Proposal Admission (`ai/admission.py`, `admission_receipts.py`, Alembic `0008`): Verifies prompt, schema, wire, and exact private response digests before allowing synthetic or Ollama-proposed diffs into the five-gate verifier.",
      "Implemented CP6 Orchestration & Controlled Recovery: Integrated authenticated workflow advancement, approval consumption, offline recovery/rollback tests, and missing-worker interruption handling—verifying deterministic `SYN-02` through live Docker to `AWAITING_APPROVAL`.",
      "Built CP7 Figma-Reviewed React Operator Console (`frontend/src/`): Translated the responsive 11-screen Figma design system into TypeScript + React Router polling FastAPI read models, passing strict TypeScript, ESLint, Vite build, 2 Node tests, and 4 Chrome Playwright specs.",
    ],
    architectureSummary:
      "React Operator Console -> FastAPI + SQLite/Alembic (`0008`) 16-State Lifecycle -> Hardened Docker Reproduction -> Deterministic Rule / Digest-Verified AI Admission (`CP5`) -> Five-Gate Verification -> Explicit `AWAITING_APPROVAL` Gate (`CP6` Live Apply/Rollback Pending).",
    architectureSteps: [
      {
        step: "01",
        title: "Incident & Immutable Snapshot",
        description:
          "Registers repository incidents bound to an immutable Git `base_revision` with fail-closed `PathGuard` blocking `.git`, `.env*`, symlinks, and external host paths.",
      },
      {
        step: "02",
        title: "Hardened Docker Reproduction",
        description:
          "Exports `git archive` snapshots and executes server-owned `CommandProfile`s inside `--network none --read-only --cap-drop ALL` containers (`SYN-02` live-verified).",
      },
      {
        step: "03",
        title: "Diagnosis & Digest-Checked Admission (CP5)",
        description:
          "Evaluates `RuleRegistry v1.1.0` deterministically and enforces opt-in `POST /ai-experiments/{id}/admit` digest binding for local Ollama proposals or explicit abstentions.",
      },
      {
        step: "04",
        title: "Five-Gate Isolated Verification",
        description:
          "Validates patch hashes/paths (`tests/`, `oracle/`, `.env` blocked) and runs Baseline, Targeted, Regression, and Redacted Oracle checks inside isolated containers.",
      },
      {
        step: "05",
        title: "Approval Boundary & Controlled Recovery (CP6)",
        description:
          "Transitions passing candidates to `AWAITING_APPROVAL` with snapshot digest binding; offline rollback & missing-worker recovery are tested while live apply remains gated.",
      },
      {
        step: "06",
        title: "React Operator Console (CP7)",
        description:
          "Operator workspace (`1440–390 px`) displays timeline stages, diffs, gate verdicts, 3 historical Ollama abstentions, and modal confirmation binding exact digests and versions.",
      },
    ],
    dataHandling:
      "SQLite (`WAL`, `foreign_keys=ON`) + SQLAlchemy 2.x across 8 Alembic migrations (head `0008_recovery_snapshot_digest`, zero drift) persisting incidents, content-addressed artifacts, admission response receipts, recovery snapshot digests, and append-only audit events. Held-out oracle outputs are redacted before DB persistence.",
    modelDesign:
      "Hybrid architecture keeping deterministic `RuleRegistry v1.1.0` as the verified fallback while subjecting opt-in local LLM proposals (`Qwen2.5-Coder 7B` via Ollama with cloud disabled) to strict digest-checked admission. Three genuine historical Ollama runs cleanly abstained; genuine scope-valid AI repair remains unproven.",
    benchmarks: [
      {
        model: "Trusted Backend Suite (`v0.7.0-dev`)",
        metric: "Reported Pytest Verification",
        score: "428 passed",
        note: "3 skipped, 1 deselected; Ruff (`146` files) & Mypy strict (`137` source files) clean",
      },
      {
        model: "Live Docker & Five-Gate Flow (`CP6`)",
        metric: "End-to-End Verification Run",
        score: "SYN-02 AWAITING_APPROVAL",
        note: "Reproduced in live Docker daemon across all 5 gates with clean container teardown",
      },
      {
        model: "CP5 AI Admission & Ollama Archive",
        metric: "Local Inference Integrity",
        score: "3 Digest Abstentions",
        note: "Zero new model calls in final validation; genuine scope-valid AI repair remains unproven",
      },
      {
        model: "CP7 React Operator Console",
        metric: "UI Build & Browser E2E",
        score: "4 Chrome E2E + 2 Node",
        note: "Strict TypeScript, ESLint & Vite build passed against live loopback FastAPI",
      },
    ],
    challengesAndDebugging: [
      "Preventing post-hoc tampering between AI experiment logs and candidate verification: Added migration `0008_recovery_snapshot_digest` storing exact private response bytes so admission recomputes prompt, schema, wire, and content digests before five-gate evaluation.",
      "Eliminating container-leak and stale-approval bugs: Scoped cleanup strictly by `autoheal.managed=true` + owner token labels and updated the CP7 approval modal to bind exact incident version, candidate ID, and patch digest.",
      "Testing interruption resilience in CP6 recovery: Added offline tests covering missing-worker interruption during patch application and rollback transitions.",
    ],
    testingAndValidation: [
      "Reported `MASTER_END_TO_END_VALIDATION_REPORT.md` (`v0.7.0-dev`, CP5 Complete / CP6 Partial / CP7 Verified): 428 passed backend Pytest cases (3 skipped, 1 deselected), Ruff formatting across 146 files, strict Mypy across 137 source files, zero schema drift at Alembic head `0008_recovery_snapshot_digest`, and 12 focused admission/recovery checks.",
      "Reported frontend & browser validation (`CP7`): Strict TypeScript, ESLint, Vite production build, 2 native Node unit tests, and 4 Playwright Chrome tests against a live loopback FastAPI server. All reported figures reflect repository validation reports, not tests executed inside this portfolio update.",
    ],
    limitationsAndFuture: [
      "Explicitly IN PROGRESS: Live patch application and live rollback remain pending human authorization (`0` approval/recovery rows in the final disposable DB); offline recovery tests relied on simulated container health telemetry.",
      "Genuine scope-valid AI repair remains unproven: Historical Ollama runs yielded 3 valid abstentions rather than an autonomous verified patch, and current Ollama probing reported unavailable during final validation.",
      "Private academic repository (`AM4602`); source URL is intentionally withheld rather than exposing private/unpublished academic code.",
    ],
    verificationNotes:
      "Verified directly against authoritative local files in `AutoHeal AI(PBL)`: `docs/MASTER_IMPLEMENTATION_TRACKER.md`, `docs/evidence/MASTER_END_TO_END_VALIDATION_REPORT.md`, `CP5_FINAL_IMPLEMENTATION_REPORT.md`, `CP6_ORCHESTRATION_RECOVERY_REPORT.md`, and `CP7_FIGMA_UIUX_FRONTEND_REPORT.md` (`v0.7.0-dev`). Older handover files treated strictly as superseded historical context.",
  },

  // ─────────────────────────────────────────────────────────
  // 04. MergeFlow AI (Featured #4 — NEW Research Prototype)
  // ─────────────────────────────────────────────────────────
  {
    slug: "mergeflow-ai",
    title: "MergeFlow AI — Semantic Integration & Performance Reconciliation Prototype",
    subtitle:
      "A local-first research prototype (v0.1.0-rc.3) that detects semantic merge failures and performance regressions missed by textual Git merges using B/X/Y/XY AST graph intelligence, hardened Docker execution, an independent 9-clause grader, and SHA-256 verification receipts.",
    category: "Agentic AI / Software Reliability",
    featured: true,
    status: "Research Prototype",
    period: "Dec 2026",
    role: "Creator & Systems Developer",
    shortDescription:
      "Local-first semantic merge reconciliation research prototype (v0.1.0-rc.3) combining B/X/Y/XY AST dependency graphs, hardened Docker evaluation, and SHA-256 9-clause receipts across 186 reported Python tests—honestly reporting 0/24 held-out verified repairs.",
    githubUrl: "https://github.com/Mithran-07/Merge-Flow-AI",
    metrics: [
      {
        label: "Reported Tests",
        value: "186 Py / 11 UI",
        note: "+ 2 Playwright E2E specs passed (v0.1.0-rc.3)",
      },
      {
        label: "Held-Out Eval",
        value: "0 / 24 Repairs",
        note: "NO_DEMONSTRATED_ADVANTAGE (qwen2.5-coder:7b)",
      },
      {
        label: "Grading & Proof",
        value: "9-Clause / SHA256",
        note: "IndependentFinalGrader + cp4-receipt-v1",
      },
      {
        label: "Worker Sandbox",
        value: "Isolated Docker",
        note: "--network=none --read-only --cap-drop=ALL",
      },
    ],
    stack: [
      "Python 3.11",
      "FastAPI 0.165",
      "Pydantic v2",
      "React 18",
      "TypeScript 5.6",
      "Vite 7",
      "@xyflow/react",
      "SQLite",
      "Docker 29",
      "Ollama (Qwen2.5-Coder 7B)",
      "Pytest",
      "Playwright",
    ],
    overview:
      "MergeFlow AI (`v0.1.0-rc.3`, MIT license) investigates semantic integration failures where two Git branches merge cleanly at the text level (`merge_clean = True`) yet silently collide in runtime semantics—for example, Branch X adding an in-memory price cache while Branch Y adds a bulk SQL update that bypasses cache invalidation. Built with deterministic `B / X / Y / XY` AST change intelligence, a bounded 16-state Investigator/Joint Reconciler controller (`18` tools, `12k` context budget), hardened rootless Docker evaluation containers, a host-owned `SQLiteResourceBroker`, an independent 9-clause grader, and a Warm Minimalism React Studio interface, it cleanly pairs engineering verification with transparent empirical reporting of zero held-out autonomous gains under a local 7B model.",
    problemStatement:
      "Standard Git merge resolves line-level conflicts cleanly while remaining blind to cross-branch runtime interactions (stale caches, violated resource invariants, or naive fixes that restore correctness at the expense of severe query/latency regressions).",
    objectives: [
      "Analyze isolated `B`, `X`, `Y`, and merged `XY` Git snapshots via Python AST and resource-interaction extractors without executing untrusted repository code.",
      "Construct a cycle-safe (`max_hops = 4`) revision-aware Shared Change-Impact Graph ranking candidate semantic interactions deterministically.",
      "Constrain agent reconciliation inside a 16-state controller (`18` read/probe tools, `12k` token budget) evaluated inside `--network=none --read-only --cap-drop=ALL` Docker containers under host-owned SQLite authorization tracking.",
      "Verify candidate fixes outside agent memory via `IndependentFinalGrader` enforcing 9 acceptance clauses, content-hash checks, and canonical SHA-256 receipts (`cp4-verification-receipt-v1`).",
      "Report benchmark outcomes transparently across development vs. held-out splits rather than cherry-picking development successes.",
    ],
    responsibilities: [
      "Four-State Git & AST Change Intelligence (`repository/git.py`, `intelligence/ast_analyzer.py`, `graph.py`): Implemented isolated `B/X/Y/XY` AST symbol/SQL/cache extraction and cycle-safe interaction graph construction (reported `72.73%` precision and `100.00%` recall across 12 synthetic fixtures vs. `45.45%`/`62.50%` diff-only).",
      "Bounded Agent Controller & Hardened Docker Execution (`agents/`, `execution/`): Built the 16-state Investigator / Joint Reconciler state machine, loopback `OllamaProvider` (`qwen2.5-coder:7b` JSON mode), host-owned `TrustedEvaluator`, and `SQLiteResourceBroker` (`set_authorizer`/`set_trace_callback`).",
      "Independent 9-Clause Grader & Receipts (`verification/`): Implemented out-of-search candidate reconstruction, `IndependentFinalGrader` (`4/4` probes passing), canonical SHA-256 `cp4-verification-receipt-v1` signing (`7/7` valid receipts verified, `3/3` tampered receipts rejected), and sanitized task export.",
      "MergeFlow Studio Web UI (`apps/studio-web`, React 18 + TypeScript + `@xyflow/react`): Built the multi-view Studio console (honest `0/24` held-out status banner, interaction graph, 9-clause receipt inspector, and benchmark scorecard) protected by `HttpOnly` sessions and HMAC tokens.",
    ],
    architectureSummary:
      "B/X/Y/XY Git Snapshots -> Static AST & Dependency Graph Intelligence -> 16-State Bounded Controller (Ollama 7B) -> Hardened `--network=none` Docker + SQLite Broker -> Independent 9-Clause Grader & SHA-256 Receipts -> React Studio.",
    architectureSteps: [
      {
        step: "01",
        title: "B/X/Y/XY Snapshot & AST Graph",
        description:
          "Extracts AST symbols, imports, and SQL/cache resource interactions across base, branch, and merged snapshots to rank cross-branch semantic hypotheses.",
      },
      {
        step: "02",
        title: "16-State Bounded Controller",
        description:
          "Investigator & Joint Reconciler strategies (`S1`–`S4`) query `18` bounded tools inside a `12k` context budget using loopback `qwen2.5-coder:7b` JSON mode.",
      },
      {
        step: "03",
        title: "Hardened Docker & SQLite Broker",
        description:
          "Candidate patches run in `--network=none --read-only --cap-drop=ALL --user 65534:65534` containers monitored by host-side `TrustedEvaluator` and SQLite query hooks.",
      },
      {
        step: "04",
        title: "Independent 9-Clause Grader",
        description:
          "Reconstructs candidate trees outside agent memory, validates functional + query-budget gates, and emits SHA-256 `cp4-verification-receipt-v1` proof artifacts.",
      },
      {
        step: "05",
        title: "MergeFlow Studio Inspection",
        description:
          "React 18 + `@xyflow/react` console inspects interaction graphs, 9-clause verification receipts, bootstrap CIs, and held-out `0/24` scorecards.",
      },
    ],
    dataHandling:
      "Stores sanitized scenario manifests (`18` tasks cleanly exported), evaluation artifacts, and `cp4-verification-receipt-v1` JSON records in SQLite with session-gated SSE streaming, path-sanitized error responses, and zero raw secret leakage.",
    modelDesign:
      "Tested `qwen2.5-coder:7b` (local Ollama JSON mode) across a `2×2` factorial evaluation (Diff vs. Graph × Sequential vs. Joint). Controlled human-authored `AB/BA` Docker pairs demonstrated selective repair query savings (`16.16%`–`81.03%` latency reduction), whereas autonomous 7B held-out evaluation cleanly exposed the 7B local inference ceiling (`0/24` verified repairs).",
    benchmarks: [
      {
        model: "First-Party Test Suite (`v0.1.0-rc.3`)",
        metric: "Reported Verification Gates",
        score: "186 Py / 11 UI / 2 E2E",
        note: "Python Pytest (`186`), Vitest (`11`), Playwright E2E (`2`), Ruff (`274` files), `0` npm/pip advisories",
      },
      {
        model: "CP2 Static Change Intelligence",
        metric: "12 Synthetic Fixtures",
        score: "72.73% P / 100% R",
        note: "Graph-assisted hypothesis ranking vs. `45.45%` precision / `62.50%` recall diff-only baseline",
      },
      {
        model: "CP5 Held-Out Autonomous Eval (`24` Runs)",
        metric: "Verified Repairs (`MF-010`–`MF-015`)",
        score: "0 / 24 (`NO_DEMONSTRATED_ADVANTAGE`)",
        note: "`0/6` across S1–S4 under `qwen2.5-coder:7b` (after `2` dev-set repairs on `MF-001` & `2/2` neg controls)",
      },
      {
        model: "Receipts & Live Docker Probes (`F-012A`)",
        metric: "Integrity & Cleanup",
        score: "7/7 Valid · 3/3 Tamper Rej",
        note: "`0` leftover containers; `4/4` `TrustedEvaluator` cases passed",
      },
    ],
    challengesAndDebugging: [
      "Preserving scientific rigor under disappointing LLM held-out results: When anonymized/held-out campaigns yielded `0/24` repairs across `HYP-A`–`HYP-C`, published the exact `NO_DEMONSTRATED_ADVANTAGE` verdict and 7B ceiling analysis rather than tuning on held-out tasks.",
      "Eliminating container IPC/authority gaps identified in the `v0.1.0-rc.2` Codex audit (`84 PASS, 14 FAIL, 2 NOT VERIFIED`): Resolved all 14 findings in `v0.1.0-rc.3` including live Docker cleanup checks, session TTL/CSRF enforcement, and out-of-memory grading.",
      "Isolating read-only analysis on arbitrary repos (`AUTHORIZED_LOCAL_REPO`): Enforced static AST inspection boundaries so arbitrary local repos never execute arbitrary code inside candidate runners.",
    ],
    testingAndValidation: [
      "Reported `v0.1.0-rc.3` repository checks (`Mithran-07/Merge-Flow-AI`): 186 Python Pytest tests, 11 Vitest Studio UI tests, 2 Playwright E2E specs, Ruff check/format on 274 files, 4/4 live Docker probe checks, and 7/7 SHA-256 receipt verification checks (all first-party verified; independent post-correction Codex re-verification was waived by the developer).",
      "Scope disclosure: Test counts and benchmark tables are repository-reported historical evidence (`v0.1.0-rc.3`), and personal operator acceptance remains `0 / 10 PENDING`.",
    ],
    limitationsAndFuture: [
      "7B local inference floor: `0 / 24` held-out verified repairs under `qwen2.5-coder:7b` (`NO_DEMONSTRATED_ADVANTAGE`); stronger reasoning models and multi-language AST extractors are untested.",
      "Personal operator acceptance remains `0 / 10 PENDING`; `MergeFlow-Bench` (`v1.0.0`) tasks are now public historical benchmarks and cannot serve as unseen held-out tasks going forward.",
      "Research prototype only: Loopback-bound single-developer boundary (`1` concurrent heavy job), Python-only static analysis scope, and zero enterprise Git-hosting webhook automation.",
    ],
    verificationNotes:
      "Verified directly from public GitHub repository `Mithran-07/Merge-Flow-AI` (`v0.1.0-rc.3`, commit `b6c63173`, MIT license, Dec 2026). All reported tests and the `0/24` held-out evaluation outcome reflect published repository evidence.",
    trustBoundaries:
      "Candidate merge patches, target repository code, and local LLM plans are untrusted. Host-owned `TrustedEvaluator`, `SQLiteResourceBroker`, and `IndependentFinalGrader` run outside container search memory to verify functional assertions, query budgets, and SHA-256 receipts.",
    cryptographicMechanisms:
      "Generates canonical SHA-256 `cp4-verification-receipt-v1` receipts binding evaluated patch `content_hash`, 9 acceptance clauses, and clean tree verification (`3/3` tampered receipts deterministically rejected in unit tests).",
    authAndAuthorization:
      "Loopback Studio API enforces opaque `HttpOnly; SameSite=Strict` session cookies (8-hour TTL with expired-session pruning), constant-time `hmac.compare_digest` `X-MergeFlow-Token` header verification, and SSE stream session validation.",
    dataStorageVisibility:
      "Sanitized SQLite evaluation records store canonical task IDs, clause pass/fail vectors, query metrics, and SHA-256 receipts while redacting local workspace secrets (`18/18` sanitized exports checked).",
    threatModelAndAssumptions: {
      inScope: [
        "Semantic regressions surviving clean textual Git merges (stale caches, violated transaction invariants, query-budget explosions).",
        "Agent attempts to game local grading or exceed tool/context ceilings (mitigated by 16-state bounded controller and host-side `IndependentFinalGrader`).",
        "Container filesystem/network escape during synthetic evaluation (`--network=none`, `--read-only`, `--cap-drop=ALL`, UID `65534:65534`).",
      ],
      outOfScope: [
        "Unbounded enterprise multi-tenant repositories or multi-language build toolchains outside Python `MergeFlow-Bench` scope.",
        "Claims of universal autonomous merge correctness (empirical 7B held-out result is explicitly `0 / 24`).",
      ],
      guarantees: [
        "Every verified repair claim requires all 9 `IndependentFinalGrader` clauses and an unmodified SHA-256 `cp4-verification-receipt-v1`.",
        "Empirical failures (`0 / 24` held-out repairs) are reported identically alongside historical `MF-001` dev successes.",
      ],
    },
  },

  // ─────────────────────────────────────────────────────────
  // 04. DermAI V2 (Featured #4 — Corrected Benchmarks)
  // ─────────────────────────────────────────────────────────
  {
    slug: "skin-lesion-dermal-ai",
    title: "DermAI V2 — Skin Lesion Classification & Computational Dermatology",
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
      "Reported model checkpoints and held-out test metrics (`N=1,510`) in `MODEL_REGISTRY.md`, `FINAL_PROJECT_STATUS.md`, and `audit/outputs/04_evaluation_verified.json`.",
      "Reported OOD Domain Gate v2.0.0 metrics in `results/verified_v2/ood_evaluation_v2.json` and `docs/SCIENTIFIC_AUDIT_AND_REMEDIATION.md`.",
      "Verified live research landing page at `https://skin-lesion-xi.vercel.app` with visible academic-research-only disclaimer. Quantitative metrics reflect historical project-repository evaluation rather than re-runs inside this portfolio build.",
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
      "A zero-knowledge credential management prototype executing client-side AES-256-GCM encryption and browser Argon2id key derivation alongside hash-chained audit logs and CP1E federation checkpoints.",
    category: "Security Engineering / Zero-Knowledge Systems",
    featured: true,
    status: "Deployed Prototype (Live Vercel)",
    period: "Aug — Dec 2026",
    role: "Creator & Full-Stack Security Developer",
    shortDescription:
      "Zero-knowledge credential prototype (deployed on Vercel) with client-side Web Crypto AES-256-GCM and Argon2id, SHA-256 hash-chained audit logs, and newer Dec 2026 CP1E SAML/OIDC federation & Chalk/Vermilion local checkpoints.",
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
      "Redis / AWS KMS (Prod)",
      "SAML / OIDC (CP1E)",
      "Jest",
      "Tailwind CSS",
    ],
    overview:
      "Sentinel Vault is a full-stack zero-knowledge credential security prototype built with Next.js 14 and an Express/Prisma/PostgreSQL backend. Cryptographic key derivation (Argon2id via `hash-wasm`) and symmetric item encryption (`AES-256-GCM` via browser Web Crypto API) run client-side so plaintext vault items and the Vault Key remain outside backend storage. December 2026 repository updates (`CP1E` + V2 redesign) also added SAML/OIDC completion-receipt identity binding, Redis challenge tracking, AWS KMS integration, and a local Chalk & Vermilion redesign (tracked separately from the existing live Vercel preview).",
    problemStatement:
      "Centralized credential stores that encrypt data server-side create high-impact breach surfaces if databases or hosting environments are compromised, and mutable logs make post-incident tampering difficult to detect.",
    objectives: [
      "Perform master key derivation and AES-256-GCM vault item encryption strictly inside client browser memory.",
      "Separate server authentication from vault decryption via domain-separated SHA-256 hashing (`vault-auth-v1`) plus server-side Argon2id re-hashing.",
      "Support practical account security controls including WebAuthn/Passkeys (`@simplewebauthn`), MFA, emergency recovery codes, and URL-fragment (`#`) credential sharing.",
      "Bind enterprise SAML/OIDC SSO identity links via verified issuer, protocol, and provider subject completion receipts (`CP1E`), keeping vault unlock independent.",
      "Maintain a sequential SHA-256 hash-chained audit log while acknowledging that detecting truncated log tails requires an independently retained chain tip.",
    ],
    responsibilities: [
      "Implemented the browser Web Crypto API pipeline (`AES-256-GCM`, CSPRNG 96-bit IVs) and `hash-wasm` Argon2id KDF (`64 MB`, 3 iterations, 4 lanes).",
      "Engineered domain-separated client authentication with server-side `argon2` verification, JWT sessions, WebAuthn/Passkey flows, MFA settings, and emergency recovery codes.",
      "Built the Express + Prisma + PostgreSQL API (`helmet`, `express-rate-limit`, Redis challenge tracking, AWS KMS integration) with transactional destructive-mutation audit logs and SAML/OIDC `CP1E` identity binding.",
      "Deployed the existing Next.js 14 frontend prototype live on Vercel (`sentinalvault.vercel.app`) and published December 2026 Chalk & Vermilion V2 local review checkpoints (`Mithran-07/sentinel_vault`).",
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
      "Verified public GitHub repository `Mithran-07/sentinel_vault` (December 9, 2026 release commits `0f6b7fd5`, `a05e4003`, `d87a3e0e`, Prisma migrations including `202611150001_cp1e_identity_binding`, and reported Jest/browser checkpoint suites).",
      "Verified live Vercel public deployment (`https://sentinalvault.vercel.app`, HTTP 200); note that the public deployment preserves the earlier release while CP1E federation and the Chalk & Vermilion V2 UI remain local/repository checkpoints under review.",
      "Disclaimer: This project is an engineering prototype and has NOT undergone a formal independent third-party cryptographic audit.",
    ],
    limitationsAndFuture: [
      "Revision split & pending acceptance: The deployed Vercel preview reflects the existing public release, while the Chalk & Vermilion V2 redesign and CP1E SSO baseline (requiring a shared public HTTPS origin) await independent acceptance and production deployment verification.",
      "Not formally audited: Has not received an independent third-party security or cryptographic review; client-side encryption cannot defend against compromised host devices, keyloggers, or XSS script execution.",
      "Log truncation & master password design: Detecting a removed suffix on the SHA-256 audit chain requires an independently retained chain tip, and forgetting the master password without emergency recovery codes leaves ciphertext unrecoverable by design.",
    ],
    verificationNotes:
      "Verified against GitHub repository `Mithran-07/sentinel_vault` (Dec 9, 2026 commit `d87a3e0e`), `CP1E_RELEASE_EVIDENCE.md`, and live public deployment `https://sentinalvault.vercel.app`. Historical test modules reflect repository-reported evidence.",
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
  // 07. ClearFlow TN (Archive #7)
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
        metric: "Reported Test File Coverage",
        score: "20+ Test Suites",
        note: "Repository Node native test runner modules covering auth, RBAC, privacy, uploads, OTP confirm/dispute, duplicates, and staging gates",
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
  // 08. Smart BioPatch (Archive #8)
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
  },  // ─────────────────────────────────────────────────────────
  // 09. AegisSwarm (Archive #9)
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
  // 10. RegShield (Archive #10)
  // ─────────────────────────────────────────────────────────
  {
    slug: "regshield-aml-compliance",
    title: "RegShield — Deterministic Rule-Based AML & Compliance Prototype",
    subtitle:
      "A transparent, rule-based Anti-Money Laundering monitoring prototype combining a 6-layer scoring engine, adaptive regulatory threshold shifts, Solidity audit logging, and LLM-assisted STR drafting.",
    category: "FinTech / RegTech",
    featured: false,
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
  // 11. VisionControl (Archive #11)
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
        score: "99.09% (Reported)",
        note: "Reported on self-collected 10-class landmark dataset (historical project artifact, not an external multi-user benchmark)",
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
          "Primary language across VerityOps AI, Clipsona, AutoHeal AI, MergeFlow AI, DermAI V2, AegisSwarm, RegShield, and VisionControl",
        level: "Individually Demonstrated",
      },
      {
        name: "TypeScript",
        context:
          "Strict typing across React 18/19, Vite, and Next.js frontends/backends (VerityOps AI, Clipsona V2, AutoHeal CP7, MergeFlow AI, Sentinel Vault)",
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
          "Transactional SQLite WAL schemas, append-only triggers, and PostgreSQL relational modeling (VerityOps AI, AutoHeal AI, MergeFlow AI, Sentinel Vault)",
        level: "Individually Demonstrated",
      },
      {
        name: "C++",
        context:
          "Core academic coursework, data structures, and algorithmic problem solving",
        level: "Ongoing Learning",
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
        name: "LLM Orchestration & LangChain",
        context:
          "Stage-constrained agent pipelines, 16-state controllers, retry ceilings, and fallback patterns (VerityOps AI, MergeFlow AI, AegisSwarm, Clipsona)",
        level: "Individually Demonstrated",
      },
      {
        name: "Structured Outputs",
        context:
          "JSON Schema constrained inference and strict Pydantic v2 validation on untrusted LLM responses",
        level: "Individually Demonstrated",
      },
      {
        name: "Tool Integration & MCP",
        context:
          "Gateway-mediated tool adapters, Semgrep/Docker wrappers, and local FastAPI MCP server prototyping (VerityOps AI, MergeFlow AI, AegisSwarm)",
        level: "Individually Demonstrated",
      },
      {
        name: "Human-in-the-Loop Workflows",
        context:
          "19-key scope-bound operator consent and version-locked approval modals (VerityOps AI, AutoHeal AI CP7)",
        level: "Individually Demonstrated",
      },
      {
        name: "Ollama",
        context:
          "Local loopback inference with digest-pinned `qwen2.5:3b-instruct` and `qwen2.5-coder:7b` JSON mode (VerityOps AI, AutoHeal AI, MergeFlow AI)",
        level: "Individually Demonstrated",
      },
      {
        name: "Gemini API",
        context:
          "Multimodal and agentic integration via `google-genai` and `langchain-google-genai` (AegisSwarm, RegShield, legacy Clipsona)",
        level: "Individually Demonstrated",
      },
      {
        name: "RAG & Vector Databases",
        context:
          "Retrieval-augmented generation architectures, embedding pipelines, and semantic retrieval fundamentals",
        level: "Ongoing Learning",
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
          "Default-deny pure policy evaluators, canonical `PathGuard` checks, and strict argument bounds (VerityOps AI, AutoHeal AI)",
        level: "Individually Demonstrated",
      },
      {
        name: "Authorization & Federation Workflows",
        context:
          "Scoped single-use approvals, JWT/WebAuthn sessions, CSRF guards, SAML/OIDC `CP1E` completion receipts, and invite-code RBAC (VerityOps AI, Sentinel Vault, ClearFlow TN)",
        level: "Individually Demonstrated",
      },
      {
        name: "Audit Trails & Receipts",
        context:
          "Atomic SQLite receipts, SHA-256 `cp4-verification-receipt-v1` grading proofs, append-only triggers, and sequential hash-chained logs",
        level: "Individually Demonstrated",
      },
      {
        name: "State Machines",
        context:
          "Deterministic fail-closed 16-state incident/reconciliation lifecycles and guarded execution transitions (AutoHeal AI, MergeFlow AI, VerityOps AI)",
        level: "Individually Demonstrated",
      },
      {
        name: "Controlled Execution & Grading",
        context:
          "Transaction-bound `_Permit` adapters, host-owned `IndependentFinalGrader`, and `--network=none` read-only Docker sandboxes",
        level: "Individually Demonstrated",
      },
      {
        name: "Regression & E2E Validation",
        context:
          "Five-gate verification checks, adversarial security tests, and authoritative Studio command testing (AutoHeal AI, VerityOps AI, Clipsona V2)",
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
        name: "OpenCV & PySceneDetect",
        context:
          "Webcam frame processing, dermoscopic preprocessing, flash-suppressed shot detection, and visual duplicate checks (VisionControl, DermAI V2, Clipsona)",
        level: "Individually Demonstrated",
      },
      {
        name: "Computer Vision",
        context:
          "Dermoscopic image classification and MediaPipe 21-point hand landmark tracking (DermAI V2, VisionControl)",
        level: "Individually Demonstrated",
      },
      {
        name: "CNN Architectures & Transfer Learning",
        context:
          "Comparative evaluation of compound-scaled backbones vs. custom dual-branch fusion networks on HAM10000",
        level: "Individually Demonstrated",
      },
      {
        name: "Grad-CAM & OOD Calibration",
        context:
          "Visual saliency heatmaps paired with a calibrated 4-signal OOD Domain Gate v2 evaluated on held-out sets (DermAI V2)",
        level: "Individually Demonstrated",
      },
      {
        name: "Audio Intelligence & librosa",
        context:
          "Onset/acoustic pulse extraction and active-music tracking integrated in Clipsona V2 Studio (`CP4-B3`)",
        level: "Individually Demonstrated",
      },
      {
        name: "FFmpeg Media Processing",
        context:
          "Authoritative single-pass `720x1280` H.264/AAC timeline rendering, caption overlays, and legacy beat-aligned audio mixing (Clipsona)",
        level: "Individually Demonstrated",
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
          "Typed Python REST APIs with Pydantic v2, idempotency, CSRF, and lifecycle orchestration (VerityOps AI, Clipsona, AutoHeal AI, MergeFlow AI, DermAI V2)",
        level: "Individually Demonstrated",
      },
      {
        name: "REST APIs",
        context:
          "Versioned `/api/v1` endpoints, `ETag`/`If-Match` optimistic locking, validation envelopes, and rate limiting across Python and Node backends",
        level: "Individually Demonstrated",
      },
      {
        name: "SQLite",
        context:
          "WAL mode, `BEGIN IMMEDIATE`, `PRAGMA foreign_keys=ON`, and local-first transactional persistence (VerityOps AI, Clipsona V2, AutoHeal AI, MergeFlow AI)",
        level: "Individually Demonstrated",
      },
      {
        name: "SQLAlchemy & Alembic",
        context:
          "SQLAlchemy 2.x ORM models, optimistic concurrency, and Alembic schema migrations (`0001`–`0008`) in AutoHeal AI",
        level: "Individually Demonstrated",
      },
      {
        name: "PostgreSQL & Prisma",
        context:
          "Relational vault schemas, Prisma migrations (`CP1E`), and transactional audit storage (Sentinel Vault)",
        level: "Individually Demonstrated",
      },
      {
        name: "Node.js & Express",
        context:
          "Backend services, native Node test runner suites, Leaflet geo backends, and security middleware (Sentinel Vault, ClearFlow TN)",
        level: "Individually Demonstrated",
      },
      {
        name: "MongoDB",
        context:
          "Mongoose schemas, GeoJSON `2dsphere` geospatial duplicate queries, and analytics aggregations (ClearFlow TN)",
        level: "Individually Demonstrated",
      },
      {
        name: "React & Next.js",
        context:
          "React 18/19 operator consoles, dual-monitor editors, `@xyflow/react`, and Next.js App Router applications",
        level: "Individually Demonstrated",
      },
      {
        name: "Vite & Tailwind CSS",
        context:
          "Fast TypeScript SPA bundling, local API proxying, and responsive editorial UI styling across dashboards",
        level: "Individually Demonstrated",
      },
    ],
  },
  {
    name: "Engineering Practices & Observability",
    description:
      "Testing, static verification, container isolation, OpenTelemetry tracing, and checkpoint discipline.",
    skills: [
      {
        name: "Git and GitHub",
        context:
          "Branch workflows, AST snapshot diffs, structured commit history, repository audits, and CI workflow configuration",
        level: "Individually Demonstrated",
      },
      {
        name: "pytest & Vitest",
        context:
          "Large unit, security, integration, and UI component regression suites (VerityOps AI, Clipsona V2, AutoHeal AI, MergeFlow AI)",
        level: "Individually Demonstrated",
      },
      {
        name: "Playwright",
        context:
          "Automated Chromium end-to-end UI workflows verified across Clipsona V2 (`9/9`), AutoHeal CP7 (`4` Chrome specs), and MergeFlow Studio (`2` specs)",
        level: "Individually Demonstrated",
      },
      {
        name: "Jest",
        context:
          "Server-side unit and security test modules covering crypto, replay, CSRF, and isolation (Sentinel Vault)",
        level: "Individually Demonstrated",
      },
      {
        name: "Ruff & Mypy",
        context:
          "Automated Python linting, formatting, and `strict = true` type checking enforced across AutoHeal AI and MergeFlow AI",
        level: "Individually Demonstrated",
      },
      {
        name: "OpenTelemetry",
        context:
          "Non-blocking span & metrics instrumentation (`opentelemetry-sdk 1.46.1`) benchmarked under VerityOps AI `CP-A4`",
        level: "Individually Demonstrated",
      },
      {
        name: "Docker",
        context:
          "Hardened non-root, `--network=none`, `--read-only`, `--cap-drop=ALL` execution sandboxes (AutoHeal AI, MergeFlow AI, AegisSwarm)",
        level: "Individually Demonstrated",
      },
      {
        name: "Technical Documentation & Checkpoints",
        context:
          "Architecture specs, threat models, evidence registers, and Medium engineering notes grounded in reproducible validation",
        level: "Individually Demonstrated",
      },
    ],
  },
  {
    name: "Cloud, AWS Certification & Ongoing Study",
    description:
      "Verified AWS Certified AI Practitioner credential alongside core CS foundations and ongoing cloud/AI learning.",
    skills: [
      {
        name: "AWS Certified AI Practitioner (AIF-C01)",
        context:
          "Foundational AWS certification (Dec 14, 2026) covering AI/ML concepts, foundation models, Amazon Bedrock, prompt engineering, and responsible AI",
        level: "Individually Demonstrated",
      },
      {
        name: "Amazon Bedrock & Cloud AI Services",
        context:
          "Foundational knowledge from AIF-C01 preparation paired with Sentinel Vault AWS KMS production integration",
        level: "Project-Level Exposure",
      },
      {
        name: "CS Fundamentals",
        context:
          "Undergraduate coursework and technical interview preparation across OOP, DSA, DBMS, OS, and Computer Networks",
        level: "Ongoing Learning",
      },
      {
        name: "Microsoft Azure & Foundry",
        context:
          "Ongoing exploration of cloud deployment patterns and enterprise agent hosting architectures (not an earned certification)",
        level: "Ongoing Learning",
      },
    ],
  },
];

export const CURRENTLY_EXPLORING: LearningItem[] = [
  {
    title: "AI Engineering — Chip Huyen",
    source: "Technical Reading · Self-Study",
    category: "LLM Systems & Evaluation",
    description:
      "Studying practical LLM evaluation, prompt/RAG architecture, inference latency trade-offs, and production AI system design patterns.",
  },
  {
    title: "Stanford CME295: Transformers & Large Language Models",
    source: "Academic Lectures · Self-Study",
    category: "Foundations & Architecture",
    description:
      "Exploring transformer internals, attention mechanisms, pre-training/post-training pipelines, and modern LLM scaling behaviors.",
  },
  {
    title: "Stanford Engineering AI Agents Learning Materials",
    source: "Academic Materials · Self-Study",
    category: "Agentic Systems",
    description:
      "Studying planning loops, tool-use reliability, memory structures, and multi-step agent verification paradigms.",
  },
  {
    title: "AWS AI Services & Practical Cloud Learning",
    source: "Hands-On Labs · Ongoing Practice",
    category: "Cloud AI Engineering",
    description:
      "Building practical familiarity with AWS AI/ML services, Amazon Bedrock patterns, IAM boundaries, and cloud deployment workflows.",
  },
  {
    title: "Python & Backend Engineering",
    source: "Applied Practice · Ongoing",
    category: "Software Systems",
    description:
      "Deepening clean Python system design, FastAPI internals, concurrency safety, strict typing, and resilient backend testing.",
  },
  {
    title: "Machine Learning, Deep Learning & NLP",
    source: "Udemy Coursework & Labs · In Progress",
    category: "Core ML / DL / NLP",
    description:
      "Ongoing self-paced coursework and implementation practice spanning classical ML, neural architectures, and NLP fundamentals (uncompleted self-study, not listed as a finished credential).",
  },
  {
    title: "SQL & Computer Science Fundamentals",
    source: "Academic & Self-Study · Ongoing",
    category: "CS Core",
    description:
      "Strengthening query design alongside Object-Oriented Programming, Data Structures & Algorithms, DBMS, Operating Systems, and Computer Networks.",
  },
];

export const CREDENTIALS: Credential[] = [
  {
    type: "ProfessionalCertification",
    title: "AWS Certified AI Practitioner",
    issuer: "Amazon Web Services (AWS)",
    credentialCode: "AIF-C01",
    date: "December 14, 2026",
    expirationDate: "December 14, 2029",
    validationCode: "c3256dc52bb14e0788dd300e6d0b0826",
    verificationUrl: "https://aws.amazon.com/verification",
    gradeOrResult: "Foundational Certification · Verified",
    description:
      "Earned the official Amazon Web Services Foundational certification validating core concepts in artificial intelligence, machine learning, generative AI, foundation model capabilities, prompt engineering, responsible AI practices, and AWS AI services including Amazon Bedrock.",
    highlights: [
      "Issued December 14, 2026 — Valid through December 14, 2029 (Exam: AIF-C01).",
      "Official AWS Validation Code: c3256dc52bb14e0788dd300e6d0b0826 via aws.amazon.com/verification.",
      "Demonstrates foundational fluency across ML lifecycles, generative AI security, governance, and AWS AI service selection.",
    ],
  },
  {
    type: "Event",
    title: "DevFest Coimbatore 2026 — Building for Scale",
    issuer: "GDG Coimbatore (Google Developer Group Coimbatore)",
    date: "December 12, 2026",
    location: "Kumaraguru Campus, Coimbatore",
    gradeOrResult: "Track 1 · Certificate of Participation",
    description:
      "Attended DevFest Coimbatore 2026 ('Building for Scale'), organized by Google Developer Group (GDG) Coimbatore at Kumaraguru Campus on December 12, 2026. Participated in Track 1 technical sessions and hands-on developer workshops focused on practical engineering and scalable software workflows.",
    highlights: [
      "Attended Track 1 technical sessions and developer workshops hosted by GDG Coimbatore.",
      "Verified participation certificate issued directly to Mithran A for DevFest Coimbatore 2026.",
      "Engaged with the local developer community on building practical, scalable software architectures.",
    ],
    photos: [
      {
        src: "/images/events/devfest-coimbatore-2026/devfest-stage-outdoor.webp",
        alt: "Outdoor DevFest Coimbatore and Google Developer Groups welcome installation at Kumaraguru Campus on December 12, 2026.",
        caption:
          "DevFest Coimbatore — Google Developer Groups outdoor welcome installation at Kumaraguru Campus, Coimbatore.",
        width: 1200,
        height: 1600,
      },
      {
        src: "/images/events/devfest-coimbatore-2026/devfest-auditorium-stage.webp",
        alt: "Main auditorium stage for #DevFestCBE Building for Scale on 12 December 2026, organized by Google Developer Group Coimbatore.",
        caption:
          "#DevFestCBE 'Building for Scale' main auditorium stage organized by GDG Coimbatore (12 December 2026).",
        width: 1400,
        height: 1867,
      },
      {
        src: "/images/events/devfest-coimbatore-2026/devfest-coimbatore-2026-certificate.webp",
        alt: "Official Certificate of Participation issued to Mithran A for attending DevFest Coimbatore 2026 · Building for Scale at Kumaraguru Campus.",
        caption:
          "Certificate of Participation — DevFest Coimbatore 2026 · Building for Scale (Organizers: GDG Coimbatore).",
        width: 1400,
        height: 990,
      },
    ],
  },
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
    date: "April — May 2025",
    gradeOrResult: "Grade: O (Outstanding) · 10-Week Virtual Program",
    description:
      "Completed a 10-week structured virtual training programme supported by Google for Developers and AICTE covering machine learning, deep learning, and practical AI applications through coursework and project execution. Categorized accurately as an educational virtual program rather than formal employment at Google.",
    highlights: [
      "10-week structured virtual training programme supported by Google for Developers & AICTE (April–May 2025).",
      "Covered supervised learning, neural network foundations, deep learning, and applied ML execution.",
      "Recorded from latest résumé (Grade: O / Outstanding); non-employment educational program.",
    ],
  },
  {
    type: "Internship",
    title: "AICTE Cybersecurity Virtual Internship",
    issuer: "Google for Developers & AICTE",
    date: "November 2025",
    gradeOrResult: "Grade: O (Outstanding) · 10-Week Virtual Program",
    description:
      "Completed a 10-week structured virtual training programme supported by Google for Developers and AICTE covering cybersecurity fundamentals, defensive principles, and practical security applications. Categorized accurately as an educational virtual program rather than formal employment at Google.",
    highlights: [
      "10-week structured virtual training programme supported by Google for Developers & AICTE (November 2025).",
      "Covered threat modeling, defensive security concepts, and practical application security exercises.",
      "Recorded from latest résumé (Grade: O / Outstanding); non-employment educational program.",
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
      "Served as stepping-stone preparation toward earning AWS Certified AI Practitioner (AIF-C01).",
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
    title: "B.E. Computer Science and Engineering — Artificial Intelligence and Machine Learning",
    issuer: "Chennai Institute of Technology (CIT), Chennai",
    date: "2024 — 2028 (Undergraduate)",
    description:
      "Undergraduate degree program focused on computer science fundamentals, artificial intelligence, machine learning, deep learning, computer vision, data structures, algorithms, and software systems.",
    highlights: [
      "Building independent and academic systems spanning agentic AI security, semantic merge integration, multimodal editing, and applied ML.",
      "Coursework grounded in OOP, DSA, DBMS, Operating Systems, Computer Networks, and statistical ML.",
    ],
  },
];

export const WRITING: WritingItem[] = [
  {
    slug: "intelligence-is-not-authority-verityops-ai",
    title: "Intelligence Is Not Authority: The Complete Story of Building VerityOps AI",
    publication: "Medium · Engineering Case Study",
    date: "December 2026",
    readTime: "Long-form case study",
    summary:
      "An AI-assisted engineering case study documenting VerityOps AI's trusted-local governance architecture, deterministic authorization, exact-action human consent, atomic receipts, evaluation, observability, and isolated PostgreSQL research. It distinguishes implemented capabilities from unresolved concurrency blockers and future plans.",
    tags: [
      "Agentic AI",
      "AI Governance",
      "Cybersecurity",
      "Software Engineering",
      "Distributed Systems",
    ],
    url: "https://medium.com/@mithrantheking2007/intelligence-is-not-authority-the-complete-story-of-building-verityops-ai-9a862d098def",
  },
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
