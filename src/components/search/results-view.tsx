"use client";

import { useEffect, useMemo, useState } from "react";
import {
  KeywordResults,
  flattenResults,
  QUESTION_WORDS,
  PREPOSITIONS,
  COMPARISONS,
} from "@/lib/keywords";
import { KeywordCard } from "@/components/ui/keyword-card";
import { Download, Loader2, Search } from "lucide-react";
import { exportToCSV } from "@/lib/utils";
import { useRouter, useSearchParams } from "next/navigation";

type Tab = "questions" | "prepositions" | "comparisons" | "alphabetical";

const TABS: { id: Tab; label: string }[] = [
  { id: "questions", label: "Questions" },
  { id: "prepositions", label: "Prepositions" },
  { id: "comparisons", label: "Comparisons" },
  { id: "alphabetical", label: "A–Z" },
];

export function ResultsView({ initialQuery }: { initialQuery: string }) {
  const router = useRouter();
  const params = useSearchParams();
  const [query, setQuery] = useState(initialQuery);
  const [data, setData] = useState<KeywordResults | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [tab, setTab] = useState<Tab>("questions");

  const activeQuery = params.get("q") || "";

  useEffect(() => {
    if (!activeQuery) return;
    setLoading(true);
    setError(null);
    fetch(`/api/keywords?q=${encodeURIComponent(activeQuery)}`)
      .then(async (r) => {
        if (!r.ok) throw new Error("Failed to fetch");
        return r.json();
      })
      .then((json: KeywordResults) => setData(json))
      .catch(() => setError("Could not load keyword results."))
      .finally(() => setLoading(false));
  }, [activeQuery]);

  const flat = useMemo(() => (data ? flattenResults(data) : []), [data]);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    router.push(`/search?q=${encodeURIComponent(trimmed)}`);
  }

  function onExport() {
    if (!data) return;
    exportToCSV(
      `znitho-${data.query.replace(/\s+/g, "-")}.csv`,
      flat.map((k) => ({
        keyword: k.keyword,
        volume: k.volume,
        difficulty: k.difficulty,
      }))
    );
  }

  return (
    <div className="container py-10">
      {/* Search bar */}
      <form
        onSubmit={onSubmit}
        className="mx-auto flex max-w-3xl items-center gap-2 rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-2 shadow-card"
      >
        <Search className="ml-2 h-5 w-5 text-[hsl(var(--muted-foreground))]" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search a keyword"
          className="flex-1 bg-transparent px-2 py-2 text-sm outline-none sm:text-base"
        />
        <button type="submit" className="btn-primary">
          Search
        </button>
      </form>

      {/* Header */}
      {activeQuery && (
        <div className="mt-8 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold sm:text-3xl">
              Results for{" "}
              <span className="gradient-text">&ldquo;{activeQuery}&rdquo;</span>
            </h1>
            {data && (
              <p className="text-sm text-[hsl(var(--muted-foreground))]">
                {data.totalCount} keyword ideas generated
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onExport}
            disabled={!data}
            className="btn-outline"
          >
            <Download className="h-4 w-4" /> Export CSV
          </button>
        </div>
      )}

      {/* Loading / Error / Empty */}
      {loading && (
        <div className="mt-12 flex flex-col items-center justify-center gap-3 text-[hsl(var(--muted-foreground))]">
          <Loader2 className="h-8 w-8 animate-spin text-brand" />
          <p>Generating keyword ideas…</p>
        </div>
      )}
      {error && !loading && (
        <div className="card mt-8 p-6 text-center text-rose-500">{error}</div>
      )}
      {!activeQuery && !loading && (
        <div className="mt-12 text-center text-[hsl(var(--muted-foreground))]">
          Enter a keyword above to start your research.
        </div>
      )}

      {/* Tabs */}
      {data && !loading && (
        <>
          <div className="mt-8 flex flex-wrap gap-2 border-b border-[hsl(var(--border))]">
            {TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`-mb-px border-b-2 px-4 py-2.5 text-sm font-medium transition-colors ${
                  tab === t.id
                    ? "border-brand text-brand"
                    : "border-transparent text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))]"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="mt-8 space-y-8">
            {tab === "questions" &&
              QUESTION_WORDS.map((w) => (
                <CategoryGroup
                  key={w}
                  title={w}
                  items={data.questions[w]}
                  accent="brand"
                />
              ))}
            {tab === "prepositions" &&
              PREPOSITIONS.map((w) => (
                <CategoryGroup
                  key={w}
                  title={w}
                  items={data.prepositions[w]}
                  accent="brand"
                />
              ))}
            {tab === "comparisons" &&
              COMPARISONS.map((w) => (
                <CategoryGroup
                  key={w}
                  title={w}
                  items={data.comparisons[w]}
                  accent="brand"
                />
              ))}
            {tab === "alphabetical" && (
              <div className="space-y-6">
                {Object.entries(data.alphabetical).map(([letter, items]) => (
                  <div key={letter}>
                    <div className="mb-3 flex items-center gap-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand text-sm font-bold uppercase text-white">
                        {letter}
                      </span>
                      <span className="text-sm text-[hsl(var(--muted-foreground))]">
                        {items.length} ideas
                      </span>
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                      {items.map((item) => (
                        <KeywordCard key={item.keyword} item={item} />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}

function CategoryGroup({
  title,
  items,
  accent,
}: {
  title: string;
  items: { keyword: string; volume: number; difficulty: "low" | "medium" | "high" }[];
  accent?: "brand";
}) {
  return (
    <div>
      <div className="mb-3 flex items-center gap-3">
        <h2 className={`text-lg font-bold capitalize ${accent === "brand" ? "text-brand" : ""}`}>
          {title}
        </h2>
        <span className="text-sm text-[hsl(var(--muted-foreground))]">
          {items.length} ideas
        </span>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <KeywordCard key={item.keyword} item={item} />
        ))}
      </div>
    </div>
  );
}
