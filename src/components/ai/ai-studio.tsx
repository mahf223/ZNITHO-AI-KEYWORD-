"use client";

import { Loader2, FileText, ListTree, Tag, HelpCircle } from "lucide-react";
import { FormEvent, useState } from "react";

type Tool = "blog_titles" | "outline" | "meta_description" | "faq";

const TOOLS: {
  id: Tool;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    id: "blog_titles",
    title: "Blog title generator",
    description: "Catchy, SEO-friendly blog titles for any topic.",
    icon: FileText,
  },
  {
    id: "outline",
    title: "Article outline generator",
    description: "Structured outline with headings and bullet points.",
    icon: ListTree,
  },
  {
    id: "meta_description",
    title: "Meta description generator",
    description: "Compelling meta descriptions optimized for clicks.",
    icon: Tag,
  },
  {
    id: "faq",
    title: "FAQ generator",
    description: "Frequently asked questions with helpful answers.",
    icon: HelpCircle,
  },
];

export function AIStudio() {
  const [tool, setTool] = useState<Tool>("blog_titles");
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<unknown>(null);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!input.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ tool, input }),
      });
      if (!res.ok) throw new Error("Request failed");
      const json = await res.json();
      setResult(json.output);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
      {/* Tool selector */}
      <div className="space-y-2">
        {TOOLS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => {
              setTool(t.id);
              setResult(null);
            }}
            className={`card flex w-full items-start gap-3 p-4 text-left transition-all hover:border-brand/60 ${
              tool === t.id ? "border-brand bg-brand/5" : ""
            }`}
          >
            <div
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                tool === t.id
                  ? "bg-brand text-white"
                  : "bg-[hsl(var(--muted))] text-[hsl(var(--muted-foreground))]"
              }`}
            >
              <t.icon className="h-4 w-4" />
            </div>
            <div>
              <p className="text-sm font-semibold">{t.title}</p>
              <p className="text-xs text-[hsl(var(--muted-foreground))]">
                {t.description}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Form + result */}
      <div className="card p-6">
        <form onSubmit={onSubmit} className="space-y-4">
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium">
              Topic or keyword
            </span>
            <input
              className="input"
              placeholder="e.g. remote work productivity"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              required
            />
          </label>
          <button type="submit" disabled={loading} className="btn-primary">
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Generating…
              </>
            ) : (
              "Generate"
            )}
          </button>
        </form>

        {error && (
          <p className="mt-4 rounded-lg bg-rose-500/10 px-3 py-2 text-sm text-rose-500">
            {error}
          </p>
        )}

        {result !== null && (
          <div className="mt-6 border-t border-[hsl(var(--border))] pt-6">
            <Result tool={tool} data={result} />
          </div>
        )}
      </div>
    </div>
  );
}

function Result({ tool, data }: { tool: Tool; data: unknown }) {
  if (tool === "blog_titles" && Array.isArray(data)) {
    return (
      <ul className="space-y-2">
        {(data as string[]).map((title) => (
          <li
            key={title}
            className="rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--muted))] px-4 py-3 text-sm font-medium"
          >
            {title}
          </li>
        ))}
      </ul>
    );
  }
  if (tool === "meta_description" && Array.isArray(data)) {
    return (
      <div className="space-y-3">
        {(data as string[]).map((d, i) => (
          <div
            key={i}
            className="rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--muted))] p-4 text-sm"
          >
            <span className="mr-2 text-xs font-bold text-brand">
              #{i + 1}
            </span>
            {d}
          </div>
        ))}
      </div>
    );
  }
  if (tool === "outline") {
    const d = data as {
      title: string;
      sections: { heading: string; bullets: string[] }[];
    };
    return (
      <div>
        <h3 className="text-lg font-bold">{d.title}</h3>
        <div className="mt-4 space-y-4">
          {d.sections.map((s) => (
            <div key={s.heading}>
              <p className="font-semibold text-brand">{s.heading}</p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
                {s.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    );
  }
  if (tool === "faq" && Array.isArray(data)) {
    return (
      <div className="space-y-3">
        {(data as { q: string; a: string }[]).map((f) => (
          <details
            key={f.q}
            className="group rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--muted))] px-4 py-3"
          >
            <summary className="cursor-pointer list-none text-sm font-semibold marker:hidden group-open:text-brand">
              {f.q}
            </summary>
            <p className="mt-2 text-sm text-[hsl(var(--muted-foreground))]">
              {f.a}
            </p>
          </details>
        ))}
      </div>
    );
  }
  return null;
}
