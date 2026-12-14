import { AGENT_TOOLS } from "@/lib/agent-data";

const toolDefs = AGENT_TOOLS.map(({ name, description }) => ({
  name,
  description,
  inputSchema: { type: "object", properties: {} },
}));

export async function POST(req: Request) {
  let body: { id?: number | string; method?: string; params?: { name?: string } };
  try {
    body = await req.json();
  } catch {
    return Response.json({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } }, { status: 400 });
  }
  const { id, method, params } = body;
  const ok = (result: unknown) => Response.json({ jsonrpc: "2.0", id, result });
  const err = (code: number, message: string) => Response.json({ jsonrpc: "2.0", id, error: { code, message } });

  if (method === "initialize")
    return ok({
      protocolVersion: "2025-06-18",
      capabilities: { tools: {} },
      serverInfo: { name: "crmesquita", version: "1.0.0" },
    });
  if (method === "ping") return ok({});
  if (method === "tools/list") return ok({ tools: toolDefs });
  if (method === "tools/call") {
    const tool = AGENT_TOOLS.find((t) => t.name === params?.name);
    if (!tool) return err(-32602, "Unknown tool");
    return ok({ content: [{ type: "text", text: JSON.stringify(tool.run()) }] });
  }
  if (method?.startsWith("notifications/")) return new Response(null, { status: 202 });
  return err(-32601, "Method not found");
}

export function GET() {
  return new Response("MCP endpoint: use POST (JSON-RPC, streamable HTTP).", { status: 405, headers: { Allow: "POST" } });
}
