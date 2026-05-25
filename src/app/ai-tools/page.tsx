import type { Metadata } from "next";
import { AIStudio } from "@/components/ai/ai-studio";

export const metadata: Metadata = {
  title: "AI Tools",
  description:
    "Generate blog titles, article outlines, meta descriptions and FAQs with AI.",
};

export default function AIToolsPage() {
  return (
    <div className="container py-12">
      <div className="mx-auto max-w-2xl text-center">
        <span className="badge bg-brand/10 text-brand">AI Studio</span>
        <h1 className="mt-3 text-3xl font-bold sm:text-4xl">
          AI Content Tools
        </h1>
        <p className="mt-3 text-[hsl(var(--muted-foreground))]">
          Turn any keyword or topic into ready-to-use content assets.
        </p>
      </div>
      <div className="mt-10">
        <AIStudio />
      </div>
    </div>
  );
}
