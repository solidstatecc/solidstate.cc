import assert from "node:assert/strict"
import { describe, it } from "node:test"
import {
  formatSkillVersion,
  skillDateMeta,
  starsLabel,
  starsTooltip,
} from "../lib/format"

describe("formatSkillVersion", () => {
  it("does not prefix publisher placeholders with v", () => {
    assert.equal(formatSkillVersion("see upstream"), "see upstream")
    assert.equal(formatSkillVersion("live"), "live")
  })

  it("prefixes a declared semver once", () => {
    assert.equal(formatSkillVersion("1.2.3"), "v1.2.3")
    assert.equal(formatSkillVersion("v1.2.3"), "v1.2.3")
  })
})

describe("skill listing labels", () => {
  it("uses First seen for skills.sh rows that have a firstSeenAt", () => {
    assert.deepEqual(
      skillDateMeta({
        docsUrl: "https://www.skills.sh/supabase/agent-skills/supabase",
        firstSeenAt: "2026-04-05",
        createdAt: "2025-01-01",
      }),
      { label: "First seen", iso: "2026-04-05" }
    )
  })

  it("keeps Published for first-party listings", () => {
    assert.deepEqual(
      skillDateMeta({ createdAt: "2026-04-26", kind: "original", provenance: "first-party" }),
      { label: "Published", iso: "2026-04-26" }
    )
  })

  it("labels curated third-party listing dates as Listed", () => {
    assert.deepEqual(
      skillDateMeta({ createdAt: "2026-04-26", kind: "listing", provenance: "indexed" }),
      { label: "Listed", iso: "2026-04-26" }
    )
  })

  it("labels GitHub repo stars separately from ClawHub stars", () => {
    assert.equal(
      starsLabel({
        docsUrl: "https://www.skills.sh/supabase/agent-skills/supabase",
        repoUrl: "https://github.com/supabase/agent-skills",
      }),
      "Repo stars"
    )
    assert.equal(starsTooltip({ source: "clawhub:pskoett/self-improving-agent" }), "ClawHub stars")
    assert.equal(
      starsLabel({ repoUrl: "https://github.com/anthropics/skills" }),
      "Repo stars"
    )
  })
})
