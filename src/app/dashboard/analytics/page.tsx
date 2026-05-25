import { createClient } from "@/lib/supabase/server";

export const metadata = { title: "Analytics" };

type DayBucket = { date: string; count: number };

function bucketByDay(rows: { created_at: string }[], days = 14): DayBucket[] {
  const buckets: DayBucket[] = [];
  const today = new Date();
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    buckets.push({ date: d.toISOString().slice(0, 10), count: 0 });
  }
  const lookup = new Map(buckets.map((b) => [b.date, b]));
  for (const r of rows) {
    const key = r.created_at.slice(0, 10);
    const bucket = lookup.get(key);
    if (bucket) bucket.count += 1;
  }
  return buckets;
}

export default async function AnalyticsPage() {
  let rows: { keyword: string; created_at: string }[] = [];
  if (process.env.NEXT_PUBLIC_SUPABASE_URL) {
    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (user) {
      const { data } = await supabase
        .from("searches")
        .select("keyword, created_at")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })
        .limit(500);
      rows = data || [];
    }
  }

  const buckets = bucketByDay(rows, 14);
  const max = Math.max(1, ...buckets.map((b) => b.count));

  const totals = rows.length;
  const last7 = rows.filter(
    (r) =>
      new Date(r.created_at).getTime() > Date.now() - 7 * 24 * 60 * 60 * 1000
  ).length;

  const topKeywords = Object.entries(
    rows.reduce<Record<string, number>>((acc, r) => {
      acc[r.keyword] = (acc[r.keyword] || 0) + 1;
      return acc;
    }, {})
  )
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold sm:text-3xl">Analytics</h1>
        <p className="text-[hsl(var(--muted-foreground))]">
          Insights into your keyword research activity
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Stat label="Total searches" value={totals.toString()} />
        <Stat label="Searches in last 7 days" value={last7.toString()} />
        <Stat
          label="Unique keywords"
          value={new Set(rows.map((r) => r.keyword)).size.toString()}
        />
      </div>

      <div className="card p-6">
        <h2 className="font-semibold">Searches over the last 14 days</h2>
        <div className="mt-6 flex h-48 items-end gap-2">
          {buckets.map((b) => (
            <div key={b.date} className="flex flex-1 flex-col items-center gap-2">
              <div
                className="w-full rounded-t-md bg-brand/20 transition-all hover:bg-brand/40"
                style={{
                  height: `${(b.count / max) * 100}%`,
                  minHeight: b.count > 0 ? "8px" : "2px",
                  background:
                    b.count > 0
                      ? "linear-gradient(to top, #1FBBE8, #6DD5F0)"
                      : undefined,
                }}
                title={`${b.count} searches on ${b.date}`}
              />
              <span className="text-[10px] text-[hsl(var(--muted-foreground))]">
                {b.date.slice(5)}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="card p-6">
        <h2 className="font-semibold">Top keywords</h2>
        {topKeywords.length === 0 ? (
          <p className="mt-4 text-sm text-[hsl(var(--muted-foreground))]">
            No searches yet.
          </p>
        ) : (
          <ul className="mt-4 space-y-2">
            {topKeywords.map(([k, c]) => (
              <li
                key={k}
                className="flex items-center justify-between rounded-lg bg-[hsl(var(--muted))] px-3 py-2 text-sm"
              >
                <span className="font-medium">{k}</span>
                <span className="text-[hsl(var(--muted-foreground))]">
                  {c} {c === 1 ? "search" : "searches"}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="card p-6">
      <p className="text-xs text-[hsl(var(--muted-foreground))]">{label}</p>
      <p className="mt-1 text-2xl font-bold">{value}</p>
    </div>
  );
}
