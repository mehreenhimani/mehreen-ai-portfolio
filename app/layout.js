import "./globals.css";

export const metadata = {
  title: "Mehreen Himani — Senior AI Product Manager | Data & Digital Products",
  description:
    "0-to-1 AI products with agent harnesses, evaluation gates and human-in-the-loop guardrails. Sixteen AI products — 9 latest live plus regulated fintech archive: QA Sales Radar, PRDForge AI, EvalForge AI, ShopNest RAG AI, ToolForge MCP Agent, S/4HANA Migration Test Copilot, Voice Browser Research Agent, VaultRAG access-control RAG (live, mock mode, leak tests 15/15), AI Interview Coach.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
