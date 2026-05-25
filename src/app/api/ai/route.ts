import { NextResponse } from "next/server";
import {
  AITool,
  generateBlogTitles,
  generateFAQ,
  generateMetaDescription,
  generateOutline,
} from "@/lib/ai";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  let body: { tool?: AITool; input?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const { tool, input } = body;
  if (!tool || !input || typeof input !== "string") {
    return NextResponse.json(
      { error: "Both `tool` and `input` are required" },
      { status: 400 }
    );
  }

  let output: unknown;
  switch (tool) {
    case "blog_titles":
      output = generateBlogTitles(input);
      break;
    case "outline":
      output = generateOutline(input);
      break;
    case "meta_description":
      output = generateMetaDescription(input);
      break;
    case "faq":
      output = generateFAQ(input);
      break;
    default:
      return NextResponse.json({ error: "Unknown tool" }, { status: 400 });
  }

  // Save to history if Supabase is configured and user is logged in.
  if (process.env.NEXT_PUBLIC_SUPABASE_URL) {
    try {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (user) {
        await supabase.from("ai_generations").insert({
          user_id: user.id,
          type: tool,
          input,
          output: output as object,
        });
      }
    } catch {
      // Best-effort; ignore.
    }
  }

  return NextResponse.json({ tool, input, output });
}
