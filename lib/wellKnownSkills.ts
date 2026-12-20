// Solid State: Agent Skills Discovery (well-known) registry.
//
// Backs /.well-known/skills/* per the Agent Skills Discovery spec
// (github.com/cloudflare/agent-skills-discovery-rfc). Reference impl:
// vercel-labs/skills-handler. Consumers verified: Hermes Agent
// (`hermes skills install well-known:https://solidstate.cc/.well-known/skills/<name>`),
// plus anything that speaks the convention.
//
// Honesty rules, same as everywhere else:
//   - ONLY first-party skills appear here. We serve content we authored and
//     control. Listings stay pointers to their upstream repos. We don't
//     proxy third-party code (see public/skill.md).
//   - File content is fetched from the canonical GitHub repo at request
//     time (cached). The repo stays the single source of truth; this site
//     never carries a stale fork of it.
//   - `name` must equal the SKILL.md frontmatter `name` and the catalog slug.
//   - Multi-file skills list every runtime file. Serving SKILL.md alone would
//     install a skill that cannot do the job the listing advertises.

export interface WellKnownSkill {
  /** Spec: 1-64 chars, lowercase alphanumeric + hyphens. Equals catalog slug. */
  name: string
  /** Raw GitHub directory that holds SKILL.md, no trailing slash. */
  rawBase: string
  /** Runtime files relative to rawBase. SKILL.md first. */
  files: string[]
  /** Catalog page, for cross-reference. */
  catalogUrl: string
}

export const wellKnownSkills: WellKnownSkill[] = [
  {
    name: "skill-provenance",
    rawBase:
      "https://raw.githubusercontent.com/solidstatecc/skill-provenance/main/skills/skill-provenance",
    files: ["SKILL.md"],
    catalogUrl: "https://solidstate.cc/skills/skill-provenance",
  },
  {
    name: "spacex-daily-briefing",
    rawBase:
      "https://raw.githubusercontent.com/solidstatecc/spacex-daily-briefing/main/skills/spacex-daily-briefing",
    files: [
      "SKILL.md",
      "assets/brief-template.md",
      "references/grok-tool-calls.md",
      "references/sources-and-queries.md",
    ],
    catalogUrl: "https://solidstate.cc/skills/spacex-daily-briefing",
  },
  {
    name: "paper-scout",
    rawBase: "https://raw.githubusercontent.com/solidstatecc/skill-paper-scout/main",
    files: ["SKILL.md", "references/recipes.md", "scripts/scout.py"],
    catalogUrl: "https://solidstate.cc/skills/paper-scout",
  },
  {
    name: "publish-audit",
    rawBase:
      "https://raw.githubusercontent.com/solidstatecc/skills/main/skills/publish-audit",
    files: ["SKILL.md"],
    catalogUrl: "https://solidstate.cc/skills/publish-audit",
  },
  {
    name: "niche-hunter",
    rawBase: "https://raw.githubusercontent.com/solidstatecc/skill-niche-hunter/main",
    files: ["SKILL.md"],
    catalogUrl: "https://solidstate.cc/skills/niche-hunter",
  },
  {
    name: "ai-tool-compare",
    rawBase: "https://raw.githubusercontent.com/solidstatecc/skill-ai-tool-compare/main",
    files: ["SKILL.md"],
    catalogUrl: "https://solidstate.cc/skills/ai-tool-compare",
  },
  {
    name: "hyper-rational-brief",
    rawBase:
      "https://raw.githubusercontent.com/solidstatecc/skill-hyper-rational-brief/main",
    files: ["SKILL.md"],
    catalogUrl: "https://solidstate.cc/skills/hyper-rational-brief",
  },
]

export function getWellKnownSkill(name: string): WellKnownSkill | undefined {
  return wellKnownSkills.find((s) => s.name === name)
}

export function skillMdUrl(skill: WellKnownSkill): string {
  return skillFileUrl(skill, "SKILL.md")
}

export function skillFileUrl(skill: WellKnownSkill, file: string): string {
  return `${skill.rawBase}/${file}`
}

/** Allow only the files declared for that skill. No traversal. */
export function resolveSkillFile(
  skill: WellKnownSkill,
  file: string
): string | undefined {
  if (!file || file.includes("..") || file.startsWith("/") || file.includes("\\")) {
    return undefined
  }
  return skill.files.includes(file) ? file : undefined
}

export function contentTypeForSkillFile(file: string): string {
  if (file.endsWith(".md")) return "text/markdown; charset=utf-8"
  if (file.endsWith(".py")) return "text/x-python; charset=utf-8"
  return "text/plain; charset=utf-8"
}

/** Minimal frontmatter description extractor, no dependency needed. */
export function extractDescription(skillMd: string): string {
  const fm = skillMd.match(/^---\n([\s\S]*?)\n---/)
  if (!fm) return ""
  const parsed = parseYamlDescription(fm[1])
  return parsed
    .replace(/\s*\u2014\s*/g, ", ")
    .replace(/\u2013/g, "-")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 1024)
}

function parseYamlDescription(frontmatter: string): string {
  const lines = frontmatter.split("\n")
  const start = lines.findIndex((line) => /^description:\s*/.test(line))
  if (start < 0) return ""

  const first = lines[start].replace(/^description:\s*/, "").trim()
  const block = first.match(/^([>|])([+-]?)$/)
  if (!block) return unquote(first)

  const collected: string[] = []
  for (let i = start + 1; i < lines.length; i++) {
    const line = lines[i]
    if (line.trim() === "") {
      if (collected.length) collected.push("")
      continue
    }
    if (!/^[ \t]/.test(line)) break
    collected.push(line.trim())
  }

  const folded = block[1] === ">"
  return (folded ? collected.filter(Boolean).join(" ") : collected.join("\n")).trim()
}

function unquote(value: string): string {
  if (
    (value.startsWith('"') && value.endsWith('"')) ||
    (value.startsWith("'") && value.endsWith("'"))
  ) {
    return value.slice(1, -1)
  }
  return value
}
