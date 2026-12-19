"use client"

import { Suspense, type ReactNode } from "react"
import { useSearchParams } from "next/navigation"
import Link from "next/link"
import type { ZipSku } from "@/lib/stripe"

const mono = "var(--font-jetbrains-mono), monospace"

const THANKS: Record<
  ZipSku,
  {
    title: string
    downloadName: string
    paidBody: ReactNode
    help: ReactNode
    missingBuy: ReactNode
  }
> = {
  "ship-kit": {
    title: "Ship Kit is yours.",
    downloadName: "ship-kit-v1.0.0.zip",
    paidBody: (
      <>
        One zip. Six skills, the orchestrator, the memory spec.
        <br />
        Unzip into your tool, run <code style={{ fontFamily: mono }}>/ship-start</code>, answer two questions.
        <br />
        We also emailed you this download link. It works whenever you need it again.
      </>
    ),
    help: (
      <>
        Install help: INSTALL.md in the zip covers Claude Code, Cowork, Cursor, OpenClaw, Hermes.
        <br />
        Re-downloads and future versions: <Link href="/account" style={{ color: "var(--ink-6)" }}>your library</Link>, sign in with your checkout email.
        <br />
        Stuck? hi@solidstate.cc, include your tool and OS.
      </>
    ),
    missingBuy: (
      <>
        or buy the kit at <Link href="/ship-kit" style={{ color: "var(--fg)" }}>/ship-kit</Link>.
      </>
    ),
  },
  "fable-ready": {
    title: "fable-ready is yours.",
    downloadName: "fable-ready-v1.0.1.zip",
    paidBody: (
      <>
        One zip. The skill, the rules, the scanner.
        <br />
        Unzip into your tool, point it at your repo, approve the patches.
        <br />
        We also emailed you this download link. It works whenever you need it again.
      </>
    ),
    help: (
      <>
        Install help: INSTALL.md in the zip covers Claude Code, Cowork, Cursor, OpenClaw, Hermes.
        <br />
        Re-downloads and rules updates: <Link href="/account" style={{ color: "var(--ink-6)" }}>your library</Link>, sign in with your checkout email.
        <br />
        Stuck? hi@solidstate.cc, include your tool and OS.
      </>
    ),
    missingBuy: (
      <>
        or buy at <Link href="/fable-ready" style={{ color: "var(--fg)" }}>/fable-ready</Link>.
      </>
    ),
  },
  "ai-seo-kit": {
    title: "AI SEO Kit is yours.",
    downloadName: "ai-seo-kit-v1.0.0.zip",
    paidBody: (
      <>
        Nine skills. The eval fixtures. README and CASE-STUDY.
        <br />
        Unzip into your skills directory. Say &quot;audit my AI SEO&quot;, the orchestrator routes the rest.
        <br />
        We also emailed you this download link. It works whenever you need it again.
      </>
    ),
    help: (
      <>
        Install: copy each folder under skills/ into your agent&apos;s skills directory.
        <br />
        Claude Code: <code style={{ fontFamily: mono }}>.claude/skills/</code> or <code style={{ fontFamily: mono }}>~/.claude/skills/</code>
        <br />
        Re-downloads and updates: <Link href="/account" style={{ color: "var(--ink-6)" }}>your library</Link>, sign in with your checkout email.
        <br />
        Stuck? hi@solidstate.cc, include your tool and OS.
      </>
    ),
    missingBuy: (
      <>
        or buy at <Link href="/ai-seo-kit" style={{ color: "var(--fg)" }}>/ai-seo-kit</Link>.
      </>
    ),
  },
}

function ThanksInner({ sku }: { sku: ZipSku }) {
  const params = useSearchParams()
  const sessionId = params.get("session_id")
  const copy = THANKS[sku]

  return (
    <section style={{ maxWidth: "640px", margin: "0 auto", padding: "120px 32px" }}>
      <div
        style={{
          fontFamily: mono,
          fontSize: "12px",
          color: "var(--ink-4)",
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          marginBottom: "24px",
        }}
      >
        {sessionId ? "Paid" : "Missing session"}
      </div>

      <h1
        style={{
          fontFamily: mono,
          fontSize: "40px",
          fontWeight: 700,
          margin: 0,
          marginBottom: "16px",
          letterSpacing: "-0.02em",
        }}
      >
        {copy.title}
      </h1>

      {sessionId ? (
        <>
          <p style={{ fontSize: "15px", color: "var(--ink-7)", lineHeight: 1.6, marginBottom: "32px" }}>
            {copy.paidBody}
          </p>
          <a
            href={`/api/${sku}/download?session_id=${encodeURIComponent(sessionId)}`}
            style={{
              display: "inline-block",
              padding: "14px 24px",
              backgroundColor: "var(--fg)",
              color: "var(--bg)",
              textDecoration: "none",
              fontFamily: mono,
              fontSize: "13px",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            Download {copy.downloadName}
          </a>
          <p style={{ fontSize: "13px", color: "var(--ink-4)", lineHeight: 1.6, marginTop: "24px" }}>
            {copy.help}
          </p>
        </>
      ) : (
        <p style={{ fontSize: "15px", color: "var(--ink-7)", lineHeight: 1.6, marginBottom: "32px" }}>
          No checkout session found. Use the link from your receipt email,
          <br />
          {copy.missingBuy}
        </p>
      )}
    </section>
  )
}

export function KitThanks({ sku }: { sku: ZipSku }) {
  return (
    <div style={{ backgroundColor: "var(--bg)", minHeight: "100vh", color: "var(--fg)" }}>
      <Suspense
        fallback={
          <section style={{ maxWidth: "640px", margin: "0 auto", padding: "120px 32px" }}>
            <div style={{ color: "var(--ink-4)" }}>Loading…</div>
          </section>
        }
      >
        <ThanksInner sku={sku} />
      </Suspense>
    </div>
  )
}
