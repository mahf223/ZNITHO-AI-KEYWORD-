"use client";

import { createClient } from "@/lib/supabase/client";
import { FormEvent, useState } from "react";
import { Crown } from "lucide-react";

export function ProfileForm({
  initialFullName,
  email,
  plan,
  memberSince,
}: {
  initialFullName: string;
  email: string;
  plan: "free" | "premium";
  memberSince: string;
}) {
  const [fullName, setFullName] = useState(initialFullName);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    try {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) return;
      const { error } = await supabase
        .from("profiles")
        .update({ full_name: fullName, updated_at: new Date().toISOString() })
        .eq("id", user.id);
      setMessage(error ? error.message : "Profile updated.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="flex items-center gap-4 border-b border-[hsl(var(--border))] pb-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand text-xl font-bold text-white">
          {(fullName || email || "U").charAt(0).toUpperCase()}
        </div>
        <div className="flex-1">
          <p className="font-medium">{fullName || email}</p>
          <p className="text-xs text-[hsl(var(--muted-foreground))]">
            Member since{" "}
            {new Date(memberSince).toLocaleDateString(undefined, {
              year: "numeric",
              month: "long",
            })}
          </p>
        </div>
        <span
          className={`badge gap-1 ${
            plan === "premium"
              ? "bg-brand text-white"
              : "bg-[hsl(var(--muted))] text-[hsl(var(--muted-foreground))]"
          }`}
        >
          <Crown className="h-3 w-3" />
          {plan === "premium" ? "Premium" : "Free"}
        </span>
      </div>

      <label className="block">
        <span className="mb-1.5 block text-sm font-medium">Full name</span>
        <input
          className="input"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          placeholder="Your name"
        />
      </label>
      <label className="block">
        <span className="mb-1.5 block text-sm font-medium">Email</span>
        <input className="input" value={email} disabled />
      </label>

      {message && (
        <p className="rounded-lg bg-emerald-500/10 px-3 py-2 text-sm text-emerald-500">
          {message}
        </p>
      )}

      <div className="flex justify-end">
        <button type="submit" disabled={loading} className="btn-primary">
          {loading ? "Saving…" : "Save changes"}
        </button>
      </div>
    </form>
  );
}
