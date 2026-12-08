import { ShieldCheck } from "lucide-react";

export default function HomePage() {
  return (
    <main className="mx-auto max-w-4xl space-y-6 px-6 py-12">
      <div className="flex items-center gap-3">
        <ShieldCheck className="h-7 w-7 text-emerald-400" />
        <h1 className="text-2xl font-semibold tracking-tight">RenderGuard</h1>
      </div>
      <p className="text-sm text-slate-300">
        Lightweight API proxy and spend-guard dashboard for hosted image-to-video APIs (fal.ai,
        Replicate, Runway).
      </p>
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-4">
          <div className="text-xs text-slate-400">Monthly Circuit Breaker</div>
          <div className="mt-1 text-xl font-semibold">$0.00 / $50.00</div>
        </div>
        <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-4">
          <div className="text-xs text-slate-400">Daily Per-User Cap</div>
          <div className="mt-1 text-xl font-semibold">5 clips / user</div>
        </div>
        <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-4">
          <div className="text-xs text-slate-400">Routing Mode</div>
          <div className="mt-1 text-xl font-semibold">Preview First</div>
        </div>
      </div>
    </main>
  );
}
