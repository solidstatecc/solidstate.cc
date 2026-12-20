// Shared rules for the newsletter form. The browser uses these for fast
// feedback. The API never trusts that the browser ran them.

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function normalizeEmail(value: unknown): string {
  return typeof value === "string" ? value.trim().toLowerCase() : ""
}

export function isValidEmail(email: string): boolean {
  return email.length > 0 && email.length <= 254 && EMAIL.test(email)
}

export function honeypotTripped(value: unknown): boolean {
  return typeof value === "string" && value.trim().length > 0
}

export type BeehiivResult =
  | { ok: true; already: boolean }
  | { ok: false; status: number; error: string }

export function interpretBeehiivResponse(status: number, body: unknown): BeehiivResult {
  if (status >= 200 && status < 300) {
    const subStatus = beehiivStatus(body)
    if (subStatus === "invalid") {
      return { ok: false, status: 400, error: "Use a valid email address." }
    }
    return { ok: true, already: false }
  }

  const message = beehiivMessage(body).toLowerCase()
  if ((status === 400 || status === 409) && /already|exist|subscribed/.test(message)) {
    return { ok: true, already: true }
  }

  if (status === 400 && /email|invalid/.test(message)) {
    return { ok: false, status: 400, error: "Use a valid email address." }
  }

  if (status === 429) {
    return { ok: false, status: 429, error: "Too many tries. Wait a minute and try again." }
  }

  return { ok: false, status: 502, error: "Could not add that email. Try again." }
}

function beehiivStatus(body: unknown): string {
  if (!body || typeof body !== "object") return ""
  const data = (body as { data?: unknown }).data
  if (!data || typeof data !== "object") return ""
  const status = (data as { status?: unknown }).status
  return typeof status === "string" ? status : ""
}

function beehiivMessage(body: unknown): string {
  if (!body || typeof body !== "object") return ""
  const record = body as Record<string, unknown>
  if (typeof record.message === "string") return record.message
  if (typeof record.error === "string") return record.error
  if (Array.isArray(record.errors)) {
    return record.errors
      .map((item) => {
        if (typeof item === "string") return item
        if (item && typeof item === "object" && "message" in item) {
          return String((item as { message: unknown }).message ?? "")
        }
        return ""
      })
      .join(" ")
  }
  return ""
}
