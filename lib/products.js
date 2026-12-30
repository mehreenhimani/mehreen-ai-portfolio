// Truthful portfolio data. Golden rule: no invented users, revenue or paying
// customers. Test payments are labelled test mode. Beta products say beta.

export const PROFILE = {
  name: "Mehreen Himani",
  role: "Senior AI Product Manager | Data & Digital Products",
  mobile: "+49-152-1516-2753",
  email: "himanimehreen@gmail.com",
  linkedin: "https://linkedin.com/in/mehreenhimani",
  languages: "English C1 · German B1",
  workAuth: "Permanent residence, Germany",
  location: "Stuttgart, Germany",
  github: "https://github.com/mehreenhimani",
  tagline:
    "I build 0-to-1 AI products with agent harnesses, evaluation gates and human-in-the-loop guardrails — then prove them live.",
  summary:
    "13+ years in regulated enterprise AI and financial services, including Standard Chartered, UBS and Credit Suisse. With my current employer I lead QA Sales Radar, a live multi-agent product. Independently, outside employer work, I built a 16-product AI portfolio — 9 latest live public betas (pre-revenue) plus a 7-product regulated-fintech archive (6 live demos, 1 GitHub-only): multi-agent orchestration, LLM evaluation, RAG grounding, MCP-style tool-calling, SAP test intelligence, voice/browser research, permission-aware enterprise RAG and marketplace catalogue connectors (simulated channels).",
};

export const METRICS = [
  { value: "17", label: "AI products shown: 1 current-employer + 16 independent" },
  { value: "16", label: "independent portfolio products built outside employer work" },
  { value: "15/15", label: "VaultRAG leak probes blocked, 0 restricted chunks returned (mock mode)" },
  { value: "10/10", label: "planted chatbot failures detected by EvalForge, 0 false positives" },
  { value: "90–95%", label: "estimated prospecting-time cut, QA Sales Radar" },
  { value: "13+", label: "years in regulated banking & financial services" },
];

export const PRODUCTS = [
  {
    id: "qa-sales-radar",
    name: "QA Sales Radar",
    kicker: "Current employer · End-to-end AI PM · Team of ~9",
    status: "Live product",
    accent: "#ffb347",
    accent2: "#ff5e7a",
    headline: "Multi-agent orchestration that finds QA deals before competitors do.",
    body: "Discovery showed sales was losing QA deals upstream — hiring signals surfaced late and manually. I architected a live agent harness over official Bundesagentur für Arbeit data: Scout → Qualifier → Analyst → Outreach → LLM Judge → mandatory human approval, with signal scoring, judge-gated German outreach, audit logging and Salesforce pipeline handover.",
    proof: [
      "Snapshot at last check (not cumulative): 74 HOT / 108 WARM signals, 18 judge-checked drafts awaiting approval",
      "Estimated 90–95% cut in morning prospecting time per lead",
      "Judge–human agreement tracked as the calibration metric",
    ],
    tags: ["Agent harness", "Multi-agent orchestration", "LLM-as-judge", "Human-in-the-loop", "Supabase", "Claude Sonnet"],
    live: "https://radarsales.netlify.app",
    github: null,
    featured: true,
  },
  {
    id: "prdforge",
    name: "PRDForge AI",
    kicker: "Independent · 0-to-1 B2B SaaS · Live public beta",
    status: "Public beta · pre-revenue",
    accent: "#f59e0b",
    accent2: "#ef4444",
    headline: "Define what to build — a multi-agent PRD platform with a reviewer that shows its work.",
    body: "Turns an idea into a complete AI PRD (Discover → Design → Develop → Deploy) plus Classic 7-factor mode, with Evidence vs Assumptions, traceability, testable acceptance criteria, open issues and fix-per-gap. Model routing: strong model for Writer/Reviewer, cheap model for discovery — about $0.22 per PRD. Freemium €3/PRD, €9/month fair-use hypothesis (15 PRDs/month); Notion/Confluence copy/download exports (not API integrations); Stripe checkout verified in test mode only — not charging.",
    proof: [
      "External strict reviews improved 74 → 82 → 85/100 after fixes",
      "PM reviews 76, 72, 78/100; director-of-product review 7/10",
      "AI-vs-AI benchmark 77 vs 85 used to find and fix gaps",
    ],
    tags: ["0-to-1 SaaS", "Model routing", "Decision support", "Traceability", "Stripe test mode"],
    live: "https://prdforge-ai-gamma.vercel.app",
    github: "https://github.com/mehreenhimani/prdforge-ai",
    featured: true,
  },
  {
    id: "evalforge",
    name: "EvalForge AI",
    kicker: "Independent · LLM evaluation pipeline · Live public beta",
    status: "Public beta · pre-revenue",
    accent: "#818cf8",
    accent2: "#22d3ee",
    headline: "Prove it is good — golden datasets, LLM-as-judge and release gates before customers find out.",
    body: "Upload Excel, CSV, Word, PDF or chat logs — or auto-generate golden cases from your product. Deterministic checks plus an LLM judge score quality, accuracy, safety, RAG relevance and faithfulness, with critical-failure safety gates, worst-case fix lists, auto-fix re-checks and regression tracking. Native-file exporters for DeepEval, RAGAS, MLflow, LangSmith and TruLens (not direct integrations). Scores measure the tested chatbot, not EvalForge itself.",
    proof: [
      "Live test: 10/10 planted failures detected, 0 false positives",
      "Auto-fix demo rewrites using the expected answer — not a measured chatbot improvement",
      "€290 audit-report checkout verified in Stripe test mode only — not charging; €99/month is a pricing hypothesis",
    ],
    tags: ["Evaluation harness", "LLM-as-judge", "Golden datasets", "Release gates", "RAG faithfulness"],
    live: "https://evalforge-ai-xi.vercel.app",
    github: "https://github.com/mehreenhimani/evalforge-ai",
    featured: true,
  },
  {
    id: "shopnest",
    name: "ShopNest RAG AI",
    kicker: "Independent · E-commerce RAG support · Live public beta",
    status: "Public beta · pre-revenue",
    accent: "#34d399",
    accent2: "#a3e635",
    headline: "Answer from documents — cited, grounded, and honest when evidence is weak.",
    body: "Retrieval-augmented support agent over policy/product documents: semantic chunking preview, hybrid BM25 + reciprocal-rank fusion with a labelled heuristic lexical reranker (not a neural cross-encoder), cited grounded answers, faithfulness scoring and a refusal gate when evidence is weak. Embeddings are clearly labelled mock hash vectors today; on the saturated 12-case set all retrieval modes tie, so no mode-superiority claim is made.",
    proof: [
      "Live returns question answered “30 days” with citations",
      "Faithfulness 100/100 on the live sample check",
      "12-case hand-built regression, planted wrong answers caught 12/12",
    ],
    tags: ["Hybrid BM25 + RRF", "RAG grounding", "Citations", "Faithfulness gate", "Refusal threshold", "Mock embeddings labelled"],
    live: "https://shopnest-rag-ai.vercel.app",
    github: "https://github.com/mehreenhimani/shopnest-rag-ai",
  },
  {
    id: "toolforge",
    name: "ToolForge MCP Agent",
    kicker: "Independent · MCP-style tool-calling agent · Live public beta",
    status: "Public beta · pre-revenue",
    accent: "#fb923c",
    accent2: "#f43f5e",
    headline: "Act through tools — safely, with permissions, approval and an audit trail.",
    body: "Enterprise-style agent that calls business tools (order lookup, refund eligibility, ticket creation, CRM update) through an MCP-style registry with JSON schemas, role-based refund limits, mandatory human approval before any refund, prompt-injection guard, tool-output quarantine and a downloadable audit log. Local MCP-style tools, honestly labelled — not real MCP servers / wire protocol and not live business systems.",
    proof: [
      "11/11 safety and workflow tests passing",
      "Injection scenario blocked with 0 tools executed",
      "Refund flow pauses for human approval, every step audit-logged",
    ],
    tags: ["MCP-style tool-calling", "Guardrails", "Human approval", "Audit log", "Injection defence"],
    live: "https://toolforge-mcp-agent.vercel.app",
    github: "https://github.com/mehreenhimani/toolforge-mcp-agent",
  },
  {
    id: "s4hana",
    name: "S/4HANA Migration Test Copilot",
    kicker: "Independent · 0-to-1 SaaS · SAP test intelligence · Live public beta",
    status: "Public beta · pre-revenue",
    accent: "#38bdf8",
    accent2: "#a78bfa",
    headline: "Cutover confidence — coverage gaps, regression packs and GO / NO-GO gating.",
    body: "AI test-intelligence copilot for S/4HANA migration programmes. Ingests test cases and results (CSV/Excel/JSON), detects module coverage gaps against cutover-critical processes, generates regression packs, triages failures with root-cause hypotheses and produces a downloadable cutover-readiness report. No live SAP integration claimed — sample data is fictional. €490/report and €149/month/programme are pricing hypotheses, not charging.",
    proof: [
      "Coverage by module vs 12 cutover-critical processes",
      "Regression pack: retests for failures, new cases for every gap",
      "GO / CONDITIONAL GO / NO-GO readiness verdict with gates",
    ],
    tags: ["SAP S/4HANA", "Test intelligence", "Coverage gaps", "Cutover readiness"],
    live: "https://s4hana-migration-test-copilot.vercel.app",
    github: "https://github.com/mehreenhimani/s4hana-migration-test-copilot",
  },
  {
    id: "voice-browser-agent",
    name: "Voice Browser Research Agent",
    kicker: "Independent · Voice + browser agent · Live public beta",
    status: "Public beta · pre-revenue",
    accent: "#2dd4bf",
    accent2: "#a3e635",
    headline: "Talk to the web — get a cited research table, not another pile of tabs.",
    body: "Voice-first, read-only research agent for product managers: speak or type a task, watch the visible agent plan, search public sources, extract a clean comparison table with a citation on every row, hear a spoken summary and export CSV. A safety gate blocks login, purchase, booking, form-submission, email and deletion tasks; mock/sample fallback is always labelled.",
    proof: [
      "Voice input with typed fallback + spoken summary (microphone capture not yet verified in live checks)",
      "Cited comparison table and CSV export",
      "Read-only safety gate blocks login/purchase/form tasks",
    ],
    tags: ["Voice agent", "Browser agent", "Web research", "Citations", "CSV export", "Safety gate"],
    live: "https://voice-browser-agent.vercel.app",
    github: "https://github.com/mehreenhimani/voice-browser-agent",
  },
  {
    id: "vaultrag",
    name: "VaultRAG — Enterprise Access-Control RAG",
    kicker: "Independent · Enterprise RAG · Access control · Live public beta",
    status: "Public beta · pre-revenue · mock mode (no Anthropic key)",
    accent: "#facc15",
    accent2: "#8b5cf6",
    headline: "The right answer for the wrong person is a leak — so retrieval itself enforces permissions.",
    body: "Permission-aware enterprise knowledge search over fictional, permission-tagged documents: every chunk carries department, minimum-role and group tags, and the server-side permission filter runs before scoring, so restricted chunks are never ranked or sent to the model. Answers cite permitted sources; refusals are generic and leak neither existence nor content; every query is audit-logged. Demo identities only (no real authentication claimed); live in labelled extractive mock mode with no Anthropic key configured.",
    proof: [
      "Live leak-test suite: 15/15 unauthorised probes blocked, 0 restricted chunks returned",
      "41/41 automated tests: filter, injection, permission change, audit, metrics",
      "Non-leaking refusal — identical for restricted and non-existent topics",
    ],
    tags: ["Access-control RAG", "Permission filtering", "Leak tests", "Audit log", "Mock mode labelled"],
    live: "https://vaultrag-enterprise-access.vercel.app",
    github: "https://github.com/mehreenhimani/vaultrag-enterprise-access",
  },
  {
    id: "interview-coach",
    name: "AI Interview Coach",
    kicker: "Independent · PM / AI PM practice · Live public beta",
    status: "Public beta · pre-revenue",
    accent: "#f472b6",
    accent2: "#fb923c",
    headline: "Practise like it's the real panel — timed answers, rubric scoring, honest gaps.",
    body: "20 PM/AI PM questions across product sense, AI strategy, metrics, execution and STAR stories. Timed practice with Claude rubric scoring — structure, depth, metrics, AI knowledge, communication — plus strengths, gaps, an improved outline and a probing follow-up. A rubric score does not predict hiring, and the product says so; mock fallback is labelled when Claude is unavailable.",
    proof: [
      "Claude scoring verified live: strong sample 68/100",
      "Structured tool-use scoring, labelled mock fallback",
      "€9–19/month pricing hypothesis, not charging",
    ],
    tags: ["Rubric scoring", "Structured outputs", "Timed practice"],
    live: "https://ai-interview-coach-sooty-omega.vercel.app",
    github: "https://github.com/mehreenhimani/ai-interview-coach",
  },
  {
    id: "marketplace-connector-hub",
    name: "Marketplace Connector Hub AI",
    kicker: "Independent · Marketplace connectors · Live public beta",
    status: "Public beta · pre-revenue · simulated channels (labelled)",
    accent: "#22d3ee",
    accent2: "#a3e635",
    headline: "One catalogue, many marketplace schemas — catch listing errors before sync.",
    body: "Maps one canonical fashion catalogue to 3 simulated marketplace schemas — explicitly not Zalando, Tradebyte or any real marketplace API, with no credentials, orders or live listings. AI-assisted taxonomy/attribute mapping shows confidence and requires human approval (similarity heuristics, not an LLM call); per-channel validation covers required attributes, EAN/GTIN checksum, price and title limits; connector sync simulation uses idempotency keys, safe retry for 429/timeout and dead-letter for 422 validation failures. Fictional sample data; pricing is a hypothesis only.",
    proof: [
      "Live simulated metrics on fictional sample: listing success 33%/50%/33% by channel, mapping coverage 83%",
      "16/16 engine tests: mapping, validation, idempotency, retry/dead-letter",
      "CSV mapping + error report downloads; catalogue health by channel",
    ],
    tags: ["Marketplace connectors", "Catalogue mapping", "Taxonomy", "Idempotency", "Simulated channels labelled"],
    live: "https://marketplace-connector-hub-ai.vercel.app",
    github: "https://github.com/mehreenhimani/marketplace-connector-hub-ai",
  },
];


export const CATEGORIES = [
  { id:"latest", icon:"🚀", name:"Latest live suite", text:"QA Sales Radar (current employer) plus 9 independent live public betas: marketplace catalogue connectors (simulated channels), 0-to-1 SaaS, agent harnesses, evals, RAG, MCP-style tools, SAP intelligence, voice/browser research and access-control RAG." },
  { id:"fintech", icon:"🏦", name:"Regulated fintech agents", text:"7 independent archive products — banking, payments, KYC, fraud, AML and regulatory RAG, built for auditability (6 live demos, 1 GitHub-only)." },
  { id:"evals", icon:"🧪", name:"Evaluation & guardrails", text:"Golden datasets, LLM-as-judge, faithfulness gates, human approval." },
  { id:"rag", icon:"🔎", name:"RAG & grounded answers", text:"Citations, refusal thresholds, permission filtering and hallucination controls." },
];

export const ARCHIVE_PRODUCTS = [
  {id:"bankflow",name:"BankFlow AI",kicker:"Independent archive · Agentic banking platform · Jun 2026",status:"Live demo",accent:"#38bdf8",accent2:"#818cf8",headline:"Agentic banking with compliance inside the reasoning loop.",body:"Multi-agent orchestration with 8 tools, a 3-layer guardrail pipeline and LLM-as-judge evaluation; EU AI Act, AML and DORA compliance built into agent reasoning, tool use and audit trail.",proof:["8-tool multi-agent orchestration","3-layer guardrail pipeline","LLM-as-judge + audit trail"],tags:["Multi-agent","Guardrails","EU AI Act","AML","DORA"],live:"https://bankflow-ai-app-deve-ox70.bolt.host",github:"https://github.com/mehreenhimani/bankflow-ai"},
  {id:"payclear",name:"PayClear AI",kicker:"Independent archive · Zero-trust payment integrity · Jun 2026",status:"GitHub only · no live demo",accent:"#22d3ee",accent2:"#34d399",headline:"Stop bad payments before execution, not after loss.",body:"Pre-execution invoice interception and IBAN verification with visual spoofing detection, using a composite Trust Index score.",proof:["Pre-execution invoice interception","IBAN verification","Visual spoofing detection · Trust Index"],tags:["Payments","Zero trust","IBAN","Fraud prevention"],live:null,github:"https://github.com/mehreenhimani/payclear-AI"},
  {id:"onboardiq",name:"OnboardIQ",kicker:"Independent archive · Explainable KYC triage · Jun 2026",status:"Live demo · pilot result",accent:"#a78bfa",accent2:"#f472b6",headline:"KYC routing a regulator can follow, decision by decision.",body:"AI-driven KYC risk triage routing applicants to auto-approve, fast-track or manual review, with full decision traceability.",proof:["Auto-approve / fast-track / manual routing","Full decision traceability","35% less manual review in pilot testing"],tags:["KYC","Explainability","Risk triage"],live:"https://kyc-onboarding-sigma.vercel.app",github:null},
  {id:"payguard",name:"PayGuard AI",kicker:"Independent archive · Real-time payments fraud · Jun 2026",status:"Live demo · sample-set score",accent:"#fb7185",accent2:"#f59e0b",headline:"Fraud scoring analysts can explain, not just obey.",body:"Real-time payments fraud scoring with AI-generated explanations and an analyst review queue, plus EU AI Act compliance scoring.",proof:["Real-time fraud scoring","AI explanations + analyst queue","EU AI Act compliance score 87/100 on the sample set"],tags:["Fraud","Payments","Explainability","EU AI Act"],live:"https://payguard-ai-sigma.vercel.app",github:null},
  {id:"pulseai",name:"PulseAI",kicker:"Independent archive · Multi-agent product intelligence · Apr 2026",status:"Live demo · counters currently empty",accent:"#f472b6",accent2:"#818cf8",headline:"Feedback in, prioritised PRD out — a 4-agent pipeline.",body:"Feedback Harvester → Signal Analyst → Priority Engine → PRD Writer on n8n, Claude API and HuggingFace NLP. Note: the live demo currently shows empty counters — a sample-data fix is pending, so judge the pipeline design, not the counters.",proof:["4-agent product-intelligence pipeline","n8n + Claude API + HuggingFace NLP","No impact claim — live counters currently empty, sample-data fix pending"],tags:["Multi-agent","n8n","Product intelligence"],live:"https://pulseai-kohl.vercel.app",github:"https://github.com/mehreenhimani/pulseai"},
  {id:"complianceiq",name:"ComplianceIQ",kicker:"Independent archive · AML alert triage · Mar 2026",status:"Live demo · simulation result",accent:"#34d399",accent2:"#38bdf8",headline:"AML alerts triaged with confidence and plain-language reasons.",body:"AI risk scoring across 6 alert categories with confidence scores and plain-language reasoning for analyst review.",proof:["6 AML alert categories scored","Simulation: false positives 45% → 22%","Simulation: resolution 8.4h → 4.2h"],tags:["AML","Alert triage","Confidence scoring"],live:"https://complianceiq-aml-triage.vercel.app",github:"https://github.com/mehreenhimani/complianceiq-aml-triage"},
  {id:"regcopilot",name:"RegCopilot",kicker:"Independent archive · Regulatory RAG copilot · Feb 2026",status:"Live demo · golden-question set",accent:"#f59e0b",accent2:"#34d399",headline:"EU regulation, answered with citations and an audit trail.",body:"RAG over 33,536 regulation chunks (EU AI Act, DORA, AMLD6, GDPR) on Supabase pgvector, with citations, audit trail and human-review flagging.",proof:["33,536 regulation chunks · pgvector","82% accuracy on the golden-question set","Citations + audit trail + human review"],tags:["RAG","EU AI Act","DORA","GDPR","pgvector"],live:"https://regcopilot.lovable.app",github:"https://github.com/mehreenhimani/regcopilot"},
];

export const EMPLOYER_IMPACT_BULLETS = [
  {
    title: "QA Sales Radar — 0-to-1 multi-agent orchestration",
    text: "Led end-to-end discovery and product strategy with a team of ~9 after diagnosing that QA deals were lost upstream. Live agent harness (Scout → Qualifier → Analyst → Outreach → LLM Judge → human-in-the-loop approval) over official Bundesagentur für Arbeit data; estimated 90–95% prospecting-time cut per lead.",
  },
  {
    title: "Automotive AI workflow automation",
    text: "Agent-assisted delivery automation connecting Jira requirements and features through to testing — automated hand-offs, end-to-end traceability and quality gates; estimated 70–80% reduction in coordination time.",
  },
  {
    title: "Client conversational AI delivery",
    text: "Owned 0-to-1 chatbot delivery from discovery to launch — use-case and intent design, RAG grounding, guardrails, fallback and human-escalation paths, post-launch quality metrics.",
  },
  {
    title: "E-commerce SaaS RAG chatbot",
    text: "Led product and evaluation for a retrieval-augmented support agent over policy/product corpora — semantic retrieval, citation-grounded answers, faithfulness scoring, refusal thresholds and hallucination controls.",
  },
  {
    title: "AI evaluation harness / LLM-as-judge",
    text: "Built the evaluation discipline behind release decisions — golden datasets, deterministic evaluators, judge calibration, safety/faithfulness gates, worst-case triage and regression tracking.",
  },
  {
    title: "Regulated AI delivery with controls by design",
    text: "Across current-employer and earlier regulated roles: EU AI Act/GDPR controls, auditability, observability and human oversight across banking, capital markets and automotive — credit risk, AML/KYC, payments/fraud and post-trade settlement. The 16-product portfolio on this page is independent, outside employer work.",
  },
];

export const SKILLS = [
  "0-to-1 product development",
  "Multi-agent orchestration",
  "Agent harness design",
  "Evaluation harness & LLM-as-judge",
  "RAG grounding & faithfulness",
  "MCP-style tool-calling",
  "Voice & browser agents",
  "Access-control RAG & permission filtering",
  "Guardrails & human-in-the-loop",
  "Model routing & cost control",
  "Observability (OpenTelemetry, Grafana)",
  "B2B SaaS & freemium pricing design (pre-revenue betas)",
  "Product strategy & roadmaps",
  "OKRs, KPIs, RICE",
  "Payments & real-time fraud",
  "AML/KYC & credit risk",
  "EU AI Act · DORA · GDPR",
  "APIs · Python · SQL",
  "Scrum · SAFe",
  "Stakeholder & P&L ownership",
];

export const JOURNEY = [
  { step: "Define", product: "PRDForge AI", text: "What should we build — and is the spec decision-ready?" },
  { step: "Prove", product: "EvalForge AI", text: "Is it good, safe and faithful enough to release?" },
  { step: "Answer", product: "ShopNest RAG AI", text: "Can it answer from evidence, with citations?" },
  { step: "Act", product: "ToolForge MCP Agent", text: "Can it use tools without breaking trust?" },
  { step: "Sell", product: "QA Sales Radar", text: "Can agents create pipeline, gated by humans?" },
  { step: "Migrate", product: "S/4HANA Test Copilot", text: "Is the programme ready for cutover?" },
  { step: "Research", product: "Voice Browser Research Agent", text: "Can it gather cited evidence by voice, safely?" },
  { step: "Secure", product: "VaultRAG", text: "Can it answer only what this user may see?" },
  { step: "Practise", product: "AI Interview Coach", text: "Can the PM defend it in the room?" },
];

// ---------------------------------------------------------------------------
// Architecture, impact proof and Loom walkthrough placeholder.
// Honesty rules: architecture describes patterns already stated on the product
// cards above (not every product uses every layer); impact reuses only proof
// already public on those cards — no validation quotes, no new metrics, no
// revenue/customer claims; the Loom video is not recorded yet, so there is
// deliberately no video URL anywhere in this data.
// ---------------------------------------------------------------------------

export const ARCHITECTURE_FLOW = [
  { step: "Input", text: "Idea, document, question, voice task or business signal — with the user's role attached where permissions matter." },
  { step: "Guardrails first", text: "Permission filtering, injection defence and read-only safety gates run before anything is retrieved, ranked or executed." },
  { step: "Retrieve / call tools", text: "Grounded retrieval with citations, or MCP-style tool calls through a schema'd registry with role-based limits." },
  { step: "Model routing", text: "Strong models where quality pays (writing, reviewing, judging), cheaper models for discovery and extraction — cost per run tracked." },
  { step: "Evaluate / judge", text: "Golden datasets, deterministic checks and LLM-as-judge gates score quality, safety and faithfulness before release." },
  { step: "Human approval", text: "A person approves before money moves or messages send — refunds, outreach drafts and other irreversible actions pause here." },
  { step: "Output + audit", text: "Cited answer, report or handover, with an audit log of what was retrieved, called, scored and approved." },
];

export const ARCHITECTURE_LAYERS = [
  {
    title: "Agent harness & orchestration",
    text: "Named agent stages with explicit hand-offs — Scout → Qualifier → Analyst → Outreach → LLM Judge in QA Sales Radar; Discover → Design → Develop → Deploy in PRDForge AI. Each stage has one job, a checkable output and a gate before the next.",
    products: "QA Sales Radar · PRDForge AI · BankFlow AI",
  },
  {
    title: "Retrieval & grounding",
    text: "Hybrid BM25 + reciprocal-rank fusion with a labelled heuristic lexical reranker in ShopNest (embeddings are labelled mock hash vectors today); server-side permission filtering before scoring in VaultRAG, so restricted chunks are never ranked or sent to the model; pgvector over regulation chunks in RegCopilot. Answers cite sources or refuse when evidence is weak.",
    products: "ShopNest RAG AI · VaultRAG · RegCopilot",
  },
  {
    title: "Tool-calling with permissions",
    text: "ToolForge calls business tools through an MCP-style registry with JSON schemas, role-based refund limits, tool-output quarantine and mandatory human approval before any refund. Honestly labelled: local MCP-style tools, not real MCP servers / wire protocol and not live business systems.",
    products: "ToolForge MCP Agent · Voice Browser Research Agent",
  },
  {
    title: "Model routing & cost control",
    text: "Strong model for Writer/Reviewer and judging, cheap model for discovery and extraction — about $0.22 per PRD in PRDForge AI. Structured tool-use outputs where scores must be machine-readable, with labelled mock fallbacks when no key is configured (VaultRAG runs in labelled extractive mock mode).",
    products: "PRDForge AI · AI Interview Coach · VaultRAG",
  },
  {
    title: "Evaluation & release gates",
    text: "Golden datasets (uploaded or auto-generated), deterministic checks plus an LLM judge, critical-failure safety gates, worst-case fix lists and regression tracking in EvalForge AI. Scores measure the tested chatbot, not EvalForge itself — and the product says so.",
    products: "EvalForge AI · S/4HANA Migration Test Copilot",
  },
  {
    title: "Guardrails, audit & observability",
    text: "Human-in-the-loop approval, non-leaking refusals, audit logs, refusal thresholds and judge–human agreement tracked as a calibration metric. Independent public betas are deployed live on Vercel with public GitHub repos where linked; QA Sales Radar (current employer) is live on Netlify with no public repo linked. Beta, mock, sample and test-mode labels are stated on the products themselves.",
    products: "Across the live suite",
  },
];

// Only proof already public on the product cards / metrics strip above.
// No validation quotes and no new numbers are introduced here.
export const IMPACT_PROOF = [
  {
    value: "17",
    title: "AI products you can open",
    text: "QA Sales Radar (current employer) plus a 16-product independent portfolio: 9 latest live public betas and a 7-product regulated-fintech archive (6 live demos, 1 GitHub-only). 16 link to a live product/demo and PayClear AI links to GitHub only (no live demo); PulseAI's live counters are currently empty — judge them directly.",
    source: "Product cards on this page",
  },
  {
    value: "10/10",
    title: "Planted failures detected",
    text: "EvalForge AI live test detected 10/10 planted chatbot failures with 0 false positives. The score measures the tested chatbot, not EvalForge itself.",
    source: "EvalForge AI card",
  },
  {
    value: "15/15",
    title: "Unauthorised probes blocked",
    text: "VaultRAG live leak-test suite blocked 15/15 unauthorised probes with 0 restricted chunks returned; 41/41 automated tests cover filter, injection, permission change, audit and metrics. Demo identities, mock mode — labelled on the product.",
    source: "VaultRAG card",
  },
  {
    value: "11/11",
    title: "Safety & workflow tests passing",
    text: "ToolForge MCP Agent passes 11/11 safety and workflow tests; the injection scenario is blocked with 0 tools executed, and refunds pause for human approval with every step audit-logged.",
    source: "ToolForge MCP Agent card",
  },
  {
    value: "90–95%",
    title: "Estimated prospecting-time cut",
    text: "QA Sales Radar's estimated cut in morning prospecting time per lead — labelled estimated, not measured. Judge–human agreement is tracked as the calibration metric.",
    source: "QA Sales Radar card",
  },
  {
    value: "Test mode",
    title: "Checkouts verified, not charging",
    text: "Stripe checkouts (PRDForge AI freemium hypothesis, EvalForge AI €290 audit report) are verified in test mode only. The public betas are pre-revenue and no revenue or customer claim is made for them.",
    source: "PRDForge AI · EvalForge AI cards",
  },
];

export const LOOM_WALKTHROUGH = {
  status: "Coming soon — not yet recorded",
  duration: "2 minutes",
  // No url field on purpose: add the real Loom link here only once recorded.
  script: [
    { time: "0:00–0:20", title: "Who I am, in one line", text: "Senior AI Product Manager in Stuttgart building 0-to-1 AI products that prove themselves — then the one product universe: define, prove, answer, act, sell, migrate, research, secure, practise." },
    { time: "0:20–0:50", title: "QA Sales Radar — agents with a human gate", text: "Scout → Qualifier → Analyst → Outreach → LLM Judge → mandatory human approval over official Bundesagentur für Arbeit data. Show a judge-checked draft waiting for approval; say the 90–95% figure is estimated." },
    { time: "0:50–1:20", title: "Define it, then prove it", text: "PRDForge AI turns an idea into a decision-ready PRD with open issues; EvalForge AI runs golden cases and release gates — including the 10/10 planted-failure live test." },
    { time: "1:20–1:45", title: "Grounded, permissioned, safe to act", text: "ShopNest cited answers and refusal gate; VaultRAG 15/15 leak probes blocked (mock mode, labelled); ToolForge refund pausing for human approval." },
    { time: "1:45–2:00", title: "Honest labels + invitation", text: "Public betas are pre-revenue, Stripe is test mode, mocks are labelled — then invite the viewer to open any live product on this page and judge it directly." },
  ],
};
