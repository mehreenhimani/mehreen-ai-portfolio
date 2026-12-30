# Mehreen Himani — AI Product Manager Portfolio

Cinematic, dark-premium portfolio for **Mehreen Himani**, Senior AI Product Manager | Data & Digital Products, Stuttgart. English C1 · German B1 · Permanent residence, Germany · +49-152-1516-2753 · himanimehreen@gmail.com · https://linkedin.com/in/mehreenhimani
Higgsfield-style hero (aurora gradients, film grain, huge serif type, marquee), animated
glow product cards, scroll reveals, metrics strip, architecture section (7-step flow +
6 layers), impact-proof section (only proof already public on the product cards — no
validation quotes, no new metrics), regulated enterprise AI impact, a Loom walkthrough
placeholder (2-minute script structure, **not yet recorded — no video link**), skills and contact.

## Products showcased (17 total: 1 current-employer + 16 independent)

Latest ten are live: QA Sales Radar (current employer) + 9 independent public betas (pre-revenue). Archive is 7 independent products (6 live demos, 1 GitHub-only).

| Product | Live |
|---|---|
| QA Sales Radar (**current employer**, end-to-end PM, team ~9) | https://radarsales.netlify.app |
| PRDForge AI (0-to-1 B2B SaaS, public beta) | https://prdforge-ai-gamma.vercel.app |
| EvalForge AI (LLM evaluation, public beta) | https://evalforge-ai-xi.vercel.app |
| ShopNest RAG AI (public beta) | https://shopnest-rag-ai.vercel.app |
| ToolForge MCP Agent (public beta) | https://toolforge-mcp-agent.vercel.app |
| S/4HANA Migration Test Copilot (public beta) | https://s4hana-migration-test-copilot.vercel.app |
| Voice Browser Research Agent (public beta) | https://voice-browser-agent.vercel.app |
| VaultRAG — Enterprise Access-Control RAG (public beta, mock mode, no Anthropic key; leak tests 15/15) | https://vaultrag-enterprise-access.vercel.app |
| AI Interview Coach (public beta) | https://ai-interview-coach-sooty-omega.vercel.app |
| Marketplace Connector Hub AI (public beta, simulated channels labelled — no real marketplace API) | https://marketplace-connector-hub-ai.vercel.app |

Independent archive (Feb–Jun 2026, outside employer work): BankFlow AI, PayClear AI (**GitHub only, no live demo**), OnboardIQ,
PayGuard AI, PulseAI (live demo, **counters currently empty** — sample-data fix pending),
ComplianceIQ, RegCopilot. Links in `lib/products.js`.

GitHub: https://github.com/mehreenhimani

## Honesty rules baked into the copy

- No invented users, revenue or paying customers; public betas labelled pre-revenue.
- Stripe checkouts described as verified in **test mode** only.
- Percentage impacts labelled **estimated** (not measured); mock/sample/pilot/simulation results labelled as such. PulseAI carries no impact claim while its counters are empty.
- QA Sales Radar: live link only, no login credentials anywhere.
- Current employer is never named in public copy ("current employer" only); the other 16 products are labelled independent on their cards. No unconfirmed savings figure and no claim that the 7-product archive was employer delivery — it is independent.
- VaultRAG is live in labelled extractive mock mode (no Anthropic key configured); demo identities, no real authentication claimed; leak tests 15/15.
- Architecture copy keeps the mock / MCP-style labels from the cards; impact proof reuses
  only figures already on the cards (tests enforce this); the Loom placeholder has no URL
  until the real recording exists — add it to `LOOM_WALKTHROUGH` in `lib/products.js` then.

## Run locally

```bash
npm install
npm run dev    # http://localhost:3000
npm test       # data/honesty tests
npm run build  # production build
```

## Stack

Next.js 15 (App Router) · React 19 · hand-written CSS (aurora orbs, grain, marquee,
pointer-glow cards, IntersectionObserver reveals, reduced-motion support). No API keys,
no backend, no tracking. Content lives in `lib/products.js` — edit there to update copy.

## Deploy (when approved)

GitHub repo → Vercel Hobby import → deploy. No environment variables needed.
