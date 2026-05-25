import {
  HelpCircle,
  ArrowLeftRight,
  ListOrdered,
  FileDown,
  History,
  PenLine,
} from "lucide-react";

const FEATURES = [
  {
    icon: HelpCircle,
    title: "Question keywords",
    description:
      "Cover every search intent with How, What, Why, When and Can question variations.",
  },
  {
    icon: ArrowLeftRight,
    title: "Comparisons & prepositions",
    description:
      "Find vs/or comparison keywords and prepositions like for, with, near, without.",
  },
  {
    icon: ListOrdered,
    title: "Alphabetical A–Z lists",
    description:
      "Discover long-tail variations grouped by every letter of the alphabet.",
  },
  {
    icon: FileDown,
    title: "Export to CSV",
    description:
      "Download all your keyword research as a clean CSV ready for your tools.",
  },
  {
    icon: History,
    title: "Save search history",
    description:
      "Every search is saved to your dashboard so you can revisit it anytime.",
  },
  {
    icon: PenLine,
    title: "AI content tools",
    description:
      "Generate blog titles, outlines, meta descriptions and FAQ ideas instantly.",
  },
];

export function Features() {
  return (
    <section className="container py-20">
      <div className="mx-auto max-w-2xl text-center">
        <span className="badge bg-brand/10 text-brand">Features</span>
        <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
          Everything you need to discover content opportunities
        </h2>
        <p className="mt-3 text-[hsl(var(--muted-foreground))]">
          A modern, AI-powered alternative built for creators, marketers and SEO
          professionals.
        </p>
      </div>
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((f) => (
          <div
            key={f.title}
            className="card p-6 transition-all hover:-translate-y-1 hover:border-brand/60 hover:shadow-soft"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand/10 text-brand">
              <f.icon className="h-5 w-5" />
            </div>
            <h3 className="mt-4 text-base font-semibold">{f.title}</h3>
            <p className="mt-1 text-sm text-[hsl(var(--muted-foreground))]">
              {f.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
