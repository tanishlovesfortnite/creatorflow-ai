import { NextResponse } from "next/server";
import { requireUser } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";

export async function GET() {
  try {
    const user = await requireUser();
    const db = createAdminClient();
    const { data: profile } = await db.from("profiles").select("credits").eq("id", user.id).single();
    return NextResponse.json({ user: { id: user.id, email: user.email }, credits: profile?.credits ?? 0 });
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
}
