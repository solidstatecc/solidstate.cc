import type { Metadata } from "next"
import Link from "next/link"
import { MODELS_META } from "@/lib/modelsMeta"
import { ModelsBrowser } from "./ModelsBrowser"
import { readFileSync } from "node:fs"
import { join } from "node:path"
import { pageMeta } from "@/lib/pageMeta"
import { JsonLd } from "@/components/JsonLd"
import { breadcrumbsJsonLd } from "@/lib/seo"

// First page of the index, read at build time so the table is in the HTML.
const full = JSON.parse(readFileSync(join(process.cwd(), "public/data/models.json"), "utf8"))
const initial = { ...full, rows: full.rows.slice(0, 100) }

export const metadata: Metadata = pageMeta({
  title: "Model Index",
  description:
    "Every AI model your agent can run: context windows, pricing, reasoning and tool support. Indexed from the open models.dev database.",
  path: "/models",
})

const mono = "var(--font-jetbrains-mono), monospace"

export default function ModelsPage() {
  return (
    <div style={{ backgroundColor: "var(--bg)", minHeight: "100vh" }}>
      <JsonLd
        data={breadcrumbsJsonLd([
          ["Home", "/"],
          ["Models"],
        ])}
      />
      {/* Header */}
      <section
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "96px 32px 48px",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <h1
          style={{
            fontFamily: mono,
            fontSize: "clamp(40px, 7vw, 72px)",
            fontWeight: 700,
            lineHeight: 0.98,
            letterSpacing: "-0.03em",
            color: "var(--fg)",
            margin: "0 0 24px",
          }}
        >
          Every model,
          <br />
          one table.
        </h1>
        <p style={{ fontSize: "15px", color: "var(--ink-4)", maxWidth: "580px", lineHeight: 1.6, margin: 0 }}>
          Skills run on models. This is the catalog:{" "}
          {MODELS_META.models.toLocaleString("en-US")} models from {MODELS_META.labs} labs,
          served across {MODELS_META.providers} providers. Context, capabilities, and the
          maker&apos;s first-party price. Rows link to{" "}
          <a href="https://models.dev" style={{ color: "var(--ink-8)" }}>
            models.dev
          </a>{" "}
          for full provider pricing. Last capture {MODELS_META.captured}.
          Labs with a skills-capable runtime carry a SKILLS link:{" "}
          <Link href="/skills?platform=grok" style={{ color: "var(--ink-8)" }}>
            Grok
          </Link>{" "}
          runs Claude Code skills unchanged.
        </p>
      </section>

      {/* Browser */}
      <section style={{ maxWidth: "1200px", margin: "0 auto", padding: "40px 32px 96px" }}>
        <ModelsBrowser initial={initial} />
      </section>
    </div>
  )
}
