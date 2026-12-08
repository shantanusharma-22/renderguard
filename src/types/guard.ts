export type RenderProvider = "fal" | "replicate" | "runway";
export type RenderTier = "preview" | "hd";

export interface GuardPolicy {
  monthlySpendCapUsd: number;
  dailyUserClipLimit: number;
  maxRetriesPerJob: number;
  requirePreviewBeforeHd: boolean;
}

export interface RenderRequest {
  userId: string;
  provider: RenderProvider;
  tier: RenderTier;
  imageUrl: string;
  prompt: string;
  previewJobId?: string;
}
