import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RenderGuard — AI Video Spend Circuit Breaker",
  description: "Per-user caps, preview-first routing, and monthly spend circuit breaker for AI video APIs.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-950 text-slate-100 antialiased">{children}</body>
    </html>
  );
}
