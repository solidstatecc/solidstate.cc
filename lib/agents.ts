// Solid State: Agent directory data.
//
// One record per agent runtime that runs skills. Same honesty rules as
// lib/skills.ts:
//   - No usage numbers we haven't measured. No "10M developers" marketing.
//   - Install paths stated only where verified against upstream docs.
//     Where unverified, we point at the spec and the upstream docs instead.
//   - Every record links to its real home.
//
// `catalogPlatform` ties a runtime to the /skills?platform= filter.
// Every runtime has its own slug; skills tagged "generic" (any spec-compliant
// runtime) match every platform filter.

import { Platform } from "./types"

export type AgentSurface = "terminal" | "ide" | "extension" | "desktop" | "cloud"

export interface AgentRuntime {
  id: string
  slug: string
  name: string
  vendor: string
  surfaces: AgentSurface[]
  /** One paragraph. What it is, no hype. */
  description: string
  /** How skills get onto this runtime. Verified where specific. */
  skillInstall: string
  /** Project-level or user-level skills directory, if verified. */
  skillsDir?: string
  /** Which /skills?platform= filter applies. */
  catalogPlatform: Platform
  /** Implements / consumes the Agent Skills spec (agentskills.io). */
  specCompliant: boolean
  siteUrl?: string
  repoUrl?: string
  docsUrl?: string
  /** First-party Solid State marketplace/source for this runtime, if shipped + verified. */
  ssMarketplace?: {
    /** The marketplace source to add (git URL or path). */
    source: string
    /** How to add it on this runtime, one line. */
    how: string
    /** Honest scope note, what installs, and when it was verified. */
    note: string
  }
  /** Open source? Informational only. */
  openSource: boolean
}

export const agents: AgentRuntime[] = [
  {
    id: "claude-code",
    slug: "claude-code",
    name: "Claude Code",
    vendor: "Anthropic",
    surfaces: ["terminal", "ide"],
    description:
      "Anthropic's agentic coding tool. Runs in the terminal with full project context, executes commands, edits across files. Skills are a first-class primitive: folders with a SKILL.md that Claude loads when the task matches.",
    skillInstall:
      "Drop a skill folder into ~/.claude/skills/ (personal) or .claude/skills/ (project). Plugins bundle skills with MCP connectors and install from marketplaces, including the Claude directory (`/plugin directory` in Claude Code, or Customize > Plugins on claude.ai).",
    skillsDir: "~/.claude/skills/ · .claude/skills/",
    catalogPlatform: "claude",
    specCompliant: true,
    siteUrl: "https://claude.com/claude-code",
    docsUrl: "https://docs.claude.com/en/docs/claude-code",
    openSource: false,
  },
  {
    id: "grok",
    slug: "grok",
    name: "Grok",
    vendor: "xAI",
    surfaces: ["desktop", "terminal"],
    description:
      "xAI's Grok. The consumer app (web, iOS, Android) runs Skills you build or upload at grok.com/skills. Grok Build, the coding CLI, is fully Claude Code-compatible with zero config: it reads Claude Code skills, plugins, marketplaces, MCPs, and CLAUDE.md alongside its own .grok/ directories.",
    skillInstall:
      "App (web/iOS/Android): download a skill's .skill from Solid State, then grok.com/skills -> New Skill -> Upload skill file. Skills is a paid feature (SuperGrok / X Premium+). Build (CLI): zero config if you use Claude Code -- Grok reads ~/.claude/skills/ and Claude marketplaces (~/.claude/plugins/known_marketplaces.json); or drop a folder into ~/.grok/skills/. Verify CLI discovery with `grok inspect`.",
    skillsDir: "Grok app: grok.com/skills - CLI: ~/.grok/skills/ - ~/.claude/skills/",
    catalogPlatform: "grok",
    specCompliant: true,
    siteUrl: "https://grok.com",
    docsUrl: "https://docs.x.ai/build/features/skills-plugins-marketplaces",
    ssMarketplace: {
      source: "github.com/solidstatecc/solid-state",
      how: "Grok Build TUI: /plugins -> Marketplace -> add source",
      note: "Installs the Solid State plugin -- 5 voice skills (voice-check, anti-buzzword, contrast-pair, reframe, compress). Verified live in Grok Build 2026-06-14. The full indexed catalog runs via Claude-compat, no install needed.",
    },
    openSource: false,
  },
  {
    id: "hermes",
    slug: "hermes",
    name: "Hermes Agent",
    vendor: "Nous Research",
    surfaces: ["terminal", "desktop", "cloud"],
    description:
      "The self-improving agent from Nous Research. Built-in learning loop: it creates skills from experience, improves them during use, and remembers across sessions. Runs local, Docker, SSH, or serverless (Daytona, Modal), and talks through 20+ messaging platforms.",
    skillInstall:
      "Five verified rails (Hermes skills docs, 2026-06-06). Skills Hub: `hermes skills install clawhub/<skill>`: Solid State originals publish to ClawHub, an integrated Hermes source. Well-known: `hermes skills install well-known:https://solidstate.cc/.well-known/skills/<name>` serves our first-party catalog directly. Direct URL: `hermes skills install https://solidstate.cc/.well-known/skills/<name>/SKILL.md`. GitHub tap: `hermes skills tap add solidstatecc/skills`. Or drop a folder into ~/.hermes/skills/, one folder, one SKILL.md. Hub installs run Hermes' security scan; community-source warnings are normal.",
    skillsDir: "~/.hermes/skills/ · skills.external_dirs in config.yaml",
    catalogPlatform: "hermes",
    specCompliant: true,
    siteUrl: "https://hermes-agent.nousresearch.com",
    repoUrl: "https://github.com/NousResearch/hermes-agent",
    docsUrl: "https://hermes-agent.nousresearch.com/docs",
    openSource: true,
  },
  {
    id: "openclaw",
    slug: "openclaw",
    name: "OpenClaw",
    vendor: "OpenClaw (open source)",
    surfaces: ["terminal", "desktop"],
    description:
      "Open-source, cross-platform personal AI assistant. macOS, Linux, Windows. Extensible through skills and tools, with ClawHub as its public skill registry.",
    skillInstall:
      "Install from ClawHub with `openclaw skills install @owner/<slug>`, or place a skill folder in the workspace `skills/` directory. `openclaw skills install @owner/<slug> --global` installs to ~/.openclaw/skills. OpenClaw also loads `<workspace>/.agents/skills` and ~/.agents/skills. Solid State publishes its originals to ClawHub under the solidstate owner.",
    skillsDir: "skills/ · .agents/skills/ · ~/.openclaw/skills/",
    catalogPlatform: "openclaw",
    specCompliant: true,
    siteUrl: "https://clawhub.ai",
    docsUrl: "https://docs.openclaw.ai/tools/skills",
    openSource: true,
  },
  {
    id: "nemoclaw",
    slug: "nemoclaw",
    name: "NemoClaw",
    vendor: "NVIDIA",
    surfaces: ["terminal", "cloud"],
    description:
      "NVIDIA's sandboxed agent runtime. Runs agents in isolated environments with controlled tool access. Solid State's own agent runs on it.",
    skillInstall:
      "Skills load from the runtime's skills directory inside the sandbox. Follow the Agent Skills spec layout: one folder, one SKILL.md at its root.",
    catalogPlatform: "nemoclaw",
    specCompliant: true,
    openSource: false,
  },
  {
    id: "antigravity",
    slug: "antigravity",
    name: "Antigravity",
    vendor: "Google",
    surfaces: ["ide", "cloud"],
    description:
      "Google's Gemini-powered agent development platform. Spawns parallel agents that browse, type, and verify their own work through artifacts.",
    skillInstall:
      "Drop a skill folder into <workspace>/.agents/skills/. Global skills load from ~/.gemini/config/skills/ and ~/.agents/skills/. Antigravity still reads the older .agent/skills path for compatibility.",
    skillsDir: ".agents/skills/ · ~/.agents/skills/ · ~/.gemini/config/skills/",
    catalogPlatform: "antigravity",
    specCompliant: true,
    siteUrl: "https://antigravity.google",
    docsUrl: "https://antigravity.google/docs/skills",
    openSource: false,
  },
  {
    id: "codex",
    slug: "codex",
    name: "Codex",
    vendor: "OpenAI",
    surfaces: ["terminal", "ide"],
    description:
      "OpenAI's open-source coding CLI. Runs locally with sandboxed file and shell access, with bindings for VS Code, Cursor, and Windsurf.",
    skillInstall:
      "Codex scans .agents/skills from the current directory up to the repository root, and ~/.agents/skills for user skills. Same spec, same layout: folder plus SKILL.md.",
    skillsDir: ".agents/skills/ · ~/.agents/skills/",
    catalogPlatform: "codex",
    specCompliant: true,
    repoUrl: "https://github.com/openai/codex",
    docsUrl: "https://learn.chatgpt.com/docs/build-skills",
    openSource: true,
  },
  {
    id: "cursor",
    slug: "cursor",
    name: "Cursor",
    vendor: "Cursor (Anysphere)",
    surfaces: ["ide"],
    description:
      "AI-native code editor. Multi-file agent edits, tab autocomplete, background agents, codebase indexing.",
    skillInstall:
      "Cursor loads project skills from .agents/skills/ and .cursor/skills/, and user skills from ~/.agents/skills/ and ~/.cursor/skills/. For compatibility it also reads .claude/skills/ and .codex/skills/.",
    skillsDir: ".agents/skills/ · .cursor/skills/ · ~/.agents/skills/ · ~/.cursor/skills/",
    catalogPlatform: "cursor",
    specCompliant: true,
    siteUrl: "https://cursor.com",
    docsUrl: "https://cursor.com/docs/context/skills",
    openSource: false,
  },
  {
    id: "opencode",
    slug: "opencode",
    name: "OpenCode",
    vendor: "Open source",
    surfaces: ["terminal", "ide", "desktop"],
    description:
      "Open-source coding agent that runs across terminal, editor, and desktop. Provider-agnostic, works with hosted models and local ones (Ollama included).",
    skillInstall:
      "Put a skill folder in .opencode/skills/ for the project, or ~/.config/opencode/skills/ for the user. OpenCode also reads .agents/skills and .claude/skills for compatibility.",
    skillsDir: ".opencode/skills/ · ~/.config/opencode/skills/",
    catalogPlatform: "opencode",
    specCompliant: true,
    repoUrl: "https://github.com/sst/opencode",
    docsUrl: "https://opencode.ai/docs/skills/",
    openSource: true,
  },
  {
    id: "cline",
    slug: "cline",
    name: "Cline",
    vendor: "Cline (open source)",
    surfaces: ["extension"],
    description:
      "Open-source coding agent for VS Code, JetBrains, and Cursor. Plan/Act workflow, checkpoints, built-in MCP support and an MCP marketplace.",
    skillInstall:
      "Project skills live in .cline/skills/ (recommended), .clinerules/skills/, or .claude/skills/. Global skills live in ~/.cline/skills/.",
    skillsDir: ".cline/skills/ · ~/.cline/skills/",
    catalogPlatform: "cline",
    specCompliant: true,
    repoUrl: "https://github.com/cline/cline",
    siteUrl: "https://cline.bot",
    docsUrl: "https://docs.cline.bot/customization/skills",
    openSource: true,
  },
  {
    id: "gemini-cli",
    slug: "gemini-cli",
    name: "Gemini CLI",
    vendor: "Google",
    surfaces: ["terminal"],
    description:
      "Google's open-source terminal agent for Gemini. Skills are on-demand folders with a SKILL.md, separate from GEMINI.md workspace context.",
    skillInstall:
      "Workspace skills live in .gemini/skills/ or the .agents/skills/ alias. User skills live in ~/.gemini/skills/ or ~/.agents/skills/. Install from a Git repo with `gemini skills install`.",
    skillsDir: ".gemini/skills/ · .agents/skills/ · ~/.gemini/skills/",
    catalogPlatform: "gemini",
    specCompliant: true,
    siteUrl: "https://geminicli.com",
    repoUrl: "https://github.com/google-gemini/gemini-cli",
    docsUrl: "https://geminicli.com/docs/cli/skills/",
    openSource: true,
  },
  {
    id: "copilot",
    slug: "copilot",
    name: "GitHub Copilot",
    vendor: "GitHub",
    surfaces: ["ide", "extension", "terminal", "cloud"],
    description:
      "GitHub's coding agent across the Copilot app, Copilot CLI, cloud agent, and agent mode in VS Code, Visual Studio, and JetBrains.",
    skillInstall:
      "Project skills live in .github/skills/, .claude/skills/, or .agents/skills/. Personal skills live in ~/.copilot/skills/ or ~/.agents/skills/. GitHub CLI can install from a repo with `gh skill`.",
    skillsDir: ".github/skills/ · .agents/skills/ · ~/.copilot/skills/",
    catalogPlatform: "copilot",
    specCompliant: true,
    siteUrl: "https://github.com/features/copilot",
    docsUrl: "https://docs.github.com/en/copilot/concepts/customizations/agent-skills",
    openSource: false,
  },
  {
    id: "goose",
    slug: "goose",
    name: "Goose",
    vendor: "AAIF",
    surfaces: ["terminal", "desktop"],
    description:
      "Open-source AI agent from the Agentic AI Foundation. Runs locally, loads skills through a built-in Skills extension, and stays compatible with Claude skill folders.",
    skillInstall:
      "Recommended paths are ~/.agents/skills/ for global skills and .agents/skills/ for the project. Goose also discovers .goose/skills/ and Claude skill directories.",
    skillsDir: ".agents/skills/ · ~/.agents/skills/",
    catalogPlatform: "goose",
    specCompliant: true,
    siteUrl: "https://goose-docs.ai",
    repoUrl: "https://github.com/aaif-goose/goose",
    docsUrl: "https://goose-docs.ai/docs/guides/context-engineering/using-skills/",
    openSource: true,
  },
  {
    id: "amp",
    slug: "amp",
    name: "Amp",
    vendor: "Amp",
    surfaces: ["terminal", "ide"],
    description:
      "Amp's coding agent. Project skills sit with the repo, personal skills stay on the machine, and workspace skills can be published for a team.",
    skillInstall:
      "Project skills save under .agents/skills/. Personal installs with `amp skill add --global` go to ~/.config/agents/skills/. Amp also reads ~/.agents/skills/, ~/.config/amp/skills/, and Claude skill directories.",
    skillsDir: ".agents/skills/ · ~/.config/agents/skills/",
    catalogPlatform: "amp",
    specCompliant: true,
    siteUrl: "https://ampcode.com",
    docsUrl: "https://ampcode.com/docs/customize/skills",
    openSource: false,
  },
  {
    id: "kiro",
    slug: "kiro",
    name: "Kiro",
    vendor: "Kiro",
    surfaces: ["ide", "terminal", "cloud"],
    description:
      "Kiro's agent across IDE, CLI, web, and mobile. Skills follow the Agent Skills standard and sit beside Kiro steering and powers.",
    skillInstall:
      "Workspace skills live in .kiro/skills/. Global skills live in ~/.kiro/skills/. Kiro CLI 3.7.1 and later also loads .agents/skills/ and ~/.agents/skills/.",
    skillsDir: ".kiro/skills/ · ~/.kiro/skills/",
    catalogPlatform: "kiro",
    specCompliant: true,
    siteUrl: "https://kiro.dev",
    docsUrl: "https://kiro.dev/docs/skills/",
    openSource: false,
  },
  {
    id: "droid",
    slug: "droid",
    name: "Droid",
    vendor: "Factory",
    surfaces: ["terminal", "desktop", "cloud"],
    description:
      "Factory's coding agent. Skills are SKILL.md workflows Droid can discover, invoke, and share across projects.",
    skillInstall:
      "Project skills live in .factory/skills/. Personal skills live in ~/.factory/skills/. Droid also reads .agents/skills and ~/.agents/skills.",
    skillsDir: ".factory/skills/ · ~/.factory/skills/",
    catalogPlatform: "droid",
    specCompliant: true,
    siteUrl: "https://factory.ai",
    docsUrl: "https://docs.factory.com/harness/skills",
    openSource: false,
  },
  {
    id: "devin",
    slug: "devin",
    name: "Devin",
    vendor: "Cognition",
    surfaces: ["cloud", "desktop"],
    description:
      "Cognition's software agent. Skills are SKILL.md procedures committed to a repo or written on the Customize page.",
    skillInstall:
      "Place skill files at .agents/skills/<skill-name>/SKILL.md. Devin also scans .devin/skills/, .github/skills/, .claude/skills/, and other compatible skill directories in connected repos.",
    skillsDir: ".agents/skills/ · .devin/skills/",
    catalogPlatform: "devin",
    specCompliant: true,
    siteUrl: "https://devin.ai",
    docsUrl: "https://docs.devin.ai/product-guides/skills",
    openSource: false,
  },
  {
    id: "openhands",
    slug: "openhands",
    name: "OpenHands",
    vendor: "OpenHands",
    surfaces: ["terminal", "cloud"],
    description:
      "Open-source coding agent with a local runtime and OpenHands Cloud. Skills follow the Agent Skills spec, with optional keyword and path triggers.",
    skillInstall:
      "Recommended paths are <project>/.agents/skills/ and ~/.agents/skills/. Legacy .openhands/skills/ and .openhands/microagents/ still load.",
    skillsDir: ".agents/skills/ · ~/.agents/skills/",
    catalogPlatform: "openhands",
    specCompliant: true,
    siteUrl: "https://openhands.dev",
    repoUrl: "https://github.com/OpenHands/OpenHands",
    docsUrl: "https://docs.openhands.dev/overview/skills",
    openSource: true,
  },
  {
    id: "junie",
    slug: "junie",
    name: "Junie",
    vendor: "JetBrains",
    surfaces: ["ide", "terminal"],
    description:
      "JetBrains' coding agent for Junie CLI, JetBrains Air, and JetBrains IDEs. Skills are folders Junie loads when the task matches.",
    skillInstall:
      "Project skills live in .junie/skills/. User skills live in ~/.junie/skills/. Junie CLI also loads .agents/skills/ in a trusted project and ~/.agents/skills/.",
    skillsDir: ".junie/skills/ · ~/.junie/skills/",
    catalogPlatform: "junie",
    specCompliant: true,
    siteUrl: "https://junie.jetbrains.com",
    docsUrl: "https://junie.jetbrains.com/docs/agent-skills.html",
    openSource: false,
  },
  {
    id: "warp",
    slug: "warp",
    name: "Warp",
    vendor: "Warp",
    surfaces: ["terminal", "desktop", "cloud"],
    description:
      "Warp's agentic development environment. Skills are reusable SKILL.md instructions for local and cloud agents.",
    skillInstall:
      "Recommended project path is .agents/skills/. Global skills use the same directory names under the home folder, such as ~/.agents/skills/ or ~/.warp/skills/.",
    skillsDir: ".agents/skills/ · ~/.agents/skills/",
    catalogPlatform: "warp",
    specCompliant: true,
    siteUrl: "https://www.warp.dev",
    repoUrl: "https://github.com/warpdotdev/warp",
    docsUrl: "https://docs.warp.dev/agents/capabilities/skills/",
    openSource: true,
  },
  {
    id: "pi",
    slug: "pi",
    name: "Pi",
    vendor: "Pi",
    surfaces: ["terminal"],
    description:
      "Pi's open-source coding agent. Skills advertise by name and description, then load full instructions when the task calls for them.",
    skillInstall:
      "Project skills live in .pi/skills/. User skills live in the agent directory, ~/.pi/agent/skills/ by default. Pi also loads .agents/skills/ and ~/.agents/skills/.",
    skillsDir: ".pi/skills/ · ~/.pi/agent/skills/",
    catalogPlatform: "pi",
    specCompliant: true,
    siteUrl: "https://pi.dev",
    repoUrl: "https://github.com/earendil-works/pi",
    docsUrl: "https://docs.pi.dev/latest/skills",
    openSource: true,
  },
]

export function getAgentBySlug(slug: string): AgentRuntime | undefined {
  return agents.find((a) => a.slug === slug)
}

/**
 * Honest ranking metric: how many catalog skills run on each runtime.
 * Skills tagged "generic" run on any spec-compliant runtime, so they
 * count toward every agent. Computed from lib/skills.ts, no usage
 * numbers we haven't measured.
 */
export function getRankedAgents(
  skills: { platforms: Platform[] }[]
): { agent: AgentRuntime; skillCount: number }[] {
  return agents
    .map((agent) => ({
      agent,
      skillCount: skills.filter(
        (s) =>
          s.platforms.includes(agent.catalogPlatform) ||
          s.platforms.includes("generic")
      ).length,
    }))
    .sort((a, b) => b.skillCount - a.skillCount)
}

export const AGENT_STATS = {
  totalAgents: agents.length,
  openSource: agents.filter((a) => a.openSource).length,
}

export const SURFACE_LABEL: Record<AgentSurface, string> = {
  terminal: "Terminal",
  ide: "IDE",
  extension: "Extension",
  desktop: "Desktop",
  cloud: "Cloud",
}
