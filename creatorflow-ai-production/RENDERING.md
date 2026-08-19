# Rendering pipeline

The production version treats the AI provider's returned MP4 as the first render.

For a full editor pipeline (captions, music, overlays, intro/outro), add a worker service:

1. Replicate webhook stores the raw MP4.
2. Create a render job in a queue/database.
3. Worker downloads the raw asset.
4. Worker runs FFmpeg/Remotion.
5. Worker uploads final MP4 to the `videos` bucket.
6. Update `videos.storage_path` and status=`ready`.

Do not run long FFmpeg jobs inside a normal Vercel request. A dedicated worker/container is a better fit for long-running video rendering.
