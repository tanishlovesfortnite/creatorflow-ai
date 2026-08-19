import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import DashboardClient from "./ui";

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const db = createAdminClient();
  const [{ data: profile }, { data: videos }] = await Promise.all([
    db.from("profiles").select("credits").eq("id", user.id).single(),
    db.from("videos").select("id,title,status,created_at").eq("user_id", user.id).order("created_at",{ascending:false}).limit(20)
  ]);

  return <DashboardClient email={user.email || ""} credits={profile?.credits ?? 0} videos={videos || []} />;
}
