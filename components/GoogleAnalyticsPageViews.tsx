"use client"

import { sendGAEvent } from "@next/third-parties/google"
import { usePathname, useSearchParams } from "next/navigation"
import { useEffect, useRef } from "react"

// gtag.js records the first page_view from `config`. Next.js wraps
// history.pushState, so GA enhanced measurement does not see App Router
// transitions. Send a page_view for later client-side navigations only.
export function GoogleAnalyticsPageViews({ gaId }: { gaId: string }) {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const lastUrl = useRef<string | null>(null)

  useEffect(() => {
    const query = searchParams.toString()
    const url = query ? `${pathname}?${query}` : pathname

    if (lastUrl.current === null) {
      lastUrl.current = url
      return
    }

    if (lastUrl.current === url) {
      return
    }

    lastUrl.current = url

    const sendPageView = () => {
      sendGAEvent("event", "page_view", {
        page_path: url,
        page_location: window.location.href,
        page_title: document.title,
        send_to: gaId,
      })
    }

    // Title updates after the App Router commit; wait a frame so GA gets it.
    const frame = window.requestAnimationFrame(sendPageView)
    return () => window.cancelAnimationFrame(frame)
  }, [gaId, pathname, searchParams])

  return null
}
