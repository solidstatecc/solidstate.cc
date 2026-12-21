import type { Metadata } from "next"
import Link from "next/link"
import { skills, getFeaturedSkills, getTopByCategory, STATS } from "@/lib/skills"
import { getRankedAgents, AGENT_STATS, SURFACE_LABEL } from "@/lib/agents"
import { priceDisplay } from "@/lib/x402"
import { formatInstalls, isClawhubSource } from "@/lib/format"
import { pageMeta } from "@/lib/pageMeta"

export const metadata: Metadata = {
  ...pageMeta({
    title: "Solid State: AI Agent Skills Marketplace",
    description:
      "A skill is packaged judgment. Browse, install, and publish skills for any agent runtime: Claude Code, Grok, Cursor, Codex, and other spec-compliant agents. No fake installs.",
    path: "/",
  }),
  title: { absolute: "Solid State: AI Agent Skills Marketplace" },
}

const BOARD_CATEGORIES = ["Engineering", "Marketing", "Productivity", "Design & UI"]

// Stats come from lib/skills.ts, bundled at build. Cap the edge TTL so a
// CDN cannot keep year-old catalog counts after a deploy.
export const revalidate = 3600

export default function HomePage() {
  const featured = getFeaturedSkills()
  const rankedAgents = getRankedAgents(skills)
  const heroAgents = rankedAgents.slice(0, 4)
  const boards = BOARD_CATEGORIES.map(c => ({ category: c, top: getTopByCategory(c, 5) }))
    .filter(b => b.top.length >= 3)

  return (
    <div style={{ backgroundColor: "var(--bg)", minHeight: "100vh" }}>

      {/* Hero */}
      <section style={{
        padding: "120px 32px 80px",
        borderBottom: "1px solid var(--border)",
        maxWidth: "1200px",
        margin: "0 auto",
      }}>
        <h1 style={{
          fontFamily: "var(--font-jetbrains-mono), monospace",
          fontSize: "clamp(48px, 10vw, 120px)",
          fontWeight: 700,
          lineHeight: 0.95,
          letterSpacing: "-0.03em",
          marginBottom: "48px",
          color: "var(--fg)",
        }}>
          Solid<br />State
        </h1>

        <p style={{
          fontFamily: "var(--font-jetbrains-mono), monospace",
          fontSize: "14px",
          color: "var(--muted)",
          letterSpacing: "0.04em",
          marginBottom: "64px",
          maxWidth: "480px",
          lineHeight: 1.7,
        }}>
          A skill is packaged judgment.<br />
          The marketplace: sourced, licensed, no fake installs.
        </p>

        {/* Stats */}
        <div className="ss-stats" style={{
          display: "flex",
          gap: "0",
          borderTop: "1px solid var(--border)",
        }}>
          {[
            { n: STATS.totalSkills, label: "skills" },
            { n: STATS.originals, label: "originals" },
            { n: STATS.listings, label: "listings" },
            { n: AGENT_STATS.totalAgents, label: "agents" },
          ].map((s, i, arr) => (
            <div key={i} className="ss-stat" style={{
              flex: 1,
              padding: "24px 0",
              borderRight: i < arr.length - 1 ? "1px solid var(--border)" : "none",
              paddingRight: i < arr.length - 1 ? "32px" : "0",
              paddingLeft: i > 0 ? "32px" : "0",
            }}>
              <div style={{
                fontFamily: "var(--font-jetbrains-mono), monospace",
                fontSize: "clamp(24px, 4vw, 48px)",
                fontWeight: 700,
                color: "var(--fg)",
                letterSpacing: "-0.02em",
              }}>
                {s.n}
              </div>
              <div style={{
                fontFamily: "var(--font-jetbrains-mono), monospace",
                fontSize: "12px",
                color: "var(--muted)",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                marginTop: "4px",
              }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Ship Kit, the system SKU */}
      <section style={{
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "40px 32px",
        borderBottom: "1px solid var(--border)",
        display: "flex",
        flexWrap: "wrap",
        alignItems: "baseline",
        justifyContent: "space-between",
        gap: "20px",
      }}>
        <div>
          <div style={{
            fontFamily: "var(--font-jetbrains-mono), monospace",
            fontSize: "12px",
            color: "var(--muted-dim)",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            marginBottom: "10px",
          }}>
            Solid State Original · System
          </div>
          <div style={{
            fontFamily: "var(--font-jetbrains-mono), monospace",
            fontSize: "18px",
            fontWeight: 700,
            color: "var(--fg)",
            letterSpacing: "-0.01em",
            marginBottom: "6px",
          }}>
            Ship Kit. A system, not a pile of skills.
          </div>
          <div style={{ fontSize: "13px", color: "var(--muted)", lineHeight: 1.6 }}>
            Six skills, one orchestrator, one shared memory. $99 once.
          </div>
        </div>
        <Link href="/ship-kit" style={{
          fontFamily: "var(--font-jetbrains-mono), monospace",
          fontSize: "12px",
          color: "var(--bg)",
          backgroundColor: "var(--fg)",
          padding: "12px 20px",
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          whiteSpace: "nowrap",
        }}>
          Get the kit →
        </Link>
      </section>

      {/* Featured */}
      <section style={{
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "64px 32px",
        borderBottom: "1px solid var(--border)",
      }}>
        <h2 style={{
          fontFamily: "var(--font-jetbrains-mono), monospace",
          fontSize: "12px",
          fontWeight: 400,
          color: "var(--muted)",
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          marginBottom: "32px",
        }}>
          Featured
        </h2>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 320px), 1fr))",
          gap: "1px",
          backgroundColor: "var(--bg)",
          border: "1px solid var(--border)",
        }}>
          {featured.map((skill) => (
            <Link key={skill.id} href={`/skills/${skill.slug}`} className="ss-home-card" style={{
              display: "flex",
              flexDirection: "column",
              padding: "32px",
              backgroundColor: "var(--bg)",
              boxShadow: "0 0 0 1px var(--border)",
              transition: "background 0.1s",
            }}>
              <div style={{
                fontFamily: "var(--font-jetbrains-mono), monospace",
                fontSize: "13px",
                fontWeight: 700,
                marginBottom: "4px",
                letterSpacing: "-0.01em",
              }}>
                {skill.name}
              </div>
              <div style={{
                fontFamily: "var(--font-jetbrains-mono), monospace",
                fontSize: "12px",
                color: "var(--ink-4)",
                letterSpacing: "0.04em",
                marginBottom: "16px",
              }}>
                by {skill.author}
              </div>
              <div style={{
                fontSize: "13px",
                color: "var(--muted)",
                lineHeight: 1.6,
                marginBottom: "24px",
                textWrap: "pretty",
              }}>
                {skill.description}
              </div>
              {/* Install command lives on the detail page, cards stay
                  uniform: name / author / description / price. Price pins
                  to the card's bottom edge so the row shares one baseline. */}
              {(() => {
                const label = priceDisplay(skill)
                return (
                  <div style={{
                    fontFamily: "var(--font-jetbrains-mono), monospace",
                    fontSize: "12px",
                    color: label === "Free" ? "var(--fg)" : label === "-" ? "var(--muted-dim)" : "var(--muted)",
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    marginTop: "auto",
                  }}>
                    {label}
                  </div>
                )
              })()}
            </Link>
          ))}
        </div>
      </section>

      {/* Agents ranked by catalog coverage */}
      <section style={{
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "64px 32px",
        borderBottom: "1px solid var(--border)",
      }}>
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          marginBottom: "32px",
        }}>
          <h2 style={{
            fontFamily: "var(--font-jetbrains-mono), monospace",
            fontSize: "12px",
            fontWeight: 400,
            color: "var(--muted)",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
          }}>
            Agents ranked by catalog coverage
          </h2>
          <Link href="/agents" style={{
            fontFamily: "var(--font-jetbrains-mono), monospace",
            fontSize: "12px",
            color: "var(--muted)",
            letterSpacing: "0.06em",
            textTransform: "uppercase",
          }}>
            All agents →
          </Link>
        </div>

        {/* Hero cards, top 4 runtimes */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 240px), 1fr))",
          gap: "1px",
          backgroundColor: "var(--bg)",
          border: "1px solid var(--border)",
          marginBottom: "48px",
        }}>
          {heroAgents.map(({ agent, skillCount }) => (
            <Link key={agent.id} href={`/agents/${agent.slug}`} className="ss-home-card" style={{
              display: "block",
              backgroundColor: "var(--bg)",
              boxShadow: "0 0 0 1px var(--border)",
              padding: "24px",
              transition: "background 0.1s",
            }}>
              <div style={{
                fontFamily: "var(--font-jetbrains-mono), monospace",
                fontSize: "12px",
                color: "var(--muted-dim)",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                marginBottom: "12px",
              }}>
                {agent.vendor}{agent.openSource ? " · OSS" : ""}
              </div>
              <div style={{
                fontFamily: "var(--font-jetbrains-mono), monospace",
                fontSize: "16px",
                fontWeight: 700,
                color: "var(--fg)",
                letterSpacing: "-0.01em",
                marginBottom: "8px",
              }}>
                {agent.name}
              </div>
              <div style={{
                fontSize: "12px",
                color: "var(--muted)",
                lineHeight: 1.6,
                marginBottom: "16px",
                display: "-webkit-box",
                WebkitLineClamp: 3,
                WebkitBoxOrient: "vertical",
                overflow: "hidden",
              }}>
                {agent.description}
              </div>
              <div style={{
                fontFamily: "var(--font-jetbrains-mono), monospace",
                fontSize: "12px",
                color: "var(--muted)",
                letterSpacing: "0.04em",
              }}>
                {skillCount} <span style={{ color: "var(--muted-dim)", fontSize: "12px" }}>skills</span>
              </div>
            </Link>
          ))}
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 420px), 1fr))",
          columnGap: "64px",
          rowGap: "0",
        }}>
          {rankedAgents.map(({ agent, skillCount }, i) => (
            <Link key={agent.id} href={`/agents/${agent.slug}`} className="ss-home-row" style={{
              display: "grid",
              gridTemplateColumns: "32px 1fr auto",
              alignItems: "baseline",
              gap: "16px",
              padding: "16px 0",
              borderBottom: "1px solid var(--border)",
              transition: "background 0.1s",
            }}>
              <span style={{
                fontFamily: "var(--font-jetbrains-mono), monospace",
                fontSize: "12px",
                color: "var(--muted-dim)",
              }}>
                {i + 1}.
              </span>
              <span>
                <span style={{
                  fontFamily: "var(--font-jetbrains-mono), monospace",
                  fontSize: "14px",
                  fontWeight: 600,
                  color: "var(--fg)",
                  marginRight: "12px",
                }}>
                  {agent.name}
                </span>
                <span style={{
                  fontFamily: "var(--font-jetbrains-mono), monospace",
                  fontSize: "12px",
                  color: "var(--ink-4)",
                  letterSpacing: "0.04em",
                }}>
                  {agent.vendor} · {agent.surfaces.map(s => SURFACE_LABEL[s]).join(" · ")}
                  {agent.openSource ? " · OSS" : ""}
                </span>
              </span>
              <span style={{
                fontFamily: "var(--font-jetbrains-mono), monospace",
                fontSize: "12px",
                color: "var(--muted)",
                whiteSpace: "nowrap",
              }}>
                {skillCount} <span style={{ color: "var(--muted-dim)", fontSize: "12px" }}>skills</span>
              </span>
            </Link>
          ))}
        </div>

        <div style={{
          fontFamily: "var(--font-jetbrains-mono), monospace",
          fontSize: "12px",
          color: "var(--muted-dim)",
          letterSpacing: "0.04em",
          marginTop: "24px",
        }}>
          {`${AGENT_STATS.totalAgents} runtimes · ${AGENT_STATS.openSource} open source · counts = catalog skills that run on each runtime. No usage numbers we haven't measured.`}
        </div>
      </section>

      {/* Category boards, top skills by measured installs */}
      <section style={{
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "64px 32px",
        borderBottom: "1px solid var(--border)",
      }}>
        <h2 style={{
          fontFamily: "var(--font-jetbrains-mono), monospace",
          fontSize: "12px",
          fontWeight: 400,
          color: "var(--muted)",
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          marginBottom: "32px",
        }}>
          Top skills by category: skills.sh installs
        </h2>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 420px), 1fr))",
          gap: "1px",
          backgroundColor: "var(--bg)",
          border: "1px solid var(--border)",
        }}>
          {boards.map(({ category, top }) => (
            <div key={category} style={{ backgroundColor: "var(--bg)", boxShadow: "0 0 0 1px var(--border)", padding: "32px" }}>
              <div style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
                marginBottom: "20px",
              }}>
                <span style={{
                  fontFamily: "var(--font-jetbrains-mono), monospace",
                  fontSize: "13px",
                  fontWeight: 700,
                  color: "var(--fg)",
                  letterSpacing: "0.02em",
                }}>
                  Top {category}
                </span>
                <Link href={`/skills?category=${encodeURIComponent(category)}`} style={{
                  fontFamily: "var(--font-jetbrains-mono), monospace",
                  fontSize: "12px",
                  color: "var(--muted-dim)",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                }}>
                  View all →
                </Link>
              </div>
              {top.map((skill, i) => (
                <Link key={skill.id} href={`/skills/${skill.slug}`} className="ss-home-row" style={{
                  display: "grid",
                  gridTemplateColumns: "24px 1fr auto",
                  alignItems: "baseline",
                  gap: "12px",
                  padding: "10px 0",
                  borderBottom: i < top.length - 1 ? "1px solid var(--bg-4)" : "none",
                  transition: "background 0.1s",
                }}>
                  <span style={{
                    fontFamily: "var(--font-jetbrains-mono), monospace",
                    fontSize: "12px",
                    color: "var(--muted-dim)",
                  }}>
                    {i + 1}.
                  </span>
                  <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    <span style={{
                      fontFamily: "var(--font-jetbrains-mono), monospace",
                      fontSize: "13px",
                      fontWeight: 600,
                      color: "var(--fg)",
                      marginRight: "10px",
                    }}>
                      {skill.name}
                    </span>
                    <span style={{
                      fontFamily: "var(--font-jetbrains-mono), monospace",
                      fontSize: "12px",
                      color: "var(--ink-4)",
                    }}>
                      {skill.author}
                    </span>
                  </span>
                  <span style={{
                    fontFamily: "var(--font-jetbrains-mono), monospace",
                    fontSize: "12px",
                    color: "var(--muted)",
                    whiteSpace: "nowrap",
                  }}>
                    {formatInstalls(skill.stats!.installs!)} <span style={{ color: "var(--muted-dim)", fontSize: "12px" }}>{isClawhubSource(skill.source) ? "ClawHub" : "installs"}</span>
                  </span>
                </Link>
              ))}
            </div>
          ))}
        </div>

        <div style={{
          fontFamily: "var(--font-jetbrains-mono), monospace",
          fontSize: "12px",
          color: "var(--muted-dim)",
          letterSpacing: "0.04em",
          marginTop: "24px",
        }}>
          {`Install counts are real. Source: skills.sh public telemetry. Skills without telemetry don't rank.`}
        </div>
      </section>

      {/* All Skills, zine index */}
      <section style={{
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "64px 32px",
      }}>
        <h2 style={{
          fontFamily: "var(--font-jetbrains-mono), monospace",
          fontSize: "12px",
          fontWeight: 400,
          color: "var(--muted)",
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          marginBottom: "32px",
        }}>
          More
        </h2>

        <ul role="list" style={{ listStyle: "none", margin: 0, padding: 0 }}>
          {skills.filter(s => !s.featured).map((skill) => (
            <li key={skill.id}>
            <Link href={`/skills/${skill.slug}`} style={{
              display: "grid",
              gridTemplateColumns: "1fr auto",
              alignItems: "baseline",
              padding: "20px 0",
              borderBottom: "1px solid var(--border)",
              gap: "24px",
            }}>
              <div>
                <span style={{
                  fontFamily: "var(--font-jetbrains-mono), monospace",
                  fontSize: "14px",
                  fontWeight: 600,
                  marginRight: "12px",
                }}>
                  {skill.name}
                </span>
                <span style={{
                  fontFamily: "var(--font-jetbrains-mono), monospace",
                  fontSize: "12px",
                  color: "var(--ink-4)",
                  marginRight: "16px",
                }}>
                  by {skill.author}
                </span>
                <span style={{
                  fontSize: "13px",
                  color: "var(--muted)",
                  textWrap: "pretty",
                }}>
                  {skill.description}
                </span>
              </div>
              {(() => {
                const label = priceDisplay(skill)
                return (
                  <div style={{
                    fontFamily: "var(--font-jetbrains-mono), monospace",
                    fontSize: "12px",
                    color: label === "Free" ? "var(--ink-7)" : label === "-" ? "var(--muted-dim)" : "var(--muted)",
                    letterSpacing: "0.06em",
                    whiteSpace: "nowrap",
                  }}>
                    {label}
                  </div>
                )
              })()}
            </Link>
            </li>
          ))}
        </ul>
      </section>

    </div>
  )
}
