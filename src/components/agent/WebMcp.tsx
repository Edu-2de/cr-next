"use client";

import { useEffect } from "react";
import { AGENT_TOOLS } from "@/lib/agent-data";

type ModelContext = {
  registerTool: (tool: unknown, options?: { signal?: AbortSignal }) => void;
};

// Exposes the site's read-only tools to in-browser agents (WebMCP).
export function WebMcp() {
  useEffect(() => {
    const modelContext = (navigator as Navigator & { modelContext?: ModelContext }).modelContext;
    if (!modelContext?.registerTool) return;
    if ((window as unknown as { __crWebMcp?: boolean }).__crWebMcp) return;
    const controller = new AbortController();
    for (const tool of AGENT_TOOLS) {
      try {
        modelContext.registerTool(
          {
            name: tool.name,
            description: tool.description,
            inputSchema: { type: "object", properties: {} },
            execute: async () => ({ content: [{ type: "text", text: JSON.stringify(tool.run()) }] }),
          },
          { signal: controller.signal },
        );
      } catch {
        // already registered (e.g. remount) — ignore
      }
    }
    return () => controller.abort();
  }, []);
  return null;
}
