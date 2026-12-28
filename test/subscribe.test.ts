import assert from "node:assert/strict"
import { afterEach, describe, it } from "node:test"
import { POST } from "../app/api/subscribe/route"
import { createBeehiivSubscription } from "../lib/beehiiv"
import {
  honeypotTripped,
  interpretBeehiivResponse,
  isValidEmail,
  normalizeEmail,
} from "../lib/subscribe"

const originalFetch = globalThis.fetch
const originalApiKey = process.env.BEEHIIV_API_KEY

afterEach(() => {
  globalThis.fetch = originalFetch
  if (originalApiKey === undefined) delete process.env.BEEHIIV_API_KEY
  else process.env.BEEHIIV_API_KEY = originalApiKey
})

function subscribeRequest(headers: Record<string, string> = {}) {
  return new Request("https://solidstate.cc/api/subscribe", {
    method: "POST",
    headers: { "Content-Type": "application/json", ...headers },
    body: JSON.stringify({ email: "ada@example.com" }),
  })
}

describe("normalizeEmail", () => {
  it("trims and lowercases", () => {
    assert.equal(normalizeEmail("  Ada@Example.COM "), "ada@example.com")
  })
})

describe("isValidEmail", () => {
  it("accepts a normal address", () => {
    assert.equal(isValidEmail("ada@example.com"), true)
  })

  it("rejects a missing domain", () => {
    assert.equal(isValidEmail("ada@"), false)
  })
})

describe("honeypotTripped", () => {
  it("trips when the hidden field has a value", () => {
    assert.equal(honeypotTripped("Acme"), true)
    assert.equal(honeypotTripped(""), false)
  })
})

describe("interpretBeehiivResponse", () => {
  it("treats a created subscription as success", () => {
    assert.deepEqual(interpretBeehiivResponse(201, { data: { id: "sub_1" } }), {
      ok: true,
      already: false,
    })
  })

  it("rejects an address beehiiv marks invalid", () => {
    assert.deepEqual(
      interpretBeehiivResponse(200, { data: { id: "sub_1", status: "invalid" } }),
      { ok: false, status: 400, error: "Use a valid email address." }
    )
  })

  it("treats an existing subscriber as success", () => {
    assert.deepEqual(
      interpretBeehiivResponse(400, { message: "Subscription already exists" }),
      { ok: true, already: true }
    )
  })

  it("asks for a valid email when beehiiv rejects the address", () => {
    assert.deepEqual(
      interpretBeehiivResponse(400, { errors: [{ message: "Email is invalid" }] }),
      { ok: false, status: 400, error: "Use a valid email address." }
    )
  })
})

describe("POST /api/subscribe origin", () => {
  it("rejects a request with no Origin header", async () => {
    const res = await POST(subscribeRequest())
    assert.equal(res.status, 403)
    assert.deepEqual(await res.json(), { error: "Could not add that email. Try again." })
  })

  it("rejects a request from a disallowed Origin", async () => {
    const res = await POST(subscribeRequest({ Origin: "https://evil.example" }))
    assert.equal(res.status, 403)
    assert.deepEqual(await res.json(), { error: "Could not add that email. Try again." })
  })
})

describe("createBeehiivSubscription", () => {
  it("maps a Beehiiv timeout to the 502 error response", async () => {
    process.env.BEEHIIV_API_KEY = "test-key"
    globalThis.fetch = (async (_input, init) => {
      const signal = init?.signal
      assert.ok(signal, "Beehiiv fetch must send an abort signal")
      const err = new Error("The operation was aborted due to timeout")
      err.name = "TimeoutError"
      throw err
    }) as typeof fetch

    assert.deepEqual(await createBeehiivSubscription("ada@example.com"), {
      ok: false,
      status: 502,
      error: "Could not add that email. Try again.",
    })
  })

  it("maps an aborted Beehiiv request to the 502 error response", async () => {
    process.env.BEEHIIV_API_KEY = "test-key"
    globalThis.fetch = (async () => {
      const err = new Error("This operation was aborted")
      err.name = "AbortError"
      throw err
    }) as typeof fetch

    assert.deepEqual(await createBeehiivSubscription("ada@example.com"), {
      ok: false,
      status: 502,
      error: "Could not add that email. Try again.",
    })
  })
})
