import "./globals.css";

export const metadata = {
  title: "Mehreen Himani — Senior AI Product Manager | Data & Digital Products",
  description:
    "Senior AI Product Manager in Stuttgart. Seventeen AI products: QA Sales Radar with her current employer, plus 16 independent products built outside employer work — 9 latest live public betas (pre-revenue; Stripe test mode only; mock/sample components labelled) and a 7-product regulated-fintech archive (6 live demos, 1 GitHub-only). Agent harnesses, evaluation gates, RAG grounding, MCP-style tool-calling and human-in-the-loop guardrails.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
