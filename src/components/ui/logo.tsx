import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn("flex items-center gap-2 font-bold", className)}
      aria-label="Znitho Keywords AI home"
    >
      <span className="relative flex h-8 w-8 items-center justify-center">
        <span className="absolute inset-0 rounded-lg bg-brand" />
        <span className="absolute inset-0 rounded-lg bg-brand opacity-40 blur-md" />
        <svg
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="relative h-5 w-5 text-white"
          aria-hidden="true"
        >
          <path
            d="M5 6h14M5 12h14M5 18h9"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className="text-base sm:text-lg">
        Znitho <span className="text-brand">Keywords</span>
        <span className="ml-1 rounded-md bg-black px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white dark:bg-white dark:text-black">
          AI
        </span>
      </span>
    </Link>
  );
}
