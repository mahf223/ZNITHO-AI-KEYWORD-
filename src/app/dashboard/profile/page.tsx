import { createClient } from "@/lib/supabase/server";
import { ProfileForm } from "@/components/dashboard/profile-form";

export const metadata = { title: "Profile" };

export default async function ProfilePage() {
  let profile = {
    id: "",
    email: "",
    full_name: "",
    plan: "free" as "free" | "premium",
    created_at: new Date().toISOString(),
  };

  if (process.env.NEXT_PUBLIC_SUPABASE_URL) {
    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (user) {
      const { data } = await supabase
        .from("profiles")
        .select("id, email, full_name, plan, created_at")
        .eq("id", user.id)
        .maybeSingle();
      if (data) profile = data as typeof profile;
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold sm:text-3xl">Profile</h1>
        <p className="text-[hsl(var(--muted-foreground))]">
          Manage your personal information
        </p>
      </div>
      <div className="card p-6">
        <ProfileForm
          initialFullName={profile.full_name || ""}
          email={profile.email}
          plan={profile.plan}
          memberSince={profile.created_at}
        />
      </div>
    </div>
  );
}
