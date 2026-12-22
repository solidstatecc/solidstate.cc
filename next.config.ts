import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  output: "standalone",
  typescript: {
    ignoreBuildErrors: false,
  },
  async redirects() {
    // /buy retired 2026-06-10. Its SKUs predate the Ship Kit pivot and have
    // no active Stripe products. Exact path only: /buy/success and /buy/cancel
    // stay reachable for old receipt links.
    return [
      {
        source: "/agents/grok-build",
        destination: "/agents/grok",
        permanent: true,
      },
      {
        source: "/buy",
        destination: "/ship-kit",
        permanent: true,
      },
      {
        source: "/index",
        destination: "/",
        permanent: true,
      },
      {
        source: "/skills/mattpocock-skills-to-prd",
        destination: "/skills/mattpocock-skills-to-spec",
        permanent: true,
      },
      {
        source: "/skills/mattpocock-skills-to-issues",
        destination: "/skills/mattpocock-skills-to-tickets",
        permanent: true,
      },
      {
        source: "/skills/mattpocock-skills-diagnose",
        destination: "/skills/mattpocock-skills-diagnosing-bugs",
        permanent: true,
      },
      {
        source: "/skills/mattpocock-skills-write-a-skill",
        destination: "/skills/mattpocock-skills-writing-for-agents",
        permanent: true,
      },
    ]
  },
}

export default nextConfig
