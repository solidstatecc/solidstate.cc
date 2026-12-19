import assert from "node:assert/strict"
import { describe, it } from "node:test"
import { hasErrors, validateSubmission } from "../lib/submission"

const valid = {
  submitter_name: "Ada",
  submitter_email: "ada@example.com",
  skill_name: "demo-skill",
  short_description: "Does one job.",
  long_description: "Longer notes about the skill.",
  version: "1.0.0",
  category: "Engineering",
  install_command: "npx skills add demo",
  platforms: ["claude"],
  pricing_model: "free",
}

describe("validateSubmission", () => {
  it("accepts a complete free submission", () => {
    const errors = validateSubmission(valid)
    assert.equal(hasErrors(errors), false)
  })

  it("rejects a missing platform and a bad email", () => {
    const errors = validateSubmission({
      ...valid,
      submitter_email: "not-an-email",
      platforms: [],
    })
    assert.equal(errors.submitter_email, "Use a valid email address.")
    assert.equal(errors.platforms, "Pick at least one compatible platform.")
  })

  it("requires a price for paid skills", () => {
    const errors = validateSubmission({
      ...valid,
      pricing_model: "paid",
      price_usd: null,
    })
    assert.equal(errors.price_usd, "Paid skills need a price of at least 1 USD.")
  })

  it("rejects a relative repository URL", () => {
    const errors = validateSubmission({
      ...valid,
      repo_url: "github.com/example/skill",
    })
    assert.equal(errors.repo_url, "Use a full http or https repository URL.")
  })
})
