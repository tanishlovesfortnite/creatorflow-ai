import { NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { createAdminClient } from "@/lib/supabase/admin";

export async function POST(request: Request) {
  const signature = request.headers.get("stripe-signature");
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!signature || !secret) return new NextResponse("Webhook not configured", { status: 400 });

  const raw = await request.text();
  let event;
  try {
    event = stripe.webhooks.constructEvent(raw, signature, secret);
  } catch {
    return new NextResponse("Invalid signature", { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object;
    const userId = session.metadata?.user_id;
    const credits = Number(session.metadata?.credits || 0);
    if (userId && credits > 0 && session.payment_status === "paid") {
      const db = createAdminClient();
      const { data: existing } = await db.from("purchases").select("id").eq("stripe_session_id", session.id).maybeSingle();
      if (!existing) {
        await db.from("profiles").update({ credits: undefined }).eq("id", userId); // no-op placeholder; RPC below is authoritative
        await db.rpc("refund_credits", {
          p_user_id: userId,
          p_amount: credits,
          p_description: "Credit purchase",
          p_reference_id: null
        });
        await db.from("purchases").insert({
          user_id: userId,
          stripe_session_id: session.id,
          credits,
          amount_cents: session.amount_total || 0,
          currency: session.currency || "usd",
          status: "paid"
        });
      }
    }
  }

  return NextResponse.json({ received: true });
}
