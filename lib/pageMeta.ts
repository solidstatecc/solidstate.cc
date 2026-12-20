// Shared page metadata for indexable routes.
// Hub pages used to inherit the homepage Open Graph URL and title.
// Each route now sets its own canonical, og:*, and twitter:* from this helper.

import type { Metadata } from "next"

const OG_IMAGE = "/opengraph-image.png"

export function pageMeta(opts: {
  title: string
  description: string
  path: string
  type?: "website" | "article"
}): Metadata {
  const path = opts.path === "/" ? "/" : opts.path
  const url = path === "/" ? "https://solidstate.cc" : `https://solidstate.cc${path}`

  return {
    title: opts.title,
    description: opts.description,
    alternates: { canonical: path },
    openGraph: {
      type: opts.type ?? "website",
      siteName: "Solid State",
      url,
      title: opts.title,
      description: opts.description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: opts.title,
      description: opts.description,
      images: [OG_IMAGE],
    },
  }
}
