import { NextResponse } from "next/server";
import { requireUser } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { signedDownload } from "@/lib/storage";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await requireUser();
    const { id } = await params;
    const db = createAdminClient();
    const { data: video, error } = await db.from("videos").select("storage_path,status").eq("id", id).eq("user_id", user.id).single();
    if (error || !video) return NextResponse.json({ error: "Video not found." }, { status: 404 });
    if (video.status !== "ready" || !video.storage_path) return NextResponse.json({ error: "Video is not ready." }, { status: 409 });
    return NextResponse.redirect(await signedDownload(video.storage_path));
  } catch (e: any) {
    return NextResponse.json({ error: e.message || "Download failed." }, { status: 500 });
  }
}
