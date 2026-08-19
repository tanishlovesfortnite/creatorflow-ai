type Prediction = {
  id: string;
  status: string;
  output?: unknown;
  error?: unknown;
  urls?: { get?: string; cancel?: string };
};

export async function createVideoPrediction(prompt: string, webhookUrl: string): Promise<Prediction> {
  const token = process.env.REPLICATE_API_TOKEN;
  const model = process.env.REPLICATE_MODEL;
  if (!token || !model) throw new Error("Replicate is not configured.");

  const [owner, name] = model.split("/");
  if (!owner || !name) throw new Error("REPLICATE_MODEL must look like owner/model.");

  const promptField = process.env.REPLICATE_PROMPT_FIELD || "prompt";
  const input: Record<string, unknown> = { [promptField]: prompt };

  const ratio = process.env.REPLICATE_ASPECT_RATIO;
  if (ratio) input.aspect_ratio = ratio;

  const res = await fetch(`https://api.replicate.com/v1/models/${owner}/${name}/predictions`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      input,
      webhook: webhookUrl,
      webhook_events_filter: ["completed"]
    })
  });

  if (!res.ok) throw new Error(`Replicate error ${res.status}: ${await res.text()}`);
  return res.json();
}
