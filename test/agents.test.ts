import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { describe, it } from "node:test"
import { agents, AGENT_STATS, getAgentBySlug } from "../lib/agents"
import { officialMakers, OFFICIAL_STATS } from "../lib/official"
import { officialExtras } from "../lib/officialExtras"
import { PLATFORMS } from "../lib/skills"
import { PLATFORM_LABEL } from "../lib/types"

describe("agent directory", () => {
  it("keeps unique slugs and catalog platforms", () => {
    const slugs = agents.map((a) => a.slug)
    const platforms = agents.map((a) => a.catalogPlatform)
    assert.equal(new Set(slugs).size, slugs.length)
    assert.equal(new Set(platforms).size, platforms.length)
    assert.deepEqual(platforms, [...PLATFORMS])
  })

  it("labels every catalog platform", () => {
    for (const platform of PLATFORMS) {
      assert.equal(typeof PLATFORM_LABEL[platform], "string")
      assert.ok(PLATFORM_LABEL[platform].length > 0)
    }
    assert.equal(PLATFORM_LABEL.generic, "Generic")
  })

  it("looks up an agent by slug", () => {
    assert.equal(getAgentBySlug("gemini-cli")?.name, "Gemini CLI")
    assert.equal(getAgentBySlug("definitely-missing-agent"), undefined)
  })

  it("keeps AGENT_STATS in sync with the directory", () => {
    assert.equal(AGENT_STATS.totalAgents, agents.length)
    assert.equal(AGENT_STATS.openSource, agents.filter((a) => a.openSource).length)
  })

  it("documents the OpenClaw install command", () => {
    const openclaw = getAgentBySlug("openclaw")
    assert.ok(openclaw)
    assert.match(openclaw.skillInstall, /openclaw skills install @owner\/<slug>/)
    assert.match(openclaw.skillInstall, /openclaw skills install @owner\/<slug> --global/)
    assert.doesNotMatch(openclaw.skillInstall, /`openclaw skills`/)
  })
})

describe("official makers", () => {
  it("keeps generated stats in sync", () => {
    assert.equal(OFFICIAL_STATS.makers, officialMakers.length)
    assert.equal(
      OFFICIAL_STATS.totalSkills,
      officialMakers.reduce((sum, maker) => sum + maker.skills, 0)
    )
  })

  it("includes the single-repo makers from skills.sh/official", () => {
    for (const owner of ["livekit", "modal-labs", "projectopensea", "whopio"]) {
      assert.ok(officialMakers.some((maker) => maker.owner === owner), owner)
    }
    assert.equal(officialMakers.find((maker) => maker.owner === "livekit")?.skills, 12)
    assert.equal(officialMakers.find((maker) => maker.owner === "projectopensea")?.skills, 3)
  })

  it("does not duplicate extras on the official feed", () => {
    const official = new Set(officialMakers.map((maker) => maker.owner.toLowerCase()))
    for (const extra of officialExtras) {
      assert.equal(official.has(extra.owner.toLowerCase()), false, extra.owner)
    }
  })
})

describe("install docs", () => {
  it("uses the OpenClaw skills install command", () => {
    const docs = readFileSync(new URL("../docs/index.mdx", import.meta.url), "utf8")
    assert.match(docs, /openclaw skills install @solidstate\/<skill-name>/)
    assert.match(docs, /openclaw skills install @solidstate\/<skill-name> --global/)
    assert.doesNotMatch(docs, /npx clawhub install/)
  })
})
