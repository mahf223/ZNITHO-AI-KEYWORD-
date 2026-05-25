import { BarChart3, Search, Users } from "lucide-react";

const STATS = [
  {
    label: "Keywords Generated",
    value: "12.4M+",
    icon: BarChart3,
  },
  {
    label: "Searches",
    value: "850K+",
    icon: Search,
  },
  {
    label: "Active Users",
    value: "42K+",
    icon: Users,
  },
];

export function Stats() {
  return (
    <section className="container py-16">
      <div className="grid gap-4 sm:grid-cols-3">
        {STATS.map((s) => (
          <div
            key={s.label}
            className="card flex items-center gap-4 px-6 py-6 transition-all hover:-translate-y-0.5 hover:border-brand/60 hover:shadow-soft"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-brand">
              <s.icon className="h-6 w-6" />
            </div>
            <div>
              <p className="text-2xl font-bold">{s.value}</p>
              <p className="text-sm text-[hsl(var(--muted-foreground))]">
                {s.label}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
