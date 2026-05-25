import { HeroSearch } from "@/components/home/hero-search";
import { Stats } from "@/components/home/stats";
import { Features } from "@/components/home/features";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="hero-grid relative overflow-hidden">
        <div className="container py-20 sm:py-28">
          <div className="mx-auto max-w-3xl text-center animate-fade-in-up">
            <span className="badge bg-brand/10 text-brand">
              ✨ AI-powered keyword research
            </span>
            <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              Discover What People Are{" "}
              <span className="gradient-text">Searching For</span>
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base text-[hsl(var(--muted-foreground))] sm:text-lg">
              Generate search questions, keyword ideas, and content
              opportunities instantly.
            </p>
            <div className="mt-10">
              <HeroSearch />
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <Stats />

      {/* FEATURES */}
      <Features />

      {/* CTA */}
      <section className="container pb-24">
        <div className="card relative overflow-hidden bg-gradient-to-br from-brand-500 to-brand-700 p-10 text-center text-white">
          <h2 className="text-2xl font-bold sm:text-3xl">
            Ready to find your next content idea?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-white/85">
            Create a free account and start generating unlimited keyword
            research powered by AI.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link
              href="/register"
              className="btn bg-white text-brand-700 hover:bg-white/90"
            >
              Get started free <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/pricing"
              className="btn border border-white/30 text-white hover:bg-white/10"
            >
              View pricing
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
