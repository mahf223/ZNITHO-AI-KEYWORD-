import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { Sparkles, Search, History, Crown } from "lucide-react";

export default async function DashboardPage() {
  let recentSearches: { id: string; keyword: string; created_at: string }[] = [];
  let totalSearches = 0;
  let plan: "free" | "premium" = "free";
  let email = "user@example.com";

  if (process.env.NEXT_PUBLIC_SUPABASE_URL) {
    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (user) {
      email = user.email || email;
      const { data: profile } = await supabase
        .from("profiles")
        .select("plan")
        .eq("id", user.id)
        .maybeSingle();
      plan = (profile?.plan as "free" | "premium") || "free";

      const { data: searches, count } = await supabase
        .from("searches")
        .select("id, keyword, created_at", { count: "exact" })
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })
        .limit(5);

      recentSearches = searches || [];
      totalSearches = count || 0;
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold sm:text-3xl">Dashboard</h1>
        <p className="text-[hsl(var(--muted-foreground))]">
          Welcome back, <span className="font-medium">{email}</span>
        </p>
      </div>

      {/* Stat cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard
          icon={Search}
          label="Total searches"
          value={totalSearches.toString()}
        />
        <StatCard
          icon={Sparkles}
          label="Keywords generated"
          value={(totalSearches * 80).toString()}
        />
        <StatCard
          icon={Crown}
          label="Current plan"
          value={plan === "premium" ? "Premium" : "Free"}
          accent={plan === "premium"}
        />
      </div>

      {/* Recent searches */}
      <div className="card p-6">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold">Recent searches</h2>
          <Link
            href="/dashboard/history"
            className="text-sm font-medium text-brand hover:underline"
          >
            View all →
          </Link>
        </div>
        <div className="mt-4 divide-y divide-[hsl(var(--border))]">
          {recentSearches.length === 0 && (
            <div className="py-8 text-center text-sm text-[hsl(var(--muted-foreground))]">
              <History className="mx-auto mb-2 h-6 w-6" />
              No searches yet.{" "}
              <Link href="/" className="font-medium text-brand hover:underline">
                Try one now
              </Link>
              .
            </div>
          )}
          {recentSearches.map((s) => (
            <Link
              key={s.id}
              href={`/search?q=${encodeURIComponent(s.keyword)}`}
              className="flex items-center justify-between py-3 hover:opacity-80"
            >
              <div className="flex items-center gap-3">
                <Search className="h-4 w-4 text-[hsl(var(--muted-foreground))]" />
                <span className="text-sm font-medium">{s.keyword}</span>
              </div>
              <span className="text-xs text-[hsl(var(--muted-foreground))]">
                {new Date(s.created_at).toLocaleDateString()}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  accent,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <div
      className={`card p-6 ${
        accent ? "border-brand/40 bg-brand/5" : ""
      }`}
    >
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand/10 text-brand">
          <Icon className="h-5 w-5" />
        </div>
        <div>
          <p className="text-xs text-[hsl(var(--muted-foreground))]">{label}</p>
          <p className="text-xl font-bold">{value}</p>
        </div>
      </div>
    </div>
  );
}
