import { cn, formatNumber } from "@/lib/utils";
import type { KeywordItem } from "@/lib/keywords";
import { TrendingUp } from "lucide-react";

const difficultyStyles: Record<KeywordItem["difficulty"], string> = {
  low: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300",
  medium: "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300",
  high: "bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300",
};

export function KeywordCard({
  item,
  className,
}: {
  item: KeywordItem;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "card group flex items-center justify-between gap-3 px-4 py-3 transition-all hover:-translate-y-0.5 hover:border-brand/60 hover:shadow-soft",
        className
      )}
    >
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium">{item.keyword}</p>
        <div className="mt-1 flex items-center gap-2 text-xs text-[hsl(var(--muted-foreground))]">
          <TrendingUp className="h-3 w-3" />
          <span>{formatNumber(item.volume)} / mo</span>
        </div>
      </div>
      <span
        className={cn(
          "badge capitalize",
          difficultyStyles[item.difficulty]
        )}
      >
        {item.difficulty}
      </span>
    </div>
  );
}
