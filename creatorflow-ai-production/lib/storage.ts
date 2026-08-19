import { createAdminClient } from "@/lib/supabase/admin";

export async function downloadAndStoreVideo(sourceUrl: string, path: string) {
  const response = await fetch(sourceUrl);
  if (!response.ok) throw new Error(`Could not download generated video: ${response.status}`);
  const buffer = Buffer.from(await response.arrayBuffer());

  const db = createAdminClient();
  const { error } = await db.storage
    .from(process.env.SUPABASE_VIDEO_BUCKET || "videos")
    .upload(path, buffer, {
      contentType: "video/mp4",
      upsert: true,
      cacheControl: "31536000"
    });

  if (error) throw error;
  return path;
}

export async function signedDownload(path: string) {
  const db = createAdminClient();
  const { data, error } = await db.storage
    .from(process.env.SUPABASE_VIDEO_BUCKET || "videos")
    .createSignedUrl(path, 300, { download: true });

  if (error) throw error;
  return data.signedUrl;
}
