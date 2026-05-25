"use client";

import { createClient } from "@/lib/supabase/client";
import { Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function DeleteSearchButton({ id }: { id: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function onDelete() {
    setLoading(true);
    try {
      const supabase = createClient();
      await supabase.from("searches").delete().eq("id", id);
      router.refresh();
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      type="button"
      onClick={onDelete}
      disabled={loading}
      className="btn-ghost h-8 w-8 p-0 text-rose-500 hover:bg-rose-500/10"
      aria-label="Delete search"
    >
      <Trash2 className="h-4 w-4" />
    </button>
  );
}
