import { NextResponse } from "next/server";
import { requireUser } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { stripe } from "@/lib/stripe";

const PACKS: Record<string, { credits:number; amount:number; name:string }> = {
  starter: { credits: 80, amount: 900, name: "80 Credits" },
  creator: { credits: 250, amount: 1900, name: "250 Credits" },
  pro: { credits: 700, amount: 4900, name: "700 Credits" }
};

export async function POST(request: Request) {
  try {
    const user = await requireUser();
    const { pack = "starter" } = await request.json();
    const selected = PACKS[pack];
    if (!selected) return NextResponse.json({ error: "Invalid pack." }, { status: 400 });

    const db = createAdminClient();
    let { data: customer } = await db.from("stripe_customers").select("customer_id").eq("user_id", user.id).single();

    if (!customer) {
      const created = await stripe.customers.create({ email: user.email, metadata: { user_id: user.id } });
      await db.from("stripe_customers").insert({ user_id: user.id, customer_id: created.id });
      customer = { customer_id: created.id };
    }

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      customer: customer.customer_id,
      line_items: [{
        quantity: 1,
        price_data: {
          currency: process.env.STRIPE_CURRENCY || "usd",
          unit_amount: selected.amount,
          product_data: { name: `CreatorFlow ${selected.name}` }
        }
      }],
      metadata: { user_id: user.id, credits: String(selected.credits) },
      success_url: `${process.env.NEXT_PUBLIC_APP_URL || new URL(request.url).origin}/dashboard?payment=success`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL || new URL(request.url).origin}/dashboard?payment=cancelled`
    });

    return NextResponse.json({ url: session.url });
  } catch (e:any) {
    return NextResponse.json({ error: e.message || "Checkout failed." }, { status: 500 });
  }
}
