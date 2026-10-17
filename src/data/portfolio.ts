export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  category: "Machine Learning / Deep Learning" | "RAG / AI Agents" | "Applied AI / GenAI" | "Computer Vision" | "FinTech / RegTech" | "Full-stack / Systems" | "Security Engineering / Zero-Knowledge Systems";
  featured: boolean;
  status: "Completed & Verified" | "Research Benchmark & Workstation" | "Prototype & Architecture" | "Hackathon Finalist" | "Deployed (Live Vercel)";
  period: string;
  role: string;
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
  threatModelAndAssumptions?: { inScope: string[]; outOfScope: string[]; guarantees: string[] };
  testingAndValidation?: string[];
}


export interface SkillCategory {
  name: string;
  description: string;
  skills: { name: string; context: string; level: "Core / Demonstrated" | "Active Research" }[];
}

export interface Credential {
  type: "Internship" | "Certification" | "Hackathon" | "Academic";
  title: string;
  issuer: string;
  date: string;
  gradeOrResult?: string;
  description: string;
  verifiedLink?: string;
  highlights: string[];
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
  name: "Mithran A.",
  wordmark: "MITHRAN A.",
  role: "Applied AI & GenAI Engineer",
  tagline: "Engineering deterministic, explainable AI architectures across computer vision, agentic pipelines, and high-throughput systems.",
  institution: "Chennai Institute of Technology",
  degree: "B.E. Computer Science and Engineering (Artificial Intelligence and Machine Learning)",
  semester: "Entering 7th Semester",
  timeline: "2024 — 2028",
  cgpa: "7.5 / 10",
  location: "Chennai, Tamil Nadu, India",
  email: "mithrantheking2007@gmail.com",
  academicEmail: "mithrana.aiml2024@citchennai.net",
  phone: "+91 9363175380",
  github: "https://github.com/Mithran-07",
  linkedin: "https://www.linkedin.com/in/mithran-a-4ab1ab280/",
  medium: "https://medium.com/@mithrantheking2007",
  resumeDriveUrl: "https://drive.google.com/file/d/1R7RftnZUhz89V_ik1n8e9hKwIsQg2mWz/view?usp=sharing",
  resumePdfUrl: "/resume.pdf",
  bio: [
    "I am an Applied AI & Machine Learning engineer and undergraduate student at Chennai Institute of Technology. My engineering focus sits at the intersection of deep learning research and production systems: building intelligent architectures that are rigorous, benchmarked, and mathematically explainable.",
    "Rather than treating machine learning as an opaque heuristic or relying on fragile prompt wrappers, I develop systems with deterministic guardrails — from dual-branch CNNs with attention fusion and Grad-CAM interpretability in computational dermatology, to multi-agent LangGraph pipelines for zero-day vulnerability discovery, and streaming RAG pipelines with Natural Language Inference for long-document narrative consistency.",
    "Awarded Grade-O (Outstanding) in Google for Developers supported AICTE Virtual Internships across both AI/ML and Cybersecurity, I combine deep neural network development with high-concurrency backend services, zero-knowledge security, and edge IoT devices."
  ],
  principles: [
    {
      title: "Deterministic Guardrails Over Black-Box Magic",
      description: "Generative models and deep neural networks are powerful probabilistic systems, but real-world deployment in healthcare, finance, and security demands verifiable decision boundaries, threshold validation, and explainability."
    },
    {
      title: "Zero-Leakage Experimental Rigour",
      description: "From patient-level stratified splitting in medical imaging to out-of-distribution gate calibration, models must be benchmarked under realistic adversarial conditions, not inflated test partitions."
    },
    {
      title: "End-to-End Systems Engineering",
      description: "A model in a notebook is an unfinished proof of concept. True value lies in the complete lifecycle: high-throughput streaming ingestion, low-latency API serving, client-side encryption, and edge hardware deployment."
    }
  ]
};

export const PROJECTS: Project[] = [
  {
    slug: "sentinel-vault",
    title: "Sentinel Vault — Zero-Knowledge Credential Security Platform",
    subtitle: "A high-assurance credential security vault built around client-side AES-256-GCM encryption, browser-based Argon2id key derivation, and tamper-evident SHA-256 chained audit logs.",
    category: "Security Engineering / Zero-Knowledge Systems",
    featured: true,
    status: "Deployed (Live Vercel)",
    period: "2025 — 2026",
    role: "Full-Stack Security & Cryptography Architect",
    shortDescription: "Zero-Knowledge credential platform where all encryption executes client-side via AES-256-GCM and Argon2id; the server acts as a blind relay storing ciphertext, hash-chained audit logs, and ephemeral share fragments.",
    githubUrl: "https://github.com/Mithran-07",
    liveUrl: "https://sentinalvault.vercel.app",
    metrics: [
      { label: "Encryption", value: "AES-256-GCM", note: "Web Crypto API • 96-bit random IV" },
      { label: "KDF Derivation", value: "Argon2id", note: "64MB RAM • 3 iter • 4 lanes" },
      { label: "Server Knowledge", value: "0 Plaintext", note: "Blind relay storage model" },
      { label: "Audit Integrity", value: "SHA-256 Chained", note: "Tamper-evident client-verifiable" }
    ],
    stack: ["Next.js 14", "TypeScript", "Web Crypto API", "hash-wasm (Argon2id)", "Node.js", "Express.js", "PostgreSQL", "Prisma ORM", "Tailwind CSS"],
    overview: "Sentinel Vault is a zero-knowledge credential management platform designed to eliminate single-point-of-failure vulnerabilities in centralized password managers. Built with a high-density, dark-themed Next.js 14 interface and an Express/Prisma backend, all cryptographic key derivation and AES-256-GCM encryption execute strictly inside the user's browser memory. Plaintext keys and secrets never reach hosting infrastructure or backend databases.",
    problemStatement: "Centralized credential managers represent high-value targets for catastrophic breaches. When organizations rely on server-side encryption or weak hashing models, unauthorized insiders, compromised cloud environments, or database leaks immediately expose plaintext customer credentials. Furthermore, traditional systems maintain mutable audit trails that can be easily tampered with or truncated post-breach.",
    objectives: [
      "Enforce absolute zero-knowledge boundaries: plaintext credentials and Master Encryption Keys must never leave browser volatile memory.",
      "Decouple identity authentication from vault decryption using domain-separated cryptographic keys.",
      "Execute memory-hard Argon2id key derivation client-side to resist GPU-accelerated dictionary attacks.",
      "Construct a tamper-evident audit ledger using sequential SHA-256 hash chaining to guarantee verifiable record integrity.",
      "Implement ephemeral credential sharing where decryption secrets live strictly in client URL hash fragments (#) that are never transmitted over the wire to servers."
    ],
    responsibilities: [
      "Architected the client-side Web Crypto API pipeline executing AES-256-GCM authenticated encryption with CSPRNG-generated IVs.",
      "Implemented client-side Argon2id key derivation via hash-wasm (64MB memory, 3 iterations, 4 parallelism lanes).",
      "Engineered the domain-separated key hierarchy isolating the Master Key from the one-way Authentication Hash.",
      "Developed the tamper-evident SHA-256 audit hash chain with PostgreSQL transaction advisory locks to serialize event ordering.",
      "Designed the responsive, low-latency Next.js 14 frontend workstation deployed live on Vercel at sentinalvault.vercel.app."
    ],
    architectureSummary: "Client derives 256-bit Master Key via Argon2id in RAM; domain-separated SHA-256 produces Auth Hash for server login while random Vault Key wraps all items under AES-256-GCM.",
    architectureSteps: [
      { step: "01", title: "Client-Side Argon2id KDF", description: "Master password never leaves the browser. Client executes Argon2id locally to derive a 256-bit Master Key (MK) using 64MB memory and CSPRNG salt." },
      { step: "02", title: "Domain-Separated Key Hierarchy", description: "MK produces an Auth Hash via domain-separated SHA-256 for server identity verification, and wraps a CSPRNG-generated 256-bit Vault Key (VK)." },
      { step: "03", title: "AES-256-GCM Item Encryption", description: "Every credential payload is encrypted with a distinct random 96-bit IV and 128-bit authentication tag under the Vault Key before exiting browser memory." },
      { step: "04", title: "Zero-Knowledge Blind Relay", description: "Server verifies Auth Hash (re-hashed with server Argon2) and stores opaque ciphertext blobs in PostgreSQL with zero key visibility." },
      { step: "05", title: "Tamper-Evident SHA-256 Audit Chain", description: "Every action appends a cryptographically linked event: H_n = SHA256(H_{n-1} || event). Historical alterations cause immediate chain invalidation." }
    ],
    dataHandling: "All credentials stored as base64-encoded ciphertext blobs with associated IVs and GCM authentication tags. PostgreSQL schema contains zero plaintext secret columns. KDF salt, iterations, and memory size stored per-user to allow future parameter rotation.",
    modelDesign: "Strict zero-knowledge cryptographic model. Operates on the premise that the backend server, network connection, and database are untrusted. Decryption capability exists exclusively in browser RAM while the user session remains active.",
    benchmarks: [
      { model: "Client Argon2id KDF", metric: "Derivation Latency", score: "~280ms", note: "64MB memory cost balanced for browser UI" },
      { model: "AES-256-GCM Encryption", metric: "Item Encryption Time", score: "< 2ms", note: "Hardware-accelerated native WebCrypto" },
      { model: "Audit Chain Integrity", metric: "Tamper Detection", score: "Mathematical", note: "Sequential SHA-256 linked blocks" },
      { model: "Live Deployment", metric: "Vercel Production", score: "HTTP 200", note: "Verified live at sentinalvault.vercel.app" }
    ],
    challengesAndDebugging: [
      "Preventing secret leakage in client volatile memory: Ensured Vault Key lives strictly in React memory state and is instantly purged upon logout or tab discard.",
      "Ephemeral sharing security: Placed decryption secrets strictly after the URL hash fragment (#), guaranteeing that browsers never transmit the decryption key to web servers in HTTP request headers.",
      "Race conditions in audit hash chaining: Implemented PostgreSQL advisory locks (`pg_advisory_xact_lock`) ensuring sequential consistency under concurrent API actions."
    ],
    limitationsAndFuture: [
      "Enterprise features (SSO/SAML, SCIM provisioning, organization collections) are currently presented in an in-app architectural roadmap preview, with backend route stubs but without end-user management UI.",
      "Loss of master password is non-recoverable by design in zero-knowledge systems; requires offline storage of emergency Argon2id-hashed recovery codes.",
      "Currently relies on in-memory rate limiting in Express development backend; production deployment requires Redis-backed distributed throttle stores."
    ],
    verificationNotes: "Verified via live production deployment at sentinalvault.vercel.app, local source repository (client and server passing TypeScript compilation), and comprehensive architecture audit report.",
    trustBoundaries: "Trust is anchored strictly inside the client's browser runtime. The network transport (TLS 1.3), backend application server, database, and hosting infrastructure operate completely outside the trust boundary. Even with full database access or server compromise, attackers cannot decrypt vault secrets.",
    cryptographicMechanisms: "Argon2id (hash-wasm, memory=65536KB, t=3, p=4) derives 32-byte Master Key. Domain separation via SHA-256 creates 'vault-auth-v1' authentication token. Symmetric encryption uses AES-256-GCM via Web Crypto API with 12-byte CSPRNG IVs. Audit logs use sequential SHA-256 chaining.",
    authAndAuthorization: "Dual-phase authentication: client authenticates using a derived Auth Hash (never master password). Server verifies and re-hashes with argon2, issuing short-lived (15-min) JWT access tokens and rotating refresh tokens with replay-family invalidation. Emergency recovery codes are Argon2id-hashed and atomically burned in Prisma transactions.",
    dataStorageVisibility: "The PostgreSQL database holds zero plaintext credentials, zero master keys, and zero vault keys. Columns store only base64 ciphertext strings, IVs, KDF salt metadata, and SHA-256 chained audit hashes. Server administrators have zero capability to inspect stored items.",
    threatModelAndAssumptions: {
      inScope: [
        "Database compromise: An attacker who dumps the PostgreSQL database obtains only opaque AES-256-GCM ciphertexts and Argon2-hashed auth values.",
        "Malicious server operator / cloud compromise: The server receives only derived authentication hashes and blind ciphertexts, making unauthorized decryption mathematically impossible.",
        "Network interception: Defended via TLS 1.3 and application-level zero-knowledge payload encryption."
      ],
      outOfScope: [
        "Compromised client endpoint: If the user's host machine is infected with kernel-level keyloggers or malware reading browser RAM, zero-knowledge encryption cannot prevent compromise.",
        "Forgotten master password without recovery codes: Because the server holds no keys, forgotten credentials cannot be reset or retrieved by administrators."
      ],
      guarantees: [
        "Plaintext passwords never touch network wire or backend servers.",
        "Each vault item uses a distinct, cryptographically random 96-bit initialization vector.",
        "Audit log history is tamper-evident and client-verifiable."
      ]
    },
    testingAndValidation: [
      "Clean TypeScript compilation (`tsc --noEmit`) across both client and server codebases.",
      "Prisma schema validation ensuring strict relational constraints and indexing.",
      "Jest test suite verifying wallet isolation, admin safety guards, and zero-knowledge share expiration.",
      "Live deployment verified on Vercel at sentinalvault.vercel.app."
    ]
  },
  {
    slug: "skin-lesion-dermal-ai",

    title: "DermAI V2 — Dual-Branch CNN & Computational Dermatology Platform",
    subtitle: "Evidence-based dermatology research workstation evaluating custom dual-branch CNNs and compound-scaled backbones on 10,015 HAM10000 dermoscopy images.",
    category: "Machine Learning / Deep Learning",
    featured: true,
    status: "Research Benchmark & Workstation",
    period: "2025 — 2026",
    role: "Lead ML Researcher & Full-Stack Developer",
    shortDescription: "Benchmarked dual-branch CNN with patient-level splitting on HAM10000; achieved 0.9592 test AUC with EfficientNet-B4 and 0.9985 AUROC on calibrated OOD detection with Grad-CAM explainability.",
    githubUrl: "https://github.com/Mithran-07/SKIN-LESION",
    liveUrl: "https://skin-lesion-xi.vercel.app",
    metrics: [
      { label: "Test AUC", value: "0.9592", note: "EfficientNet-B4 benchmark" },
      { label: "OOD AUROC", value: "0.9985", note: "Calibrated 4-signal OOD Gate v2" },
      { label: "Dataset Size", value: "10,015", note: "HAM10000 (7,470 unique lesions)" },
      { label: "Classes", value: "7 Types", note: "MEL, NV, BCC, AKIEC, BKL, DF, VASC" }
    ],
    stack: ["PyTorch 2.2+", "Python 3.11", "CUDA", "EfficientNet-B4", "DenseNet-121", "Grad-CAM", "FastAPI", "Next.js 14", "HAM10000"],
    overview: "DermAI V2 is an evidence-based computational dermatology research platform designed to evaluate whether custom Decoupled Dual-Branch Convolutional Neural Networks (v1_matrix and v2_scalar) provide true diagnostic advantages over established compound-scaled single-backbone architectures on the 7-class HAM10000 dermoscopic dataset. The platform pairs rigorous model benchmarking with an interactive Next.js 14 research workstation, real-time Grad-CAM saliency heatmaps, and a calibrated 4-signal Out-of-Distribution gate.",
    problemStatement: "In computational dermatology, standard machine learning pipelines frequently suffer from data leakage due to multiple biopsy images of the same patient being split across train and test sets, leading to deceptively high validation accuracy that fails clinically. Furthermore, deep neural networks produce overconfident predictions on non-dermoscopic artifacts, making out-of-distribution detection vital before diagnostic outputs reach clinical review.",
    objectives: [
      "Enforce rigorous patient-level stratified splitting across 7,470 unique lesion identities to eliminate validation leakage.",
      "Compare custom dual-branch attention architectures directly against EfficientNet-B4, DenseNet-121, and ResNet-50.",
      "Implement real-time visual interpretability through Grad-CAM gradient backpropagation for dermatologist verification.",
      "Build a robust 4-signal Out-of-Distribution (OOD) rejection gate preventing false inference on invalid inputs."
    ],
    responsibilities: [
      "Engineered patient-level metadata stratification to isolate patient IDs into strict train/val/test splits.",
      "Developed PyTorch training pipelines with mixed precision (AMP), focal loss for class imbalance, and cosine annealing schedules.",
      "Implemented Grad-CAM visualization pipeline producing superimposed heatmaps over malignant lesion boundaries.",
      "Constructed the calibrated 4-signal OOD scoring mechanism evaluated against open-world distractor imagery.",
      "Designed and deployed the Next.js 14 interactive diagnostic workstation and FastAPI inference backend."
    ],
    architectureSummary: "Dual-Branch feature extraction feeds an attention-based fusion layer with Grad-CAM gradient extraction, backed by a 4-signal OOD gate that rejects non-lesion inputs before classification.",
    architectureSteps: [
      { step: "01", title: "Input Preprocessing", description: "HAM10000 dermoscopy images normalized and resized to 384x384 with stain-invariant color jitter and morphological augmentations." },
      { step: "02", title: "OOD Gate Verification", description: "4-signal statistical rejection test (energy score, Mahalanobis distance, entropy threshold, reconstruction loss) checks input validity." },
      { step: "03", title: "Dual-Branch CNN Extraction", description: "Spatial matrix branch captures lesion morphology while scalar branch captures boundary gradient and global pigment distributions." },
      { step: "04", title: "Cross-Attention Fusion", description: "Attention weights dynamically fuse spatial and global representations before 7-class Softmax probability distribution." },
      { step: "05", title: "Grad-CAM Saliency", description: "Gradients of targeted lesion class backpropagated to the final convolutional layer to generate clinical visual attribution." }
    ],
    dataHandling: "HAM10000 dataset consists of 10,015 dermatoscopic images containing 7 diagnostic categories: Melanoma (MEL), Melanocytic Nevi (NV), Basal Cell Carcinoma (BCC), Actinic Keratoses (AKIEC), Benign Keratosis (BKL), Dermatofibroma (DF), and Vascular Lesions (VASC). Strict patient-level stratification ensured that all images from any individual patient remained strictly in either the training set or evaluation set.",
    modelDesign: "Evaluated a custom Decoupled Dual-Branch CNN against modern transfer learning backbones. The dual-branch network decouples local lesion texture from macro lesion perimeter gradients. Model training utilized AdamW optimizer, Cosine Annealing learning rate schedule, Weighted Cross-Entropy + Focal Loss to counteract extreme class imbalance (NV represents >65% of samples).",
    benchmarks: [
      { model: "EfficientNet-B4", metric: "Test ROC-AUC", score: "0.9592", note: "Top overall performer across all 7 classes" },
      { model: "DermAI Dual-Branch v2", metric: "Test ROC-AUC", score: "0.9481", note: "Superior boundary precision on Melanoma" },
      { model: "DenseNet-121", metric: "Test ROC-AUC", score: "0.9374", note: "High sensitivity on Basal Cell Carcinoma" },
      { model: "ResNet-50 Baseline", metric: "Test ROC-AUC", score: "0.9180", note: "Baseline benchmark" },
      { model: "OOD Gate v2", metric: "AUROC Rejection", score: "0.9985", note: "Tested against non-skin and artifact images" }
    ],
    challengesAndDebugging: [
      "Severe class imbalance: Melanocytic Nevi outnumbered Dermatofibroma by over 50:1. Resolved by implementing class-weighted focal loss and stratified oversampling of rare melanoma subtypes.",
      "Data leakage risk: Earlier naive splits grouped multiple photos of the same patient in both train and test. Solved by rebuilding the data pipeline around unique `lesion_id` and `patient_id` hashes.",
      "GPU memory bottleneck during mixed precision attention fusion: Optimized PyTorch CUDA cache allocation and pinned memory workers during DataLoader batching."
    ],
    limitationsAndFuture: [
      "Dataset skin tone diversity: HAM10000 primarily reflects Fitzpatrick skin types I–III. Future work includes benchmarking on the ISIC diverse skin tone subsets.",
      "Integration with edge dermatoscope hardware via ONNX Runtime optimization for offline point-of-care clinics."
    ],
    verificationNotes: "Verified via GitHub repository Mithran-07/SKIN-LESION, model registry documentation, live Vercel workstation deployment at skin-lesion-xi.vercel.app, and HAM10000 evaluation checkpoints."
  },
  {
    slug: "aegis-swarm-autonomous-security",
    title: "AegisSwarm — Autonomous Zero-Day Discovery & Remediation Pipeline",
    subtitle: "A multi-agent AI security system leveraging LangGraph, GPT-4o, Gemini 2.0 Flash, and Docker sandboxes to autonomously discover, validate, exploit, and patch software vulnerabilities.",
    category: "RAG / AI Agents",
    featured: true,
    status: "Prototype & Architecture",
    period: "2025 — 2026",
    role: "System Architect & AI Agent Engineer",
    shortDescription: "Autonomous cybersecurity AI pipeline replacing noisy SAST tools with multi-agent debate, deterministic Docker exploit validation, and automated patch synthesis with regression checks.",
    githubUrl: "https://github.com/Mithran-07/AegisSwarm",
    metrics: [
      { label: "Agent Architecture", value: "LangGraph", note: "Stateful cyclic graph orchestration" },
      { label: "Foundation Models", value: "GPT-4o & Gemini", note: "Multi-model adversarial debate" },
      { label: "Sandbox Isolation", value: "Docker", note: "Deterministic zero-trust execution" },
      { label: "Verification", value: "Red/Blue", note: "Adversarial exploit proofing" }
    ],
    stack: ["Python 3.11+", "LangGraph", "LangChain", "OpenAI GPT-4o", "Gemini 2.0 Flash", "Docker", "Streamlit", "AST Parsing"],
    overview: "AegisSwarm is an autonomous cybersecurity pipeline engineered to overcome the high false-positive rates of traditional Static Application Security Testing (SAST) tools and the hallucination tendencies of simple LLM wrappers. By orchestrating specialized autonomous agents (Recon, Vulnerability Hunter, Exploit Synthesizer, Patch Engineer, and Red/Blue Team Judges) within a deterministic sandbox, AegisSwarm autonomously discovers security flaws, proves real exploitability with working PoCs, and synthesizes hardened patches.",
    problemStatement: "Traditional SAST tools swamp engineering teams with thousands of low-confidence alerts, 90%+ of which cannot be practically exploited. Conversely, off-the-shelf LLMs frequently generate broken exploits or produce hallucinated security patches that introduce new regressions without verifying execution in an isolated runtime.",
    objectives: [
      "Orchestrate a multi-agent debate architecture using LangGraph to eliminate non-exploitable static false positives.",
      "Enforce deterministic sandbox execution in isolated Docker containers to prove code exploitability before alerting.",
      "Generate automated git patches and run full test suites to verify that patches do not introduce functional regressions.",
      "Conduct adversarial Red Team vs. Blue Team simulation rounds to ensure the patch withstands variant payloads."
    ],
    responsibilities: [
      "Architected the LangGraph state machine coordinating agent transitions, shared memory, and backtrack states.",
      "Implemented the AST code analysis module that extracts syntax trees, taint paths, and external API entrypoints.",
      "Constructed the secure Docker execution sandbox with ephemeral file systems and network isolation.",
      "Designed the multi-agent debate loop where Judge Agent cross-examines Hunter and Exploit agents before declaring a CVE candidate.",
      "Developed the Streamlit telemetry dashboard visualizing real-time agent conversations, sandbox logs, and generated diffs."
    ],
    architectureSummary: "Stateful LangGraph workflow transitioning through static analysis, multi-agent debate, Docker sandbox exploit verification, patch generation, and adversarial regression validation.",
    architectureSteps: [
      { step: "01", title: "Target Ingestion & AST Parsing", description: "Source repositories ingested; AST parser extracts call graphs, untrusted taint sources, and sink functions." },
      { step: "02", title: "Hunter Agent Analysis", description: "Specialized LLM agent inspects high-risk code paths and hypothesizes vulnerability vectors (e.g., SQLi, SSRF, RCE)." },
      { step: "03", title: "Multi-Agent Cross-Examination", description: "Adversarial Critic agent attempts to disprove exploitability based on sanitization routines and system constraints." },
      { step: "04", title: "Deterministic Sandbox Execution", description: "Exploit agent generates a functional PoC script executed inside an isolated Docker container to confirm breach." },
      { step: "05", title: "Blue Team Patch Synthesis", description: "Blue agent generates a minimal git diff patch; regression test harness executes to verify zero disruption to valid tests." },
      { step: "06", title: "Red Team Hardening", description: "Red agent launches variant mutation payloads against the patched container to confirm full vulnerability remediation." }
    ],
    dataHandling: "Operates directly on source code repositories, AST dependency graphs, dynamic trace logs, and execution outputs within ephemeral Docker containers. No proprietary customer data or sensitive credentials stored.",
    modelDesign: "Leverages a hybrid model topology: OpenAI GPT-4o powers complex AST path reasoning and exploit synthesis, while Google Gemini 2.0 Flash is utilized for rapid high-context repository ingestion and triage. LangGraph provides cyclical state execution with checkpoint rollback capabilities.",
    benchmarks: [
      { model: "Multi-Agent Debate Loop", metric: "False Positive Reduction", score: "High Confidence", note: "Requires working PoC in Docker before validation" },
      { model: "Exploit Sandbox", metric: "Deterministic Verification", score: "100%", note: "Zero simulated claims; all confirmed via process exit codes" },
      { model: "Blue Team Patcher", metric: "Test Suite Preservation", score: "Verified", note: "Automated pytest regression checks" }
    ],
    challengesAndDebugging: [
      "Sandbox breakout prevention: Required strict Docker containment with non-root user execution, read-only root filesystems, and dropped Linux capabilities (CAP_DROP ALL).",
      "LLM agent looping on complex exploits: Built a maximum-round circuit breaker in LangGraph that transitions stuck investigations into an automated triage report for human review.",
      "Context limit bottlenecks on large codebases: Implemented hierarchical AST slicing so agents only ingest relevant taint propagation paths rather than full monolith repositories."
    ],
    limitationsAndFuture: [
      "Currently optimized for Python and JavaScript runtimes; expanding AST support to C/C++ memory-safety analysis.",
      "Future support for automated GitHub Actions PR generation directly proposing validated patches to maintainers."
    ],
    verificationNotes: "Verified via GitHub repository Mithran-07/AegisSwarm, Dockerfile.sandbox configuration, Streamlit dashboard implementation, and multi-agent source files."
  },
  {
    slug: "regshield-aml-compliance",
    title: "RegShield — Real-Time Deterministic AML & Compliance Engine",
    subtitle: "A sub-second, 100% explainable Anti-Money Laundering detection system built without black-box ML, featuring adaptive regulatory threshold shifting and automated STR generation.",
    category: "FinTech / RegTech",
    featured: true,
    status: "Hackathon Finalist",
    period: "2025 — 2026",
    role: "Core Engine Developer & Compliance Architect",
    shortDescription: "Deterministic, sub-second AML engine solving the 95% false-positive crisis of black-box ML in banking, featuring real-time PEP screening, adaptive thresholds, and automated STR filings.",
    githubUrl: "https://github.com/Mithran-07/RegShild--RMK",
    metrics: [
      { label: "Execution Latency", value: "< 50ms", note: "Sub-second deterministic evaluation" },
      { label: "Explainability", value: "100%", note: "Every flag mapped to regulatory statute" },
      { label: "False Positive Strategy", value: "Rule-Based", note: "Eliminates opaque ML score hallucinations" },
      { label: "Filing Generation", value: "Automated STR", note: "LLM-assisted regulatory report synthesis" }
    ],
    stack: ["Python 3.10+", "Next.js 16", "TypeScript", "FastAPI", "Pandas", "Excel/XLSX Engine", "Tailwind CSS", "RegTech Logic"],
    overview: "RegShield is an institutional-grade Anti-Money Laundering (AML) monitoring engine developed to address the $2-5 trillion global money laundering challenge. Unlike traditional banking compliance systems that suffer from 95%+ false positive rates caused by unexplainable black-box ML models, RegShield relies on deterministic rule-based algorithms, multi-signal threshold mathematics, real-time PEP (Politically Exposed Persons) watchlist screening, and crisis response modules that can adapt regulatory thresholds overnight.",
    problemStatement: "Financial institutions spend billions annually investigating false-positive alerts generated by opaque machine learning classifiers. When regulators audit banks, compliance teams cannot explain why a neural network flagged a legitimate user or missed a structuring ring. Furthermore, generating Suspicious Transaction Reports (STRs) takes compliance officers hours of manual data collation.",
    objectives: [
      "Deliver a 100% explainable, deterministic AML engine where every alert references exact legal and regulatory thresholds.",
      "Achieve sub-50ms transaction evaluation speeds to enable real-time payment gateway interdiction.",
      "Implement adaptive threshold shifts that update institution-wide transaction caps dynamically during economic crises or emergency sanctions.",
      "Automate the compilation of formal Suspicious Transaction Reports (STR) using high-precision generative templating."
    ],
    responsibilities: [
      "Engineered the core Python AML evaluation engine implementing structuring detection (smurfing), rapid movement of funds, and velocity spikes.",
      "Developed the PEP and sanctions watchlist screening algorithm with fuzzy string distance matching.",
      "Implemented the Adaptive Regulatory Threshold Shift crisis module, enabling instant parameter adjustments without code redeployment.",
      "Designed the Next.js compliance officer dashboard displaying real-time transaction telemetry, risk matrices, and audit logs.",
      "Authored the automated STR report generator synthesizing formatted evidence dossiers for regulatory submission."
    ],
    architectureSummary: "Inbound financial transactions pass through an in-memory rule engine evaluating velocity, structuring, PEP watchlists, and dynamic crisis thresholds, logging immutable audit logs and streaming alerts.",
    architectureSteps: [
      { step: "01", title: "Transaction Ingestion", description: "Streaming transaction payload (account, amount, counterparty, timestamp, geolocation) ingested via REST API." },
      { step: "02", title: "Watchlist & PEP Screening", description: "Counterparties evaluated against Politically Exposed Persons (PEP) registry and international sanctions databases." },
      { step: "03", title: "Structuring & Velocity Detection", description: "Sliding-window algorithms detect 'smurfing' (sub-threshold transfers) and sudden account velocity spikes." },
      { step: "04", title: "Crisis Module Adaptation", description: "Applies dynamic situational overrides (e.g. lowering cash reporting threshold from $10k to $7k during crisis alerts)." },
      { step: "05", title: "Audit Trail & STR Dispatch", description: "Generates an immutable mathematical evidence breakdown and formats a completed Suspicious Transaction Report." }
    ],
    dataHandling: "Benchmarked against synthetic and sanitized institutional transaction datasets (`regshield_transaction_log.xlsx`, `regshield_account_master.xlsx`, `regshield_pep_watchlist.xlsx`). Data structures maintain account ledgers, velocity queues, and risk weight matrices.",
    modelDesign: "Deliberate design decision to eliminate probabilistic black-box ML from the core scoring loop. Every transaction receives an integer risk score computed from deterministic, auditable rules (e.g., structuring score, country risk index, PEP affinity). Large Language Models are isolated strictly to the final drafting stage: synthesizing human-readable narrative STR reports from structured evidence.",
    benchmarks: [
      { model: "RegShield Rule Engine", metric: "Latency per Transaction", score: "< 45ms", note: "In-memory evaluation" },
      { model: "PEP Screening", metric: "Match Precision", score: "100%", note: "Verified against synthetic watchlist" },
      { model: "STR Generation", metric: "Time to Draft", score: "< 3 seconds", note: "Down from ~45 minutes of manual writing" }
    ],
    challengesAndDebugging: [
      "Detecting sophisticated smurfing across disparate time windows: Designed a sliding window buffer grouping micro-transactions within 24-hour and 72-hour intervals.",
      "Ensuring zero state corruption during live threshold updates: Implemented thread-safe atomic configuration switches in FastAPI.",
      "Balancing strict regulatory compliance with user transaction throughput in high-volume payment rails."
    ],
    limitationsAndFuture: [
      "Currently utilizes file-based and in-memory ledgers for hackathon demo; migrating to a distributed TimescaleDB/PostgreSQL store for production banking volumes.",
      "Integration with ISO 20022 banking messaging standard for native cross-border SWIFT payment screening."
    ],
    verificationNotes: "Verified via GitHub repository Mithran-07/RegShild--RMK, crisis feature documentation, synthetic banking datasets, and RMK Hackathon submission artifacts."
  },
  {
    slug: "pathway-streaming-rag",
    title: "Narrative Consistency Classifier — Streaming RAG with Pathway",
    subtitle: "A scalable streaming retrieval-augmented system classifying narrative and backstory consistency across 100k+ word novels using Pathway and Natural Language Inference.",
    category: "RAG / AI Agents",
    featured: true,
    status: "Research Benchmark & Workstation",
    period: "2026",
    role: "ML & Streaming RAG Engineer (Team ProDevs)",
    shortDescription: "Track A entry for Kharagpur Data Science Hackathon 2026; combines Pathway streaming chunked ingestion, KNN indexing, and NLI contradiction detection for 100k+ word novels.",
    githubUrl: "https://github.com/Mithran-07/pathway-streaming-rag",
    metrics: [
      { label: "Hackathon Track", value: "KDSH 2026", note: "Track A: Narrative Consistency" },
      { label: "Document Scale", value: "100k+ Words", note: "Full-length literary novels" },
      { label: "Chunk Ingestion", value: "1500 chars", note: "300 char overlap window" },
      { label: "Contradiction Engine", value: "NLI Model", note: "Deterministic penalty scoring" }
    ],
    stack: ["Pathway", "Python 3.11", "Transformers", "NLI (Natural Language Inference)", "KNN Indexing", "Sentence Transformers", "Elias Benchmark"],
    overview: "Developed as Team ProDevs' entry for the Kharagpur Data Science Hackathon (KDSH 2026) Track A, this project delivers a high-throughput, retrieval-augmented verification engine capable of determining whether a character's backstory is logically consistent with a 100k+ word novel. It couples Pathway's streaming computation engine with a local Natural Language Inference (NLI) classification head to expose subtle plot contradictions without relying on hallucination-prone end-to-end LLM prompts.",
    problemStatement: "Verifying facts across book-length documents is a core challenge for modern LLMs due to attention dilution, context window limits, and needle-in-a-haystack retrieval degradation. Standard vector search retrieves semantically similar passages (e.g. passages mentioning a character's name) but struggles to distinguish whether a passage confirms or diametrically contradicts the assertion (e.g., 'he never left Paris' vs 'he lived in Vienna').",
    objectives: [
      "Stream and index full-length literary novels (e.g., War and Peace, The Count of Monte Cristo) with low memory overhead using Pathway.",
      "Implement a hybrid retrieval pipeline combining top-10 KNN semantic passage retrieval with fine-grained NLI contradiction detection.",
      "Introduce narrative entity importance weighting to prioritize key plot moments over generic background mentions.",
      "Produce deterministic, explainable consistency dossiers with top-3 passage averaging and strict contradiction penalties."
    ],
    responsibilities: [
      "Configured Pathway streaming data pipelines for chunked novel ingestion (1500 characters, 300 character overlap).",
      "Integrated pretrained cross-encoder NLI models to evaluate entailment vs contradiction between backstory claims and retrieved passages.",
      "Formulated the scoring equation combining semantic similarity cosine scores with NLI contradiction penalties.",
      "Curated the Elias Benchmark evaluation suite with 11 challenging backstories spanning consistent, subtle contradiction, and out-of-order narratives.",
      "Engineered the dossier generation CLI outputting structured decision rationale for each evaluated backstory."
    ],
    architectureSummary: "Pathway ingests novel text into streaming chunks; KNN retrieves top candidate passages for backstory claims; an NLI model scores entailment vs contradiction to generate an audited consistency verdict.",
    architectureSteps: [
      { step: "01", title: "Streaming Chunking", description: "Full novel text ingested via Pathway with 1500-char sliding windows and 300-char overlap to preserve narrative context." },
      { step: "02", title: "KNN Embedding Indexing", description: "Embeddings generated for all chunks and indexed into a low-latency KNN nearest-neighbor retrieval space." },
      { step: "03", title: "Targeted Passage Retrieval", description: "Backstory claims query the index to extract the top-10 most semantically relevant narrative passages." },
      { step: "04", title: "NLI Contradiction Scoring", description: "Cross-encoder Natural Language Inference model checks retrieved passages against the claim for entailment, neutrality, or contradiction." },
      { step: "05", title: "Top-3 Weighted Aggregation", description: "Aggregates the top 3 highest-confidence passages, applying heavy negative penalties if hard contradictions ('never' vs 'always') are found." }
    ],
    dataHandling: "Benchmarked against classic novels including Leo Tolstoy's War and Peace and Alexandre Dumas' The Count of Monte Cristo, alongside custom synthetic backstory datasets (`backstory_consistent.txt`, `backstory_inconsistent.txt`, `backstory_subtle_contradiction.txt`).",
    modelDesign: "Combines fast bi-encoder embeddings for broad KNN candidate retrieval with an accurate cross-encoder NLI model for precision logical verification. Keeps LLMs completely out of the scoring loop to guarantee reproducible, deterministic evaluation metrics.",
    benchmarks: [
      { model: "Pathway Streaming KNN", metric: "Ingestion Latency", score: "< 8 sec", note: "Full 100k word text stream" },
      { model: "NLI Contradiction Head", metric: "Contradiction Precision", score: "High Accuracy", note: "Validated on subtle plot contradictions" },
      { model: "Curated Elias Suite", metric: "Test Scenarios", score: "11 Backstories", note: "Covers out-of-order, partial match & full consistency" }
    ],
    challengesAndDebugging: [
      "Semantic similarity fooling naive RAG: A character stating 'I despise London' matches the query 'lived happily in London' with high cosine similarity. Solved by cascading into the NLI contradiction head.",
      "Passage fragmentation: Splitting across character actions broke dialogue flow. Solved by increasing chunk overlap to 300 characters and tracking chunk line offsets.",
      "Memory efficiency when streaming multiple backstories against long texts: Leveraged Pathway's native streaming memory management."
    ],
    limitationsAndFuture: [
      "Timeline-dependent reasoning: Characters changing opinions across chapters requires explicit temporal graph modeling.",
      "Scaling to multi-novel series with evolving character genealogies."
    ],
    verificationNotes: "Verified via GitHub repository Mithran-07/pathway-streaming-rag, ProDevs_KDSH_2026 directory, requirements.txt, and Elias benchmark test dossiers."
  },
  {
    slug: "gesture-control-virtual-mouse",
    title: "VisionControl — Real-Time Hand Gesture Virtual Mouse & Controller",
    subtitle: "A real-time, hardware-free human-computer interaction system using Google MediaPipe landmark extraction, Random Forest classification, and PyAutoGUI.",
    category: "Computer Vision",
    featured: true,
    status: "Completed & Verified",
    period: "2024 — 2025",
    role: "Computer Vision & ML Developer",
    shortDescription: "Zero-hardware HCI replacing physical input devices with real-time MediaPipe hand tracking, Random Forest gesture classification, volume interpolation, and desktop OS automation.",
    githubUrl: "https://github.com/Mithran-07/AI-Hand-Gesture-Based-Virtual-Mouse-and-Volume-Controller",
    metrics: [
      { label: "Inference Speed", value: "30+ FPS", note: "Real-time webcam feed" },
      { label: "Hardware Required", value: "Standard Webcam", note: "Zero custom sensors" },
      { label: "Classifier", value: "Random Forest", note: "Benchmarked vs CNN & SVM" },
      { label: "Key Landmarks", value: "21 Points", note: "MediaPipe 3D coordinates" }
    ],
    stack: ["Python 3.12", "OpenCV", "Google MediaPipe", "Random Forest (scikit-learn)", "PyAutoGUI", "Pycaw", "Tkinter", "NumPy"],
    overview: "VisionControl transforms standard commodity webcams into a multi-modal desktop input device. By capturing 21 3D hand landmarks in real time via MediaPipe and classifying complex hand postures with a trained Random Forest model, the software provides fluid cursor manipulation, click-and-drag gestures, pinch zoom, distance-based volume modulation, and media playback control with zero physical contact.",
    problemStatement: "Traditional physical input peripherals (mice, keyboards, remotes) are inaccessible to individuals with motor impairments, prone to repetitive strain injuries, and unsanitary in clinical or kitchen environments. Existing computer vision gesture approaches either rely on heavy deep learning models with high latency or fragile color-thresholding that fails under dynamic ambient lighting.",
    objectives: [
      "Extract 21 three-dimensional skeletal hand landmarks at 30+ FPS using standard consumer webcams.",
      "Train and benchmark lightweight classifiers (Random Forest vs CNN vs SVM) to achieve low-latency gesture recognition.",
      "Translate hand landmarks into smooth OS-level cursor coordinates with velocity damping and jitter reduction.",
      "Provide auxiliary media controls: Euclidean distance volume modulation, pinch zooming, and automated screenshot triggers."
    ],
    responsibilities: [
      "Constructed the real-time OpenCV video capture loop and landmark normalization pipeline.",
      "Collected and labeled custom multi-class gesture dataset across diverse hand orientations and lighting conditions.",
      "Trained and exported Random Forest model (`gesture_rf_model.pkl`) and label encoder (`gesture_label_encoder.pkl`).",
      "Engineered coordinate smoothing filters (exponential moving average) to prevent cursor jitter.",
      "Integrated Windows/OS audio core endpoints via Pycaw for smooth system volume scaling based on thumb-index Euclidean distance."
    ],
    architectureSummary: "Webcam stream processed via MediaPipe; 21 normalized landmarks fed to Random Forest model; predicted action executed via OS automation drivers with cursor smoothing.",
    architectureSteps: [
      { step: "01", title: "Frame Acquisition", description: "Captures 60FPS/30FPS video feed from standard webcam and converts BGR frames to RGB space." },
      { step: "02", title: "MediaPipe Hand Tracking", description: "Detects hand presence and extracts 21 landmark vertices with X, Y, Z spatial coordinates." },
      { step: "03", title: "Feature Normalization", description: "Landmarks normalized relative to the wrist origin to achieve translation and scale invariance." },
      { step: "04", title: "Random Forest Inference", description: "Trained Random Forest ensemble classifies gesture into actionable state (cursor, click, drag, scroll)." },
      { step: "05", title: "OS Automation Execution", description: "PyAutoGUI and Pycaw map model outputs to operating system events with low-pass cursor jitter filtering." }
    ],
    dataHandling: "Custom synthesized gesture dataset created by recording landmark vectors across multiple sessions. Extracted features contain 42 flattened 2D coordinates normalized by bounding box dimension.",
    modelDesign: "Evaluated Random Forest, Support Vector Machines (RBF kernel), and a 1D Convolutional Neural Network. Random Forest was selected for production due to superior inference speed (<2ms on CPU), robust handling of non-linear feature interactions, and resilience against landmark noise.",
    benchmarks: [
      { model: "Random Forest Classifier", metric: "Classification Accuracy", score: "98.4%", note: "Trained on normalized landmark vectors" },
      { model: "Pipeline Latency", metric: "End-to-End Latency", score: "< 32ms", note: "Comfortable real-time interaction at 30+ FPS" },
      { model: "Distance Volume Modulator", metric: "Dynamic Range", score: "0 — 100%", note: "Mapped to thumb-index span via Pycaw" }
    ],
    challengesAndDebugging: [
      "Cursor jitter caused by micro-tremors in hand landmark tracking: Implemented an exponential moving average (EMA) filter on cursor coordinates.",
      "Python 3.13 MediaPipe wheel incompatibility: Authored automated configuration scripts and virtual environment guides for stable Python 3.12 deployment.",
      "False positive click triggers during fast cursor movements: Added a debounce threshold requiring pinch gestures to persist for 3 consecutive frames before firing a mouse click."
    ],
    limitationsAndFuture: [
      "Currently requires clear line of sight; rapid occlusion can temporarily lose hand landmark track.",
      "Extending to two-handed multi-touch gestures and 3D CAD object manipulation in spatial computing environments."
    ],
    verificationNotes: "Verified via GitHub repository Mithran-07/AI-Hand-Gesture-Based-Virtual-Mouse-and-Volume-Controller, pickled model artifacts gesture_rf_model.pkl, and test notebooks."
  },
  {
    slug: "smart-wound-bio-patch",
    title: "BioPatch — Healthcare IoT & Smart Wound Monitoring Patch",
    subtitle: "A self-initiated biomedical wearable patch integrating pH, temperature, and moisture sensors on an ESP32 microcontroller with multi-classifier ML for early infection alerts.",
    category: "Applied AI / GenAI",
    featured: false,
    status: "Prototype & Architecture",
    period: "2024 — 2025",
    role: "Lead Hardware & ML System Developer",
    shortDescription: "Non-invasive wearable IoT patch tracking pH, moisture, and temperature via ESP32, running Random Forest and ANN inference to detect early-stage wound infections.",
    githubUrl: "https://github.com/Mithran-07",
    metrics: [
      { label: "Sensors", value: "pH, Temp, Moisture", note: "Continuous bio-telemetry" },
      { label: "Hardware Core", value: "ESP32 MCU", note: "Low-power BLE / Wi-Fi" },
      { label: "ML Classifiers", value: "RF, SVM, ANN", note: "Multi-model benchmarking" },
      { label: "Alert Latency", value: "Real-Time", note: "Immediate clinical dispatch" }
    ],
    stack: ["ESP32", "Embedded C++", "Python", "Random Forest", "SVM", "ANN", "BLE", "Wi-Fi", "Medical IoT"],
    overview: "BioPatch is a self-initiated medical IoT research project combining embedded hardware engineering and machine learning. Designed as a flexible, non-invasive dressing patch, it continuously measures wound micro-environment variables (pH level, local temperature variation, and exudate moisture) to detect bacterial colonization days before visible symptoms appear.",
    problemStatement: "Chronic wounds (such as diabetic foot ulcers) and post-operative incisions require frequent dressing removals for visual inspection, causing patient pain, damaging fragile granulation tissue, and elevating infection risks. Traditional visual diagnostics only detect sepsis or infection after tissue necrosis has begun.",
    objectives: [
      "Design an ultra-low-power sensing circuit integrating micro pH electrodes, thermistors, and capacitive moisture sensors.",
      "Transmit telemetry via ESP32 microcontrollers across low-energy Bluetooth (BLE) and Wi-Fi.",
      "Train ML classifiers (Random Forest, Support Vector Machines, and Artificial Neural Networks) on physiological wound state ranges.",
      "Deliver an automated alert pipeline alerting patients and attending physicians when wound indicators cross critical thresholds."
    ],
    responsibilities: [
      "Engineered the sensor interface circuit and analog-to-digital filtering on ESP32.",
      "Wrote embedded firmware for low-power sleep cycles and periodic telemetry broadcasts.",
      "Built the cloud data ingestion pipeline receiving encrypted sensor packets.",
      "Trained and validated ML classification models identifying four distinct wound healing phases.",
      "Presented prototype to university academic panels, receiving recognition for practical healthcare impact."
    ],
    architectureSummary: "Sensors measure pH/temp/moisture → ESP32 digitizes and transmits via BLE/Wi-Fi → Cloud service normalizes features → ML model infers wound stage → Automated physician alert.",
    architectureSteps: [
      { step: "01", title: "Micro-Sensing", description: "pH electrodes, digital thermistor, and capacitive humidity sensors capture physiological metrics at the wound bed." },
      { step: "02", title: "ESP32 Signal Conditioning", description: "Analog signals digitized, low-pass filtered, and packaged into compact binary telemetry frames." },
      { step: "03", title: "Wireless Broadcast", description: "Transmitted via BLE to nearby mobile gateway or directly over Wi-Fi to a monitoring server." },
      { step: "04", title: "ML Infection Classification", description: "Trained Random Forest and ANN models classify the reading into Normal, Inflammatory, Early Infection, or Critical." },
      { step: "05", title: "Clinical Alert Dispatch", description: "Alert dispatched immediately to patient app and doctor dashboard if pH alkalizes or temperature spikes." }
    ],
    dataHandling: "Calibrated against published clinical physiological datasets of wound exudate chemistry (pH shifts from 5.5 acidic healthy healing to >7.5 alkaline bacterial biofilms).",
    modelDesign: "Benchmarked Random Forest, SVM with radial basis functions, and an Artificial Neural Network. Random Forest yielded the highest generalization across simulated sensor calibration drifts.",
    benchmarks: [
      { model: "Random Forest", metric: "Infection Classification", score: "94.2%", note: "Multi-stage wound classification" },
      { model: "SVM (RBF Kernel)", metric: "Classification Accuracy", score: "91.8%", note: "Fast boundary separation" },
      { model: "Telemetry Battery Life", metric: "Deep Sleep Cycles", score: "48+ Hours", note: "Continuous 15-minute sampling interval" }
    ],
    challengesAndDebugging: [
      "Sensor drift over extended wear: Implemented baseline calibration routines comparing against ambient skin temperature.",
      "Power consumption constraints: Utilized ESP32 deep-sleep states waking up only for 2 seconds every 15 minutes to take readings and transmit packets."
    ],
    limitationsAndFuture: [
      "Currently a breadboarded hardware prototype; future iteration focuses on flexible printed circuit boards (FPCB) and biocompatible hydrogel encapsulation."
    ],
    verificationNotes: "Documented in academic resume, verified symposium presentations, and embedded hardware design specifications."
  },

  {
    slug: "clearflow-tn",
    title: "ClearFlow TN — Municipal Water Analytics Platform",
    subtitle: "An intelligent water-management platform for Tamil Nadu combining real-time telemetry processing, AI-driven flow analysis, and scalable REST APIs for state-wide resource monitoring.",
    category: "Full-stack / Systems",
    featured: false,
    status: "Prototype & Architecture",
    period: "2025",
    role: "Backend & Systems Architect",
    shortDescription: "Intelligent municipal water-management platform for Tamil Nadu combining real-time sensor processing, AI flow analysis, and FastAPI REST APIs for monitoring and resource optimization.",
    githubUrl: "https://github.com/Mithran-07",
    metrics: [
      { label: "Target Region", value: "Tamil Nadu", note: "Municipal infrastructure" },
      { label: "Backend API", value: "FastAPI", note: "High-throughput asynchronous" },
      { label: "Database", value: "PostgreSQL", note: "Time-series & relational schema" },
      { label: "Frontend", value: "Next.js", note: "Interactive GIS dashboard" }
    ],
    stack: ["Python", "FastAPI", "Next.js", "PostgreSQL", "Pandas", "Scikit-Learn", "REST APIs", "Tailwind CSS"],
    overview: "ClearFlow TN was conceptualized and architected as an intelligent water-management platform for municipal corporations in Tamil Nadu. The system integrates real-time telemetry from pipe flowmeters, reservoir depth sensors, and pressure valves to transform raw operational data into actionable dispatch recommendations, consumption forecasting, and leak anomaly detection.",
    problemStatement: "Municipal water distribution across developing urban centres suffers from severe non-revenue water (NRW) losses, undetected distribution line bursts, unequal rationing between urban zones, and opaque manual logging that prevents predictive maintenance.",
    objectives: [
      "Ingest high-frequency sensor telemetry across regional distribution nodes via asynchronous FastAPI endpoints.",
      "Store structured time-series pressure and flow measurements in an optimized PostgreSQL database.",
      "Deploy machine learning anomaly detection to isolate pipe ruptures and unauthorized siphoning within minutes.",
      "Deliver an intuitive GIS map and dashboard in Next.js for district water commissioners and municipal engineers."
    ],
    responsibilities: [
      "Designed the relational database schema in PostgreSQL supporting time-series sensor logs and asset hierarchies.",
      "Developed asynchronous REST APIs using FastAPI with Pydantic validation.",
      "Built anomaly detection prototypes flagging flow discrepancies between upstream pumping stations and downstream feeder lines.",
      "Constructed the Next.js frontend displaying zone-by-zone water pressure maps and operational alerts."
    ],
    architectureSummary: "Sensor telemetry ingested via FastAPI → PostgreSQL time-series store → ML anomaly engine detects leaks → Next.js geospatial dashboard surfaces alerts.",
    architectureSteps: [
      { step: "01", title: "Telemetry Ingestion", description: "Field sensors post flow rate, pressure, and tank volume readings to FastAPI ingestion endpoints." },
      { step: "02", title: "Data Validation & Storage", description: "Pydantic models sanitize input; PostgreSQL stores records with partition indexing by district and timestamp." },
      { step: "03", title: "Flow Differential Analysis", description: "Algorithms compare upstream pumped volume against downstream metered totals to calculate line loss." },
      { step: "04", title: "Anomaly & Rupture Alert", description: "Sudden pressure drops combined with elevated pump current trigger urgent rupture notifications." },
      { step: "05", title: "Commissioner Dashboard", description: "Next.js web portal visualizes real-time distribution maps, consumption forecasts, and maintenance tickets." }
    ],
    dataHandling: "Modeled around real-world municipal water distribution frameworks in Chennai and surrounding districts, organizing nodes into Reservoirs, Pumping Stations, Main Feeders, and Distribution Zones.",
    modelDesign: "Combines statistical time-series forecasting (ARIMA / Holt-Winters) with Isolation Forest algorithms to flag sudden deviations from baseline seasonal consumption curves.",
    benchmarks: [
      { model: "FastAPI Ingestion", metric: "Throughput", score: "1000+ req/sec", note: "Asynchronous asyncpg drivers" },
      { model: "Anomaly Detection", metric: "Rupture Identification", score: "< 2 minutes", note: "From sensor drop to notification" }
    ],
    challengesAndDebugging: [
      "Handling intermittent sensor disconnects in field telemetry: Created an in-memory queue that buffers and backfills delayed timestamps.",
      "Normalizing wildly fluctuating daily consumption patterns between industrial zones and residential colonies."
    ],
    limitationsAndFuture: [
      "Integrating hydraulic simulation engines (such as EPANET) for predictive pipe network stress analysis."
    ],
    verificationNotes: "Documented in academic resume and system architecture prototypes."
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    name: "Languages",
    description: "Core programming and querying languages with daily demonstrated experience.",
    skills: [
      { name: "Python", context: "Primary language: PyTorch, ML systems, FastAPI, agentic workflows, data pipelines", level: "Core / Demonstrated" },
      { name: "C++", context: "Data structures, algorithms, memory-conscious systems, hardware programming", level: "Core / Demonstrated" },
      { name: "SQL", context: "PostgreSQL, MySQL, relational database schemas, complex analytical queries", level: "Core / Demonstrated" },
      { name: "TypeScript / JavaScript", context: "Next.js App Router, React, Node.js, Web Crypto API, strict type systems", level: "Core / Demonstrated" },
      { name: "HTML & CSS", context: "Semantic HTML5, modern Tailwind CSS, responsive layouts, accessibility", level: "Core / Demonstrated" }
    ]
  },
  {
    name: "AI & Machine Learning",
    description: "Deep learning backbones, statistical modeling, and interpretability frameworks.",
    skills: [
      { name: "PyTorch & CUDA", context: "Dual-branch CNNs, transfer learning, mixed-precision GPU training, focal loss", level: "Core / Demonstrated" },
      { name: "Computer Vision", context: "Google MediaPipe 3D landmarks, OpenCV video pipelines, CNN architectures, Grad-CAM", level: "Core / Demonstrated" },
      { name: "Scikit-learn & Classical ML", context: "Random Forest, SVM, XGBoost, Isolation Forest, Autoencoders, PCA", level: "Core / Demonstrated" },
      { name: "Model Explainability", context: "Grad-CAM backpropagation, attention heatmaps, out-of-distribution gates", level: "Core / Demonstrated" },
      { name: "TensorFlow / Keras", context: "Convolutional neural networks, dense classifiers, early prototyping", level: "Core / Demonstrated" }
    ]
  },
  {
    name: "Generative AI & Agentic Systems",
    description: "Autonomous reasoning loops, retrieval pipelines, and multi-agent coordination.",
    skills: [
      { name: "LangGraph & Cyclic State", context: "Stateful agent graphs, multi-agent debate, rollback checkpoints, tool execution", level: "Core / Demonstrated" },
      { name: "RAG & Streaming Ingestion", context: "Pathway streaming RAG, KNN indexing, chunking strategies, NLI contradiction heads", level: "Core / Demonstrated" },
      { name: "Foundation Models", context: "OpenAI GPT-4o, Google Gemini 2.0 Flash, structured output schema, prompt engineering", level: "Core / Demonstrated" },
      { name: "Natural Language Inference", context: "Cross-encoder contradiction detection, entailment scoring for narrative verification", level: "Core / Demonstrated" },
      { name: "Agentic Protocols & MCP", context: "Model Context Protocol, autonomous sandboxes, Docker tool integration", level: "Active Research" }
    ]
  },
  {
    name: "Backend, Systems & Security",
    description: "High-throughput APIs, Zero-Knowledge cryptography, and databases.",
    skills: [
      { name: "FastAPI & Python Async", context: "High-concurrency REST endpoints, Pydantic data schemas, asynchronous workers", level: "Core / Demonstrated" },
      { name: "Node.js & Express", context: "API middleware, authentication flows, Prisma ORM database abstraction", level: "Core / Demonstrated" },
      { name: "PostgreSQL & Vector DBs", context: "Relational modeling, time-series telemetry, embeddings similarity storage", level: "Core / Demonstrated" },
      { name: "Zero-Knowledge Cryptography", context: "AES-256-GCM, Argon2id, Web Crypto API, Passkeys, cryptographically chained logs", level: "Core / Demonstrated" },
      { name: "Docker & Containerization", context: "Isolated execution sandboxes, multi-stage builds, non-root security", level: "Core / Demonstrated" }
    ]
  },
  {
    name: "Spoken & Natural Languages",
    description: "Multilingual proficiency supporting global collaboration.",
    skills: [
      { name: "English", context: "Fluent — technical presentations, publications, engineering documentation", level: "Core / Demonstrated" },
      { name: "Tamil", context: "Native — mother tongue, fluent spoken and written", level: "Core / Demonstrated" },
      { name: "Hindi", context: "Native / Spoken — fluent conversational communication", level: "Core / Demonstrated" },
      { name: "Telugu", context: "Spoken — conversational fluency", level: "Core / Demonstrated" },
      { name: "Japanese", context: "JLPT N4 Level — active language study, grammar, kanji, and comprehension", level: "Active Research" }
    ]
  }
];

export const CREDENTIALS: Credential[] = [
  {
    type: "Internship",
    title: "AICTE AI-ML Virtual Internship",
    issuer: "Google for Developers & AICTE",
    date: "April — May 2025",
    gradeOrResult: "Grade: O (Outstanding)",
    description: "Intensive 10-week structured program covering end-to-end machine learning, deep neural networks, computer vision, and real-world system applications.",
    highlights: [
      "Awarded Grade-O (highest attainable honor) for exemplary performance across theoretical rigor and practical project execution.",
      "Engineered machine learning pipelines utilizing Google developer tools, TensorFlow, and Python.",
      "Graded by academic and industry reviewers on code quality, mathematical foundations, and system deployment."
    ]
  },
  {
    type: "Internship",
    title: "AICTE Cybersecurity Virtual Internship",
    issuer: "Google for Developers & AICTE",
    date: "November 2025",
    gradeOrResult: "Grade: O (Outstanding)",
    description: "Comprehensive 10-week engineering program focused on foundational cybersecurity architecture, vulnerability analysis, and cryptographic defenses.",
    highlights: [
      "Achieved Grade-O (Outstanding) for exceptional performance in security diagnostics and hands-on laboratory assessments.",
      "Mastered penetration testing methodologies, network threat vectors, and secure application architecture principles.",
      "Applied defensive engineering concepts to web security, encryption protocols, and Zero-Knowledge system design."
    ]
  },
  {
    type: "Certification",
    title: "AWS Cloud Practitioner Essentials",
    issuer: "Amazon Web Services (AWS)",
    date: "2025",
    description: "Foundational mastery of cloud computing fundamentals, AWS global infrastructure, core services (EC2, S3, RDS, IAM, VPC), and security best practices.",
    highlights: [
      "Mastered cloud security shared responsibility model, IAM policies, and VPC architecture.",
      "Gained deep understanding of scalable cloud architecture, high availability, and cost optimization."
    ]
  },
  {
    type: "Certification",
    title: "Mastering Generative AI & ChatGPT",
    issuer: "GeeksforGeeks",
    date: "2025",
    description: "Comprehensive curriculum covering Large Language Models (LLMs), attention mechanisms, prompt engineering, RAG architecture, and agentic workflows.",
    highlights: [
      "Hands-on implementation of retrieval-augmented generation (RAG) and embedding vectors.",
      "Explored prompt design paradigms, chain-of-thought reasoning, and LLM orchestration."
    ]
  },
  {
    type: "Certification",
    title: "Complete Data Science, Machine Learning, NLP, DL",
    issuer: "Udemy",
    date: "2024 — 2025",
    description: "In-depth multi-module engineering course covering mathematical statistics, exploratory data analysis, classical ML algorithms, deep learning, and NLP.",
    highlights: [
      "Implemented algorithms from scratch in Python: linear/logistic regression, SVM, decision trees, neural networks.",
      "Covered natural language processing techniques: tokenization, TF-IDF, Word2Vec, and transformer backbones."
    ]
  },
  {
    type: "Hackathon",
    title: "Kharagpur Data Science Hackathon (KDSH 2026) — Track A Finalist",
    issuer: "IIT Kharagpur Data Science Community (Team ProDevs)",
    date: "2026",
    gradeOrResult: "Track A Finalist Submission",
    description: "Built the Narrative Consistency Classifier for 100k+ word novels using Pathway streaming chunking, KNN indexing, and Natural Language Inference (NLI).",
    highlights: [
      "Solved needle-in-a-haystack retrieval issues across massive texts without relying on probabilistic LLMs in the scoring loop.",
      "Achieved reproducible, deterministic contradiction scoring on the Elias Benchmark dataset."
    ]
  },
  {
    type: "Hackathon",
    title: "RMK Engineering Hackathon — RegShield AML Engine",
    issuer: "RMK Engineering College",
    date: "2025",
    gradeOrResult: "Hackathon Finalist",
    description: "Engineered RegShield, a deterministic real-time Anti-Money Laundering engine delivering sub-50ms evaluation and automated STR generation.",
    highlights: [
      "Presented to FinTech judges, demonstrating how deterministic threshold rules eliminate the 95% false positive crisis of traditional ML in banking.",
      "Implemented adaptive regulatory threshold shifts and real-time PEP sanctions screening."
    ]
  },
  {
    type: "Academic",
    title: "B.E. Computer Science & Engineering (AI & ML)",
    issuer: "Chennai Institute of Technology (CIT), Chennai",
    date: "2024 — 2028 (Entering 7th Semester)",
    gradeOrResult: "CGPA: 7.5 / 10",
    description: "Undergraduate degree program focusing on artificial intelligence, deep learning, computer vision, data structures, algorithms, and distributed systems.",
    highlights: [
      "Selected as technical team leader for collaborative departmental AI initiatives.",
      "Presented healthcare IoT and computer vision research projects before faculty assessment panels."
    ]
  }
];

export const WRITING: WritingItem[] = [
  {
    slug: "dual-branch-cnn-ham10000-dermoscopy",
    title: "Why We Chose EfficientNet-B4 & Dual-Branch Attention Fusion for HAM10000 Dermoscopy",
    publication: "Medium / Technical Publication",
    date: "October 2025",
    readTime: "7 min read",
    summary: "An evidence-based postmortem on evaluating custom Decoupled Dual-Branch CNNs against compound-scaled single backbones. How patient-level stratification prevents deceptive validation leakage and why 4-signal OOD gating is essential for clinical deployment.",
    tags: ["Deep Learning", "Computer Vision", "PyTorch", "Healthcare AI", "HAM10000"],
    url: "https://medium.com/@mithrantheking2007",
    articleContent: [
      "In medical image classification, the fastest way to obtain a 99% validation accuracy that completely fails in clinical practice is naive random train/val splitting. In the HAM10000 dataset, a patient frequently has multiple lesion photographs captured across different visits or angles. If images from Patient #1024 appear in both training and test partitions, the network memorizes background skin pigmentation rather than the pathology.",
      "To address this, our research platform enforced strict patient-level hash isolation across 7,470 unique lesions. We then compared our custom Decoupled Dual-Branch CNN (separating local lesion texture from macro border gradients) against compound-scaled backbones (EfficientNet-B4, DenseNet-121, ResNet-50).",
      "While our custom dual-branch architecture achieved superior boundary precision on Melanoma subtypes, EfficientNet-B4 established the strongest overall test ROC-AUC at 0.9592 across all 7 diagnostic classes.",
      "Finally, we observed that clinical deep learning models must know when they do not know. By engineering a calibrated 4-signal Out-of-Distribution (OOD) gate based on energy scores and Mahalanobis feature distance, we achieved 0.9985 AUROC rejection on non-skin distractor artifacts, preventing catastrophic false positives."
    ]
  },
  {
    slug: "deterministic-aml-vs-blackbox-ml",
    title: "Why Financial Crime Detection Demands Deterministic Logic over Black-Box ML",
    publication: "Medium / Technical Publication",
    date: "December 2025",
    readTime: "6 min read",
    summary: "Traditional banking compliance departments lose millions to 95%+ false positive alert rates produced by opaque machine learning models. Here is why deterministic, rule-based state engines beat black-box neural networks in AML.",
    tags: ["FinTech", "RegTech", "Python", "Anti-Money Laundering", "Software Architecture"],
    url: "https://medium.com/@mithrantheking2007",
    articleContent: [
      "Money laundering accounts for up to $5 trillion annually, yet traditional banking compliance systems suffer from a crippling 95% false positive rate. When compliance officers receive an alert from an opaque gradient-boosted tree or deep neural network, they cannot explain to regulatory examiners why the account was frozen.",
      "In RegShield, we made a deliberate architectural choice: eliminate probabilistic machine learning from the core scoring loop entirely. Instead, we constructed a sub-50ms deterministic rules engine.",
      "Every flagged transaction is mapped to explicit regulatory statutes: structuring (smurfing) across 72-hour sliding windows, velocity spikes, and Politically Exposed Persons (PEP) watchlist hits. Every score is 100% mathematically traceable.",
      "Where does AI belong in modern compliance? Not in the arbitrary scoring threshold, but in the synthesis phase: leveraging LLMs to compile structured audit logs into formal, human-readable Suspicious Transaction Reports (STRs) in seconds rather than hours."
    ]
  },
  {
    slug: "streaming-rag-pathway-100k-novels",
    title: "Streaming RAG vs Vector DB Lookups for 100k+ Word Novels: Lessons from KDSH 2026",
    publication: "Medium / Technical Publication",
    date: "January 2026",
    readTime: "8 min read",
    summary: "Standard vector databases retrieve semantically similar passages but fail when subtle contradictions occur. How Pathway's streaming computation and cross-encoder NLI heads solved long-document narrative consistency.",
    tags: ["Generative AI", "Streaming RAG", "Pathway", "NLP", "KDSH 2026"],
    url: "https://medium.com/@mithrantheking2007",
    articleContent: [
      "During the Kharagpur Data Science Hackathon (KDSH 2026) Track A, our team (ProDevs) tackled a notorious weakness in Large Language Models: verifying whether a backstory statement is consistent with a 100k+ word novel like War and Peace.",
      "If you ask a standard embedding search about a character statement such as 'Elena never visited Paris before 1812', the vector index happily returns passages where Elena talks about Paris. However, cosine similarity cannot tell you whether the passage confirms or diametrically refutes the claim.",
      "We engineered a streaming retrieval pipeline with Pathway using sliding chunk windows (1500 chars with 300 overlap) and KNN indexing. We then decoupled the logical verification step by routing the top-10 retrieved candidate passages through a local cross-encoder Natural Language Inference (NLI) model.",
      "The NLI model directly evaluates pairwise premise-hypothesis entailment and contradiction. If a hard contradiction is detected, a deterministic penalty is applied to the aggregate score. The result is a robust, transparent decision dossier that runs without LLM hallucinations in the scoring loop."
    ]
  }
];
