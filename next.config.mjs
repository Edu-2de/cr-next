/** @type {import("next").NextConfig} */
const nextConfig = {
  // Off: Strict Mode's dev-only double-invoke races Aurora.tsx's raw WebGL2
  // context cleanup against the next context creation, reliably losing it.
  reactStrictMode: false,
  allowedDevOrigins: ["192.168.0.11", "*"],
  async redirects() {
    return [
      { source: "/about", destination: "/sobre", permanent: true },
      { source: "/contact", destination: "/contato", permanent: true },
      { source: "/terms", destination: "/termos", permanent: true },
      { source: "/privacy", destination: "/termos", permanent: true },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        // Agents sending `Accept: text/markdown` get the Markdown homepage.
        {
          source: "/",
          has: [{ type: "header", key: "accept", value: "(.*)text/markdown(.*)" }],
          destination: "/markdown",
        },
      ],
    };
  },
  async headers() {
    return [
      {
        source: "/",
        headers: [
          {
            key: "Link",
            value:
              '</llms.txt>; rel="describedby"; type="text/plain", </markdown>; rel="alternate"; type="text/markdown", </.well-known/mcp/server-card.json>; rel="mcp-server-card"; type="application/json"',
          },
          { key: "Vary", value: "Accept" },
        ],
      },
    ];
  },
};

export default nextConfig;
