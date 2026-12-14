import { AGENT_TOOLS } from "@/lib/agent-data";

// Runs at HTML parse time, before hydration, so the tools are registered even
// if React fails to hydrate (headless browsers without WebGL, etc.).
export function webMcpInlineScript() {
  const tools = AGENT_TOOLS.map((t) => ({ name: t.name, description: t.description, result: t.run() }));
  return `(function(){try{var mc=navigator.modelContext;if(!mc||!mc.registerTool)return;var tools=${JSON.stringify(tools).replace(/</g, "\\u003c")};window.__crWebMcp=true;tools.forEach(function(t){try{mc.registerTool({name:t.name,description:t.description,inputSchema:{type:"object",properties:{}},execute:function(){return Promise.resolve({content:[{type:"text",text:JSON.stringify(t.result)}]})}})}catch(e){}})}catch(e){}})();`;
}
