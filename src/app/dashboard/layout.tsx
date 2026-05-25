import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import {
  LayoutDashboard,
  History,
  BarChart3,
  User,
  Sparkles,
  LogOut,
} from "lucide-react";
import { ReactNode } from "react";

const NAV = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/history", label: "Search history", icon: History },
  { href: "/dashboard/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/ai-tools", label: "AI tools", icon: Sparkles },
  { href: "/dashboard/profile", label: "Profile", icon: User },
];

export default async function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
    return <UnconfiguredNotice>{children}</UnconfiguredNotice>;
  }

  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <div className="container py-8">
      <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
        <aside>
          <nav className="card sticky top-20 space-y-1 p-3">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-[hsl(var(--muted-foreground))] hover:bg-[hsl(var(--muted))] hover:text-[hsl(var(--foreground))]"
              >
                <n.icon className="h-4 w-4" />
                {n.label}
              </Link>
            ))}
            <form action="/auth/signout" method="post">
              <button
                type="submit"
                className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-[hsl(var(--muted-foreground))] hover:bg-[hsl(var(--muted))] hover:text-[hsl(var(--foreground))]"
              >
                <LogOut className="h-4 w-4" />
                Sign out
              </button>
            </form>
          </nav>
        </aside>
        <div className="min-w-0">{children}</div>
      </div>
    </div>
  );
}

function UnconfiguredNotice({ children }: { children: ReactNode }) {
  return (
    <div className="container py-12">
      <div className="card mb-8 p-6">
        <h2 className="text-lg font-semibold">Supabase not configured</h2>
        <p className="mt-1 text-sm text-[hsl(var(--muted-foreground))]">
          Set <code>NEXT_PUBLIC_SUPABASE_URL</code> and{" "}
          <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> in <code>.env.local</code>{" "}
          and run the SQL from <code>supabase/schema.sql</code> to enable
          authentication and dashboard data.
        </p>
      </div>
      {children}
    </div>
  );
}
