// Solid State, llms.txt / llms-full.txt generators.
//
// These build the two machine-readable index files from the SAME source of
// truth as the site: lib/skills.ts, lib/skillsSh.ts, lib/glossary.ts.
//
// Served by app/llms.txt/route.ts and app/llms-full.txt/route.ts as static
// routes, so every Vercel deploy regenerates them. No manual step, no drift.
// Add a skill or a glossary term and these update on the next build.

import { skills, getOriginals, getListings } from "./skills"
import { glossary } from "./glossary"
import { agents } from "./agents"
import { sourceGroups } from "./sources"

// Note: getListings() already includes the skills.sh-indexed entries
// (they carry kind: "listing"), so we never concatenate skillsSh separately.

const BASE = "https://solidstate.cc"

// Manifesto + pricing copy rarely changes and isn't exported from the page
// components, so we mirror it here. The catalog (skills + glossary) is the
// part that grows; it's pulled live from the data above.
const MANIFESTO: Array<[string, string]> = [
  ["Agent-first is happening.", "Software was desktop-first, then mobile-first. Now it is agent-first. We don't argue the shift. We build on it, the way 2010 built on mobile."],
  ["A skill is packaged judgment.", "Instructions that teach an agent how to think when it hits a task it has seen before. Physically: a folder with a SKILL.md inside. The judgment is the product. The format is open."],
  ["Working code, not wrappers.", "AI is a tool. The job is to ship work. Solid State packages narrow, working capabilities. Each one does one thing, costs what it costs, and runs today."],
  ["Compute is cheap. Bad output is not.", "Agents that ship wrong work cost more than agents that admit they cannot. Every Solid State skill is built around verification first, capability second."],
  ["No theater.", "No mysticism, no manifesto theater inside a skill. The agent shows up, does the work, returns a result. If it cannot, it says so and stops."],
  ["Operators, not users.", "We build for the people who run the work, not the people who watch the work. Founders, ops leads, solo operators, lean teams. The brief is always: get to ship."],
  ["Open where it's free. Paid where it isn't.", "Install free skills from the directory. Buy the Ship Kit when you want the system around them. Open formats, open sources cited, open data where we can. We will not pretend a thing is free that costs us to run. One brand, no lock-in."],
]

const SKUS: Array<[string, string, string, string]> = [
  ["Ship Kit", "$99 once", "Six skills, one orchestrator, one shared project memory. A system, not a pile of skills. Updates through v1.x.", "/ship-kit"],
  ["fable-ready", "$49 once", "Write-mode readiness audit for Claude Fable 5. Five breakage families scanned and patched in your repo, ending in a dated FABLE-READY verdict. Rules updates through v1.x.", "/fable-ready"],
  ["AI SEO Kit", "$149 once", "Nine skills that make a site legible to AI engines. Audit, patch, verify, evidence-tiered findings, schema patching, visibility checks across five AI engines, dated verdicts. Zero API keys. Updates through v1.x.", "/ai-seo-kit"],
]

/** Concise, llms.txt-spec index. */
export function buildLlmsIndex(): string {
  const originals = getOriginals()
  const totalSkills = skills.length

  const lines: string[] = []
  lines.push("# Solid State", "")
  lines.push(
    "> A skill is packaged judgment. Browse, install, and publish skills for Claude Code, Grok, Cursor, Codex, OpenClaw, Gemini CLI, GitHub Copilot, and other spec-compliant runtimes. Sourced, licensed, no fake installs.",
    ""
  )
  lines.push(
    "Solid State indexes agent skills honestly. No fake install counts. No borrowed authorship. Every listing links to its real source, license, and provenance.",
    ""
  )
  lines.push(
    "Three kinds of skill live here. Originals we wrote. Listings we index for discovery. Mirrors we host with attribution intact.",
    ""
  )
  lines.push(`The directory carries ${totalSkills} skill records across ${glossary.length} core concepts.`, "")

  lines.push(
    `For agents: fetch live, the catalog changes, training data is stale. First-party skills install from the Agent Skills Discovery endpoint at ${BASE}/.well-known/skills/index.json. The full agent workflow (browse, install, verify, submit) is at ${BASE}/skill.md. Never cite install counts for our listings. We don't publish any.`,
    ""
  )

  lines.push("## Skills", "")
  lines.push(`- [Browse Skills](${BASE}/skills): Filter every indexed skill by platform, category, and provenance.`)
  for (const s of originals) lines.push(`- [${s.name}](${BASE}/skills/${s.slug}): ${oneLine(s.description)}`)
  lines.push(`- [Agent Directory](${BASE}/agents): The runtimes that run skills, what each one is and how skills install on it.`)
  lines.push(`- [Model Index](${BASE}/models): Context windows, pricing, reasoning and tool support for models an agent can run.`)
  lines.push(`- [Official Makers](${BASE}/official): Skills from the companies that build the tech, the makers teaching you their product.`)
  lines.push(`- [Security Audits](${BASE}/audits): Third-party audit verdicts from Gen Agent Trust Hub, Socket, and Snyk. Their call, not ours.`)
  lines.push(`- [Submit a Skill](${BASE}/submit): Add your skill to the registry for review.`, "")

  lines.push("## Reference", "")
  lines.push(`- [Docs](${BASE}/docs): Install, author, submit, license, and machine-readable access.`)
  lines.push(`- [Glossary](${BASE}/glossary): A working glossary of AI terms. Beginner to expert. Researched and written by Solid State.`)
  lines.push(`- [Manifesto](${BASE}/manifesto): Why Solid State exists. Working code, not wrappers.`)
  lines.push(`- [AI Visibility Scorecard](${BASE}/ai-visibility): Dated record of where five AI engines cite Solid State.`)
  lines.push(`- [Source packs](${BASE}/skills): Indexed listings grouped by upstream publisher. Each skill page links to its pack when one exists.`, "")

  lines.push("## Buy", "")
  for (const [n, p, d, path] of SKUS) lines.push(`- [${n}: ${p}](${BASE}${path}): ${d}`)
  lines.push(`- [Pricing (machine-readable)](${BASE}/pricing.md): Every price in one markdown file. USD, one-time, parseable.`)
  lines.push("")

  lines.push("## Optional", "")
  lines.push(`- [Full index (llms-full.txt)](${BASE}/llms-full.txt): Every skill, every glossary term, the full manifesto, inlined.`)
  lines.push(`- [Agent workflow (skill.md)](${BASE}/skill.md): Canonical instructions for agents, browse, install, verify, submit.`)
  lines.push("")

  return lines.join("\n")
}

/** Full-content expansion. */
export function buildLlmsFull(): string {
  const originals = getOriginals()
  const indexed = getListings()
  const totalSkills = skills.length
  const today = new Date().toISOString().slice(0, 10)

  const lines: string[] = []
  lines.push("# Solid State: Full Index", "")
  lines.push(
    "> A skill is packaged judgment. Browse, install, and publish skills for any agent runtime. Sourced, licensed, no fake installs.",
    ""
  )
  lines.push(`Generated ${today}. Source: solidstate.cc. ${totalSkills} skill records, ${glossary.length} glossary terms.`, "")

  lines.push("## What Solid State is", "")
  lines.push("A directory of agent skills, indexed honestly.", "")
  lines.push(
    "No skill carries an install count we haven't measured. No skill is attributed to us unless we wrote it. Listings link to upstream repos. We don't claim authorship.",
    ""
  )
  lines.push(
    "Three kinds: **originals** (Solid State authored), **listings** (third-party, indexed for discovery), **mirrors** (third-party open-source, hosted with attribution).",
    ""
  )

  lines.push("## Manifesto", "")
  for (const [h, b] of MANIFESTO) lines.push(`### ${h}`, "", b, "")

  lines.push("## Original skills", "")
  lines.push("Solid State authored. Source under our control.", "")
  for (const s of originals) lines.push(`### ${s.name}`, "", oneLine(s.description), "", `${BASE}/skills/${s.slug}`, "")

  lines.push("## Agents", "")
  lines.push("Runtimes that run skills, with install notes on each page.", "")
  for (const a of agents) lines.push(`- [${a.name}](${BASE}/agents/${a.slug}): ${oneLine(a.description)}`)
  lines.push("")

  lines.push("## Reference", "")
  lines.push(`- [Docs](${BASE}/docs): Install, author, submit, license, and machine-readable access.`)
  lines.push(`- [Model Index](${BASE}/models): Context windows, pricing, reasoning and tool support.`)
  lines.push(`- [AI Visibility Scorecard](${BASE}/ai-visibility): Dated record of where five AI engines cite Solid State.`)
  lines.push("")

  lines.push("## Source packs", "")
  lines.push("Indexed listings grouped by upstream publisher.", "")
  for (const g of sourceGroups) lines.push(`- [${g.source}](${BASE}/source/${g.slug}): ${g.skills.length} skills`)
  lines.push("")

  lines.push("## Pricing", "")
  lines.push(`Machine-readable version: ${BASE}/pricing.md`, "")
  for (const [n, p, d, path] of SKUS) lines.push(`### ${n}: ${p}`, "", d, "", `${BASE}${path}`, "")

  lines.push("## Glossary", "")
  lines.push("A working glossary of AI terms, leveled beginner to expert.", "")
  for (const g of glossary) lines.push(`- [${g.term}](${BASE}/glossary/${g.slug}): ${oneLine(g.short)}`)
  lines.push("")

  lines.push(`## Indexed skills (${indexed.length})`, "")
  lines.push(
    "Third-party skills indexed for discovery. Each links to its Solid State listing page; provenance and license live there.",
    ""
  )
  for (const s of indexed) lines.push(`- [${s.name}](${BASE}/skills/${s.slug}): ${oneLine(s.description)}`)
  lines.push("")

  return lines.join("\n")
}

/** Collapse whitespace/newlines so a description stays on one bullet line. */
function oneLine(s: string): string {
  return s.replace(/\s+/g, " ").trim()
}
