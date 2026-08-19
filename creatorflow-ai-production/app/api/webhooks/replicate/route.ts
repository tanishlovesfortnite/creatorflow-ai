import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { downloadAndStoreVideo } from "@/lib/storage";
    import { verifyReplicateWebhook } from "@/lib/replicate-webhook";

export async function POST(request: Request) {
  const url = new URL(request.url);
  const videoId = url.searchParams.get("video_id");
  if (!videoId) return NextResponse.json({ error: "Missing video_id" }, { status: 400 });

  const payload = await request.json();
  const db = createAdminClient();

  const { data: video } = await db.from("videos").select("*").eq("id", videoId).single();
  if (!video) return NextResponse.json({ error: "Video not found" }, { status: 404 });

  const status = payload.status;
  if (status === "succeeded") {
    const output = Array.isArray(payload.output) ? payload.output[0] : payload.output;
    if (typeof output !== "string") {
      await db.from("videos").update({ status: "failed", error: "Provider returned no video URL." }).eq("id", videoId);
      return NextResponse.json({ ok: true });
    }

    const path = `${video.user_id}/${video.id}.mp4`;
    try {
      await downloadAndStoreVideo(output, path);
      await db.from("videos").update({
        status: "ready", storage_path: path, source_url: output, completed_at: new Date().toISOString()
      }).eq("id", videoId);
    } catch (e: any) {
      await db.from("videos").update({ status: "failed", error: e.message || "Storage failed" }).eq("id", videoId);
    }
  } else if (["failed","canceled"].includes(status)) {
    await db.from("videos").update({ status: "failed", error: String(payload.error || "Provider failed") }).eq("id", videoId);
  }

  return NextResponse.json({ ok: true });
}
