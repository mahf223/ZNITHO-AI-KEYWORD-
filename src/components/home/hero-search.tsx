"use client";

import { Search, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

const SUGGESTIONS = ["coffee", "yoga", "ai marketing", "remote work", "vegan recipes"];

export function HeroSearch() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);

  function go(q: string) {
    const trimmed = q.trim();
    if (!trimmed) return;
    setLoading(true);
    router.push(`/search?q=${encodeURIComponent(trimmed)}`);
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    go(query);
  }

  return (
    <div className="mx-auto w-full max-w-3xl">
      <form onSubmit={onSubmit} className="relative">
        <div className="absolute -inset-1 rounded-2xl bg-brand/30 opacity-50 blur-2xl" />
        <div className="relative flex items-center gap-2 rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-2 shadow-soft sm:p-2.5">
          <div className="pl-2">
            <Search className="h-5 w-5 text-[hsl(var(--muted-foreground))]" />
          </div>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Enter a keyword, e.g. 'coffee' or 'yoga'"
            aria-label="Search keyword"
            className="flex-1 bg-transparent px-2 py-2 text-base outline-none placeholder:text-[hsl(var(--muted-foreground))] sm:text-lg"
          />
          <button
            type="submit"
            disabled={loading || !query.trim()}
            className="btn-primary relative h-12 px-5 sm:px-6"
          >
            <span className="absolute inset-0 -z-10 rounded-xl bg-brand opacity-40 animate-pulse-ring" />
            {loading ? (
              "Loading..."
            ) : (
              <>
                <Sparkles className="h-4 w-4" />
                <span className="hidden sm:inline">Generate</span>
              </>
            )}
          </button>
        </div>
      </form>

      <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs">
        <span className="text-[hsl(var(--muted-foreground))]">Try:</span>
        {SUGGESTIONS.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => {
              setQuery(s);
              go(s);
            }}
            className="rounded-full border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-3 py-1.5 font-medium hover:border-brand hover:text-brand"
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}
