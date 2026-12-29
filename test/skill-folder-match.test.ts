import assert from "node:assert/strict"
import { describe, it } from "node:test"
import {
  historicalSkillPaths,
  matchSkillFolder,
} from "../scripts/skill-folder-match.mjs"

function blob(path: string) {
  return { type: "blob", path }
}

function treeDir(path: string) {
  return { type: "tree", path }
}

describe("matchSkillFolder", () => {
  it("matches a skill by folder name", () => {
    const tree = [blob("skills/supabase/SKILL.md"), blob("skills/other/SKILL.md")]
    const matched = matchSkillFolder(tree, "supabase", "agent-skills")
    assert.equal(matched.folder, "skills/supabase")
    assert.equal(matched.skillMd, "skills/supabase/SKILL.md")
  })

  it("matches a skill by SKILL.md frontmatter name when the folder differs", () => {
    const tree = [blob("skills/taste-skill/SKILL.md")]
    const names = new Map([["skills/taste-skill/SKILL.md", "design-taste-frontend"]])
    const matched = matchSkillFolder(tree, "design-taste-frontend", "taste-skill", names as never)
    assert.equal(matched.folder, "skills/taste-skill")
  })

  it("falls back to an agent skills directory when no canonical copy exists", () => {
    const tree = [blob(".claude/skills/ui-ux-pro-max/SKILL.md")]
    const matched = matchSkillFolder(tree, "ui-ux-pro-max", "ui-ux-pro-max-skill")
    assert.equal(matched.folder, ".claude/skills/ui-ux-pro-max")
  })

  it("prefers a canonical skills folder over an agent copy", () => {
    const tree = [
      blob("skills/impeccable/SKILL.md"),
      blob(".claude/skills/impeccable/SKILL.md"),
    ]
    const matched = matchSkillFolder(tree, "impeccable", "impeccable")
    assert.equal(matched.folder, "skills/impeccable")
  })

  it("matches a plugin pack directory named after the listing", () => {
    const tree = [
      treeDir(".github/plugins/azure-cost"),
      blob(".github/plugins/azure-cost/skills/cost-analysis/SKILL.md"),
    ]
    const matched = matchSkillFolder(tree, "azure-cost", "azure-skills")
    assert.equal(matched.folder, ".github/plugins/azure-cost")
  })

  it("does not treat a test fixture directory as a plugin pack", () => {
    const tree = [
      treeDir("tests/fixtures/azure-cost"),
      blob("tests/fixtures/azure-cost/README.md"),
    ]
    const matched = matchSkillFolder(tree, "azure-cost", "azure-skills")
    assert.equal(matched.folder, null)
  })

  it("still ignores test fixtures", () => {
    const tree = [blob("tests/fixtures/supabase/SKILL.md")]
    const matched = matchSkillFolder(tree, "supabase", "agent-skills")
    assert.equal(matched.folder, null)
  })
})

describe("historicalSkillPaths", () => {
  it("includes the old folder and agent-skill locations for a removed listing", () => {
    const paths = historicalSkillPaths("polish")
    assert.ok(paths.includes("skills/polish/SKILL.md"))
    assert.ok(paths.includes(".claude/skills/polish/SKILL.md"))
  })
})
