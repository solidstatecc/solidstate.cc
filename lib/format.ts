/** True when the listing's count comes from ClawHub, not skills.sh. */
export function isClawhubSource(source?: string): boolean {
  return Boolean(source?.startsWith("clawhub:"))
}

/** True when the listing was indexed from a skills.sh page. */
export function isSkillsShListing(docsUrl?: string): boolean {
  return Boolean(docsUrl?.startsWith("https://www.skills.sh/"))
}

/** True when repoUrl points at a GitHub repository. */
export function isGithubRepoUrl(repoUrl?: string): boolean {
  return Boolean(repoUrl && /^https:\/\/github\.com\/[^/]+\/[^/#?]+/.test(repoUrl))
}

/**
 * Version label for listing pages. SemVer gets a leading v. Publisher
 * placeholders stay as written so "see upstream" never becomes "vsee upstream".
 */
export function formatSkillVersion(version: string): string {
  if (version === "see upstream" || version === "live") return version
  if (/^v/i.test(version)) return version
  return `v${version}`
}

export function skillDateMeta(skill: {
  docsUrl?: string
  firstSeenAt?: string
  createdAt: string
  provenance?: string
  kind?: string
}): { label: string; iso: string } {
  if (isSkillsShListing(skill.docsUrl) && skill.firstSeenAt) {
    return { label: "First seen", iso: skill.firstSeenAt }
  }
  if (skill.kind === "original" || skill.provenance === "first-party") {
    return { label: "Published", iso: skill.createdAt }
  }
  return { label: "Listed", iso: skill.createdAt }
}

export function starsLabel(skill: {
  source?: string
  docsUrl?: string
  repoUrl?: string
}): string {
  if (isClawhubSource(skill.source)) return "Stars"
  if (isGithubRepoUrl(skill.repoUrl)) return "Repo stars"
  return "Stars"
}

export function starsTooltip(skill: {
  source?: string
  docsUrl?: string
  repoUrl?: string
}): string {
  if (isClawhubSource(skill.source)) return "ClawHub stars"
  if (isGithubRepoUrl(skill.repoUrl)) return "GitHub repo stars"
  return "Stars"
}

/** Format an install count like skills.sh: 1700000 -> "1.7M", 24800 -> "24.8K". */
export function formatInstalls(n: number): string {
  if (n >= 1_000_000) {
    const v = n / 1_000_000
    return (v >= 10 ? Math.round(v).toString() : v.toFixed(1).replace(/\.0$/, "")) + "M"
  }
  if (n >= 1_000) {
    const v = n / 1_000
    return (v >= 100 ? Math.round(v).toString() : v.toFixed(1).replace(/\.0$/, "")) + "K"
  }
  return n.toLocaleString("en-US")
}
