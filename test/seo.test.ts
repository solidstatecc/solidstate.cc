import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { describe, it } from "node:test"
import { buildLlmsFull, buildLlmsIndex } from "../lib/llms"
import { getOriginals } from "../lib/skills"
import { wellKnownSkills } from "../lib/wellKnownSkills"
import robots from "../app/robots"
import { breadcrumbsJsonLd } from "../lib/seo"

const FREE_ORIGINALS = getOriginals()
  .filter((s) => s.price === 0 || s.price === "free")
  .map((s) => s.slug)
  .sort()

describe("AI discovery files", () => {
  it("lists models, docs, and Grok in llms.txt", () => {
    const llms = buildLlmsIndex()
    assert.match(llms, /https:\/\/solidstate\.cc\/models/)
    assert.match(llms, /https:\/\/solidstate\.cc\/docs/)
    assert.match(llms, /https:\/\/solidstate\.cc\/ai-visibility/)
    assert.match(
      llms,
      /Browse, install, and publish skills for Claude Code, Grok, Cursor, Codex, OpenClaw/
    )
  })

  it("lists agents and source packs in llms-full.txt", () => {
    const full = buildLlmsFull()
    assert.match(full, /## Agents/)
    assert.match(full, /## Source packs/)
    assert.match(full, /https:\/\/solidstate\.cc\/models/)
    assert.match(full, /https:\/\/solidstate\.cc\/docs/)
  })

  it("points skill.md at the current paid product pages", () => {
    const skillMd = readFileSync(new URL("../public/skill.md", import.meta.url), "utf8")
    assert.doesNotMatch(skillMd, /solidstate\.cc\/buy/)
    assert.match(skillMd, /solidstate\.cc\/ship-kit/)
    assert.match(skillMd, /solidstate\.cc\/fable-ready/)
    assert.match(skillMd, /solidstate\.cc\/ai-seo-kit/)
    assert.match(skillMd, /solidstate\.cc\/pricing\.md/)
  })

  it("lists every free original on the well-known endpoint", () => {
    const names = wellKnownSkills.map((s) => s.name).sort()
    assert.deepEqual(names, FREE_ORIGINALS)
    for (const skill of wellKnownSkills) {
      assert.equal(skill.name, skill.catalogUrl.split("/").pop())
      assert.match(skill.rawUrl, /SKILL\.md$/)
    }
    const rawByName = Object.fromEntries(wellKnownSkills.map((s) => [s.name, s.rawUrl]))
    assert.equal(
      rawByName["skill-provenance"],
      "https://raw.githubusercontent.com/solidstatecc/skill-provenance/main/skills/skill-provenance/SKILL.md"
    )
    assert.equal(
      rawByName["spacex-daily-briefing"],
      "https://raw.githubusercontent.com/solidstatecc/spacex-daily-briefing/main/skills/spacex-daily-briefing/SKILL.md"
    )
    assert.equal(
      rawByName["paper-scout"],
      "https://raw.githubusercontent.com/solidstatecc/skill-paper-scout/main/SKILL.md"
    )
  })

  it("puts a Home URL on hub breadcrumbs", () => {
    const crumbs = breadcrumbsJsonLd([
      ["Home", "/"],
      ["Skills"],
    ])
    assert.equal(crumbs.itemListElement[0]?.item, "https://solidstate.cc/")
    assert.equal(crumbs.itemListElement[1]?.name, "Skills")
    assert.equal("item" in (crumbs.itemListElement[1] ?? {}), false)
  })

  it("advertises both sitemaps and the current AI search bots", () => {
    const data = robots()
    assert.deepEqual(data.sitemap, [
      "https://solidstate.cc/sitemap.xml",
      "https://solidstate.cc/docs/sitemap.xml",
    ])
    const agents = (data.rules as Array<{ userAgent?: string | string[] }>).flatMap((rule) =>
      Array.isArray(rule.userAgent) ? rule.userAgent : rule.userAgent ? [rule.userAgent] : []
    )
    for (const bot of ["OAI-SearchBot", "Claude-User", "Perplexity-User", "GPTBot"]) {
      assert.ok(agents.includes(bot), `missing robots group for ${bot}`)
    }
  })
})
