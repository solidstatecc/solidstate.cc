// Match a skills.sh listing to a SKILL.md folder in a GitHub tree.
// Used by scripts/refresh-skillssh-meta.mjs.

export function isIgnoredSkillPath(path) {
  return (
    path.startsWith("tests/") ||
    path.includes("/tests/") ||
    path.includes("/testdata/") ||
    /(^|\/)\.(?!github\/)/.test(path)
  )
}

export function isAgentSkillPath(path) {
  return /(^|\/)\.(claude|cursor|agent|agents|codex|gemini|windsurf|opencode|hermes)\/skills\//.test(path)
}

export function canonicalScore(path) {
  let score = 0
  if (path.startsWith("skills/")) score += 50
  else if (path.startsWith("plugin/skills/")) score += 40
  else if (path.startsWith(".github/plugins/") && path.includes("/skills/")) score += 30
  else if (path.includes("/skills/")) score += 20
  if (path.startsWith("plugins/")) score -= 10
  if (isAgentSkillPath(path)) score -= 15
  score -= path.split("/").length
  return score
}

export function skillFolders(tree, { includeAgentDirs = false } = {}) {
  const folders = []
  for (const item of tree) {
    if (item.type !== "blob" || typeof item.path !== "string") continue
    if (item.path !== "SKILL.md" && !item.path.endsWith("/SKILL.md")) continue
    if (isIgnoredSkillPath(item.path) && !(includeAgentDirs && isAgentSkillPath(item.path))) continue
    const folder = item.path === "SKILL.md" ? "" : item.path.slice(0, -"/SKILL.md".length)
    folders.push({ folder, skillMd: item.path, base: folder.split("/").pop() || "" })
  }
  return folders
}

export function pickCanonical(matches) {
  if (matches.length === 1) return matches[0]
  if (matches.length === 0) return null
  const ranked = [...matches].sort((a, b) => canonicalScore(b.skillMd) - canonicalScore(a.skillMd))
  if (canonicalScore(ranked[0].skillMd) === canonicalScore(ranked[1].skillMd)) return null
  return ranked[0]
}

export function slugAliases(slug, repo) {
  const aliases = [slug]
  if (repo && slug.startsWith(`${repo}-`)) aliases.push(slug.slice(repo.length + 1))
  if (slug.startsWith("vercel-")) aliases.push(slug.slice("vercel-".length))
  const cut = slug.indexOf("-")
  if (cut > 0) aliases.push(slug.slice(cut + 1))
  return [...new Set(aliases.filter(Boolean))]
}

function matchFolders(folders, slug, repo, namesByPath) {
  const aliases = slugAliases(slug, repo)
  for (const alias of aliases) {
    const byBase = pickCanonical(folders.filter((f) => f.base === alias))
    if (byBase) return byBase
    if (namesByPath) {
      const byName = pickCanonical(folders.filter((f) => namesByPath.get(f.skillMd) === alias))
      if (byName) return byName
    }
  }
  return pickCanonical(
    folders.filter((f) => slug.startsWith(`${f.base}-`) || f.base.startsWith(`${slug}-`))
  )
}

function isPluginPackPath(path, slug) {
  return (
    path === `.github/plugins/${slug}` ||
    path === `skills/${slug}` ||
    path === `plugin/skills/${slug}` ||
    path === `.github/plugins/azure-skills/skills/${slug}`
  )
}

function matchPluginFolder(tree, slug) {
  const dirs = tree.filter((item) => item.type === "tree" && typeof item.path === "string")
  const hits = dirs.filter((item) => isPluginPackPath(item.path, slug) && !isIgnoredSkillPath(item.path))
  if (hits.length === 0) return null
  const ranked = [...hits].sort((a, b) => {
    const score = (path) => {
      if (path === `.github/plugins/${slug}`) return 3
      if (path === `skills/${slug}`) return 2
      return 1
    }
    return score(b.path) - score(a.path)
  })
  const folder = ranked[0].path
  const hasSkillContent = tree.some(
    (item) =>
      typeof item.path === "string" &&
      (item.path === `${folder}/SKILL.md` || item.path.startsWith(`${folder}/skills/`))
  )
  if (!hasSkillContent) return null
  const skillMd = tree.some((item) => item.path === `${folder}/SKILL.md`) ? `${folder}/SKILL.md` : null
  return { folder, skillMd, matches: 1 }
}

export function matchSkillFolder(tree, slug, repo, namesByPath = null) {
  const canonical = matchFolders(skillFolders(tree), slug, repo, namesByPath)
  if (canonical) return { folder: canonical.folder, skillMd: canonical.skillMd, matches: 1 }
  const agent = matchFolders(skillFolders(tree, { includeAgentDirs: true }), slug, repo, namesByPath)
  if (agent) return { folder: agent.folder, skillMd: agent.skillMd, matches: 1 }
  const plugin = matchPluginFolder(tree, slug)
  if (plugin) return plugin
  const exact = skillFolders(tree).filter((f) => f.base === slug).length
  return { folder: null, skillMd: null, matches: exact }
}

export function historicalSkillPaths(slug) {
  return [
    `skills/${slug}/SKILL.md`,
    `${slug}/SKILL.md`,
    `skills/engineering/${slug}/SKILL.md`,
    `skills/productivity/${slug}/SKILL.md`,
    `.claude/skills/${slug}/SKILL.md`,
    `.github/skills/${slug}/SKILL.md`,
    `plugin/skills/${slug}/SKILL.md`,
    `.github/plugins/${slug}`,
    `.github/plugins/azure-skills/skills/${slug}`,
    `skills/${slug}`,
  ]
}
