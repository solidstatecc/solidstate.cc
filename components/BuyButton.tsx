"use client"

import { useState } from "react"
import { FABLE_READY_PAYMENT_LINK, SHIP_KIT_PAYMENT_LINK, type ZipSku } from "@/lib/stripe"

const mono = "var(--font-jetbrains-mono), monospace"

const PAYMENT_LINK: Partial<Record<ZipSku, string>> = {
  "ship-kit": SHIP_KIT_PAYMENT_LINK,
  "fable-ready": FABLE_READY_PAYMENT_LINK,
}

export function BuyButton({ sku, label }: { sku: ZipSku; label: string }) {
  const [busy, setBusy] = useState(false)
  const [failed, setFailed] = useState(false)

  async function buy() {
    if (busy) return
    setBusy(true)
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sku }),
      })
      const data = (await res.json()) as { url?: string }
      if (data.url) {
        window.location.assign(data.url)
        return
      }
      throw new Error("no checkout url")
    } catch {
      const fallback = PAYMENT_LINK[sku]
      if (fallback) {
        window.location.assign(fallback)
      } else {
        setFailed(true)
        setBusy(false)
      }
    }
  }

  return (
    <span>
      <button
        onClick={buy}
        disabled={busy}
        style={{
          display: "inline-block",
          padding: "16px 28px",
          backgroundColor: "var(--fg)",
          color: "var(--bg)",
          border: "none",
          cursor: busy ? "wait" : "pointer",
          fontFamily: mono,
          fontSize: "13px",
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          opacity: busy ? 0.7 : 1,
        }}
      >
        {busy ? "Opening checkout…" : label}
      </button>
      {failed && (
        <span style={{ display: "block", fontFamily: mono, fontSize: "12px", color: "var(--ink-4)", marginTop: "12px" }}>
          Checkout unavailable. Email hi@solidstate.cc. We&apos;ll send a payment link within the hour.
        </span>
      )}
    </span>
  )
}
