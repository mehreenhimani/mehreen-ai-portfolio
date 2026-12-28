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
    "13+ years in regulated enterprise AI and financial services, including Standard Chartered, UBS and Credit Suisse. Shipped 7 AI products in 12 months with my current employer, identifying $600K+ in annual savings. Now building a live AI product universe: multi-agent orchestration, LLM evaluation, RAG grounding, MCP tool-calling, SAP test intelligence and voice/browser research.",
};

export const METRICS = [
  { value: "7", label: "AI products shipped in 12 months with current employer" },
  { value: "$600K+", label: "annual savings identified" },
  { value: "15", label: "AI products across latest live suite + regulated fintech archive" },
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
    body: "Discovery showed sales was losing QA deals upstream — hiring signals surfaced late and manually. I architected a production agent harness over official Bundesagentur für Arbeit data: Scout → Qualifier → Analyst → Outreach → LLM Judge → mandatory human approval, with signal scoring, judge-gated German outreach, audit logging and Salesforce pipeline handover.",
    proof: [
      "74 HOT / 108 WARM signals, 18 judge-checked drafts awaiting approval at last check",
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
    kicker: "0-to-1 B2B SaaS · Live public beta",
    status: "Public beta · pre-revenue",
    accent: "#f59e0b",
    accent2: "#ef4444",
    headline: "Define what to build — a multi-agent PRD platform with a reviewer that shows its work.",
    body: "Turns an idea into a complete AI PRD (Discover → Design → Develop → Deploy) plus Classic 7-factor mode, with Evidence vs Assumptions, traceability, testable acceptance criteria, open issues and fix-per-gap. Model routing: strong model for Writer/Reviewer, cheap model for discovery — about $0.22 per PRD. Freemium €3/PRD, €9/month hypothesis; Stripe checkout verified in test mode.",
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
    kicker: "LLM evaluation pipeline · Live public beta",
    status: "Public beta · pre-revenue",
    accent: "#818cf8",
    accent2: "#22d3ee",
    headline: "Prove it is good — golden datasets, LLM-as-judge and release gates before customers find out.",
    body: "Upload Excel, CSV, Word, PDF or chat logs — or auto-generate golden cases from your product. Deterministic checks plus an LLM judge score quality, accuracy, safety, RAG relevance and faithfulness, with critical-failure safety gates, worst-case fix lists, auto-fix re-checks and regression tracking. Exports for DeepEval, RAGAS, MLflow, LangSmith and TruLens.",
    proof: [
      "Live test: 10/10 planted failures detected, 0 false positives",
      "Auto-fix re-check raised the sample chatbot 62 → 97/100",
      "€290 audit-report checkout verified in Stripe test mode",
    ],
    tags: ["Evaluation harness", "LLM-as-judge", "Golden datasets", "Release gates", "RAG faithfulness"],
    live: "https://evalforge-ai-xi.vercel.app",
    github: "https://github.com/mehreenhimani/evalforge-ai",
    featured: true,
  },
  {
    id: "shopnest",
    name: "ShopNest RAG AI",
    kicker: "E-commerce RAG support · Live public beta",
    status: "Public beta · pre-revenue",
    accent: "#34d399",
    accent2: "#a3e635",
    headline: "Answer from documents — cited, grounded, and honest when evidence is weak.",
    body: "Retrieval-augmented support agent over policy/product documents: semantic chunking preview, retrieval with cited grounded answers, faithfulness scoring and a refusal gate when evidence is weak — so customers get evidenced answers, not fluent guesses. Embeddings are clearly labelled mock hash vectors today; the grounding, citation and refusal design is the real RAG product work.",
    proof: [
      "Live returns question answered “30 days” with citations",
      "Faithfulness 100/100 on the live sample check",
      "12-case hand-built regression, planted wrong answers caught 12/12",
    ],
    tags: ["RAG grounding", "Citations", "Faithfulness gate", "Refusal threshold"],
    live: "https://shopnest-rag-ai.vercel.app",
    github: "https://github.com/mehreenhimani/shopnest-rag-ai",
  },
  {
    id: "toolforge",
    name: "ToolForge MCP Agent",
    kicker: "MCP-style tool-calling agent · Live public beta",
    status: "Public beta · pre-revenue",
    accent: "#fb923c",
    accent2: "#f43f5e",
    headline: "Act through tools — safely, with permissions, approval and an audit trail.",
    body: "Enterprise-style agent that calls business tools (order lookup, refund eligibility, ticket creation, CRM update) through an MCP-style registry with JSON schemas, role-based refund limits, mandatory human approval before any refund, prompt-injection guard, tool-output quarantine and a downloadable audit log. Local MCP-style tools, honestly labelled — not live business systems.",
    proof: [
      "11/11 safety and workflow tests passing",
      "Injection scenario blocked with 0 tools executed",
      "Refund flow pauses for human approval, every step audit-logged",
    ],
    tags: ["MCP tool-calling", "Guardrails", "Human approval", "Audit log", "Injection defence"],
    live: "https://toolforge-mcp-agent.vercel.app",
    github: "https://github.com/mehreenhimani/toolforge-mcp-agent",
  },
  {
    id: "s4hana",
    name: "S/4HANA Migration Test Copilot",
    kicker: "0-to-1 SaaS · SAP test intelligence · Live public beta",
    status: "Public beta · pre-revenue",
    accent: "#38bdf8",
    accent2: "#a78bfa",
    headline: "Cutover confidence — coverage gaps, regression packs and GO / NO-GO gating.",
    body: "AI test-intelligence copilot for S/4HANA migration programmes. Ingests test cases and results (CSV/Excel/JSON), detects module coverage gaps against cutover-critical processes, generates regression packs, triages failures with root-cause hypotheses and produces a downloadable cutover-readiness report. No live SAP integration claimed — sample data is fictional.",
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
    kicker: "Voice + browser agent · Live public beta",
    status: "Public beta · pre-revenue",
    accent: "#2dd4bf",
    accent2: "#a3e635",
    headline: "Talk to the web — get a cited research table, not another pile of tabs.",
    body: "Voice-first, read-only research agent for product managers: speak or type a task, watch the visible agent plan, search public sources, extract a clean comparison table with a citation on every row, hear a spoken summary and export CSV. A safety gate blocks login, purchase, booking, form-submission, email and deletion tasks; mock/sample fallback is always labelled.",
    proof: [
      "Voice input with typed fallback + spoken summary",
      "Cited comparison table and CSV export",
      "Read-only safety gate blocks login/purchase/form tasks",
    ],
    tags: ["Voice agent", "Browser agent", "Web research", "Citations", "CSV export", "Safety gate"],
    live: "https://voice-browser-agent.vercel.app",
    github: "https://github.com/mehreenhimani/voice-browser-agent",
  },
  {
    id: "interview-coach",
    name: "AI Interview Coach",
    kicker: "PM / AI PM practice · Live public beta",
    status: "Public beta · pre-revenue",
    accent: "#f472b6",
    accent2: "#fb923c",
    headline: "Practise like it's the real panel — timed answers, rubric scoring, honest gaps.",
    body: "20 PM/AI PM questions across product sense, AI strategy, metrics, execution and STAR stories. Timed practice with Claude rubric scoring — structure, depth, metrics, AI knowledge, communication — plus strengths, gaps, an improved outline and a probing follow-up. A rubric score does not predict hiring, and the product says so.",
    proof: [
      "Claude scoring verified live: strong sample 68/100",
      "Structured tool-use scoring, labelled mock fallback",
      "€9–19/month pricing hypothesis, not charging",
    ],
    tags: ["Rubric scoring", "Structured outputs", "Timed practice"],
    live: "https://ai-interview-coach-sooty-omega.vercel.app",
    github: "https://github.com/mehreenhimani/ai-interview-coach",
  },
];


export const CATEGORIES = [
  { id:"latest", icon:"🚀", name:"Latest live suite", text:"0-to-1 SaaS, agent harnesses, evals, RAG, MCP, SAP intelligence and voice/browser research — deployed Dec 2026." },
  { id:"fintech", icon:"🏦", name:"Regulated fintech agents", text:"Banking, payments, KYC, fraud, AML and regulatory RAG — built for auditability." },
  { id:"evals", icon:"🧪", name:"Evaluation & guardrails", text:"Golden datasets, LLM-as-judge, faithfulness gates, human approval." },
  { id:"rag", icon:"🔎", name:"RAG & grounded answers", text:"Citations, refusal thresholds and hallucination controls over real corpora." },
];

export const ARCHIVE_PRODUCTS = [
  {id:"bankflow",name:"BankFlow AI",kicker:"Agentic banking platform · Jun 2026",status:"Live demo · from CV",accent:"#38bdf8",accent2:"#818cf8",headline:"Agentic banking with compliance inside the reasoning loop.",body:"Multi-agent orchestration with 8 tools, a 3-layer guardrail pipeline and LLM-as-judge evaluation; EU AI Act, AML and DORA compliance built into agent reasoning, tool use and audit trail.",proof:["8-tool multi-agent orchestration","3-layer guardrail pipeline","LLM-as-judge + audit trail"],tags:["Multi-agent","Guardrails","EU AI Act","AML","DORA"],live:"https://bankflow-ai-app-deve-ox70.bolt.host",github:"https://github.com/mehreenhimani/bankflow-ai"},
  {id:"payclear",name:"PayClear AI",kicker:"Zero-trust payment integrity · Jun 2026",status:"GitHub project · from CV",accent:"#22d3ee",accent2:"#34d399",headline:"Stop bad payments before execution, not after loss.",body:"Pre-execution invoice interception and IBAN verification with visual spoofing detection, using a composite Trust Index score.",proof:["Pre-execution invoice interception","IBAN verification","Visual spoofing detection · Trust Index"],tags:["Payments","Zero trust","IBAN","Fraud prevention"],live:null,github:"https://github.com/mehreenhimani/payclear-AI"},
  {id:"onboardiq",name:"OnboardIQ",kicker:"Explainable KYC triage · Jun 2026",status:"Live demo · pilot result",accent:"#a78bfa",accent2:"#f472b6",headline:"KYC routing a regulator can follow, decision by decision.",body:"AI-driven KYC risk triage routing applicants to auto-approve, fast-track or manual review, with full decision traceability.",proof:["Auto-approve / fast-track / manual routing","Full decision traceability","35% less manual review in pilot testing"],tags:["KYC","Explainability","Risk triage"],live:"https://kyc-onboarding-sigma.vercel.app",github:null},
  {id:"payguard",name:"PayGuard AI",kicker:"Real-time payments fraud · Jun 2026",status:"Live demo · from CV",accent:"#fb7185",accent2:"#f59e0b",headline:"Fraud scoring analysts can explain, not just obey.",body:"Real-time payments fraud scoring with AI-generated explanations and an analyst review queue, plus EU AI Act compliance scoring.",proof:["Real-time fraud scoring","AI explanations + analyst queue","EU AI Act compliance score 87/100"],tags:["Fraud","Payments","Explainability","EU AI Act"],live:"https://payguard-ai-sigma.vercel.app",github:null},
  {id:"pulseai",name:"PulseAI",kicker:"Multi-agent product intelligence · Apr 2026",status:"Live demo · from CV",accent:"#f472b6",accent2:"#818cf8",headline:"Feedback in, prioritised PRD out — a 4-agent pipeline.",body:"Feedback Harvester → Signal Analyst → Priority Engine → PRD Writer on n8n, Claude API and HuggingFace NLP.",proof:["4-agent product-intelligence pipeline","n8n + Claude API + HuggingFace NLP","80% less manual feedback analysis"],tags:["Multi-agent","n8n","Product intelligence"],live:"https://pulseai-kohl.vercel.app",github:"https://github.com/mehreenhimani/pulseai"},
  {id:"complianceiq",name:"ComplianceIQ",kicker:"AML alert triage · Mar 2026",status:"Live demo · simulation result",accent:"#34d399",accent2:"#38bdf8",headline:"AML alerts triaged with confidence and plain-language reasons.",body:"AI risk scoring across 6 alert categories with confidence scores and plain-language reasoning for analyst review.",proof:["6 AML alert categories scored","Simulation: false positives 45% → 22%","Simulation: resolution 8.4h → 4.2h"],tags:["AML","Alert triage","Confidence scoring"],live:"https://complianceiq-aml-triage.vercel.app",github:"https://github.com/mehreenhimani/complianceiq-aml-triage"},
  {id:"regcopilot",name:"RegCopilot",kicker:"Regulatory RAG copilot · Feb 2026",status:"Live demo · from CV",accent:"#f59e0b",accent2:"#34d399",headline:"EU regulation, answered with citations and an audit trail.",body:"RAG over 33,536 regulation chunks (EU AI Act, DORA, AMLD6, GDPR) on Supabase pgvector, with citations, audit trail and human-review flagging.",proof:["33,536 regulation chunks · pgvector","82% accuracy on golden questions","Citations + audit trail + human review"],tags:["RAG","EU AI Act","DORA","GDPR","pgvector"],live:"https://regcopilot.lovable.app",github:"https://github.com/mehreenhimani/regcopilot"},
];

export const EMPLOYER_IMPACT_BULLETS = [
  {
    title: "QA Sales Radar — 0-to-1 multi-agent orchestration",
    text: "Led end-to-end discovery and product strategy with a team of ~9 after diagnosing that QA deals were lost upstream. Production agent harness (Scout → Qualifier → Analyst → Outreach → LLM Judge → human-in-the-loop approval) over official Bundesagentur für Arbeit data; estimated 90–95% prospecting-time cut per lead.",
  },
  {
    title: "Automotive AI workflow automation",
    text: "Agent-assisted delivery automation connecting Jira requirements and features through to testing — automated hand-offs, end-to-end traceability and quality gates; estimated 70–80% reduction in coordination time.",
  },
  {
    title: "Client conversational AI delivery",
    text: "Owned 0-to-1 chatbot delivery from discovery to launch — use-case and intent design, RAG grounding, guardrails, fallback and human-escalation paths, production quality metrics.",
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
    title: "Regulated multi-agent delivery at scale",
    text: "Shipped 7 AI products in 12 months across banking, capital markets and automotive, identifying $600K+ in annual savings — EU AI Act/GDPR controls, auditability, observability and human oversight across credit risk, AML/KYC, payments/fraud and post-trade settlement.",
  },
];

export const SKILLS = [
  "0-to-1 product development",
  "Multi-agent orchestration",
  "Agent harness design",
  "Evaluation harness & LLM-as-judge",
  "RAG grounding & faithfulness",
  "MCP tool-calling",
  "Voice & browser agents",
  "Guardrails & human-in-the-loop",
  "Model routing & cost control",
  "Observability (OpenTelemetry, Grafana)",
  "B2B SaaS & freemium monetisation",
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
  { step: "Practise", product: "AI Interview Coach", text: "Can the PM defend it in the room?" },
];
