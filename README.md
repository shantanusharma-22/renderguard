# RenderGuard

RenderGuard is a lightweight AI image-to-video API proxy and spend-guard dashboard for small SaaS teams using hosted providers like fal.ai, Replicate, or Runway. It enforces per-user daily clip caps, routes cheap low-res previews before expensive HD renders, limits automatic retries, and trips a hard monthly spend circuit breaker so regenerate spam or failed jobs never silently drain your API budget.

## Original Source

- Problem signal: [Reddit r/SaaS discussion](https://www.reddit.com/r/SaaS/comments/1yfkod9/whats_the_best_way_for_a_small_startup_to_add_ai/)

## Tech Stack

- Next.js 15 (App Router) + TypeScript + Tailwind CSS

## Local Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the Spend Guard dashboard, or call `GET /api/health` and `POST /api/v1/render`.

## MVP Scope

**In Scope:**
- Typed proxy endpoint (`POST /api/v1/render`) wrapping hosted image-to-video APIs.
- Per-user daily clip quotas and burst rate limiting.
- Two-stage preview-first routing (cheap draft clip before HD upgrade) with bounded retry counts.
- Hard monthly spend circuit breaker that blocks upstream calls once the configured budget is reached.
- Spend Guard dashboard showing active rules, blocked requests, and simulated/live spend metrics.

**Out of Scope:**
- Self-hosted GPU cluster orchestration or custom video model inference.
- End-user Stripe billing, subscriptions, or multi-tenant organization SSO.
- Full video editing timeline or asset transcoding pipeline.
