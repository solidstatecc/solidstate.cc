import { NextResponse } from "next/server"
import { createClient } from "@supabase/supabase-js"
import { stripe, getSku, type ZipSku } from "@/lib/stripe"

const BUCKET = "products"
const SIGNED_URL_TTL_SECONDS = 60 * 10

const KITS: Record<
  ZipSku,
  { objectPath: string; downloadName: string; unpaidError: string }
> = {
  "ship-kit": {
    objectPath: "ship-kit/ship-kit-v1.0.0.zip",
    downloadName: "ship-kit-v1.0.0.zip",
    unpaidError: "Session not paid or not a Ship Kit purchase",
  },
  "fable-ready": {
    objectPath: "fable-ready/fable-ready-v1.0.1.zip",
    downloadName: "fable-ready-v1.0.1.zip",
    unpaidError: "Session not paid or not a fable-ready purchase",
  },
  "ai-seo-kit": {
    objectPath: "ai-seo-kit/ai-seo-kit-v1.0.0.zip",
    downloadName: "ai-seo-kit-v1.0.0.zip",
    unpaidError: "Session not paid or not an ai-seo-kit purchase",
  },
}

export async function downloadKitZip(req: Request, sku: ZipSku) {
  if (!stripe) {
    return NextResponse.json(
      { error: "Stripe is not configured. Set STRIPE_SECRET_KEY in Vercel env." },
      { status: 500 }
    )
  }

  const url = new URL(req.url)
  const sessionId = url.searchParams.get("session_id")
  if (!sessionId || !sessionId.startsWith("cs_")) {
    return NextResponse.json({ error: "Missing or invalid session_id" }, { status: 400 })
  }

  const kit = KITS[sku]
  let paid = false
  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId, {
      expand: ["line_items"],
    })
    const price = getSku(sku).priceId
    const hasSku = (session.line_items?.data ?? []).some((li) => li.price?.id === price)
    paid = session.payment_status === "paid" && hasSku
    if (!paid) {
      console.error(
        `[${sku}/download] verification failed:`,
        JSON.stringify({
          payment_status: session.payment_status,
          line_prices: (session.line_items?.data ?? []).map((li) => li.price?.id),
          expected_price: price,
        })
      )
    }
  } catch (e) {
    const msg = e instanceof Error ? `${e.name}: ${e.message}` : String(e)
    console.error(`[${sku}/download] session retrieve failed:`, msg)
    return NextResponse.json({ error: "Unknown checkout session" }, { status: 403 })
  }

  if (!paid) {
    return NextResponse.json({ error: kit.unpaidError }, { status: 403 })
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!supabaseUrl || !serviceKey) {
    return NextResponse.json(
      { error: "Delivery not configured. Set SUPABASE_SERVICE_ROLE_KEY in Vercel env." },
      { status: 500 }
    )
  }

  const admin = createClient(supabaseUrl, serviceKey, { auth: { persistSession: false } })
  const { data, error } = await admin.storage
    .from(BUCKET)
    .createSignedUrl(kit.objectPath, SIGNED_URL_TTL_SECONDS, {
      download: kit.downloadName,
    })

  if (error || !data?.signedUrl) {
    return NextResponse.json(
      { error: `Could not sign download URL: ${error?.message ?? "unknown"}` },
      { status: 500 }
    )
  }

  return NextResponse.redirect(data.signedUrl, 302)
}
