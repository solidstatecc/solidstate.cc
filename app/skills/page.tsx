import type { Metadata } from "next"
import { Suspense } from "react"
import { skills, getOriginals, CATEGORIES, PLATFORMS } from "@/lib/skills"
import { SkillsBrowser } from "./SkillsBrowser"
import { pageMeta } from "@/lib/pageMeta"
import { JsonLd } from "@/components/JsonLd"
import { breadcrumbsJsonLd, skillListJsonLd } from "@/lib/seo"

export const metadata: Metadata = pageMeta({
  title: "Browse Skills",
  description:
    "Browse and filter AI agent skills by runtime, including Claude Code, Grok, Cursor, Codex, Gemini CLI, GitHub Copilot, and other spec-compliant agents.",
  path: "/skills",
})

// Counts come from lib/skills.ts, bundled at build. Cap the edge TTL so a
// CDN cannot keep year-old catalog counts after a deploy.
export const revalidate = 3600

export default function SkillsPage() {
  const originals = getOriginals()
  return (
    <div style={{ backgroundColor: "var(--bg)", minHeight: "100vh" }}>
      <JsonLd
        data={[
          breadcrumbsJsonLd([
            ["Home", "/"],
            ["Skills"],
          ]),
          skillListJsonLd(
            "Solid State original skills",
            "/skills",
            originals
          ),
        ]}
      />
      {/* Header */}
      <div
        style={{
          borderBottom: "1px solid var(--bg)",
          padding: "40px 24px 32px",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <h1
            style={{
              fontFamily: "var(--font-jetbrains-mono), monospace",
              fontSize: "24px",
              fontWeight: 700,
              color: "var(--fg)",
              letterSpacing: "-0.02em",
              margin: "0 0 6px",
            }}
          >
            Browse Skills
          </h1>
          <p style={{ fontSize: "14px", color: "var(--fg)", margin: 0 }}>
            {skills.length} skills across {PLATFORMS.length} platforms
          </p>
        </div>
      </div>

      <Suspense
        fallback={
          <div
            style={{
              maxWidth: "1200px",
              margin: "0 auto",
              padding: "48px 24px",
              fontFamily: "var(--font-jetbrains-mono), monospace",
              fontSize: "12px",
              color: "var(--fg)",
            }}
          >
            Loading…
          </div>
        }
      >
        <SkillsBrowser
          skills={skills}
          categories={CATEGORIES}
          platforms={[...PLATFORMS]}
        />
      </Suspense>
    </div>
  )
}
