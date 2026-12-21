import assert from "node:assert/strict"
import { describe, it } from "node:test"
import {
  skills,
  getSkillBySlug,
  getFeaturedSkills,
  getOriginals,
  getListings,
  canMirrorOrSell,
  getPublishableListings,
  STATS,
  PLATFORMS,
} from "../lib/skills"
import { clawhubListings } from "../lib/clawhub"

describe("skills catalog", () => {
  it("has unique slugs", () => {
    const slugs = skills.map((s) => s.slug)
    assert.equal(new Set(slugs).size, slugs.length)
  })

  it("looks up a skill by slug", () => {
    const first = skills[0]
    assert.ok(first)
    assert.equal(getSkillBySlug(first.slug)?.id, first.id)
    assert.equal(getSkillBySlug("definitely-missing-skill"), undefined)
  })

  it("keeps STATS in sync with the catalog", () => {
    assert.equal(STATS.totalSkills, skills.length)
    assert.equal(STATS.originals, getOriginals().length)
    assert.equal(STATS.listings, getListings().length)
    assert.equal(STATS.totalPlatforms, PLATFORMS.length)
    assert.equal(STATS.originals + STATS.listings, STATS.totalSkills)
  })

  it("marks featured skills from the catalog", () => {
    for (const skill of getFeaturedSkills()) {
      assert.equal(skill.featured, true)
    }
  })

  it("blocks hosting for undeclared and unknown licenses", () => {
    const blocked = skills.find((s) => s.license === "unknown" || s.license === "undeclared")
    if (blocked) assert.equal(canMirrorOrSell(blocked), false)
    const allowed = skills.find((s) => s.license === "MIT")
    if (allowed) assert.equal(canMirrorOrSell(allowed), true)
  })

  it("publishes only listings with a usable license", () => {
    for (const skill of getPublishableListings()) {
      assert.equal(skill.kind, "listing")
      assert.notEqual(skill.license, "unknown")
      assert.notEqual(skill.license, "undeclared")
    }
  })

  it("keeps live skills.sh metadata on the Supabase listings", () => {
    const postgres = getSkillBySlug("supabase-agent-skills-supabase-postgres-best-practices")
    const supabase = getSkillBySlug("supabase-agent-skills-supabase")
    assert.ok(postgres)
    assert.ok(supabase)
    assert.notEqual(postgres.version, "0.0.0")
    assert.notEqual(supabase.version, "0.0.0")
    assert.equal(postgres.firstSeenAt, "2026-01-21")
    assert.equal(supabase.firstSeenAt, "2026-04-05")
    assert.ok((postgres.stats?.stars ?? 0) > 0)
    assert.equal(postgres.stats?.stars, supabase.stats?.stars)
    assert.ok(postgres.updatedAt)
    assert.ok(supabase.updatedAt)
  })

  it("keeps an updated date on listings whose GitHub folder name differs", () => {
    const taste = getSkillBySlug("leonxlnx-taste-skill-design-taste-frontend")
    const polish = getSkillBySlug("pbakaus-impeccable-polish")
    const renamed = getSkillBySlug("leonxlnx-taste-skill-minimalist-ui")
    assert.ok(taste?.updatedAt)
    assert.ok(polish?.updatedAt)
    assert.ok(renamed?.updatedAt)
  })
})

describe("clawhub listings", () => {
  it("keeps owner-qualified sources and install commands", () => {
    assert.ok(clawhubListings.length > 0)
    for (const skill of clawhubListings) {
      assert.match(skill.source ?? "", /^clawhub:[^/]+\/.+/)
      assert.match(skill.installCommand, /^openclaw skills install @[^/]+\/.+/)
    }
  })
})
