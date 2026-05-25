import { Suspense } from "react";
import { ResultsView } from "@/components/search/results-view";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Keyword Search",
  description:
    "Search any keyword and instantly get AI-generated questions, prepositions, comparisons and A–Z variations.",
};

export default function SearchPage({
  searchParams,
}: {
  searchParams: { q?: string };
}) {
  const q = searchParams?.q || "";
  return (
    <Suspense fallback={null}>
      <ResultsView initialQuery={q} />
    </Suspense>
  );
}
