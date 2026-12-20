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
    ]
  },
}

export default nextConfig
