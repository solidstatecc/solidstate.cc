// Refresh GitHub repo stars, declared SKILL.md versions, skills.sh First Seen
// dates, and skill-folder updatedAt values for listings in lib/skillsSh.ts.
//
// STATS AND DATES ONLY. Membership stays human-gated. This never adds,
// removes, or renames a listing.
//
// Sources:
//   GitHub REST: repo stars, default branch, tree, last commit on the skill folder
//   raw.githubusercontent.com: SKILL.md frontmatter version, if declared
//   public skills.sh pages: First Seen, scraped once and then left unless missing
//
// Usage:  node scripts/refresh-skillssh-meta.mjs [--dry]
// Needs GITHUB_TOKEN in CI. The script never pushes.

import { execFileSync } from "node:child_process"
import { readFileSync, writeFileSync } from "node:fs"

const FILE = new URL("../lib/skillsSh.ts", import.meta.url)
const DRY = process.argv.includes("--dry")
const SKILLS_SH = "https://www.skills.sh"
const UA = { "user-agent": "Mozilla/5.0 (solidstate.cc catalog refresh)" }
const today = new Date().toISOString().slice(0, 10)
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
function resolveToken() {
  if (process.env.GITHUB_TOKEN) return process.env.GITHUB_TOKEN
  if (process.env.GH_TOKEN) return process.env.GH_TOKEN
  try {
    return execFileSync("gh", ["auth", "token"], { encoding: "utf8" }).trim()
  } catch {
    return ""
  }
}
const TOKEN = resolveToken()

const VERSION_OK = /^(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)(?:[-+][0-9A-Za-z.-]+)?$/
const DATE_OK = /^\d{4}-\d{2}-\d{2}$/

function asCount(v) {
  if (typeof v === "string" && /^\d+$/.test(v.trim())) v = Number(v.trim())
  if (typeof v !== "number" || !Number.isInteger(v) || v < 0) return null
  return v
}

function asDate(v) {
  return typeof v === "string" && DATE_OK.test(v) ? v : null
}

function asVersion(v) {
  if (typeof v !== "string") return null
  const trimmed = v.trim().replace(/^v/i, "")
  return VERSION_OK.test(trimmed) ? trimmed : null
}

function githubHeaders() {
  return {
    accept: "application/vnd.github+json",
    "user-agent": "solidstate.cc catalog refresh",
    "x-github-api-version": "2022-11-28",
    ...(TOKEN ? { authorization: `Bearer ${TOKEN}` } : {}),
  }
}

async function getJson(url, headers) {
  const res = await fetch(url, { headers, redirect: "follow", signal: AbortSignal.timeout(20000) })
  const text = await res.text()
  let json = null
  try {
    json = JSON.parse(text)
  } catch {
    json = null
  }
  return { status: res.status, json, text, remaining: res.headers.get("x-ratelimit-remaining") }
}

async function getHtml(url) {
  const res = await fetch(url, { headers: UA, redirect: "follow", signal: AbortSignal.timeout(20000) })
  return { status: res.status, url: res.url, html: res.ok ? await res.text() : "" }
}

function pageText(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, " ")
    .replace(/<[^>]+>/g, " | ")
    .replace(/(\s*\|\s*)+/g, " | ")
}

function pageFirstSeen(html) {
  const text = pageText(html)
  const m = [...text.matchAll(/\| First Seen \| ([^|]+) \|/gi)].pop()
  if (!m) return null
  const parsed = new Date(`${m[1].trim()} UTC`)
  if (Number.isNaN(parsed.getTime())) return null
  return asDate(parsed.toISOString().slice(0, 10))
}

function parseDocsPath(docsUrl) {
  const prefix = `${SKILLS_SH}/`
  if (!docsUrl.startsWith(prefix)) return null
  return docsUrl.slice(prefix.length).replace(/\/$/, "")
}

function githubRepoFromPath(path) {
  if (path.startsWith("site/")) return null
  const parts = path.split("/")
  if (parts.length !== 3) return null
  return { owner: parts[0], repo: parts[1], skill: parts[2], full: `${parts[0]}/${parts[1]}` }
}

function parseFrontmatter(md) {
  const m = md.match(/^---\r?\n([\s\S]*?)\r?\n---/)
  if (!m) return {}
  const block = m[1]
  const top = block.match(/^version:\s*["']?([^\s"']+)["']?\s*$/m)
  const nested = block.match(/^metadata:\s*$[\s\S]*?^\s+version:\s*["']?([^\s"']+)["']?\s*$/m)
  return { version: asVersion(top?.[1] || nested?.[1] || "") }
}

function isIgnoredSkillPath(path) {
  return (
    path.startsWith("tests/") ||
    path.includes("/tests/") ||
    path.includes("/testdata/") ||
    /(^|\/)\.(?!github\/)/.test(path)
  )
}

function canonicalScore(path) {
  let score = 0
  if (path.startsWith("skills/")) score += 50
  else if (path.startsWith("plugin/skills/")) score += 40
  else if (path.startsWith(".github/plugins/") && path.includes("/skills/")) score += 30
  else if (path.includes("/skills/")) score += 20
  if (path.startsWith("plugins/")) score -= 10
  score -= path.split("/").length
  return score
}

function skillFolders(tree) {
  const folders = []
  for (const item of tree) {
    if (item.type !== "blob" || typeof item.path !== "string") continue
    if (item.path !== "SKILL.md" && !item.path.endsWith("/SKILL.md")) continue
    if (isIgnoredSkillPath(item.path)) continue
    const folder = item.path === "SKILL.md" ? "" : item.path.slice(0, -"/SKILL.md".length)
    folders.push({ folder, skillMd: item.path, base: folder.split("/").pop() || "" })
  }
  return folders
}

function pickCanonical(matches) {
  if (matches.length === 1) return matches[0]
  if (matches.length === 0) return null
  const ranked = [...matches].sort((a, b) => canonicalScore(b.skillMd) - canonicalScore(a.skillMd))
  if (canonicalScore(ranked[0].skillMd) === canonicalScore(ranked[1].skillMd)) return null
  return ranked[0]
}

function slugAliases(slug, repo) {
  const aliases = [slug]
  if (repo && slug.startsWith(`${repo}-`)) aliases.push(slug.slice(repo.length + 1))
  if (slug.startsWith("vercel-")) aliases.push(slug.slice("vercel-".length))
  const cut = slug.indexOf("-")
  if (cut > 0) aliases.push(slug.slice(cut + 1))
  return [...new Set(aliases.filter(Boolean))]
}

function matchSkillFolder(tree, slug, repo) {
  const folders = skillFolders(tree)
  for (const alias of slugAliases(slug, repo)) {
    const picked = pickCanonical(folders.filter((f) => f.base === alias))
    if (picked) return { folder: picked.folder, skillMd: picked.skillMd, matches: 1 }
  }
  const prefixed = pickCanonical(
    folders.filter((f) => slug.startsWith(`${f.base}-`) || f.base.startsWith(`${slug}-`))
  )
  if (prefixed) return { folder: prefixed.folder, skillMd: prefixed.skillMd, matches: 1 }
  const exact = folders.filter((f) => f.base === slug).length
  return { folder: null, skillMd: null, matches: exact }
}

function field(block, key) {
  const m = block.match(new RegExp(`"${key}": "([^"]*)"`))
  return m ? m[1] : null
}

function statsField(block, key) {
  const m = block.match(new RegExp(`"${key}":\\s*(\\d+)`))
  return m ? asCount(m[1]) : null
}

function writeStats(block, stars) {
  return block.replace(/\n +"stats": \{[\s\S]*?\n +\}(,?)/, (statsBlock, comma) => {
    const installs = statsField(statsBlock, "installs")
    const fetchedAt = (statsBlock.match(/"fetchedAt": "([^"]+)"/) || [])[1] || today
    const lines = ['\n    "stats": {']
    if (installs != null) lines.push(`      "installs": ${installs},`)
    if (stars != null) lines.push(`      "stars": ${stars},`)
    lines.push(`      "fetchedAt": "${fetchedAt}"`)
    lines.push(`    }${comma || ","}`)
    return lines.join("\n")
  })
}

function upsertAfter(block, afterKey, key, value) {
  const line = `    "${key}": "${value}",`
  const existing = new RegExp(`\\n    "${key}": "[^"]*",`)
  if (existing.test(block)) return block.replace(existing, `\n${line}`)
  const anchor = new RegExp(`(\\n    "${afterKey}": "[^"]*",)`)
  if (!anchor.test(block)) return block
  return block.replace(anchor, `$1\n${line}`)
}

async function loadRepo(full) {
  const repo = await getJson(`https://api.github.com/repos/${full}`, githubHeaders())
  if (repo.status !== 200 || !repo.json) {
    return { ok: false, error: `repo ${full} HTTP ${repo.status}` }
  }
  const stars = asCount(repo.json.stargazers_count)
  const branch = typeof repo.json.default_branch === "string" ? repo.json.default_branch : null
  if (stars == null || !branch) return { ok: false, error: `repo ${full} missing stars or branch` }
  const tree = await getJson(
    `https://api.github.com/repos/${full}/git/trees/${encodeURIComponent(branch)}?recursive=1`,
    githubHeaders()
  )
  if (tree.status !== 200 || !Array.isArray(tree.json?.tree)) {
    return { ok: false, error: `tree ${full} HTTP ${tree.status}` }
  }
  if (tree.json.truncated) {
    return { ok: false, error: `tree ${full} truncated` }
  }
  return { ok: true, stars, branch, tree: tree.json.tree }
}

async function lastCommitDate(full, branch, folder) {
  const path = folder ? folder : "SKILL.md"
  const url =
    `https://api.github.com/repos/${full}/commits?sha=${encodeURIComponent(branch)}` +
    `&path=${encodeURIComponent(path)}&per_page=1`
  const res = await getJson(url, githubHeaders())
  const date = res.json?.[0]?.commit?.committer?.date
  if (res.status !== 200 || typeof date !== "string") return null
  return asDate(date.slice(0, 10))
}

async function readSkillVersion(full, branch, skillMd) {
  const url = `https://raw.githubusercontent.com/${full}/${encodeURIComponent(branch)}/${skillMd}`
  const res = await fetch(url, {
    headers: { "user-agent": "solidstate.cc catalog refresh" },
    signal: AbortSignal.timeout(20000),
  })
  if (!res.ok) return null
  return parseFrontmatter(await res.text()).version
}

async function scrapeFirstSeen(path) {
  const page = await getHtml(`${SKILLS_SH}/${path}`)
  await sleep(250)
  if (page.status !== 200) return null
  return pageFirstSeen(page.html)
}

async function main() {
  const text = readFileSync(FILE, "utf8")
  const blocks = [...text.matchAll(/  \{\n    "id":[\s\S]*?\n  \}/g)]
  if (blocks.length < 100) {
    console.error(`Only matched ${blocks.length} rows, file format changed. Aborting.`)
    process.exit(1)
  }

  const rows = blocks.map((m) => {
    const block = m[0]
    const docsUrl = field(block, "docsUrl") || ""
    const path = parseDocsPath(docsUrl)
    return {
      block,
      path,
      github: path ? githubRepoFromPath(path) : null,
      firstSeenAt: field(block, "firstSeenAt"),
      updatedAt: field(block, "updatedAt"),
      stars: statsField(block, "stars"),
      version: field(block, "version"),
    }
  })

  const repos = [...new Set(rows.filter((r) => r.github).map((r) => r.github.full))]
  console.log(`Catalog rows: ${rows.length}; GitHub repos: ${repos.length}; token: ${TOKEN ? "yes" : "no"}`)

  const repoCache = new Map()
  const repoFails = []
  for (const full of repos) {
    const loaded = await loadRepo(full)
    await sleep(120)
    if (!loaded.ok) repoFails.push(loaded.error)
    repoCache.set(full, loaded)
  }

  const unmatched = []
  const firstSeenMiss = []
  let updated = 0
  const patches = new Map()

  for (const row of rows) {
    if (!row.path) continue
    const patch = {
      version: row.version,
      firstSeenAt: row.firstSeenAt,
      updatedAt: row.updatedAt,
      stars: row.stars,
    }

    if (!row.firstSeenAt) {
      const seen = await scrapeFirstSeen(row.path)
      if (seen) patch.firstSeenAt = seen
      else firstSeenMiss.push(row.path)
    }

    if (row.github) {
      const repo = repoCache.get(row.github.full)
      if (repo?.ok) {
        patch.stars = repo.stars
        const matched = matchSkillFolder(repo.tree, row.github.skill, row.github.repo)
        if (!matched.folder && matched.folder !== "") {
          unmatched.push(`${row.path} (${matched.matches ?? 0} SKILL.md matches)`)
          if (row.version === "0.0.0") patch.version = "see upstream"
        } else {
          const folder = matched.folder
          const commitDate = await lastCommitDate(row.github.full, repo.branch, folder || "SKILL.md")
          await sleep(80)
          if (commitDate) patch.updatedAt = commitDate
          const declared = await readSkillVersion(row.github.full, repo.branch, matched.skillMd)
          await sleep(40)
          if (declared) patch.version = declared
          else if (!row.version || row.version === "0.0.0") patch.version = "see upstream"
        }
      } else if (row.version === "0.0.0") {
        patch.version = "see upstream"
      }
    } else if (row.version === "0.0.0") {
      patch.version = "see upstream"
    }

    patches.set(row.block, patch)
    updated++
  }

  const out = text.replace(/  \{\n    "id":[\s\S]*?\n  \}/g, (block) => {
    const patch = patches.get(block)
    if (!patch) return block
    let next = block
    if (patch.version) next = next.replace(/"version": "[^"]*"/, `"version": "${patch.version}"`)
    if (patch.firstSeenAt) next = upsertAfter(next, "createdAt", "firstSeenAt", patch.firstSeenAt)
    if (patch.updatedAt) {
      const after = /"firstSeenAt": "/.test(next) ? "firstSeenAt" : "createdAt"
      next = upsertAfter(next, after, "updatedAt", patch.updatedAt)
    }
    if (patch.stars != null) next = writeStats(next, patch.stars)
    return next
  })

  const stamped = /^\/\/ Meta \(stars, version, first seen, updated\) refreshed .*$/m.test(out)
    ? out.replace(
        /^\/\/ Meta \(stars, version, first seen, updated\) refreshed .*$/m,
        `// Meta (stars, version, first seen, updated) refreshed ${today} by scripts/refresh-skillssh-meta.mjs.`
      )
    : out.replace(
        /^(\/\/ Stats \(installs, trending\) refreshed [^\n]*)$/m,
        `$1\n// Meta (stars, version, first seen, updated) refreshed ${today} by scripts/refresh-skillssh-meta.mjs.`
      )

  console.log(`Patched ${updated}/${rows.length} rows.`)
  if (repoFails.length) console.log(`GitHub repo failures (kept last stars): ${repoFails.join("; ")}`)
  if (unmatched.length) console.log(`Unmatched skill folders (updatedAt left as-is): ${unmatched.join("; ")}`)
  if (firstSeenMiss.length) console.log(`No First Seen on page: ${firstSeenMiss.join(", ")}`)

  const failShare = repos.length ? repoFails.length / repos.length : 0
  if (failShare > 0.1) {
    console.error(`GitHub failed for ${repoFails.length}/${repos.length} repos. Aborting write.`)
    process.exit(1)
  }

  if (DRY) {
    console.log("(dry run, not writing)")
    return
  }
  writeFileSync(FILE, stamped)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
