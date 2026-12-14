import { homepageMarkdown } from "@/lib/agent-data";

export function GET() {
  return new Response(homepageMarkdown(), {
    headers: { "Content-Type": "text/markdown; charset=utf-8", Vary: "Accept" },
  });
}
