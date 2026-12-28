import { execFileSync } from "node:child_process"

const VERSION_OK = /^(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)(?:[-+][0-9A-Za-z.-]+)?$/
const DATE_OK = /^\d{4}-\d{2}-\d{2}$/

export function resolveToken() {
  if (process.env.GITHUB_TOKEN) return process.env.GITHUB_TOKEN
  if (process.env.GH_TOKEN) return process.env.GH_TOKEN
  try {
    return execFileSync("gh", ["auth", "token"], { encoding: "utf8" }).trim()
  } catch {
    return ""
  }
}

export function asCount(v) {
  if (typeof v === "string" && /^\d+$/.test(v.trim())) v = Number(v.trim())
  if (typeof v !== "number" || !Number.isInteger(v) || v < 0) return null
  return v
}

export function asDate(v) {
  return typeof v === "string" && DATE_OK.test(v) ? v : null
}

export function asVersion(v) {
  if (typeof v !== "string") return null
  const trimmed = v.trim().replace(/^v/i, "")
  return VERSION_OK.test(trimmed) ? trimmed : null
}

export function githubHeaders(token) {
  return {
    accept: "application/vnd.github+json",
    "user-agent": "solidstate.cc catalog refresh",
    "x-github-api-version": "2022-11-28",
    ...(token ? { authorization: `Bearer ${token}` } : {}),
  }
}

export function parseFrontmatter(md) {
  const m = md.match(/^---\r?\n([\s\S]*?)\r?\n---/)
  if (!m) return {}
  const block = m[1]
  const top = block.match(/^version:\s*["']?([^\s"']+)["']?\s*$/m)
  const nested = block.match(/^metadata:\s*$[\s\S]*?^\s+version:\s*["']?([^\s"']+)["']?\s*$/m)
  const name = block.match(/^name:\s*["']?([^\n"']+)["']?\s*$/m)
  return {
    version: asVersion(top?.[1] || nested?.[1] || ""),
    name: name ? name[1].trim() : null,
  }
}
