import { createAdminClient } from "@/lib/supabase/admin";

export const VIDEO_COST = 8;

export async function getCredits(userId: string) {
  const db = createAdminClient();
  const { data, error } = await db
    .from("profiles")
    .select("credits")
    .eq("id", userId)
    .single();

  if (error) throw error;
  return data.credits as number;
}

export async function spendCredits(userId: string, amount: number, description: string, referenceId?: string) {
  const db = createAdminClient();
  const { data, error } = await db.rpc("spend_credits", {
    p_user_id: userId,
    p_amount: amount,
    p_description: description,
    p_reference_id: referenceId ?? null
  });

  if (error) throw error;
  if (!data?.ok) {
    const err = new Error(data?.reason || "Not enough credits");
    (err as any).code = "INSUFFICIENT_CREDITS";
    throw err;
  }
  return data.balance as number;
}

export async function refundCredits(userId: string, amount: number, description: string, referenceId?: string) {
  const db = createAdminClient();
  const { error } = await db.rpc("refund_credits", {
    p_user_id: userId,
    p_amount: amount,
    p_description: description,
    p_reference_id: referenceId ?? null
  });
  if (error) throw error;
}
