// Refresh GitHub repo stars, declared versions, and updatedAt for third-party
// listings that are not in the skills.sh catalog: curated rows in lib/skills.ts,
// Hermes listings, and MCP servers.
//
// STATS AND DATES ONLY. Membership stays human-gated. Originals are not touched.
// No install counts are invented. Hosted MCP servers with no GitHub repo keep
// stars empty.
//
// Usage:  node scripts/refresh-third-party-meta.mjs [--dry]
// Needs GITHUB_TOKEN in CI. The script never pushes.

import { execFileSync } from "node:child_process"
import { readFileSync, writeFileSync } from "node:fs"

const DRY = process.argv.includes("--dry")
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

const FILES = [
  {
    path: new URL("../lib/skills.ts", import.meta.url),
    start: "const listings: Skill[] = [",
    kind: "skill",
  },
  {
    path: new URL("../lib/hermes.ts", import.meta.url),
    start: "export const hermesListings: Skill[] = [",
    kind: "skill",
  },
  {
    path: new URL("../lib/mcp.ts", import.meta.url),
    start: "export const mcpServers: Skill[] = [",
    kind: "mcp",
  },
]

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

async function getJson(url) {
  const res = await fetch(url, {
    headers: githubHeaders(),
    redirect: "follow",
    signal: AbortSignal.timeout(20000),
  })
  const text = await res.text()
  let json = null
  try {
    json = JSON.parse(text)
  } catch {
    json = null
  }
  return { status: res.status, json }
}

function parseGithub(url) {
  if (!url) return null
  const m = url.match(/^https:\/\/github\.com\/([^/]+)\/([^/#?]+)(?:\/(?:tree|blob)\/[^/]+\/(.+?))?\/?$/)
  if (!m) return null
  return { owner: m[1], repo: m[2].replace(/\.git$/, ""), path: m[3] || null, full: `${m[1]}/${m[2].replace(/\.git$/, "")}` }
}

function skillNameFromInstall(cmd) {
  const m = String(cmd || "").match(/--skill\s+([A-Za-z0-9._-]+)/)
  return m ? m[1] : null
}

function parseFrontmatter(md) {
  const m = md.match(/^---\r?\n([\s\S]*?)\r?\n---/)
  if (!m) return {}
  const block = m[1]
  const top = block.match(/^version:\s*["']?([^\s"']+)["']?\s*$/m)
  const nested = block.match(/^metadata:\s*$[\s\S]*?^\s+version:\s*["']?([^\s"']+)["']?\s*$/m)
  return { version: asVersion(top?.[1] || nested?.[1] || "") }
}

function fileConstants(text) {
  const consts = {}
  for (const m of text.matchAll(/const ([A-Z0-9_]+) = "([^"]+)"/g)) consts[m[1]] = m[2]
  return consts
}

function resolveTemplate(value, consts) {
  if (!value) return null
  return value.replace(/\$\{([A-Z0-9_]+)\}/g, (_, key) => consts[key] || "")
}

function field(block, key, consts = {}) {
  const quoted = block.match(new RegExp(`${key}: "([^"]*)"`))
  if (quoted) return quoted[1]
  const templ = block.match(new RegExp(`${key}: \`([^\`]*)\``))
  if (templ) return resolveTemplate(templ[1], consts)
  return null
}

function extractArray(text, startMarker) {
  const start = text.indexOf(startMarker)
  if (start < 0) throw new Error(`marker not found: ${startMarker}`)
  const from = start + startMarker.length
  const end = text.indexOf("\n]", from)
  if (end < 0) throw new Error(`array end not found after ${startMarker}`)
  return { start: from, end, body: text.slice(from, end) }
}

function extractObjects(body) {
  return [...body.matchAll(/\n  \{[\s\S]*?\n  \},?/g)].map((m) => m[0])
}

async function loadRepo(full, cache) {
  if (cache.has(full)) return cache.get(full)
  const repo = await getJson(`https://api.github.com/repos/${full}`)
  await sleep(80)
  if (repo.status !== 200 || !repo.json) {
    const failed = { ok: false, error: `repo ${full} HTTP ${repo.status}` }
    cache.set(full, failed)
    return failed
  }
  const stars = asCount(repo.json.stargazers_count)
  const branch = typeof repo.json.default_branch === "string" ? repo.json.default_branch : null
  if (stars == null || !branch) {
    const failed = { ok: false, error: `repo ${full} missing stars or branch` }
    cache.set(full, failed)
    return failed
  }
  const tree = await getJson(
    `https://api.github.com/repos/${full}/git/trees/${encodeURIComponent(branch)}?recursive=1`
  )
  await sleep(80)
  if (tree.status !== 200 || !Array.isArray(tree.json?.tree) || tree.json.truncated) {
    const failed = { ok: false, error: `tree ${full} HTTP ${tree.status}${tree.json?.truncated ? " truncated" : ""}` }
    cache.set(full, failed)
    return failed
  }
  const loaded = {
    ok: true,
    stars,
    branch,
    tree: tree.json.tree,
    truncated: false,
  }
  cache.set(full, loaded)
  return loaded
}

async function lastCommitDate(full, branch, path) {
  const q = path ? `&path=${encodeURIComponent(path)}` : ""
  const res = await getJson(
    `https://api.github.com/repos/${full}/commits?sha=${encodeURIComponent(branch)}&per_page=1${q}`
  )
  await sleep(60)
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
  await sleep(40)
  if (!res.ok) return null
  return parseFrontmatter(await res.text()).version
}

async function latestReleaseVersion(full) {
  const res = await getJson(`https://api.github.com/repos/${full}/releases/latest`)
  await sleep(60)
  if (res.status !== 200) return null
  return asVersion(res.json?.tag_name || "")
}

function findSkillMd(tree, folderHint, skillName) {
  const files = tree
    .filter((t) => t.type === "blob" && typeof t.path === "string" && (t.path === "SKILL.md" || t.path.endsWith("/SKILL.md")))
    .map((t) => t.path)
  if (folderHint) {
    const exact = `${folderHint.replace(/\/$/, "")}/SKILL.md`
    if (files.includes(exact)) return { folder: folderHint.replace(/\/$/, ""), skillMd: exact }
    const nested = files.find((p) => p.startsWith(`${folderHint.replace(/\/$/, "")}/`) && p.endsWith("/SKILL.md"))
    if (nested) return { folder: nested.slice(0, -"/SKILL.md".length), skillMd: nested }
  }
  if (skillName) {
    const matches = files.filter((p) => {
      const folder = p === "SKILL.md" ? "" : p.slice(0, -"/SKILL.md".length)
      return folder.split("/").pop() === skillName
    })
    if (matches.length === 1) {
      const skillMd = matches[0]
      return { folder: skillMd === "SKILL.md" ? "" : skillMd.slice(0, -"/SKILL.md".length), skillMd }
    }
    const preferred = matches.find((p) => p.startsWith("skills/"))
    if (preferred) return { folder: preferred.slice(0, -"/SKILL.md".length), skillMd: preferred }
  }
  return null
}

function upsertUpdatedAt(block, date) {
  if (!date) return block
  if (/updatedAt: "/.test(block)) return block.replace(/updatedAt: "[^"]*"/, `updatedAt: "${date}"`)
  if (/createdAt: "[^"]*",/.test(block)) {
    return block.replace(/(createdAt: "[^"]*",)/, `$1\n    updatedAt: "${date}",`)
  }
  return block
}

function upsertStars(block, stars) {
  if (stars == null) return block
  if (/stats:\s*\{/.test(block)) {
    return block.replace(/stats:\s*\{[\s\S]*?\}/, (stats) => {
      const installs = (stats.match(/installs:\s*(\d+)/) || [])[1]
      const parts = []
      if (installs) parts.push(`installs: ${installs}`)
      parts.push(`stars: ${stars}`)
      parts.push(`fetchedAt: "${today}"`)
      return `stats: { ${parts.join(", ")} }`
    })
  }
  if (/updatedAt: "[^"]*",/.test(block)) {
    return block.replace(/(updatedAt: "[^"]*",)/, `$1\n    stats: { stars: ${stars}, fetchedAt: "${today}" },`)
  }
  if (/createdAt: "[^"]*",/.test(block)) {
    return block.replace(/(createdAt: "[^"]*",)/, `$1\n    stats: { stars: ${stars}, fetchedAt: "${today}" },`)
  }
  return block
}

function patchBlock(block, patch) {
  let next = block
  if (patch.version) next = next.replace(/version: "[^"]*"/, `version: "${patch.version}"`)
  next = upsertUpdatedAt(next, patch.updatedAt)
  next = upsertStars(next, patch.stars)
  return next
}

async function metaForListing(block, kind, cache, consts) {
  const currentVersion = field(block, "version", consts)
  const repoUrl = field(block, "repoUrl", consts)
  const installCommand = field(block, "installCommand", consts)
  const parsed = parseGithub(repoUrl)
  const patch = {
    version: currentVersion,
    updatedAt: field(block, "updatedAt"),
    stars: null,
  }
  const existingStars = (block.match(/stars:\s*(\d+)/) || [])[1]
  if (existingStars) patch.stars = asCount(Number(existingStars))
  if (!parsed) return { patch, skipped: true }

  const repo = await loadRepo(parsed.full, cache)
  if (!repo.ok) return { patch, error: repo.error }

  patch.stars = repo.stars
  const skillName = skillNameFromInstall(installCommand)
  const folderHint = parsed.path
  const skillMd = kind === "skill" ? findSkillMd(repo.tree, folderHint, skillName) : null

  if (skillMd) {
    const commitDate = await lastCommitDate(parsed.full, repo.branch, skillMd.folder || "SKILL.md")
    if (commitDate) patch.updatedAt = commitDate
    const declared = await readSkillVersion(parsed.full, repo.branch, skillMd.skillMd)
    if (currentVersion !== "live") {
      if (declared) patch.version = declared
      else if (!currentVersion || currentVersion === "0.0.0") patch.version = "see upstream"
    }
  } else {
    const commitDate = await lastCommitDate(parsed.full, repo.branch, folderHint)
    if (commitDate) patch.updatedAt = commitDate
    if (kind === "mcp" && currentVersion !== "live") {
      const released = await latestReleaseVersion(parsed.full)
      if (released) patch.version = released
      else if (!currentVersion || currentVersion === "0.0.0") patch.version = "see upstream"
    } else if (currentVersion === "0.0.0") {
      patch.version = "see upstream"
    }
  }
  return { patch }
}

async function refreshFile(spec, cache, report) {
  const text = readFileSync(spec.path, "utf8")
  const consts = fileConstants(text)
  const array = extractArray(text, spec.start)
  const objects = extractObjects(array.body)
  if (objects.length === 0) throw new Error(`no listings found in ${spec.path.pathname}`)

  let body = array.body
  for (const block of objects) {
    const slug = field(block, "slug", consts)
    if (!slug) continue
    const { patch, error, skipped } = await metaForListing(block, spec.kind, cache, consts)
    if (error) report.fails.push(`${slug}: ${error}`)
    if (skipped) report.skipped.push(slug)
    const next = patchBlock(block, patch)
    body = body.replace(block, next)
    report.updated++
  }

  const stamp = `// Third-party meta (stars, version, updatedAt) refreshed ${today} by scripts/refresh-third-party-meta.mjs.`
  let out = text.slice(0, array.start) + body + text.slice(array.end)
  if (/^\/\/ Third-party meta \(stars, version, updatedAt\) refreshed .*$/m.test(out)) {
    out = out.replace(/^\/\/ Third-party meta \(stars, version, updatedAt\) refreshed .*$/m, stamp)
  } else {
    out = `${stamp}\n${out}`
  }
  return out
}

async function main() {
  console.log(`Third-party meta refresh; token: ${TOKEN ? "yes" : "no"}`)
  const cache = new Map()
  const report = { updated: 0, fails: [], skipped: [] }
  const writes = []

  for (const spec of FILES) {
    const out = await refreshFile(spec, cache, report)
    writes.push({ path: spec.path, out })
  }

  const repoFails = [...cache.values()].filter((r) => !r.ok)
  console.log(`Patched ${report.updated} listings across ${FILES.length} files.`)
  if (report.skipped.length) console.log(`No GitHub repo (stars left empty): ${report.skipped.join(", ")}`)
  if (report.fails.length) console.log(`GitHub failures (kept last stars): ${report.fails.join("; ")}`)

  if (cache.size && repoFails.length / cache.size > 0.1) {
    console.error(`GitHub failed for ${repoFails.length}/${cache.size} repos. Aborting write.`)
    process.exit(1)
  }

  if (DRY) {
    console.log("(dry run, not writing)")
    return
  }
  for (const file of writes) writeFileSync(file.path, file.out)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
