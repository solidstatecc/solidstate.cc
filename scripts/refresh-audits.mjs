// Refresh partner security audit verdicts for skills.sh listings.
//
// Verdicts belong to Gen Agent Trust Hub, Socket, Snyk, and any other
// skills.sh partner. Solid State only mirrors them. Membership of the
// skills catalog is not changed here.
//
// Usage:  node scripts/refresh-audits.mjs [--dry]
// The script never pushes.

import { existsSync, readFileSync, writeFileSync } from "node:fs"

const SKILLS_FILE = new URL("../lib/skillsSh.ts", import.meta.url)
const OUT = new URL("../lib/audits.ts", import.meta.url)
const DRY = process.argv.includes("--dry")
const BASE = "https://skills.sh/api/v1/skills/audit"
const today = new Date().toISOString().slice(0, 10)
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const STATUS_OK = new Set(["pass", "warn", "fail"])
const SLUG_OK = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
const DATE_OK = /^\d{4}-\d{2}-\d{2}T/

function field(block, key) {
  const m = block.match(new RegExp(`"${key}": "([^"]*)"`))
  return m ? m[1] : null
}

function auditIdFromDocsUrl(docsUrl) {
  const prefix = "https://www.skills.sh/"
  if (!docsUrl.startsWith(prefix)) return null
  let path = docsUrl.slice(prefix.length).replace(/\/$/, "")
  if (path.startsWith("site/")) path = path.slice("site/".length)
  return path
}

function genLabel(partner) {
  if (!partner) return "-"
  if (partner.status === "pass") return "Safe"
  if (partner.status === "warn") return "Warn"
  if (partner.status === "fail") return "Fail"
  return "-"
}

function statusLabel(partner) {
  if (!partner) return "-"
  if (partner.status === "pass") return "Pass"
  if (partner.status === "warn") return "Warn"
  if (partner.status === "fail") return "Fail"
  return "-"
}

function snykLabel(partner) {
  if (!partner) return { snyk: "-", snykRisk: "unknown" }
  const risk = String(partner.riskLevel || "").toUpperCase()
  if (risk === "LOW") return { snyk: "Low Risk", snykRisk: "low" }
  if (risk === "MEDIUM") return { snyk: "Med Risk", snykRisk: "medium" }
  if (risk === "HIGH") return { snyk: "High Risk", snykRisk: "high" }
  if (risk === "CRITICAL") return { snyk: "Critical Risk", snykRisk: "critical" }
  if (risk === "NONE" || risk === "SAFE") return { snyk: "Pass", snykRisk: "low" }
  return { snyk: statusLabel(partner), snykRisk: partner.status === "fail" ? "high" : partner.status === "warn" ? "medium" : "low" }
}

function cleanPartner(raw) {
  if (!raw || typeof raw !== "object") return null
  const provider = typeof raw.provider === "string" ? raw.provider.trim() : ""
  const slug = typeof raw.slug === "string" ? raw.slug.trim() : ""
  const status = typeof raw.status === "string" ? raw.status.trim() : ""
  if (!provider || !SLUG_OK.test(slug) || !STATUS_OK.has(status)) return null
  const partner = { provider, slug, status }
  if (typeof raw.riskLevel === "string" && /^[A-Z]+$/.test(raw.riskLevel)) partner.riskLevel = raw.riskLevel
  if (typeof raw.auditedAt === "string" && DATE_OK.test(raw.auditedAt)) partner.auditedAt = raw.auditedAt
  return partner
}

async function fetchAudit(id, attempt = 0) {
  const url = `${BASE}/${id.split("/").map(encodeURIComponent).join("/")}`
  const res = await fetch(url, {
    headers: { accept: "application/json", "user-agent": "solidstate.cc catalog refresh" },
    signal: AbortSignal.timeout(15000),
  })
  if (res.status === 404) return { status: 404, partners: [] }
  if (res.status === 429 && attempt < 3) {
    const wait = Number(res.headers.get("retry-after")) || 5
    await sleep((wait + Math.random()) * 1000)
    return fetchAudit(id, attempt + 1)
  }
  if (!res.ok) return { status: res.status, partners: null }
  const json = await res.json()
  const partners = Array.isArray(json?.audits) ? json.audits.map(cleanPartner).filter(Boolean) : []
  return { status: 200, partners }
}

function render(rows) {
  const body = rows
    .map((row) => {
      const partners = row.partners
        .map((p) => {
          const extra = [
            p.riskLevel ? `        "riskLevel": ${JSON.stringify(p.riskLevel)}` : null,
            p.auditedAt ? `        "auditedAt": ${JSON.stringify(p.auditedAt)}` : null,
          ]
            .filter(Boolean)
            .join(",\n")
          return `      {
        "provider": ${JSON.stringify(p.provider)},
        "slug": ${JSON.stringify(p.slug)},
        "status": ${JSON.stringify(p.status)}${extra ? `,\n${extra}` : ""}
      }`
        })
        .join(",\n")
      return `  {
    "id": ${JSON.stringify(row.id)},
    "name": ${JSON.stringify(row.name)},
    "slug": ${JSON.stringify(row.slug)},
    "source": ${JSON.stringify(row.source)},
    "gen": ${JSON.stringify(row.gen)},
    "socket": ${JSON.stringify(row.socket)},
    "snyk": ${JSON.stringify(row.snyk)},
    "snykRisk": ${JSON.stringify(row.snykRisk)},
    "url": ${JSON.stringify(row.url)},
    "partners": [
${partners}
    ]
  }`
    })
    .join(",\n")

  return `// AUTO-GENERATED, security audit verdicts mirrored from skills.sh partners.
// Verdicts are theirs, not ours. We surface them with attribution.
// Skills not listed are not yet audited.
// Regenerated ${today} by scripts/refresh-audits.mjs.

export type AuditStatus = "pass" | "warn" | "fail"

export interface AuditPartner {
  provider: string
  slug: string
  status: AuditStatus
  riskLevel?: string
  auditedAt?: string
}

export interface AuditRow {
  id: string
  name: string
  slug: string
  source: string
  gen: string
  socket: string
  snyk: string
  snykRisk: string
  url: string
  partners: AuditPartner[]
}

export const audits: AuditRow[] = [
${body}
]

export function getAuditByDocsUrl(docsUrl: string): AuditRow | undefined {
  return audits.find((row) => row.url === docsUrl)
}
`
}

function previousAudits() {
  if (!existsSync(OUT)) return []
  const text = readFileSync(OUT, "utf8")
  const rows = []
  for (const m of text.matchAll(/\n  \{\n    "id":[\s\S]*?\n    "partners": \[[\s\S]*?\n    \]\n  \}/g)) {
    try {
      rows.push(JSON.parse(m[0].replace(/^\n  /, "")))
    } catch {
      // Skip a malformed previous row rather than aborting the refresh.
    }
  }
  return rows
}

async function main() {
  const text = readFileSync(SKILLS_FILE, "utf8")
  const blocks = [...text.matchAll(/  \{\n    "id":[\s\S]*?\n  \}/g)].map((m) => m[0])
  if (blocks.length < 100) {
    console.error(`Only matched ${blocks.length} skills.sh rows. Aborting.`)
    process.exit(1)
  }

  const previous = previousAudits()
  const previousByUrl = new Map(previous.map((row) => [row.url, row]))
  const rows = []
  const missing = []
  const failed = []
  let seen = 0
  for (const block of blocks) {
    const docsUrl = field(block, "docsUrl")
    const id = docsUrl ? auditIdFromDocsUrl(docsUrl) : null
    if (!id || !docsUrl) continue
    seen++
    if (seen === 1 || seen % 25 === 0) console.log(`Fetching audit ${seen}/${blocks.length}: ${id}`)
    let result
    try {
      result = await fetchAudit(id)
    } catch (e) {
      failed.push(`${id} ${e.name || e.message}`)
      const kept = previousByUrl.get(docsUrl)
      if (kept) rows.push(kept)
      continue
    }
    await sleep(120)
    if (result.status === 404) {
      missing.push(id)
      continue
    }
    if (!result.partners) {
      failed.push(`${id} HTTP ${result.status}`)
      const kept = previousByUrl.get(docsUrl)
      if (kept) rows.push(kept)
      continue
    }
    if (result.partners.length === 0) {
      missing.push(id)
      continue
    }
    const gen = result.partners.find((p) => p.slug === "agent-trust-hub")
    const socket = result.partners.find((p) => p.slug === "socket")
    const snyk = result.partners.find((p) => p.slug === "snyk")
    const snykMapped = snykLabel(snyk)
    rows.push({
      id,
      name: field(block, "name") || id,
      slug: field(block, "slug") || id,
      source: field(block, "source") || "",
      gen: genLabel(gen),
      socket: statusLabel(socket),
      snyk: snykMapped.snyk,
      snykRisk: snykMapped.snykRisk,
      url: docsUrl,
      partners: result.partners,
    })
  }

  rows.sort((a, b) => a.name.localeCompare(b.name))
  console.log(`Audited rows: ${rows.length}; no audit yet: ${missing.length}; fetch failures: ${failed.length}`)
  if (failed.length) console.log(`Failed: ${failed.join(", ")}`)
  if (failed.length > 10) {
    console.error("Too many audit fetch failures. Aborting write.")
    process.exit(1)
  }
  if (rows.length === 0) {
    console.error("Refresh produced no audit rows. Aborting write.")
    process.exit(1)
  }
  if (previous.length >= 50 && rows.length < Math.floor(previous.length * 0.85)) {
    console.error(`Audit row count fell from ${previous.length} to ${rows.length}. Aborting write.`)
    process.exit(1)
  }

  const out = render(rows)
  if (DRY) {
    console.log("(dry run, not writing)")
    const find = rows.find((r) => r.id === "vercel-labs/skills/find-skills")
    const postgres = rows.find((r) => r.id === "supabase/agent-skills/supabase-postgres-best-practices")
    const supabase = rows.find((r) => r.id === "supabase/agent-skills/supabase")
    console.log(JSON.stringify({ find, postgres, supabase }, null, 2))
    return
  }
  writeFileSync(OUT, out)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
