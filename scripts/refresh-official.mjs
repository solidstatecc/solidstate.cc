// Regenerate lib/official.ts from https://www.skills.sh/official.
//
// Each maker appears as a link whose text ends in "<repos> <skills>" and whose
// href is https://www.skills.sh/<owner> or https://www.skills.sh/<owner>/<repo>,
// or as a raw HTML row from the live page.
// Counts are real, from skills.sh. We never invent.
//
// Single-repo official rows currently link to /owner/repo and can undercount
// skills on the /official table. For those rows we take the skill count from
// the linked repo page.
//
// Usage:  node scripts/refresh-official.mjs
//         node scripts/refresh-official.mjs --dry
//         node scripts/refresh-official.mjs <raw-capture.txt>
//         node scripts/refresh-official.mjs <raw-capture.txt> --dry
//
// With no capture file, the script fetches the live page itself so the weekly
// Action can run unattended.

import { readFileSync, writeFileSync } from "node:fs"

const OUT = new URL("../lib/official.ts", import.meta.url)
const DRY = process.argv.includes("--dry")
const input = process.argv.slice(2).find((a) => a !== "--dry")
const SOURCE = "https://www.skills.sh/official"
const UA = { "user-agent": "Mozilla/5.0 (solidstate.cc catalog refresh)" }

async function loadText() {
  if (input) return readFileSync(input, "utf8")
  const res = await fetch(SOURCE, { headers: UA, redirect: "follow", signal: AbortSignal.timeout(20000) })
  if (!res.ok) {
    console.error(`skills.sh/official fetch failed: ${res.status}`)
    process.exit(1)
  }
  return res.text()
}

const text = await loadText()
const today = new Date().toISOString().slice(0, 10)

// Matches "... 14 389](https://www.skills.sh/anthropics)" and
// "... 1 1](https://www.skills.sh/livekit/agent-skills)" in a markdown capture.
const re =
  /(\d+)\s+(\d+)\]\(https:\/\/(?:www\.)?skills\.sh\/([a-z0-9][a-z0-9.-]*)(?:\/([a-z0-9][a-z0-9._-]*))?\)/g

// Raw HTML from the live page: each maker is one <a href="/owner"> or
// <a href="/owner/repo"> row whose last two right-aligned cells are the repo
// count and the skill count.
const reHtml =
  /<a [^>]*href="\/([a-z0-9][a-z0-9.-]*)(?:\/([a-z0-9][a-z0-9._-]*))?"[^>]*>(?:(?!<\/a>)[\s\S])*?<div class="text-right[^"]*">([\d,]+)<\/div><div class="text-right[^"]*">([\d,]+)<\/div><\/a>/g

const SKIP = [
  "official",
  "audits",
  "topic",
  "trending",
  "hot",
  "docs",
  "agent",
  "about",
  "contact",
  "privacy",
  "terms",
  "packs",
]
const num = (s) => {
  const n = Number(String(s).replace(/,/g, ""))
  if (!Number.isInteger(n) || n < 0) {
    console.error(`Non-integer official count: ${s}`)
    process.exit(1)
  }
  return n
}

const seen = new Map()
for (const m of text.matchAll(re)) {
  const [, repos, skills, owner, repo] = m
  if (SKIP.includes(owner)) continue
  seen.set(owner, { owner, repo: repo || null, repos: num(repos), skills: num(skills) })
}
if (seen.size === 0) {
  for (const m of text.matchAll(reHtml)) {
    const [, owner, repo, repos, skills] = m
    if (SKIP.includes(owner)) continue
    seen.set(owner, { owner, repo: repo || null, repos: num(repos), skills: num(skills) })
  }
}

async function repoSkillCount(owner, repo) {
  const url = `https://www.skills.sh/${owner}/${repo}`
  const res = await fetch(url, { headers: UA, redirect: "follow", signal: AbortSignal.timeout(20000) })
  if (!res.ok) {
    console.error(`skills.sh/${owner}/${repo} fetch failed: ${res.status}`)
    process.exit(1)
  }
  const html = await res.text()
  const match =
    html.match(/content="([\d,]+) agent skills? from /i) ||
    html.match(/([\d,]+) agent skills? from /i)
  if (!match) {
    console.error(`Could not parse skill count from ${url}`)
    process.exit(1)
  }
  return num(match[1])
}

for (const maker of seen.values()) {
  if (!maker.repo) continue
  const live = await repoSkillCount(maker.owner, maker.repo)
  if (live !== maker.skills) {
    console.error(
      `${maker.owner}/${maker.repo}: official row lists ${maker.skills} skills, repo page lists ${live}. Using repo page.`
    )
  }
  maker.skills = live
}

const makers = [...seen.values()].sort(
  (a, b) => b.skills - a.skills || a.owner.localeCompare(b.owner)
)

if (makers.length < 50) {
  console.error(`Only parsed ${makers.length} makers. Page format probably changed. Aborting, lib/official.ts untouched.`)
  process.exit(1)
}

const totalSkills = makers.reduce((s, m) => s + m.skills, 0)

const entries = makers
  .map(
    (m) => `  {
    "owner": ${JSON.stringify(m.owner)},
    "repos": ${m.repos},
    "skills": ${m.skills},
    "avatar": ${JSON.stringify(`https://github.com/${m.owner}.png?size=80`)},
    "url": ${JSON.stringify(m.repo ? `https://www.skills.sh/${m.owner}/${m.repo}` : `https://www.skills.sh/${m.owner}`)}
  }`
  )
  .join(",\n")

const out = `// AUTO-GENERATED. Official makers indexed on skills.sh (captured ${today}).
// 'The makers teaching you how to use their product.' Counts are real, from skills.sh.
// Regenerate: node scripts/refresh-official.mjs
export interface OfficialMaker {
  owner: string
  repos: number
  skills: number
  avatar: string
  url: string
}

export const officialMakers: OfficialMaker[] = [
${entries}
]

export const OFFICIAL_STATS = {
  makers: ${makers.length},
  totalSkills: ${totalSkills},
}
`

if (DRY) {
  console.log(`[dry] ${makers.length} makers, ${totalSkills} skills`)
} else {
  writeFileSync(OUT, out)
  console.log(`Wrote lib/official.ts: ${makers.length} makers, ${totalSkills} skills (captured ${today})`)
}
