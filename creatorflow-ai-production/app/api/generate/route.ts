import { NextResponse } from "next/server";
import { requireUser } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { createVideoPrediction } from "@/lib/replicate";
import { spendCredits, VIDEO_COST, refundCredits } from "@/lib/credits";

export async function POST(request: Request) {
  try {
    const user = await requireUser();
    const body = await request.json();
    const prompt = String(body.prompt || "").trim();
    if (prompt.length < 5) return NextResponse.json({ error: "Prompt is too short." }, { status: 400 });

    const db = createAdminClient();
    const { data: video, error } = await db.from("videos").insert({
      user_id: user.id, title: prompt.slice(0, 80), prompt, status: "processing", provider: "replicate"
    }).select("id").single();
    if (error) throw error;

    try {
      await spendCredits(user.id, VIDEO_COST, "AI video generation", video.id);
      const base = process.env.NEXT_PUBLIC_APP_URL || new URL(request.url).origin;
      const prediction = await createVideoPrediction(prompt, `${base}/api/webhooks/replicate?video_id=${video.id}`);
      await db.from("videos").update({ provider_id: prediction.id }).eq("id", video.id);
      return NextResponse.json({ id: video.id, status: "processing", creditsSpent: VIDEO_COST });
    } catch (err) {
      await db.from("videos").update({ status: "failed", error: err instanceof Error ? err.message : "Generation failed" }).eq("id", video.id);
      try { await refundCredits(user.id, VIDEO_COST, "Video generation refund", video.id); } catch {}
      throw err;
    }
  } catch (error: any) {
    const status = error?.code === "INSUFFICIENT_CREDITS" ? 402 : 500;
    return NextResponse.json({ error: error?.message || "Generation failed." }, { status });
  }
}
