import { NextResponse } from "next/server"
import { createBeehiivSubscription } from "@/lib/beehiiv"
import { honeypotTripped, isValidEmail, normalizeEmail } from "@/lib/subscribe"

const WINDOW_MS = 60_000
const MAX_PER_WINDOW = 8
const hits = new Map<string, number[]>()

export async function POST(req: Request) {
  if (!allowedOrigin(req)) {
    return NextResponse.json({ error: "Could not add that email. Try again." }, { status: 403 })
  }

  const ip = clientIp(req)
  if (tooMany(ip)) {
    return NextResponse.json(
      { error: "Too many tries. Wait a minute and try again." },
      { status: 429 }
    )
  }

  let body: { email?: unknown; ss_leave_blank?: unknown }
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: "Use a valid email address." }, { status: 400 })
  }

  // Hidden field. Bots fill it. People never see it. Fake success so the
  // bot learns nothing.
  if (honeypotTripped(body.ss_leave_blank)) {
    return NextResponse.json({ ok: true })
  }

  const email = normalizeEmail(body.email)
  if (!isValidEmail(email)) {
    return NextResponse.json({ error: "Use a valid email address." }, { status: 400 })
  }

  const result = await createBeehiivSubscription(email)
  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: result.status })
  }

  return NextResponse.json({ ok: true, already: result.already })
}

function allowedOrigin(req: Request): boolean {
  const origin = req.headers.get("origin")
  if (!origin) return false
  try {
    const host = new URL(origin).hostname
    return (
      host === "solidstate.cc" ||
      host === "www.solidstate.cc" ||
      host === "localhost" ||
      host.endsWith(".vercel.app")
    )
  } catch {
    return false
  }
}

function clientIp(req: Request): string {
  const forwarded = req.headers.get("x-forwarded-for")
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown"
  return req.headers.get("x-real-ip")?.trim() || "unknown"
}

function tooMany(ip: string): boolean {
  const now = Date.now()
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS)
  recent.push(now)
  hits.set(ip, recent)
  return recent.length > MAX_PER_WINDOW
}
