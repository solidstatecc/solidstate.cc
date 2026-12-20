"use client"

import { useState } from "react"
import { isValidEmail, normalizeEmail } from "@/lib/subscribe"

// Email capture. The address goes to /api/subscribe, which adds it to the
// beehiiv list. The visitor stays on solidstate.cc.
const mono = "var(--font-jetbrains-mono), monospace"

type FormState = "idle" | "submitting" | "success" | "error"

export function Subscribe({
  line = "New skills, when they ship.",
  sub = "One email when something is worth installing. No digest, no drip.",
}: {
  line?: string
  sub?: string
}) {
  const [state, setState] = useState<FormState>("idle")
  const [message, setMessage] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const email = normalizeEmail(data.get("email"))
    const leaveBlank = data.get("ss_leave_blank")

    if (!isValidEmail(email)) {
      setState("error")
      setMessage("Use a valid email address.")
      return
    }

    setState("submitting")
    setMessage(null)

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, ss_leave_blank: leaveBlank }),
      })
      const payload = await res.json().catch(() => ({ error: null, already: false }))
      if (!res.ok) {
        setState("error")
        setMessage(payload.error || "Could not add that email. Try again.")
        return
      }
      setState("success")
      setMessage(payload.already ? "You're already on the list." : "You're on the list.")
    } catch {
      setState("error")
      setMessage("Network error. Try again.")
    }
  }

  const busy = state === "submitting"

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        border: "1px solid var(--border)",
        padding: "24px",
        display: "flex",
        flexWrap: "wrap",
        gap: "16px",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <div style={{ flex: "1 1 260px", minWidth: 0 }}>
        <div style={{ fontFamily: mono, fontSize: "14px", fontWeight: 700, color: "var(--fg)" }}>{line}</div>
        <div style={{ fontSize: "13px", color: "var(--ink-4)", marginTop: "6px", lineHeight: 1.5 }}>{sub}</div>
      </div>
      {state === "success" ? (
        <p
          role="status"
          style={{
            flex: "1 1 300px",
            margin: 0,
            fontFamily: mono,
            fontSize: "13px",
            color: "var(--fg)",
          }}
        >
          {message}
        </p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "8px", flex: "1 1 300px", minWidth: 0 }}>
          <div style={{ display: "flex", gap: "8px", minWidth: 0 }}>
            <input
              type="email"
              name="email"
              required
              placeholder="you@domain.com"
              aria-label="Email address"
              autoComplete="email"
              disabled={busy}
              style={{
                flex: 1,
                minWidth: 0,
                fontFamily: mono,
                fontSize: "13px",
                padding: "11px 12px",
                backgroundColor: "var(--bg)",
                color: "var(--fg)",
                border: "1px solid var(--border)",
                borderRadius: 0,
              }}
            />
            <input
              type="text"
              name="ss_leave_blank"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              style={{
                position: "absolute",
                left: "-9999px",
                width: "1px",
                height: "1px",
                opacity: 0,
              }}
            />
            <button
              type="submit"
              disabled={busy}
              style={{
                fontFamily: mono,
                fontSize: "12px",
                fontWeight: 700,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                padding: "11px 18px",
                backgroundColor: "var(--fg)",
                color: "var(--bg)",
                border: "1px solid var(--fg)",
                cursor: busy ? "wait" : "pointer",
                opacity: busy ? 0.7 : 1,
                whiteSpace: "nowrap",
              }}
            >
              {busy ? "Subscribing" : "Subscribe →"}
            </button>
          </div>
          {message ? (
            <p
              role="alert"
              style={{
                margin: 0,
                fontFamily: mono,
                fontSize: "12px",
                color: "var(--muted)",
              }}
            >
              {message}
            </p>
          ) : null}
        </div>
      )}
    </form>
  )
}
