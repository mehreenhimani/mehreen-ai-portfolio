import "./globals.css";

export const metadata = {
  title: "Mehreen Himani — Senior AI Product Manager",
  description:
    "0-to-1 AI products with agent harnesses, evaluation gates and human-in-the-loop guardrails. Seven live AI products: QA Sales Radar, PRDForge AI, EvalForge AI, ShopNest RAG AI, ToolForge MCP Agent, S/4HANA Migration Test Copilot, AI Interview Coach.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
