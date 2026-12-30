import { PROFILE, METRICS, PRODUCTS, ARCHIVE_PRODUCTS, CATEGORIES, EMPLOYER_IMPACT_BULLETS, SKILLS, JOURNEY, ARCHITECTURE_FLOW, ARCHITECTURE_LAYERS, IMPACT_PROOF, LOOM_WALKTHROUGH } from "../lib/products.js";
import { Reveal, GlowCard } from "../components/fx.js";

const MARQUEE = [
  "0-to-1 AI products",
  "Multi-agent orchestration",
  "Agent harness",
  "Evaluation harness",
  "LLM-as-judge",
  "RAG grounding",
  "MCP-style tool-calling",
  "Voice browser agent",
  "Guardrails",
  "Human-in-the-loop",
  "Model routing",
  "Observability",
  "EU AI Act / GDPR controls",
];

function ProductCard({ p, index }) {
  return (
    <Reveal delay={(index % 3) * 90} className={p.featured ? "card-wrap featured" : "card-wrap"}>
      <GlowCard
        className="card"
        style={{ "--accent": p.accent, "--accent2": p.accent2 }}
      >
        <div className="card-top">
          <span className="card-index">{String(index + 1).padStart(2, "0")}</span>
          <span className="status-pill">
            <span className="live-dot" /> {p.status}
          </span>
        </div>
        <p className="card-kicker">{p.kicker}</p>
        <h3>{p.name}</h3>
        <p className="card-headline">{p.headline}</p>
        <p className="card-body">{p.body}</p>
        <ul className="proof">
          {p.proof.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <div className="tags">
          {p.tags.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
        <div className="card-links">
          {p.live ? (<a className="btn btn-primary" href={p.live} target="_blank" rel="noreferrer">Open live product ↗</a>) : null}
          {p.github ? (
            <a className="btn btn-ghost" href={p.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          ) : null}
        </div>
      </GlowCard>
    </Reveal>
  );
}

export default function Page() {
  return (
    <main>
      {/* ---------- NAV ---------- */}
      <header className="nav">
        <a className="brand" href="#top">
          <img src="/mehreen.jpg" alt="Mehreen Himani" width="34" height="34" />
          <span>
            Mehreen Himani
            <small>{PROFILE.role}</small>
          </span>
        </a>
        <nav>
          <a href="#products">Latest</a>
          <a href="#fintech-archive">Archive</a>
          <a href="#architecture">Architecture</a>
          <a href="#impact">Impact</a>
          <a href="#enterprise-impact">Enterprise impact</a>
          <a href="#walkthrough">Walkthrough</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="btn btn-primary btn-sm" href={PROFILE.github} target="_blank" rel="noreferrer">
          GitHub ↗
        </a>
      </header>

      {/* ---------- HERO ---------- */}
      <section className="hero" id="top">
        <div className="aurora" aria-hidden="true">
          <span className="orb orb-a" />
          <span className="orb orb-b" />
          <span className="orb orb-c" />
          <span className="grid-overlay" />
        </div>
        <div className="hero-inner">
          <p className="eyebrow hero-anim" style={{ animationDelay: "0ms" }}>
            <span className="live-dot" /> Stuttgart, Germany · English C1 · German B1 · Permanent residence, Germany
          </p>
          <h1 className="hero-anim" style={{ animationDelay: "90ms" }}>
            I build AI products
            <br />
            <span className="grad">that prove themselves.</span>
          </h1>
          <p className="hero-sub hero-anim" style={{ animationDelay: "200ms" }}>
            {PROFILE.tagline}
          </p>
          <p className="hero-summary hero-anim" style={{ animationDelay: "300ms" }}>
            {PROFILE.summary}
          </p>
          <div className="hero-cta hero-anim" style={{ animationDelay: "400ms" }}>
            <a className="btn btn-primary btn-lg" href="#products">
              Explore 17 AI products
            </a>
            <a className="btn btn-ghost btn-lg" href="#enterprise-impact">
              Enterprise impact
            </a>
          </div>
          <div className="hero-chips hero-anim" style={{ animationDelay: "500ms" }}>
            {["Agent harness", "Eval gates", "RAG grounding", "MCP-style tools", "Voice browser agent", "Access-control RAG", "Human approval"].map((c) => (
              <span key={c}>{c}</span>
            ))}
          </div>
          <p className="hero-contact hero-anim" style={{ animationDelay: "580ms" }}>
            <a href={`tel:${PROFILE.mobile}`}>{PROFILE.mobile}</a> · <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a> · <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
          </p>
        </div>
        <div className="scroll-hint" aria-hidden="true">
          <span />
        </div>
      </section>

      {/* ---------- MARQUEE ---------- */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...MARQUEE, ...MARQUEE].map((m, i) => (
            <span key={i}>
              {m} <em>✦</em>
            </span>
          ))}
        </div>
      </div>

      {/* ---------- METRICS ---------- */}
      <section className="metrics">
        {METRICS.map((m, i) => (
          <Reveal key={m.label} delay={i * 70} className="metric">
            <strong>{m.value}</strong>
            <span>{m.label}</span>
          </Reveal>
        ))}
      </section>

      {/* ---------- JOURNEY ---------- */}
      <section className="section journey">
        <Reveal>
          <p className="eyebrow">One product universe</p>
          <h2>Define. Prove. Answer. Act. Sell. Migrate. Research. Secure. Practise.</h2>
          <p className="section-sub">
            The nine latest products cover one stage each of the AI product journey — QA Sales
            Radar with my current employer, plus eight independent live public betas, labelled
            honestly: betas are pre-revenue and test payments are test mode only.
          </p>
        </Reveal>
        <div className="journey-row">
          {JOURNEY.map((j, i) => (
            <Reveal key={j.step} delay={i * 70} className="journey-step">
              <span className="journey-num">{i + 1}</span>
              <strong>{j.step}</strong>
              <em>{j.product}</em>
              <p>{j.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- PRODUCTS ---------- */}
      <section className="section" id="products">
        <Reveal>
          <p className="eyebrow">Live products</p>
          <h2>Open them. Click them. Judge them.</h2>
          <p className="section-sub">
            No slideware — all nine latest cards link to a live product. QA Sales Radar is my current-employer product; the other eight here, and all seven in the archive below, are my independent portfolio, built outside employer work. Beta, mock/sample and test-mode labels are stated on the cards and products themselves.
          </p>
        </Reveal>
        <div className="cards">
          {PRODUCTS.map((p, i) => (
            <ProductCard key={p.id} p={p} index={i} />
          ))}
        </div>
      </section>


      {/* ---------- CATEGORIES ---------- */}
      <section className="section categories">
        <Reveal><p className="eyebrow">Browse by capability</p><h2>Seventeen products. Four obsessions.</h2></Reveal>
        <div className="category-grid">
          {CATEGORIES.map((c,i)=>(<Reveal key={c.id} delay={i*80} className="category"><span>{c.icon}</span><h3>{c.name}</h3><p>{c.text}</p></Reveal>))}
        </div>
      </section>

      {/* ---------- ARCHITECTURE ---------- */}
      <section className="section architecture" id="architecture">
        <Reveal>
          <p className="eyebrow">How these products are built</p>
          <h2>One architecture pattern, reused with intent.</h2>
          <p className="section-sub">
            The same spine runs through the live suite — guardrails before retrieval or tool
            calls, model routing for cost, evaluation gates before release, and a human approving
            anything irreversible. Not every product uses every layer; mock and test-mode
            components are labelled where they exist.
          </p>
        </Reveal>
        <div className="arch-flow" aria-label="Architecture flow">
          {ARCHITECTURE_FLOW.map((f, i) => (
            <Reveal key={f.step} delay={i * 60} className="arch-step">
              <span className="journey-num">{i + 1}</span>
              <strong>{f.step}</strong>
              <p>{f.text}</p>
              {i < ARCHITECTURE_FLOW.length - 1 ? <span className="arch-arrow" aria-hidden="true">→</span> : null}
            </Reveal>
          ))}
        </div>
        <div className="arch-layers">
          {ARCHITECTURE_LAYERS.map((l, i) => (
            <Reveal key={l.title} delay={(i % 2) * 90} className="arch-layer">
              <h3>{l.title}</h3>
              <p>{l.text}</p>
              <span className="arch-products">{l.products}</span>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- IMPACT PROOF ---------- */}
      <section className="section impact" id="impact">
        <Reveal>
          <p className="eyebrow">Impact, with receipts</p>
          <h2>Proof you can click, not claims you must trust.</h2>
          <p className="section-sub">
            Everything below is already stated on the product cards above — no new numbers, no
            testimonials, and no revenue or customer claims for the pre-revenue public betas.
            Estimates say “estimated”; test payments say “test mode”.
          </p>
        </Reveal>
        <div className="impact-grid">
          {IMPACT_PROOF.map((item, i) => (
            <Reveal key={item.title} delay={(i % 3) * 80} className="impact-card">
              <strong>{item.value}</strong>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <span className="impact-source">Source: {item.source}</span>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- FINTECH ARCHIVE ---------- */}
      <section className="section" id="fintech-archive">
        <Reveal>
          <p className="eyebrow">Independent regulated fintech archive · Feb–Jun 2026</p>
          <h2>Banking agents, built for regulators.</h2>
          <p className="section-sub">Seven independent portfolio products, built outside employer work — agentic banking, payment integrity, KYC, fraud, AML triage and regulatory RAG. Pilot/simulation results are labelled as such. PayClear AI is GitHub-only (no live demo); PulseAI loads but its counters are currently empty (sample-data fix pending).</p>
        </Reveal>
        <div className="cards archive-cards">
          {ARCHIVE_PRODUCTS.map((p,i)=>(<ProductCard key={p.id} p={p} index={i+9} />))}
        </div>
      </section>

      {/* ---------- ENTERPRISE IMPACT ---------- */}
      <section className="section enterprise-impact" id="enterprise-impact">
        <Reveal>
          <p className="eyebrow">Enterprise impact · Current employer (Apr 2023 – Present) + earlier regulated roles</p>
          <h2>Regulated industries. Live agents. Impact, with estimates labelled.</h2>
          <p className="section-sub">Employer work below — separate from the 16 independent portfolio products above. Percentage savings here are estimates, not measured results.</p>
        </Reveal>
        <div className="bullets">
          {EMPLOYER_IMPACT_BULLETS.map((b, i) => (
            <Reveal key={b.title} delay={(i % 2) * 90} className="bullet">
              <span className="bullet-num">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="history">
          <p>
            <strong>Earlier experience:</strong> Standard Chartered Bank (credit-risk governance,
            Basel III stress-testing, forecast cycle 5 days → 8 hours) · UBS · Credit Suisse ·
            Wipro. Credit risk, AML/KYC, payments/fraud, post-trade settlement — Basel III/IV,
            ECB, EU AI Act, DORA, GDPR.
          </p>
        </Reveal>
      </section>

      {/* ---------- LOOM WALKTHROUGH (placeholder — not yet recorded) ---------- */}
      <section className="section walkthrough" id="walkthrough">
        <Reveal>
          <p className="eyebrow">2-minute walkthrough · {LOOM_WALKTHROUGH.status}</p>
          <h2>The guided tour is on its way.</h2>
          <p className="section-sub">
            A {LOOM_WALKTHROUGH.duration} Loom walkthrough is planned but not yet recorded, so
            there is no video link here yet — this placeholder will be replaced by the real
            recording. Until then, the script below shows exactly what it will cover, and every
            product it mentions is already live above.
          </p>
        </Reveal>
        <div className="loom-layout">
          <Reveal className="loom-placeholder">
            <span className="loom-play" aria-hidden="true">▶</span>
            <strong>2-minute walkthrough — coming soon</strong>
            <span>{LOOM_WALKTHROUGH.status}. No link yet, on purpose.</span>
            <a className="btn btn-ghost" href="#products">Explore the live products instead ↑</a>
          </Reveal>
          <div className="loom-script">
            {LOOM_WALKTHROUGH.script.map((s, i) => (
              <Reveal key={s.time} delay={i * 70} className="loom-segment">
                <span className="loom-time">{s.time}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- SKILLS ---------- */}
      <section className="section" id="skills">
        <Reveal>
          <p className="eyebrow">Capabilities</p>
          <h2>The AI PM stack, end to end.</h2>
        </Reveal>
        <Reveal className="skill-cloud">
          {SKILLS.map((s) => (
            <span key={s}>{s}</span>
          ))}
        </Reveal>
        <Reveal className="principles">
          <div>
            <h3>Evidence over claims</h3>
            <p>Golden datasets, judge calibration and open-issues banners — scores show their rubric, estimates say “estimated”.</p>
          </div>
          <div>
            <h3>Guardrails by design</h3>
            <p>Human approval before money moves or messages send. Audit logs, refusal thresholds, injection defence.</p>
          </div>
          <div>
            <h3>Cost-aware architecture</h3>
            <p>Model routing — strong models where quality pays, cheap models everywhere else. Cost per run estimated and checked (about $0.22 per PRD in PRDForge AI).</p>
          </div>
        </Reveal>
      </section>

      {/* ---------- CONTACT ---------- */}
      <section className="contact" id="contact">
        <div className="aurora" aria-hidden="true">
          <span className="orb orb-b" />
          <span className="orb orb-c" />
        </div>
        <Reveal className="contact-inner">
          <img className="contact-photo" src="/mehreen.jpg" alt="Mehreen Himani" width="84" height="84" />
          <h2>
            Let&apos;s build the next
            <br />
            <span className="grad">0-to-1 AI product.</span>
          </h2>
          <p>
            {PROFILE.role} · Stuttgart, Germany · Hybrid near Stuttgart or remote · English-speaking teams · English C1 · German B1 · Permanent residence, Germany
          </p>
          <div className="hero-cta">
            <a className="btn btn-primary btn-lg" href={PROFILE.github} target="_blank" rel="noreferrer">
              GitHub — mehreenhimani ↗
            </a>
            <a className="btn btn-ghost btn-lg" href={PROFILE.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a className="btn btn-ghost btn-lg" href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
            <a className="btn btn-ghost btn-lg" href={`tel:${PROFILE.mobile}`}>{PROFILE.mobile}</a>
          </div>
        </Reveal>
      </section>

      <footer>
        <span>© 2026 Mehreen Himani · Stuttgart</span>
        <span>1 current-employer product + 16 independent · Live public betas are pre-revenue · Stripe test mode only · Mock/sample/pilot/simulation/estimated labels kept</span>
      </footer>
    </main>
  );
}
