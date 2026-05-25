import { NextResponse } from "next/server";
import { generateKeywords } from "@/lib/keywords";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = (searchParams.get("q") || "").trim();

  if (!q) {
    return NextResponse.json(
      { error: "Query parameter `q` is required" },
      { status: 400 }
    );
  }

  const results = generateKeywords(q);

  // Save to history if Supabase is configured and user is logged in.
  if (process.env.NEXT_PUBLIC_SUPABASE_URL) {
    try {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (user) {
        await supabase.from("searches").insert({
          user_id: user.id,
          keyword: q,
          result_count: results.totalCount,
        });
      }
    } catch {
      // Best-effort logging, don't block response.
    }
  }

  return NextResponse.json(results);
}
