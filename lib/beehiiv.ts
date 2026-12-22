import { interpretBeehiivResponse, type BeehiivResult } from "@/lib/subscribe"

// Publication ID is not a secret. The UUID matches the Solid State
// publication on beehiiv. Override with BEEHIIV_PUBLICATION_ID if needed.
const DEFAULT_PUBLICATION_ID = "pub_f0c1b69f-ee97-4310-a8cf-e87412af3cae"

export async function createBeehiivSubscription(email: string): Promise<BeehiivResult> {
  const apiKey = process.env.BEEHIIV_API_KEY?.trim()
  const publicationId = process.env.BEEHIIV_PUBLICATION_ID?.trim() || DEFAULT_PUBLICATION_ID

  if (!apiKey) {
    console.error("BEEHIIV_API_KEY is not set")
    return { ok: false, status: 503, error: "Could not add that email. Try again." }
  }

  let res: Response
  try {
    res = await fetch(
      `https://api.beehiiv.com/v2/publications/${publicationId}/subscriptions`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          email,
          reactivate_existing: true,
          send_welcome_email: true,
          utm_source: "solidstate.cc",
          utm_medium: "website",
          referring_site: "https://solidstate.cc",
          tier: "free",
        }),
        signal: AbortSignal.timeout(8_000),
      }
    )
  } catch (err) {
    console.error("beehiiv subscribe failed:", err instanceof Error ? err.name : err)
    return { ok: false, status: 502, error: "Could not add that email. Try again." }
  }

  const body = await res.json().catch(() => null)
  if (!res.ok) {
    console.error("beehiiv subscribe failed:", res.status)
  }
  return interpretBeehiivResponse(res.status, body)
}
