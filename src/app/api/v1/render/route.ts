import { NextResponse } from "next/server";
import type { RenderRequest } from "@/types/guard";

export async function POST(request: Request) {
  const body = (await request.json()) as Partial<RenderRequest>;

  if (!body.userId || !body.provider || !body.imageUrl || !body.prompt) {
    return NextResponse.json(
      { error: "Missing required fields: userId, provider, imageUrl, prompt" },
      { status: 400 }
    );
  }

  return NextResponse.json(
    {
      status: "scaffold_ready",
      message: "Quota, circuit-breaker, and provider routing handlers are tracked in GitHub Issues.",
      received: {
        userId: body.userId,
        provider: body.provider,
        tier: body.tier ?? "preview",
      },
    },
    { status: 202 }
  );
}
