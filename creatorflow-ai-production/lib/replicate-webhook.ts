import crypto from "node:crypto";

// Replicate documents webhook signing headers and a verification secret.
// Set REPLICATE_WEBHOOK_SECRET after retrieving it from Replicate.
export function verifyReplicateWebhook(rawBody: string, signatureHeader: string | null) {
  const secret = process.env.REPLICATE_WEBHOOK_SECRET;
  if (!secret) return process.env.REPLICATE_REQUIRE_WEBHOOK_SIGNATURE !== "true";

  if (!signatureHeader) return false;

  // Header format may contain multiple key/value fields. Replicate's
  // signing scheme is documented in its webhook security docs.
  const parts = Object.fromEntries(
    signatureHeader.split(",").map(part => {
      const [k, ...rest] = part.trim().split("=");
      return [k, rest.join("=")];
    })
  );

  const timestamp = parts.t;
  const signature = parts.v1;
  if (!timestamp || !signature) return false;

  const signedPayload = `${timestamp}.${rawBody}`;
  const expected = crypto.createHmac("sha256", secret).update(signedPayload).digest("hex");

  try {
    return crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(signature));
  } catch {
    return false;
  }
}
