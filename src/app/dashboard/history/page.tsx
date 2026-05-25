import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { Search } from "lucide-react";
import { DeleteSearchButton } from "@/components/dashboard/delete-search-button";

export const metadata = { title: "Search history" };

export default async function HistoryPage() {
  let items: {
    id: string;
    keyword: string;
    result_count: number;
    created_at: string;
  }[] = [];

  if (process.env.NEXT_PUBLIC_SUPABASE_URL) {
    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (user) {
      const { data } = await supabase
        .from("searches")
        .select("id, keyword, result_count, created_at")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });
      items = data || [];
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold sm:text-3xl">Search history</h1>
        <p className="text-[hsl(var(--muted-foreground))]">
          {items.length} search{items.length === 1 ? "" : "es"} saved
        </p>
      </div>

      <div className="card divide-y divide-[hsl(var(--border))]">
        {items.length === 0 && (
          <div className="px-6 py-12 text-center text-sm text-[hsl(var(--muted-foreground))]">
            No history yet.{" "}
            <Link href="/" className="font-medium text-brand hover:underline">
              Run your first search
            </Link>
            .
          </div>
        )}
        {items.map((s) => (
          <div
            key={s.id}
            className="flex items-center justify-between gap-3 px-6 py-4"
          >
            <Link
              href={`/search?q=${encodeURIComponent(s.keyword)}`}
              className="flex min-w-0 flex-1 items-center gap-3"
            >
              <Search className="h-4 w-4 shrink-0 text-[hsl(var(--muted-foreground))]" />
              <div className="min-w-0">
                <p className="truncate text-sm font-medium">{s.keyword}</p>
                <p className="text-xs text-[hsl(var(--muted-foreground))]">
                  {s.result_count} keywords ·{" "}
                  {new Date(s.created_at).toLocaleString()}
                </p>
              </div>
            </Link>
            <DeleteSearchButton id={s.id} />
          </div>
        ))}
      </div>
    </div>
  );
}
