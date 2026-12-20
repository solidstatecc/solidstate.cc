import assert from "node:assert/strict"
import { describe, it } from "node:test"
import {
  honeypotTripped,
  interpretBeehiivResponse,
  isValidEmail,
  normalizeEmail,
} from "../lib/subscribe"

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
