import type { Metadata } from "next";
import Link from "next/link";
import { Check, Crown, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Choose the plan that fits your keyword research needs.",
};

const PLANS = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Everything you need to start your keyword research",
    cta: "Get started",
    href: "/register",
    highlighted: false,
    features: [
      "10 keyword searches per day",
      "Question, preposition & comparison keywords",
      "Alphabetical A–Z list",
      "Save up to 50 keywords",
      "Search history (last 30 days)",
      "Basic CSV export",
    ],
  },
  {
    name: "Premium",
    price: "$19",
    period: "per month",
    description: "Unlock the full power of AI-driven keyword research",
    cta: "Upgrade to Premium",
    href: "/register?plan=premium",
    highlighted: true,
    features: [
      "Unlimited keyword searches",
      "All free features",
      "AI blog title generator",
      "AI article outline generator",
      "AI meta description generator",
      "AI FAQ generator",
      "Unlimited search history",
      "Advanced analytics",
      "Priority support",
    ],
  },
];

export default function PricingPage() {
  return (
    <div className="container py-16">
      <div className="mx-auto max-w-2xl text-center">
        <span className="badge bg-brand/10 text-brand">Pricing</span>
        <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-5xl">
          Simple, transparent pricing
        </h1>
        <p className="mt-4 text-[hsl(var(--muted-foreground))]">
          Start free. Upgrade when you&apos;re ready. Cancel anytime.
        </p>
      </div>

      <div className="mx-auto mt-12 grid max-w-4xl gap-6 md:grid-cols-2">
        {PLANS.map((plan) => (
          <div
            key={plan.name}
            className={`card relative p-8 ${
              plan.highlighted
                ? "border-brand bg-gradient-to-br from-brand/5 to-transparent shadow-soft"
                : ""
            }`}
          >
            {plan.highlighted && (
              <span className="badge absolute -top-3 left-1/2 -translate-x-1/2 bg-brand text-white">
                <Sparkles className="mr-1 h-3 w-3" /> Most popular
              </span>
            )}
            <div className="flex items-center gap-2">
              {plan.highlighted ? (
                <Crown className="h-5 w-5 text-brand" />
              ) : null}
              <h2 className="text-xl font-bold">{plan.name}</h2>
            </div>
            <p className="mt-1 text-sm text-[hsl(var(--muted-foreground))]">
              {plan.description}
            </p>
            <div className="mt-6 flex items-baseline gap-2">
              <span className="text-4xl font-bold">{plan.price}</span>
              <span className="text-sm text-[hsl(var(--muted-foreground))]">
                {plan.period}
              </span>
            </div>
            <Link
              href={plan.href}
              className={`mt-6 w-full ${
                plan.highlighted ? "btn-primary" : "btn-outline"
              }`}
            >
              {plan.cta}
            </Link>
            <ul className="mt-8 space-y-3">
              {plan.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
