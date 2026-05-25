import Link from "next/link";
import { Logo } from "@/components/ui/logo";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-[hsl(var(--border))] bg-[hsl(var(--background))]">
      <div className="container grid gap-10 py-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo />
          <p className="mt-3 max-w-md text-sm text-[hsl(var(--muted-foreground))]">
            Discover what people are searching for. Generate search questions,
            keyword ideas, and content opportunities instantly.
          </p>
        </div>
        <FooterCol
          title="Product"
          links={[
            { href: "/", label: "Home" },
            { href: "/pricing", label: "Pricing" },
            { href: "/ai-tools", label: "AI Tools" },
            { href: "/dashboard", label: "Dashboard" },
          ]}
        />
        <FooterCol
          title="Account"
          links={[
            { href: "/login", label: "Sign in" },
            { href: "/register", label: "Create account" },
            { href: "/dashboard/profile", label: "Profile" },
            { href: "/dashboard/analytics", label: "Analytics" },
          ]}
        />
      </div>
      <div className="border-t border-[hsl(var(--border))]">
        <div className="container flex flex-col items-center justify-between gap-2 py-4 text-xs text-[hsl(var(--muted-foreground))] sm:flex-row">
          <p>© {year} Znitho Keywords AI. All rights reserved.</p>
          <p>Built with Next.js · Supabase · Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: { href: string; label: string }[];
}) {
  return (
    <div>
      <h3 className="mb-3 text-sm font-semibold">{title}</h3>
      <ul className="space-y-2 text-sm text-[hsl(var(--muted-foreground))]">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="hover:text-brand">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
