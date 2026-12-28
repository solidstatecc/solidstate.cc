// AUTO-GENERATED, security audit verdicts mirrored from skills.sh partners.
// Verdicts are theirs, not ours. We surface them with attribution.
// Skills not listed are not yet audited.
// Regenerated 2026-12-28 by scripts/refresh-audits.mjs.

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
  {
    "id": "prime-skills/runcomfy-agent-skills/ace-step",
    "name": "Ace Step",
    "slug": "agentspace-so-runcomfy-agent-skills-ace-step",
    "source": "prime-skills/runcomfy-agent-skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Med Risk",
    "snykRisk": "medium",
    "url": "https://www.skills.sh/prime-skills/runcomfy-agent-skills/ace-step",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T12:09:29.848Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-22T12:08:42.730Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-12-22T12:08:46.031802+00:00"
      }
    ]
  },
  {
    "id": "vercel-labs/agent-browser/agent-browser",
    "name": "Agent Browser",
    "slug": "vercel-labs-agent-browser-agent-browser",
    "source": "vercel-labs/agent-browser",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Med Risk",
    "snykRisk": "medium",
    "url": "https://www.skills.sh/vercel-labs/agent-browser/agent-browser",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-21T20:27:16.836Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-22T20:37:23.609Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-12-21T20:26:58.221343+00:00"
      },
      {
        "provider": "Runlayer",
        "slug": "runlayer",
        "status": "fail",
        "riskLevel": "HIGH",
        "auditedAt": "2026-03-15T08:03:25.816Z"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T08:14:59.148Z"
      }
    ]
  },
  {
    "id": "agentspace-so/skills/agentspace",
    "name": "Agentspace",
    "slug": "agentspace-so-skills-agentspace",
    "source": "agentspace-so/skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Low Risk",
    "snykRisk": "low",
    "url": "https://www.skills.sh/agentspace-so/skills/agentspace",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-09-26T10:38:54.464Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-09-26T10:39:24.707Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-09-26T10:38:22.250505+00:00"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-04-16T13:31:50.294Z"
      }
    ]
  },
  {
    "id": "prime-skills/runcomfy-agent-skills/ai-avatar-video",
    "name": "AI Avatar Video",
    "slug": "agentspace-so-runcomfy-agent-skills-ai-avatar-video",
    "source": "prime-skills/runcomfy-agent-skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "High Risk",
    "snykRisk": "high",
    "url": "https://www.skills.sh/prime-skills/runcomfy-agent-skills/ai-avatar-video",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-21T12:08:57.707Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-22T12:08:43.329Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "fail",
        "riskLevel": "HIGH",
        "auditedAt": "2026-12-21T12:04:27.104130+00:00"
      }
    ]
  },
  {
    "id": "prime-skills/runcomfy-agent-skills/ai-image-generation",
    "name": "AI Image Generation",
    "slug": "agentspace-so-runcomfy-agent-skills-ai-image-generation",
    "source": "prime-skills/runcomfy-agent-skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Med Risk",
    "snykRisk": "medium",
    "url": "https://www.skills.sh/prime-skills/runcomfy-agent-skills/ai-image-generation",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T12:09:12.000Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-21T12:00:51.720Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-12-22T12:08:49.382272+00:00"
      }
    ]
  },
  {
    "id": "prime-skills/runcomfy-agent-skills/ai-music",
    "name": "AI Music",
    "slug": "agentspace-so-runcomfy-agent-skills-ai-music",
    "source": "prime-skills/runcomfy-agent-skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Low Risk",
    "snykRisk": "low",
    "url": "https://www.skills.sh/prime-skills/runcomfy-agent-skills/ai-music",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T12:09:08.940Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-22T12:02:12.677Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-07-13T04:10:39.335621+00:00"
      }
    ]
  },
  {
    "id": "coreyhaines31/marketingskills/ai-seo",
    "name": "AI SEO",
    "slug": "coreyhaines31-marketingskills-ai-seo",
    "source": "coreyhaines31/marketingskills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Med Risk",
    "snykRisk": "medium",
    "url": "https://www.skills.sh/coreyhaines31/marketingskills/ai-seo",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T11:17:57.748Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-21T11:16:17.970Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-12-22T11:17:13.724341+00:00"
      },
      {
        "provider": "Runlayer",
        "slug": "runlayer",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-03-05T21:33:46.438Z"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-15T23:22:09.775Z"
      }
    ]
  },
  {
    "id": "prime-skills/runcomfy-agent-skills/ai-video-generation",
    "name": "AI Video Generation",
    "slug": "agentspace-so-runcomfy-agent-skills-ai-video-generation",
    "source": "prime-skills/runcomfy-agent-skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Low Risk",
    "snykRisk": "low",
    "url": "https://www.skills.sh/prime-skills/runcomfy-agent-skills/ai-video-generation",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T12:09:12.386Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-21T12:00:49.862Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-12-22T12:08:41.591306+00:00"
      }
    ]
  },
  {
    "id": "microsoft/azure-skills/airunway-aks-setup",
    "name": "Airunway AKS Setup",
    "slug": "microsoft-azure-skills-airunway-aks-setup",
    "source": "microsoft/azure-skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Med Risk",
    "snykRisk": "medium",
    "url": "https://www.skills.sh/microsoft/azure-skills/airunway-aks-setup",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-25T20:44:03.647Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-25T20:41:58.492Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-12-25T20:43:29.460313+00:00"
      }
    ]
  },
  {
    "id": "microsoft/azure-skills/appinsights-instrumentation",
    "name": "Appinsights Instrumentation",
    "slug": "microsoft-azure-skills-appinsights-instrumentation",
    "source": "microsoft/azure-skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Med Risk",
    "snykRisk": "medium",
    "url": "https://www.skills.sh/microsoft/azure-skills/appinsights-instrumentation",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-25T20:44:06.167Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-22T10:01:26.942Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-12-25T20:43:29.801752+00:00"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-15T22:00:20.229Z"
      }
    ]
  },
  {
    "id": "mattpocock/skills/ask-matt",
    "name": "Ask Matt",
    "slug": "mattpocock-skills-ask-matt",
    "source": "mattpocock/skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Med Risk",
    "snykRisk": "medium",
    "url": "https://www.skills.sh/mattpocock/skills/ask-matt",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T11:02:38.568Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-11T20:38:55.367Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-12-22T11:02:28.633803+00:00"
      }
    ]
  },
  {
    "id": "pbakaus/impeccable/audit",
    "name": "Audit",
    "slug": "pbakaus-impeccable-audit",
    "source": "pbakaus/impeccable",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Low Risk",
    "snykRisk": "low",
    "url": "https://www.skills.sh/pbakaus/impeccable/audit",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-04-10T23:45:48.045Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-04-10T23:46:43.660Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-04-10T23:45:38.673120+00:00"
      },
      {
        "provider": "Runlayer",
        "slug": "runlayer",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-03-05T22:54:13.517Z"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-15T23:54:07.711Z"
      }
    ]
  },
  {
    "id": "microsoft/azure-skills/azure-ai",
    "name": "Azure AI",
    "slug": "microsoft-azure-skills-azure-ai",
    "source": "microsoft/azure-skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Med Risk",
    "snykRisk": "medium",
    "url": "https://www.skills.sh/microsoft/azure-skills/azure-ai",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-25T20:44:12.362Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-22T10:01:28.713Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-12-25T20:43:32.197522+00:00"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-15T22:00:11.303Z"
      }
    ]
  },
  {
    "id": "microsoft/azure-skills/azure-aigateway",
    "name": "Azure Aigateway",
    "slug": "microsoft-azure-skills-azure-aigateway",
    "source": "microsoft/azure-skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "High Risk",
    "snykRisk": "high",
    "url": "https://www.skills.sh/microsoft/azure-skills/azure-aigateway",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-25T20:43:52.997Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-25T20:41:58.750Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "fail",
        "riskLevel": "HIGH",
        "auditedAt": "2026-12-25T20:43:30.107496+00:00"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-15T22:00:33.503Z"
      }
    ]
  },
  {
    "id": "microsoft/azure-skills/azure-cloud-migrate",
    "name": "Azure Cloud Migrate",
    "slug": "microsoft-azure-skills-azure-cloud-migrate",
    "source": "microsoft/azure-skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Med Risk",
    "snykRisk": "medium",
    "url": "https://www.skills.sh/microsoft/azure-skills/azure-cloud-migrate",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-25T20:44:12.127Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-22T10:01:27.154Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-12-25T20:43:31.442323+00:00"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-15T22:00:56.974Z"
      }
    ]
  },
  {
    "id": "microsoft/azure-skills/azure-compliance",
    "name": "Azure Compliance",
    "slug": "microsoft-azure-skills-azure-compliance",
    "source": "microsoft/azure-skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "High Risk",
    "snykRisk": "high",
    "url": "https://www.skills.sh/microsoft/azure-skills/azure-compliance",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-25T20:44:12.472Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-25T20:42:00.568Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "fail",
        "riskLevel": "HIGH",
        "auditedAt": "2026-12-25T20:43:31.255667+00:00"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-15T22:00:30.648Z"
      }
    ]
  },
  {
    "id": "microsoft/azure-skills/azure-compute",
    "name": "Azure Compute",
    "slug": "microsoft-azure-skills-azure-compute",
    "source": "microsoft/azure-skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Critical Risk",
    "snykRisk": "critical",
    "url": "https://www.skills.sh/microsoft/azure-skills/azure-compute",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-25T20:44:05.167Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-22T10:01:26.959Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "fail",
        "riskLevel": "CRITICAL",
        "auditedAt": "2026-12-27T20:43:16.750736+00:00"
      },
      {
        "provider": "Runlayer",
        "slug": "runlayer",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-03-06T21:36:41.542Z"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-15T22:00:21.396Z"
      }
    ]
  },
  {
    "id": "microsoft/azure-skills/azure-cost",
    "name": "Azure Cost",
    "slug": "microsoft-azure-skills-azure-cost",
    "source": "microsoft/azure-skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Low Risk",
    "snykRisk": "low",
    "url": "https://www.skills.sh/microsoft/azure-skills/azure-cost",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-09-14T15:38:48.003Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-09-14T15:40:08.467Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-09-14T15:38:08.205742+00:00"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T14:35:40.480Z"
      }
    ]
  },
  {
    "id": "microsoft/azure-skills/azure-cost-optimization",
    "name": "Azure Cost Optimization",
    "slug": "microsoft-azure-skills-azure-cost-optimization",
    "source": "microsoft/azure-skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Low Risk",
    "snykRisk": "low",
    "url": "https://www.skills.sh/microsoft/azure-skills/azure-cost-optimization",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-03-30T21:50:16.551Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-03-30T21:50:35.541Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-03-30T21:50:07.783674+00:00"
      }
    ]
  },
  {
    "id": "microsoft/azure-skills/azure-deploy",
    "name": "Azure Deploy",
    "slug": "microsoft-azure-skills-azure-deploy",
    "source": "microsoft/azure-skills",
    "gen": "Safe",
    "socket": "Warn",
    "snyk": "Critical Risk",
    "snykRisk": "critical",
    "url": "https://www.skills.sh/microsoft/azure-skills/azure-deploy",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-25T20:43:59.254Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "warn",
        "auditedAt": "2026-12-21T10:01:01.854Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "fail",
        "riskLevel": "CRITICAL",
        "auditedAt": "2026-12-25T20:43:32.133897+00:00"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-15T22:03:26.886Z"
      }
    ]
  },
  {
    "id": "microsoft/azure-skills/azure-diagnostics",
    "name": "Azure Diagnostics",
    "slug": "microsoft-azure-skills-azure-diagnostics",
    "source": "microsoft/azure-skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "High Risk",
    "snykRisk": "high",
    "url": "https://www.skills.sh/microsoft/azure-skills/azure-diagnostics",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-25T20:44:41.041Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-21T10:01:01.986Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "fail",
        "riskLevel": "HIGH",
        "auditedAt": "2026-12-25T20:43:32.610663+00:00"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-04-15T22:03:08.311Z"
      }
    ]
  },
  {
    "id": "microsoft/azure-skills/azure-enterprise-infra-planner",
    "name": "Azure Enterprise Infra Planner",
    "slug": "microsoft-azure-skills-azure-enterprise-infra-planner",
    "source": "microsoft/azure-skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "High Risk",
    "snykRisk": "high",
    "url": "https://www.skills.sh/microsoft/azure-skills/azure-enterprise-infra-planner",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-25T20:44:13.056Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-21T10:01:03.919Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "fail",
        "riskLevel": "HIGH",
        "auditedAt": "2026-12-25T20:43:33.072168+00:00"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T17:09:24.324Z"
      }
    ]
  },
  {
    "id": "microsoft/azure-skills/azure-hosted-copilot-sdk",
    "name": "Azure Hosted Copilot SDK",
    "slug": "microsoft-azure-skills-azure-hosted-copilot-sdk",
    "source": "microsoft/azure-skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Med Risk",
    "snykRisk": "medium",
    "url": "https://www.skills.sh/microsoft/azure-skills/azure-hosted-copilot-sdk",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-05-08T22:09:30.471Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-05-08T22:10:01.106Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-05-08T22:09:09.762479+00:00"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-15T22:03:13.554Z"
      }
    ]
  },
  {
    "id": "microsoft/azure-skills/azure-kubernetes",
    "name": "Azure Kubernetes",
    "slug": "microsoft-azure-skills-azure-kubernetes",
    "source": "microsoft/azure-skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "High Risk",
    "snykRisk": "high",
    "url": "https://www.skills.sh/microsoft/azure-skills/azure-kubernetes",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-25T20:44:27.715Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-22T10:01:26.959Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "fail",
        "riskLevel": "HIGH",
        "auditedAt": "2026-12-25T20:43:33.694705+00:00"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T15:09:37.557Z"
      }
    ]
  },
  {
    "id": "microsoft/azure-skills/azure-kusto",
    "name": "Azure Kusto",
    "slug": "microsoft-azure-skills-azure-kusto",
    "source": "microsoft/azure-skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Med Risk",
    "snykRisk": "medium",
    "url": "https://www.skills.sh/microsoft/azure-skills/azure-kusto",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-25T20:43:43.296Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-22T10:01:26.987Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-12-25T20:43:32.567044+00:00"
      },
      {
        "provider": "Runlayer",
        "slug": "runlayer",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-03-11T21:39:28.332Z"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-15T22:02:33.686Z"
      }
    ]
  },
  {
    "id": "microsoft/azure-skills/azure-messaging",
    "name": "Azure Messaging",
    "slug": "microsoft-azure-skills-azure-messaging",
    "source": "microsoft/azure-skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Med Risk",
    "snykRisk": "medium",
    "url": "https://www.skills.sh/microsoft/azure-skills/azure-messaging",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-25T20:43:59.003Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-21T10:01:02.022Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-12-25T20:43:32.916428+00:00"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-15T22:02:39.885Z"
      }
    ]
  },
  {
    "id": "microsoft/azure-skills/azure-observability",
    "name": "Azure Observability",
    "slug": "microsoft-azure-skills-azure-observability",
    "source": "microsoft/azure-skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Low Risk",
    "snykRisk": "low",
    "url": "https://www.skills.sh/microsoft/azure-skills/azure-observability",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-03-04T21:36:23.269Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-03-18T16:47:56.085Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-03-04T21:36:08.686421+00:00"
      }
    ]
  },
  {
    "id": "microsoft/azure-skills/azure-prepare",
    "name": "Azure Prepare",
    "slug": "microsoft-azure-skills-azure-prepare",
    "source": "microsoft/azure-skills",
    "gen": "Safe",
    "socket": "Warn",
    "snyk": "High Risk",
    "snykRisk": "high",
    "url": "https://www.skills.sh/microsoft/azure-skills/azure-prepare",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-25T20:44:36.627Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "warn",
        "auditedAt": "2026-12-27T20:42:53.661Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "fail",
        "riskLevel": "HIGH",
        "auditedAt": "2026-12-25T20:43:34.396717+00:00"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-15T22:03:39.044Z"
      }
    ]
  },
  {
    "id": "microsoft/azure-skills/azure-quotas",
    "name": "Azure Quotas",
    "slug": "microsoft-azure-skills-azure-quotas",
    "source": "microsoft/azure-skills",
    "gen": "Safe",
    "socket": "Warn",
    "snyk": "Med Risk",
    "snykRisk": "medium",
    "url": "https://www.skills.sh/microsoft/azure-skills/azure-quotas",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-25T20:44:05.401Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "warn",
        "auditedAt": "2026-12-22T10:01:27.033Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-12-25T20:43:33.675198+00:00"
      },
      {
        "provider": "Runlayer",
        "slug": "runlayer",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-03-13T15:26:08.887Z"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T15:36:39.965Z"
      }
    ]
  },
  {
    "id": "microsoft/azure-skills/azure-rbac",
    "name": "Azure RBAC",
    "slug": "microsoft-azure-skills-azure-rbac",
    "source": "microsoft/azure-skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Med Risk",
    "snykRisk": "medium",
    "url": "https://www.skills.sh/microsoft/azure-skills/azure-rbac",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-04-22T22:04:50.431Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-04-22T22:06:01.114Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-04-22T22:04:30.638254+00:00"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-15T22:02:38.601Z"
      }
    ]
  },
  {
    "id": "microsoft/azure-skills/azure-resource-lookup",
    "name": "Azure Resource Lookup",
    "slug": "microsoft-azure-skills-azure-resource-lookup",
    "source": "microsoft/azure-skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Low Risk",
    "snykRisk": "low",
    "url": "https://www.skills.sh/microsoft/azure-skills/azure-resource-lookup",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-25T20:44:25.093Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-22T10:01:26.814Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-12-25T20:43:34.025999+00:00"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-15T22:02:49.260Z"
      }
    ]
  },
  {
    "id": "microsoft/azure-skills/azure-resource-visualizer",
    "name": "Azure Resource Visualizer",
    "slug": "microsoft-azure-skills-azure-resource-visualizer",
    "source": "microsoft/azure-skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "High Risk",
    "snykRisk": "high",
    "url": "https://www.skills.sh/microsoft/azure-skills/azure-resource-visualizer",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-25T20:44:35.697Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-22T10:01:26.953Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "fail",
        "riskLevel": "HIGH",
        "auditedAt": "2026-12-27T20:43:10.286406+00:00"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-15T22:02:51.689Z"
      }
    ]
  },
  {
    "id": "microsoft/azure-skills/azure-storage",
    "name": "Azure Storage",
    "slug": "microsoft-azure-skills-azure-storage",
    "source": "microsoft/azure-skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "High Risk",
    "snykRisk": "high",
    "url": "https://www.skills.sh/microsoft/azure-skills/azure-storage",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-25T20:43:54.056Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-22T10:01:26.883Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "fail",
        "riskLevel": "HIGH",
        "auditedAt": "2026-12-25T20:43:34.415243+00:00"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-15T22:02:47.142Z"
      }
    ]
  },
  {
    "id": "microsoft/azure-skills/azure-upgrade",
    "name": "Azure Upgrade",
    "slug": "microsoft-azure-skills-azure-upgrade",
    "source": "microsoft/azure-skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Critical Risk",
    "snykRisk": "critical",
    "url": "https://www.skills.sh/microsoft/azure-skills/azure-upgrade",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-25T20:44:15.034Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-21T10:01:02.347Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "fail",
        "riskLevel": "CRITICAL",
        "auditedAt": "2026-12-27T20:43:10.788763+00:00"
      },
      {
        "provider": "Runlayer",
        "slug": "runlayer",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-03-13T20:52:16.885Z"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-15T21:08:29.667Z"
      }
    ]
  },
  {
    "id": "microsoft/azure-skills/azure-validate",
    "name": "Azure Validate",
    "slug": "microsoft-azure-skills-azure-validate",
    "source": "microsoft/azure-skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Med Risk",
    "snykRisk": "medium",
    "url": "https://www.skills.sh/microsoft/azure-skills/azure-validate",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-25T20:44:05.646Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-21T10:01:02.139Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-12-27T20:43:10.370504+00:00"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-15T22:03:04.005Z"
      }
    ]
  },
  {
    "id": "pbakaus/impeccable/bolder",
    "name": "Bolder",
    "slug": "pbakaus-impeccable-bolder",
    "source": "pbakaus/impeccable",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Low Risk",
    "snykRisk": "low",
    "url": "https://www.skills.sh/pbakaus/impeccable/bolder",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-04-10T23:35:19.569Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-04-10T23:36:14.687Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-04-10T23:35:17.830687+00:00"
      },
      {
        "provider": "Runlayer",
        "slug": "runlayer",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-03-04T22:50:37.186Z"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-15T23:44:46.054Z"
      }
    ]
  },
  {
    "id": "obra/superpowers/brainstorming",
    "name": "Brainstorming",
    "slug": "obra-superpowers-brainstorming",
    "source": "obra/superpowers",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Critical Risk",
    "snykRisk": "critical",
    "url": "https://www.skills.sh/obra/superpowers/brainstorming",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T11:16:07.010Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-21T11:02:17.803Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "fail",
        "riskLevel": "CRITICAL",
        "auditedAt": "2026-12-21T11:02:55.169657+00:00"
      },
      {
        "provider": "Runlayer",
        "slug": "runlayer",
        "status": "fail",
        "riskLevel": "HIGH",
        "auditedAt": "2026-03-13T08:04:48.248Z"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T08:33:09.406Z"
      }
    ]
  },
  {
    "id": "browser-use/browser-use/browser-use",
    "name": "Browser Use",
    "slug": "browser-use-browser-use-browser-use",
    "source": "browser-use/browser-use",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Critical Risk",
    "snykRisk": "critical",
    "url": "https://www.skills.sh/browser-use/browser-use/browser-use",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T03:39:34.992Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-10T14:48:35.154Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "fail",
        "riskLevel": "CRITICAL",
        "auditedAt": "2026-12-22T03:39:08.320484+00:00"
      },
      {
        "provider": "Runlayer",
        "slug": "runlayer",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-02-25T17:22:58.695Z"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-04-16T00:52:09.325Z"
      }
    ]
  },
  {
    "id": "anthropics/skills/canvas-design",
    "name": "Canvas Design",
    "slug": "anthropics-skills-canvas-design",
    "source": "anthropics/skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Low Risk",
    "snykRisk": "low",
    "url": "https://www.skills.sh/anthropics/skills/canvas-design",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T12:29:11.510Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-22T12:01:28.944Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-12-22T12:26:26.516630+00:00"
      },
      {
        "provider": "Runlayer",
        "slug": "runlayer",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-02-26T16:22:53.402Z"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T11:40:14.311Z"
      }
    ]
  },
  {
    "id": "juliusbrussee/caveman/cavecrew",
    "name": "Cavecrew",
    "slug": "juliusbrussee-caveman-cavecrew",
    "source": "juliusbrussee/caveman",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Med Risk",
    "snykRisk": "medium",
    "url": "https://www.skills.sh/juliusbrussee/caveman/cavecrew",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T12:05:57.176Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-21T11:06:59.715Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-12-22T12:05:08.223219+00:00"
      }
    ]
  },
  {
    "id": "juliusbrussee/caveman/caveman",
    "name": "Caveman",
    "slug": "juliusbrussee-caveman-caveman",
    "source": "juliusbrussee/caveman",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Low Risk",
    "snykRisk": "low",
    "url": "https://www.skills.sh/juliusbrussee/caveman/caveman",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T11:19:52.922Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-21T11:03:13.406Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-12-22T11:14:33.041355+00:00"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T14:27:56.078Z"
      }
    ]
  },
  {
    "id": "juliusbrussee/caveman/caveman-commit",
    "name": "Caveman Commit",
    "slug": "juliusbrussee-caveman-caveman-commit",
    "source": "juliusbrussee/caveman",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Low Risk",
    "snykRisk": "low",
    "url": "https://www.skills.sh/juliusbrussee/caveman/caveman-commit",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T12:09:53.218Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-09-15T02:03:07.965Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-12-22T11:14:33.487432+00:00"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-15T23:32:05.885Z"
      }
    ]
  },
  {
    "id": "juliusbrussee/caveman/caveman-compress",
    "name": "Caveman Compress",
    "slug": "juliusbrussee-caveman-caveman-compress",
    "source": "juliusbrussee/caveman",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "High Risk",
    "snykRisk": "high",
    "url": "https://www.skills.sh/juliusbrussee/caveman/caveman-compress",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T12:05:53.506Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-21T11:07:07.045Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "fail",
        "riskLevel": "HIGH",
        "auditedAt": "2026-12-22T12:05:08.474580+00:00"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T10:32:35.936Z"
      }
    ]
  },
  {
    "id": "juliusbrussee/caveman/caveman-help",
    "name": "Caveman Help",
    "slug": "juliusbrussee-caveman-caveman-help",
    "source": "juliusbrussee/caveman",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Low Risk",
    "snykRisk": "low",
    "url": "https://www.skills.sh/juliusbrussee/caveman/caveman-help",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T11:19:31.883Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-21T11:06:59.201Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-12-22T11:14:32.900666+00:00"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T16:05:46.642Z"
      }
    ]
  },
  {
    "id": "juliusbrussee/caveman/caveman-review",
    "name": "Caveman Review",
    "slug": "juliusbrussee-caveman-caveman-review",
    "source": "juliusbrussee/caveman",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Med Risk",
    "snykRisk": "medium",
    "url": "https://www.skills.sh/juliusbrussee/caveman/caveman-review",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T12:01:09.550Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-21T11:07:08.064Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-12-22T12:00:57.014000+00:00"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-15T23:32:05.845Z"
      }
    ]
  },
  {
    "id": "juliusbrussee/caveman/caveman-stats",
    "name": "Caveman Stats",
    "slug": "juliusbrussee-caveman-caveman-stats",
    "source": "juliusbrussee/caveman",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Critical Risk",
    "snykRisk": "critical",
    "url": "https://www.skills.sh/juliusbrussee/caveman/caveman-stats",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T11:19:58.896Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-21T11:06:58.638Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "fail",
        "riskLevel": "CRITICAL",
        "auditedAt": "2026-12-22T11:19:26.345048+00:00"
      }
    ]
  },
  {
    "id": "mattpocock/skills/code-review",
    "name": "Code Review",
    "slug": "mattpocock-skills-code-review",
    "source": "mattpocock/skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Med Risk",
    "snykRisk": "medium",
    "url": "https://www.skills.sh/mattpocock/skills/code-review",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T11:02:59.179Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-21T10:01:04.937Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-12-22T11:02:28.447199+00:00"
      }
    ]
  },
  {
    "id": "mattpocock/skills/codebase-design",
    "name": "Codebase Design",
    "slug": "mattpocock-skills-codebase-design",
    "source": "mattpocock/skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Low Risk",
    "snykRisk": "low",
    "url": "https://www.skills.sh/mattpocock/skills/codebase-design",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T11:02:44.602Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-21T10:01:04.938Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-12-22T11:02:04.539141+00:00"
      }
    ]
  },
  {
    "id": "prime-skills/runcomfy-agent-skills/codex-pet",
    "name": "Codex Pet",
    "slug": "agentspace-so-runcomfy-agent-skills-codex-pet",
    "source": "prime-skills/runcomfy-agent-skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Critical Risk",
    "snykRisk": "critical",
    "url": "https://www.skills.sh/prime-skills/runcomfy-agent-skills/codex-pet",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-21T12:09:52.702Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-10-29T02:38:29.364Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "fail",
        "riskLevel": "CRITICAL",
        "auditedAt": "2026-12-21T12:10:39.918863+00:00"
      }
    ]
  },
  {
    "id": "coreyhaines31/marketingskills/content-strategy",
    "name": "Content Strategy",
    "slug": "coreyhaines31-marketingskills-content-strategy",
    "source": "coreyhaines31/marketingskills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Med Risk",
    "snykRisk": "medium",
    "url": "https://www.skills.sh/coreyhaines31/marketingskills/content-strategy",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T11:18:02.782Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-21T11:16:04.816Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-12-22T11:17:08.473542+00:00"
      },
      {
        "provider": "Runlayer",
        "slug": "runlayer",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-03-14T09:23:07.651Z"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T10:23:55.496Z"
      }
    ]
  },
  {
    "id": "coreyhaines31/marketingskills/copy-editing",
    "name": "Copy Editing",
    "slug": "coreyhaines31-marketingskills-copy-editing",
    "source": "coreyhaines31/marketingskills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Med Risk",
    "snykRisk": "medium",
    "url": "https://www.skills.sh/coreyhaines31/marketingskills/copy-editing",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T11:17:32.421Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-22T11:17:09.749Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-12-22T11:17:08.530748+00:00"
      },
      {
        "provider": "Runlayer",
        "slug": "runlayer",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-03-05T09:36:33.528Z"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T11:06:32.639Z"
      }
    ]
  },
  {
    "id": "coreyhaines31/marketingskills/copywriting",
    "name": "Copywriting",
    "slug": "coreyhaines31-marketingskills-copywriting",
    "source": "coreyhaines31/marketingskills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Low Risk",
    "snykRisk": "low",
    "url": "https://www.skills.sh/coreyhaines31/marketingskills/copywriting",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T11:17:55.409Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-21T11:16:20.111Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-12-22T11:17:09.343879+00:00"
      },
      {
        "provider": "Runlayer",
        "slug": "runlayer",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-03-05T08:31:30.324Z"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T09:26:44.503Z"
      }
    ]
  },
  {
    "id": "pbakaus/impeccable/critique",
    "name": "Critique",
    "slug": "pbakaus-impeccable-critique",
    "source": "pbakaus/impeccable",
    "gen": "Safe",
    "socket": "Warn",
    "snyk": "Med Risk",
    "snykRisk": "medium",
    "url": "https://www.skills.sh/pbakaus/impeccable/critique",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-04-10T23:48:08.743Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "warn",
        "auditedAt": "2026-04-10T23:49:35.441Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-04-10T23:47:47.868309+00:00"
      },
      {
        "provider": "Runlayer",
        "slug": "runlayer",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-03-05T22:54:13.427Z"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-15T23:54:07.743Z"
      }
    ]
  },
  {
    "id": "pbakaus/impeccable/delight",
    "name": "Delight",
    "slug": "pbakaus-impeccable-delight",
    "source": "pbakaus/impeccable",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Low Risk",
    "snykRisk": "low",
    "url": "https://www.skills.sh/pbakaus/impeccable/delight",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-04-10T23:35:20.502Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-04-10T23:36:46.202Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-04-10T23:35:18.327747+00:00"
      },
      {
        "provider": "Runlayer",
        "slug": "runlayer",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-03-04T22:50:37.837Z"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-15T23:44:46.332Z"
      }
    ]
  },
  {
    "id": "leonxlnx/taste-skill/design-taste-frontend",
    "name": "Design Taste Frontend",
    "slug": "leonxlnx-taste-skill-design-taste-frontend",
    "source": "leonxlnx/taste-skill",
    "gen": "Fail",
    "socket": "Pass",
    "snyk": "Med Risk",
    "snykRisk": "medium",
    "url": "https://www.skills.sh/leonxlnx/taste-skill/design-taste-frontend",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "fail",
        "riskLevel": "CRITICAL",
        "auditedAt": "2026-11-02T21:35:24.940Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-11-02T21:35:42.065Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-11-02T21:34:37.333892+00:00"
      },
      {
        "provider": "Runlayer",
        "slug": "runlayer",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-03-01T09:05:50.617Z"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T00:13:26.252Z"
      }
    ]
  },
  {
    "id": "xixu-me/skills/develop-userscripts",
    "name": "Develop Userscripts",
    "slug": "xixu-me-skills-develop-userscripts",
    "source": "xixu-me/skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Low Risk",
    "snykRisk": "low",
    "url": "https://www.skills.sh/xixu-me/skills/develop-userscripts",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-21T14:01:34.978Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-21T14:00:49.881Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-10-03T21:36:46.761296+00:00"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T19:24:11.524Z"
      }
    ]
  },
  {
    "id": "firebase/agent-skills/developing-genkit-dart",
    "name": "Developing Genkit Dart",
    "slug": "firebase-agent-skills-developing-genkit-dart",
    "source": "firebase/agent-skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Low Risk",
    "snykRisk": "low",
    "url": "https://www.skills.sh/firebase/agent-skills/developing-genkit-dart",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-03-11T23:02:31.849Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-03-18T17:26:32.531Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-03-11T23:02:12.322057+00:00"
      },
      {
        "provider": "Runlayer",
        "slug": "runlayer",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-03-11T19:45:24.725Z"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-04-15T23:38:34.132Z"
      }
    ]
  },
  {
    "id": "firebase/agent-skills/developing-genkit-js",
    "name": "Developing Genkit JS",
    "slug": "firebase-agent-skills-developing-genkit-js",
    "source": "firebase/agent-skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Low Risk",
    "snykRisk": "low",
    "url": "https://www.skills.sh/firebase/agent-skills/developing-genkit-js",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-03-19T01:14:47.404Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-03-19T01:14:47.653Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-03-19T01:14:13.899328+00:00"
      },
      {
        "provider": "Runlayer",
        "slug": "runlayer",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-03-13T20:21:06.803Z"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-15T23:38:34.605Z"
      }
    ]
  },
  {
    "id": "mattpocock/skills/diagnosing-bugs",
    "name": "Diagnosing Bugs",
    "slug": "mattpocock-skills-diagnosing-bugs",
    "source": "mattpocock/skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "High Risk",
    "snykRisk": "high",
    "url": "https://www.skills.sh/mattpocock/skills/diagnosing-bugs",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T11:02:42.380Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-21T10:01:04.818Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "fail",
        "riskLevel": "HIGH",
        "auditedAt": "2026-12-22T11:02:04.417272+00:00"
      }
    ]
  },
  {
    "id": "obra/superpowers/dispatching-parallel-agents",
    "name": "Dispatching Parallel Agents",
    "slug": "obra-superpowers-dispatching-parallel-agents",
    "source": "obra/superpowers",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Low Risk",
    "snykRisk": "low",
    "url": "https://www.skills.sh/obra/superpowers/dispatching-parallel-agents",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T11:15:31.407Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-21T11:03:15.986Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-09-15T14:23:49.242586+00:00"
      },
      {
        "provider": "Runlayer",
        "slug": "runlayer",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-03-12T09:41:57.500Z"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T11:12:19.092Z"
      }
    ]
  },
  {
    "id": "pbakaus/impeccable/distill",
    "name": "Distill",
    "slug": "pbakaus-impeccable-distill",
    "source": "pbakaus/impeccable",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Low Risk",
    "snykRisk": "low",
    "url": "https://www.skills.sh/pbakaus/impeccable/distill",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-04-10T23:35:22.733Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-04-10T23:36:15.766Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-04-10T23:35:18.821701+00:00"
      },
      {
        "provider": "Runlayer",
        "slug": "runlayer",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-03-04T22:50:35.404Z"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-15T23:44:46.385Z"
      }
    ]
  },
  {
    "id": "anthropics/skills/docx",
    "name": "Docx",
    "slug": "anthropics-skills-docx",
    "source": "anthropics/skills",
    "gen": "Safe",
    "socket": "Warn",
    "snyk": "Critical Risk",
    "snykRisk": "critical",
    "url": "https://www.skills.sh/anthropics/skills/docx",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T13:31:27.540Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "warn",
        "auditedAt": "2026-12-21T12:00:23.068Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "fail",
        "riskLevel": "CRITICAL",
        "auditedAt": "2026-12-22T13:38:16.096152+00:00"
      },
      {
        "provider": "Runlayer",
        "slug": "runlayer",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-02-26T16:21:36.034Z"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-04-16T09:22:02.392Z"
      }
    ]
  },
  {
    "id": "mattpocock/skills/domain-modeling",
    "name": "Domain Modeling",
    "slug": "mattpocock-skills-domain-modeling",
    "source": "mattpocock/skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Low Risk",
    "snykRisk": "low",
    "url": "https://www.skills.sh/mattpocock/skills/domain-modeling",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-23T20:41:27.978Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-24T20:40:48.418Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-12-23T20:40:46.636146+00:00"
      }
    ]
  },
  {
    "id": "prime-skills/runcomfy-agent-skills/elevenlabs-music-generation",
    "name": "Elevenlabs Music Generation",
    "slug": "agentspace-so-runcomfy-agent-skills-elevenlabs-music-generation",
    "source": "prime-skills/runcomfy-agent-skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Low Risk",
    "snykRisk": "low",
    "url": "https://www.skills.sh/prime-skills/runcomfy-agent-skills/elevenlabs-music-generation",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-21T12:18:47.487Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-22T12:08:41.915Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-07-13T04:10:49.510674+00:00"
      }
    ]
  },
  {
    "id": "emilkowalski/skills/emil-design-eng",
    "name": "Emil Design Eng",
    "slug": "emilkowalski-skill-emil-design-eng",
    "source": "emilkowalski/skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Med Risk",
    "snykRisk": "medium",
    "url": "https://www.skills.sh/emilkowalski/skills/emil-design-eng",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-27T20:48:23.555Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-21T10:00:57.648Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-12-27T20:47:51.976380+00:00"
      }
    ]
  },
  {
    "id": "microsoft/azure-skills/entra-app-registration",
    "name": "Entra App Registration",
    "slug": "microsoft-azure-skills-entra-app-registration",
    "source": "microsoft/azure-skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Critical Risk",
    "snykRisk": "critical",
    "url": "https://www.skills.sh/microsoft/azure-skills/entra-app-registration",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-25T20:44:18.379Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-21T10:01:04.232Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "fail",
        "riskLevel": "CRITICAL",
        "auditedAt": "2026-12-27T20:43:10.560446+00:00"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-15T22:02:40.874Z"
      }
    ]
  },
  {
    "id": "arvindrk/extract-design-system/extract-design-system",
    "name": "Extract Design System",
    "slug": "arvindrk-extract-design-system-extract-design-system",
    "source": "arvindrk/extract-design-system",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Med Risk",
    "snykRisk": "medium",
    "url": "https://www.skills.sh/arvindrk/extract-design-system/extract-design-system",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-21T13:01:16.204Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-09-14T22:19:08.136Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-09-14T22:18:03.894232+00:00"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T03:02:32.465Z"
      }
    ]
  },
  {
    "id": "vercel-labs/skills/find-skills",
    "name": "Find Skills",
    "slug": "vercel-labs-skills-find-skills",
    "source": "vercel-labs/skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Critical Risk",
    "snykRisk": "critical",
    "url": "https://www.skills.sh/vercel-labs/skills/find-skills",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T20:26:07.906Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-23T20:26:23.778Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "fail",
        "riskLevel": "CRITICAL",
        "auditedAt": "2026-12-22T20:25:47.448905+00:00"
      },
      {
        "provider": "Runlayer",
        "slug": "runlayer",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-03-14T07:45:27.566Z"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T07:47:59.444Z"
      }
    ]
  },
  {
    "id": "obra/superpowers/finishing-a-development-branch",
    "name": "Finishing A Development Branch",
    "slug": "obra-superpowers-finishing-a-development-branch",
    "source": "obra/superpowers",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Low Risk",
    "snykRisk": "low",
    "url": "https://www.skills.sh/obra/superpowers/finishing-a-development-branch",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T11:15:59.626Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-13T22:29:27.573Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-12-21T11:03:04.458619+00:00"
      },
      {
        "provider": "Runlayer",
        "slug": "runlayer",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-02-26T16:23:32.316Z"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T10:48:41.659Z"
      }
    ]
  },
  {
    "id": "firebase/agent-skills/firebase-app-hosting-basics",
    "name": "Firebase App Hosting Basics",
    "slug": "firebase-agent-skills-firebase-app-hosting-basics",
    "source": "firebase/agent-skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "High Risk",
    "snykRisk": "high",
    "url": "https://www.skills.sh/firebase/agent-skills/firebase-app-hosting-basics",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T12:17:43.740Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-22T11:58:37.741Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "fail",
        "riskLevel": "HIGH",
        "auditedAt": "2026-12-22T12:17:25.261491+00:00"
      },
      {
        "provider": "Runlayer",
        "slug": "runlayer",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-03-11T12:58:31.299Z"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T18:00:18.806Z"
      }
    ]
  },
  {
    "id": "firebase/agent-skills/firebase-auth-basics",
    "name": "Firebase Auth Basics",
    "slug": "firebase-agent-skills-firebase-auth-basics",
    "source": "firebase/agent-skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Med Risk",
    "snykRisk": "medium",
    "url": "https://www.skills.sh/firebase/agent-skills/firebase-auth-basics",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T13:01:15.368Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-22T11:58:37.861Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-12-22T13:00:50.567674+00:00"
      },
      {
        "provider": "Runlayer",
        "slug": "runlayer",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-03-13T11:24:57.332Z"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T13:37:41.199Z"
      }
    ]
  },
  {
    "id": "firebase/agent-skills/firebase-basics",
    "name": "Firebase Basics",
    "slug": "firebase-agent-skills-firebase-basics",
    "source": "firebase/agent-skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Critical Risk",
    "snykRisk": "critical",
    "url": "https://www.skills.sh/firebase/agent-skills/firebase-basics",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-21T16:25:28.442Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-22T11:58:37.987Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "fail",
        "riskLevel": "CRITICAL",
        "auditedAt": "2026-12-22T12:20:54.557817+00:00"
      },
      {
        "provider": "Runlayer",
        "slug": "runlayer",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-03-12T08:34:26.628Z"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-04-16T13:07:49.754Z"
      }
    ]
  },
  {
    "id": "firebase/agent-skills/firebase-data-connect",
    "name": "Firebase Data Connect",
    "slug": "firebase-agent-skills-firebase-data-connect",
    "source": "firebase/agent-skills",
    "gen": "Safe",
    "socket": "Warn",
    "snyk": "Med Risk",
    "snykRisk": "medium",
    "url": "https://www.skills.sh/firebase/agent-skills/firebase-data-connect",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T13:01:06.816Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "warn",
        "auditedAt": "2026-12-22T11:58:37.877Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-12-22T13:00:50.714840+00:00"
      },
      {
        "provider": "Runlayer",
        "slug": "runlayer",
        "status": "fail",
        "riskLevel": "HIGH",
        "auditedAt": "2026-03-13T15:22:02.374Z"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T17:58:34.618Z"
      }
    ]
  },
  {
    "id": "firebase/agent-skills/firebase-hosting-basics",
    "name": "Firebase Hosting Basics",
    "slug": "firebase-agent-skills-firebase-hosting-basics",
    "source": "firebase/agent-skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Med Risk",
    "snykRisk": "medium",
    "url": "https://www.skills.sh/firebase/agent-skills/firebase-hosting-basics",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T13:29:46.345Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-21T11:57:59.804Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-12-22T13:29:29.207089+00:00"
      },
      {
        "provider": "Runlayer",
        "slug": "runlayer",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-03-11T12:58:27.526Z"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T17:12:22.274Z"
      }
    ]
  },
  {
    "id": "firecrawl/cli/firecrawl",
    "name": "Firecrawl",
    "slug": "firecrawl-cli-firecrawl",
    "source": "firecrawl/cli",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Critical Risk",
    "snykRisk": "critical",
    "url": "https://www.skills.sh/firecrawl/cli/firecrawl",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-21T19:41:57.314Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-22T13:27:47.833Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "fail",
        "riskLevel": "CRITICAL",
        "auditedAt": "2026-12-21T19:41:39.392457+00:00"
      },
      {
        "provider": "Runlayer",
        "slug": "runlayer",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-03-11T10:52:58.006Z"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T12:08:30.107Z"
      }
    ]
  },
  {
    "id": "anthropics/skills/frontend-design",
    "name": "Frontend Design",
    "slug": "anthropics-skills-frontend-design",
    "source": "anthropics/skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Low Risk",
    "snykRisk": "low",
    "url": "https://www.skills.sh/anthropics/skills/frontend-design",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T11:05:12.131Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-22T11:01:34.770Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-12-22T11:05:07.038228+00:00"
      },
      {
        "provider": "Runlayer",
        "slug": "runlayer",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-02-26T16:11:43.664Z"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T08:13:04.747Z"
      }
    ]
  },
  {
    "id": "leonxlnx/taste-skill/full-output-enforcement",
    "name": "Full Output Enforcement",
    "slug": "leonxlnx-taste-skill-full-output-enforcement",
    "source": "leonxlnx/taste-skill",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Low Risk",
    "snykRisk": "low",
    "url": "https://www.skills.sh/leonxlnx/taste-skill/full-output-enforcement",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-09-15T09:59:35.485Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-09-15T09:59:40.263Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-09-15T09:59:14.271769+00:00"
      },
      {
        "provider": "Runlayer",
        "slug": "runlayer",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-03-01T07:55:51.111Z"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T08:08:06.393Z"
      }
    ]
  },
  {
    "id": "xixu-me/skills/github-actions-docs",
    "name": "Github Actions Docs",
    "slug": "xixu-me-skills-github-actions-docs",
    "source": "xixu-me/skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Med Risk",
    "snykRisk": "medium",
    "url": "https://www.skills.sh/xixu-me/skills/github-actions-docs",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-21T14:01:06.758Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-10-02T19:15:20.388Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-12-21T14:00:56.391982+00:00"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-04-16T15:25:27.790Z"
      }
    ]
  },
  {
    "id": "agentspace-so/agent-skills/gpt-image-2",
    "name": "GPT Image 2",
    "slug": "agentspace-so-agent-skills-gpt-image-2",
    "source": "agentspace-so/agent-skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Low Risk",
    "snykRisk": "low",
    "url": "https://www.skills.sh/agentspace-so/agent-skills/gpt-image-2",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-06-12T20:18:31.447Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-06-12T20:18:12.373Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-06-12T20:18:21.555414+00:00"
      }
    ]
  },
  {
    "id": "mattpocock/skills/grill-me",
    "name": "Grill Me",
    "slug": "mattpocock-skills-grill-me",
    "source": "mattpocock/skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Low Risk",
    "snykRisk": "low",
    "url": "https://www.skills.sh/mattpocock/skills/grill-me",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T10:08:49.184Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-09-14T18:47:11.206Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-12-22T10:08:28.151781+00:00"
      },
      {
        "provider": "Runlayer",
        "slug": "runlayer",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-03-15T17:29:17.114Z"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-15T18:25:19.263Z"
      }
    ]
  },
  {
    "id": "mattpocock/skills/grill-with-docs",
    "name": "Grill With Docs",
    "slug": "mattpocock-skills-grill-with-docs",
    "source": "mattpocock/skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Low Risk",
    "snykRisk": "low",
    "url": "https://www.skills.sh/mattpocock/skills/grill-with-docs",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T10:02:23.211Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-09-14T18:51:58.980Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-12-22T10:02:07.286679+00:00"
      }
    ]
  },
  {
    "id": "mattpocock/skills/grilling",
    "name": "Grilling",
    "slug": "mattpocock-skills-grilling",
    "source": "mattpocock/skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Med Risk",
    "snykRisk": "medium",
    "url": "https://www.skills.sh/mattpocock/skills/grilling",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T10:19:31.637Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-21T10:01:06.121Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-12-22T10:12:45.467576+00:00"
      }
    ]
  },
  {
    "id": "heygen-com/hyperframes/gsap",
    "name": "GSAP",
    "slug": "heygen-com-hyperframes-gsap",
    "source": "heygen-com/hyperframes",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Med Risk",
    "snykRisk": "medium",
    "url": "https://www.skills.sh/heygen-com/hyperframes/gsap",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-05-01T07:51:32.619Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-05-01T07:52:02.697Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-05-01T07:51:21.785114+00:00"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T07:35:20.534Z"
      }
    ]
  },
  {
    "id": "mattpocock/skills/handoff",
    "name": "Handoff",
    "slug": "mattpocock-skills-handoff",
    "source": "mattpocock/skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Low Risk",
    "snykRisk": "low",
    "url": "https://www.skills.sh/mattpocock/skills/handoff",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T10:08:48.874Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-06T20:37:13.688Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-12-22T10:08:28.242100+00:00"
      }
    ]
  },
  {
    "id": "leonxlnx/taste-skill/high-end-visual-design",
    "name": "High End Visual Design",
    "slug": "leonxlnx-taste-skill-high-end-visual-design",
    "source": "leonxlnx/taste-skill",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Low Risk",
    "snykRisk": "low",
    "url": "https://www.skills.sh/leonxlnx/taste-skill/high-end-visual-design",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-09-15T04:55:36.063Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-10-19T05:25:35.821Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-10-19T05:25:03.093406+00:00"
      },
      {
        "provider": "Runlayer",
        "slug": "runlayer",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-03-15T23:41:58.503Z"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T02:40:01.787Z"
      }
    ]
  },
  {
    "id": "heygen-com/hyperframes/hyperframes",
    "name": "Hyperframes",
    "slug": "heygen-com-hyperframes-hyperframes",
    "source": "heygen-com/hyperframes",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Med Risk",
    "snykRisk": "medium",
    "url": "https://www.skills.sh/heygen-com/hyperframes/hyperframes",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-26T20:29:38.631Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-26T20:29:39.314Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-12-26T20:29:12.001765+00:00"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T07:35:20.694Z"
      }
    ]
  },
  {
    "id": "heygen-com/hyperframes/hyperframes-cli",
    "name": "Hyperframes CLI",
    "slug": "heygen-com-hyperframes-hyperframes-cli",
    "source": "heygen-com/hyperframes",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Med Risk",
    "snykRisk": "medium",
    "url": "https://www.skills.sh/heygen-com/hyperframes/hyperframes-cli",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-27T20:33:48.388Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-25T20:28:07.477Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-12-27T20:33:28.759172+00:00"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T07:35:20.533Z"
      }
    ]
  },
  {
    "id": "heygen-com/hyperframes/hyperframes-registry",
    "name": "Hyperframes Registry",
    "slug": "heygen-com-hyperframes-hyperframes-registry",
    "source": "heygen-com/hyperframes",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Med Risk",
    "snykRisk": "medium",
    "url": "https://www.skills.sh/heygen-com/hyperframes/hyperframes-registry",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-24T20:28:12.706Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-25T20:28:07.719Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-12-24T20:27:40.462317+00:00"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T07:35:21.716Z"
      }
    ]
  },
  {
    "id": "prime-skills/runcomfy-agent-skills/image-to-video",
    "name": "Image To Video",
    "slug": "agentspace-so-runcomfy-agent-skills-image-to-video",
    "source": "prime-skills/runcomfy-agent-skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Med Risk",
    "snykRisk": "medium",
    "url": "https://www.skills.sh/prime-skills/runcomfy-agent-skills/image-to-video",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T12:09:01.384Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-07-13T04:11:03.891Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-12-22T12:08:46.905181+00:00"
      }
    ]
  },
  {
    "id": "pbakaus/impeccable/impeccable",
    "name": "Impeccable",
    "slug": "pbakaus-impeccable-impeccable",
    "source": "pbakaus/impeccable",
    "gen": "Safe",
    "socket": "Warn",
    "snyk": "Med Risk",
    "snykRisk": "medium",
    "url": "https://www.skills.sh/pbakaus/impeccable/impeccable",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-25T22:04:49.714Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "warn",
        "auditedAt": "2026-12-25T22:04:42.089Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-12-25T22:04:17.964659+00:00"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-15T22:08:29.687Z"
      }
    ]
  },
  {
    "id": "mattpocock/skills/implement",
    "name": "Implement",
    "slug": "mattpocock-skills-implement",
    "source": "mattpocock/skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Med Risk",
    "snykRisk": "medium",
    "url": "https://www.skills.sh/mattpocock/skills/implement",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T10:02:31.467Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-16T20:38:30.799Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-12-22T10:02:07.956144+00:00"
      }
    ]
  },
  {
    "id": "mattpocock/skills/implement-spec",
    "name": "Implement Spec",
    "slug": "mattpocock-skills-implement-spec",
    "source": "mattpocock/skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Med Risk",
    "snykRisk": "medium",
    "url": "https://www.skills.sh/mattpocock/skills/implement-spec",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T10:02:42.127Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-21T10:01:05.748Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-12-22T10:02:07.530857+00:00"
      }
    ]
  },
  {
    "id": "mattpocock/skills/improve-codebase-architecture",
    "name": "Improve Codebase Architecture",
    "slug": "mattpocock-skills-improve-codebase-architecture",
    "source": "mattpocock/skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Critical Risk",
    "snykRisk": "critical",
    "url": "https://www.skills.sh/mattpocock/skills/improve-codebase-architecture",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T11:03:24.185Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-22T10:01:16.186Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "fail",
        "riskLevel": "CRITICAL",
        "auditedAt": "2026-12-22T11:02:04.483246+00:00"
      },
      {
        "provider": "Runlayer",
        "slug": "runlayer",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-03-13T12:26:48.783Z"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-15T18:55:09.736Z"
      }
    ]
  },
  {
    "id": "leonxlnx/taste-skill/industrial-brutalist-ui",
    "name": "Industrial Brutalist UI",
    "slug": "leonxlnx-taste-skill-industrial-brutalist-ui",
    "source": "leonxlnx/taste-skill",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Low Risk",
    "snykRisk": "low",
    "url": "https://www.skills.sh/leonxlnx/taste-skill/industrial-brutalist-ui",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-09-15T02:23:16.921Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-10-19T02:49:55.857Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-10-19T02:49:23.618814+00:00"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-15T23:40:53.846Z"
      }
    ]
  },
  {
    "id": "scrapegraphai/just-scrape/just-scrape",
    "name": "Just Scrape",
    "slug": "scrapegraphai-just-scrape-just-scrape",
    "source": "scrapegraphai/just-scrape",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Med Risk",
    "snykRisk": "medium",
    "url": "https://www.skills.sh/scrapegraphai/just-scrape/just-scrape",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-09-14T17:52:31.582Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-09-14T17:53:03.131Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-09-14T17:51:28.359800+00:00"
      },
      {
        "provider": "Runlayer",
        "slug": "runlayer",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-02-21T13:20:05.011Z"
      }
    ]
  },
  {
    "id": "prime-skills/runcomfy-agent-skills/kling-3-0",
    "name": "Kling 3 0",
    "slug": "agentspace-so-runcomfy-agent-skills-kling-3-0",
    "source": "prime-skills/runcomfy-agent-skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Low Risk",
    "snykRisk": "low",
    "url": "https://www.skills.sh/prime-skills/runcomfy-agent-skills/kling-3-0",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-21T12:18:46.711Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-21T12:04:22.243Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-07-13T04:10:56.993565+00:00"
      }
    ]
  },
  {
    "id": "larksuite/cli/lark-approval",
    "name": "Lark Approval",
    "slug": "larksuite-cli-lark-approval",
    "source": "larksuite/cli",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Critical Risk",
    "snykRisk": "critical",
    "url": "https://www.skills.sh/larksuite/cli/lark-approval",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T11:16:16.073Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-22T11:07:13.770Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "fail",
        "riskLevel": "CRITICAL",
        "auditedAt": "2026-12-21T11:06:33.523741+00:00"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T11:03:21.301Z"
      }
    ]
  },
  {
    "id": "larksuite/cli/lark-attendance",
    "name": "Lark Attendance",
    "slug": "larksuite-cli-lark-attendance",
    "source": "larksuite/cli",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Low Risk",
    "snykRisk": "low",
    "url": "https://www.skills.sh/larksuite/cli/lark-attendance",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T11:16:08.281Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-09-14T16:38:20.014Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-09-14T16:37:48.885245+00:00"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T13:57:57.724Z"
      }
    ]
  },
  {
    "id": "larksuite/cli/lark-base",
    "name": "Lark Base",
    "slug": "larksuite-cli-lark-base",
    "source": "larksuite/cli",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "High Risk",
    "snykRisk": "high",
    "url": "https://www.skills.sh/larksuite/cli/lark-base",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T11:16:21.136Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-22T11:07:13.871Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "fail",
        "riskLevel": "HIGH",
        "auditedAt": "2026-12-21T11:06:42.778628+00:00"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T02:52:27.876Z"
      }
    ]
  },
  {
    "id": "larksuite/cli/lark-calendar",
    "name": "Lark Calendar",
    "slug": "larksuite-cli-lark-calendar",
    "source": "larksuite/cli",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "High Risk",
    "snykRisk": "high",
    "url": "https://www.skills.sh/larksuite/cli/lark-calendar",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T11:26:37.881Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-21T11:06:35.909Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "fail",
        "riskLevel": "HIGH",
        "auditedAt": "2026-12-21T11:06:33.798439+00:00"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T02:52:27.734Z"
      }
    ]
  },
  {
    "id": "larksuite/cli/lark-contact",
    "name": "Lark Contact",
    "slug": "larksuite-cli-lark-contact",
    "source": "larksuite/cli",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Med Risk",
    "snykRisk": "medium",
    "url": "https://www.skills.sh/larksuite/cli/lark-contact",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T11:47:43.400Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-21T11:02:19.712Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-12-22T11:47:09.268299+00:00"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T02:52:28.088Z"
      }
    ]
  },
  {
    "id": "larksuite/cli/lark-doc",
    "name": "Lark Doc",
    "slug": "larksuite-cli-lark-doc",
    "source": "larksuite/cli",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Med Risk",
    "snykRisk": "medium",
    "url": "https://www.skills.sh/larksuite/cli/lark-doc",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T11:16:17.659Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-10T23:22:22.916Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-12-21T11:06:59.361696+00:00"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T02:52:28.038Z"
      }
    ]
  },
  {
    "id": "larksuite/cli/lark-drive",
    "name": "Lark Drive",
    "slug": "larksuite-cli-lark-drive",
    "source": "larksuite/cli",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Med Risk",
    "snykRisk": "medium",
    "url": "https://www.skills.sh/larksuite/cli/lark-drive",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T11:47:34.055Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-09-19T04:36:07.097Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-12-21T11:06:40.428181+00:00"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T02:52:28.459Z"
      }
    ]
  },
  {
    "id": "larksuite/cli/lark-event",
    "name": "Lark Event",
    "slug": "larksuite-cli-lark-event",
    "source": "larksuite/cli",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Med Risk",
    "snykRisk": "medium",
    "url": "https://www.skills.sh/larksuite/cli/lark-event",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T11:07:44.437Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-21T11:02:40.879Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-12-22T11:07:13.467190+00:00"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T02:52:28.265Z"
      }
    ]
  },
  {
    "id": "larksuite/cli/lark-im",
    "name": "Lark IM",
    "slug": "larksuite-cli-lark-im",
    "source": "larksuite/cli",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "High Risk",
    "snykRisk": "high",
    "url": "https://www.skills.sh/larksuite/cli/lark-im",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-23T00:47:33.711Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-24T00:52:05.304Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "fail",
        "riskLevel": "HIGH",
        "auditedAt": "2026-12-23T00:47:21.581981+00:00"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T02:52:28.656Z"
      }
    ]
  },
  {
    "id": "larksuite/cli/lark-mail",
    "name": "Lark Mail",
    "slug": "larksuite-cli-lark-mail",
    "source": "larksuite/cli",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Med Risk",
    "snykRisk": "medium",
    "url": "https://www.skills.sh/larksuite/cli/lark-mail",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T11:07:57.071Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-22T11:05:58.816Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-12-22T11:07:13.494041+00:00"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T02:52:28.903Z"
      }
    ]
  },
  {
    "id": "larksuite/cli/lark-markdown",
    "name": "Lark Markdown",
    "slug": "larksuite-cli-lark-markdown",
    "source": "larksuite/cli",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Med Risk",
    "snykRisk": "medium",
    "url": "https://www.skills.sh/larksuite/cli/lark-markdown",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T11:15:55.338Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-21T11:06:40.995Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-12-21T11:06:40.605974+00:00"
      }
    ]
  },
  {
    "id": "larksuite/cli/lark-minutes",
    "name": "Lark Minutes",
    "slug": "larksuite-cli-lark-minutes",
    "source": "larksuite/cli",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Low Risk",
    "snykRisk": "low",
    "url": "https://www.skills.sh/larksuite/cli/lark-minutes",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-09-15T04:30:34.974Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-09-15T04:31:02.628Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-09-15T04:30:29.048038+00:00"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T02:52:28.638Z"
      }
    ]
  },
  {
    "id": "larksuite/cli/lark-okr",
    "name": "Lark OKR",
    "slug": "larksuite-cli-lark-okr",
    "source": "larksuite/cli",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Low Risk",
    "snykRisk": "low",
    "url": "https://www.skills.sh/larksuite/cli/lark-okr",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T12:18:24.886Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-22T11:05:58.926Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-12-22T12:23:56.320265+00:00"
      }
    ]
  },
  {
    "id": "larksuite/cli/lark-openapi-explorer",
    "name": "Lark Openapi Explorer",
    "slug": "larksuite-cli-lark-openapi-explorer",
    "source": "larksuite/cli",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Med Risk",
    "snykRisk": "medium",
    "url": "https://www.skills.sh/larksuite/cli/lark-openapi-explorer",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T11:16:01.747Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-22T11:05:59.009Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-12-21T11:07:09.025849+00:00"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T02:52:28.501Z"
      }
    ]
  },
  {
    "id": "larksuite/cli/lark-shared",
    "name": "Lark Shared",
    "slug": "larksuite-cli-lark-shared",
    "source": "larksuite/cli",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Low Risk",
    "snykRisk": "low",
    "url": "https://www.skills.sh/larksuite/cli/lark-shared",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T11:16:09.609Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-10-29T20:54:37.720Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-10-29T20:53:34.897827+00:00"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T02:52:28.674Z"
      }
    ]
  },
  {
    "id": "larksuite/cli/lark-sheets",
    "name": "Lark Sheets",
    "slug": "larksuite-cli-lark-sheets",
    "source": "larksuite/cli",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Low Risk",
    "snykRisk": "low",
    "url": "https://www.skills.sh/larksuite/cli/lark-sheets",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T11:06:32.737Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-22T11:06:00.080Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-12-22T11:07:13.579875+00:00"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T02:52:29.251Z"
      }
    ]
  },
  {
    "id": "larksuite/cli/lark-skill-maker",
    "name": "Lark Skill Maker",
    "slug": "larksuite-cli-lark-skill-maker",
    "source": "larksuite/cli",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Low Risk",
    "snykRisk": "low",
    "url": "https://www.skills.sh/larksuite/cli/lark-skill-maker",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T11:15:52.819Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-21T11:02:37.932Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-12-21T11:06:40.210049+00:00"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T02:52:29.082Z"
      }
    ]
  },
  {
    "id": "larksuite/cli/lark-slides",
    "name": "Lark Slides",
    "slug": "larksuite-cli-lark-slides",
    "source": "larksuite/cli",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Low Risk",
    "snykRisk": "low",
    "url": "https://www.skills.sh/larksuite/cli/lark-slides",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T11:08:13.769Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-11-02T21:33:53.811Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-12-22T11:07:14.569076+00:00"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-04-16T10:40:06.135Z"
      }
    ]
  },
  {
    "id": "larksuite/cli/lark-task",
    "name": "Lark Task",
    "slug": "larksuite-cli-lark-task",
    "source": "larksuite/cli",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Med Risk",
    "snykRisk": "medium",
    "url": "https://www.skills.sh/larksuite/cli/lark-task",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T11:08:03.592Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-21T11:02:45.042Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-12-22T11:07:18.323813+00:00"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T02:52:29.163Z"
      }
    ]
  },
  {
    "id": "larksuite/cli/lark-vc",
    "name": "Lark VC",
    "slug": "larksuite-cli-lark-vc",
    "source": "larksuite/cli",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Low Risk",
    "snykRisk": "low",
    "url": "https://www.skills.sh/larksuite/cli/lark-vc",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-09-15T04:30:37.329Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-09-15T04:31:00.304Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-09-15T04:30:28.360506+00:00"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T02:52:29.403Z"
      }
    ]
  },
  {
    "id": "larksuite/cli/lark-vc-agent",
    "name": "Lark VC Agent",
    "slug": "larksuite-cli-lark-vc-agent",
    "source": "larksuite/cli",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Low Risk",
    "snykRisk": "low",
    "url": "https://www.skills.sh/larksuite/cli/lark-vc-agent",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-09-14T15:46:51.422Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-09-14T15:46:48.231Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-09-14T15:46:15.782539+00:00"
      }
    ]
  },
  {
    "id": "larksuite/cli/lark-whiteboard",
    "name": "Lark Whiteboard",
    "slug": "larksuite-cli-lark-whiteboard",
    "source": "larksuite/cli",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Med Risk",
    "snykRisk": "medium",
    "url": "https://www.skills.sh/larksuite/cli/lark-whiteboard",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T12:18:19.527Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-22T11:05:59.085Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-12-22T12:17:54.525552+00:00"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T02:52:29.144Z"
      }
    ]
  },
  {
    "id": "larksuite/cli/lark-wiki",
    "name": "Lark Wiki",
    "slug": "larksuite-cli-lark-wiki",
    "source": "larksuite/cli",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Critical Risk",
    "snykRisk": "critical",
    "url": "https://www.skills.sh/larksuite/cli/lark-wiki",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T11:19:42.686Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-22T11:05:59.084Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "fail",
        "riskLevel": "CRITICAL",
        "auditedAt": "2026-12-22T11:19:20.209284+00:00"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T02:52:29.778Z"
      }
    ]
  },
  {
    "id": "larksuite/cli/lark-workflow-meeting-summary",
    "name": "Lark Workflow Meeting Summary",
    "slug": "larksuite-cli-lark-workflow-meeting-summary",
    "source": "larksuite/cli",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Med Risk",
    "snykRisk": "medium",
    "url": "https://www.skills.sh/larksuite/cli/lark-workflow-meeting-summary",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T11:19:48.657Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-09-15T04:31:00.186Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-12-21T11:06:35.168025+00:00"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T02:52:29.463Z"
      }
    ]
  },
  {
    "id": "larksuite/cli/lark-workflow-standup-report",
    "name": "Lark Workflow Standup Report",
    "slug": "larksuite-cli-lark-workflow-standup-report",
    "source": "larksuite/cli",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Med Risk",
    "snykRisk": "medium",
    "url": "https://www.skills.sh/larksuite/cli/lark-workflow-standup-report",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T11:19:40.168Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-22T11:07:13.795Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-12-22T11:19:20.265805+00:00"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T02:52:29.379Z"
      }
    ]
  },
  {
    "id": "coreyhaines31/marketingskills/marketing-ideas",
    "name": "Marketing Ideas",
    "slug": "coreyhaines31-marketingskills-marketing-ideas",
    "source": "coreyhaines31/marketingskills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Low Risk",
    "snykRisk": "low",
    "url": "https://www.skills.sh/coreyhaines31/marketingskills/marketing-ideas",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T11:54:43.186Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-22T11:17:07.925Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-12-22T11:54:25.515059+00:00"
      },
      {
        "provider": "Runlayer",
        "slug": "runlayer",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-03-05T08:59:27.310Z"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T10:49:01.979Z"
      }
    ]
  },
  {
    "id": "coreyhaines31/marketingskills/marketing-psychology",
    "name": "Marketing Psychology",
    "slug": "coreyhaines31-marketingskills-marketing-psychology",
    "source": "coreyhaines31/marketingskills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Low Risk",
    "snykRisk": "low",
    "url": "https://www.skills.sh/coreyhaines31/marketingskills/marketing-psychology",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T11:37:38.516Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-21T11:16:13.475Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-12-22T11:37:32.210632+00:00"
      },
      {
        "provider": "Runlayer",
        "slug": "runlayer",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-03-05T08:52:50.128Z"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T10:09:47.061Z"
      }
    ]
  },
  {
    "id": "anthropics/skills/mcp-builder",
    "name": "MCP Builder",
    "slug": "anthropics-skills-mcp-builder",
    "source": "anthropics/skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "High Risk",
    "snykRisk": "high",
    "url": "https://www.skills.sh/anthropics/skills/mcp-builder",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T12:26:46.819Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-21T11:58:05.419Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "fail",
        "riskLevel": "HIGH",
        "auditedAt": "2026-12-22T12:26:24.666216+00:00"
      },
      {
        "provider": "Runlayer",
        "slug": "runlayer",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-02-26T16:22:33.111Z"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T10:47:11.855Z"
      }
    ]
  },
  {
    "id": "microsoft/azure-skills/microsoft-foundry",
    "name": "Microsoft Foundry",
    "slug": "microsoft-azure-skills-microsoft-foundry",
    "source": "microsoft/azure-skills",
    "gen": "Safe",
    "socket": "Warn",
    "snyk": "High Risk",
    "snykRisk": "high",
    "url": "https://www.skills.sh/microsoft/azure-skills/microsoft-foundry",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T10:04:36.521Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "warn",
        "auditedAt": "2026-12-21T10:01:03.557Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "fail",
        "riskLevel": "HIGH",
        "auditedAt": "2026-12-22T10:04:06.906885+00:00"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "warn",
        "auditedAt": "2026-04-15T22:00:53.562Z"
      }
    ]
  },
  {
    "id": "leonxlnx/taste-skill/minimalist-ui",
    "name": "Minimalist UI",
    "slug": "leonxlnx-taste-skill-minimalist-ui",
    "source": "leonxlnx/taste-skill",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Low Risk",
    "snykRisk": "low",
    "url": "https://www.skills.sh/leonxlnx/taste-skill/minimalist-ui",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-10-20T06:40:45.467Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-10-19T19:52:33.130Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-10-19T19:51:25.933066+00:00"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T17:31:59.238Z"
      }
    ]
  },
  {
    "id": "xixu-me/skills/openclaw-secure-linux-cloud",
    "name": "Openclaw Secure Linux Cloud",
    "slug": "xixu-me-skills-openclaw-secure-linux-cloud",
    "source": "xixu-me/skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "High Risk",
    "snykRisk": "high",
    "url": "https://www.skills.sh/xixu-me/skills/openclaw-secure-linux-cloud",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-21T14:01:14.358Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-10-05T01:35:13.521Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "fail",
        "riskLevel": "HIGH",
        "auditedAt": "2026-12-21T14:00:59.551631+00:00"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T16:59:41.968Z"
      }
    ]
  },
  {
    "id": "pbakaus/impeccable/overdrive",
    "name": "Overdrive",
    "slug": "pbakaus-impeccable-overdrive",
    "source": "pbakaus/impeccable",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Low Risk",
    "snykRisk": "low",
    "url": "https://www.skills.sh/pbakaus/impeccable/overdrive",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-04-10T23:35:37.685Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-04-10T23:36:16.140Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-04-10T23:35:25.198127+00:00"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-15T23:44:46.528Z"
      }
    ]
  },
  {
    "id": "lllllllama/rigorpilot-skills/paper-context-resolver",
    "name": "Paper Context Resolver",
    "slug": "lllllllama-ai-paper-reproduction-skill-paper-context-resolver",
    "source": "lllllllama/rigorpilot-skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Med Risk",
    "snykRisk": "medium",
    "url": "https://www.skills.sh/lllllllama/rigorpilot-skills/paper-context-resolver",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-21T14:01:43.478Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-21T14:00:36.961Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-09-14T17:14:00.693183+00:00"
      }
    ]
  },
  {
    "id": "anthropics/skills/pdf",
    "name": "Pdf",
    "slug": "anthropics-skills-pdf",
    "source": "anthropics/skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "High Risk",
    "snykRisk": "high",
    "url": "https://www.skills.sh/anthropics/skills/pdf",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T12:01:42.218Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-21T11:58:30.087Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "fail",
        "riskLevel": "HIGH",
        "auditedAt": "2026-12-22T12:01:17.097263+00:00"
      },
      {
        "provider": "Runlayer",
        "slug": "runlayer",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-02-26T16:19:47.610Z"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T08:57:19.202Z"
      }
    ]
  },
  {
    "id": "pbakaus/impeccable/polish",
    "name": "Polish",
    "slug": "pbakaus-impeccable-polish",
    "source": "pbakaus/impeccable",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Low Risk",
    "snykRisk": "low",
    "url": "https://www.skills.sh/pbakaus/impeccable/polish",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-04-10T23:35:34.379Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-04-10T23:36:46.160Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-04-10T23:35:11.020782+00:00"
      },
      {
        "provider": "Runlayer",
        "slug": "runlayer",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-03-04T22:50:38.386Z"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-15T23:43:08.463Z"
      }
    ]
  },
  {
    "id": "anthropics/skills/pptx",
    "name": "Pptx",
    "slug": "anthropics-skills-pptx",
    "source": "anthropics/skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Critical Risk",
    "snykRisk": "critical",
    "url": "https://www.skills.sh/anthropics/skills/pptx",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T13:28:05.277Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-22T12:01:17.395Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "fail",
        "riskLevel": "CRITICAL",
        "auditedAt": "2026-12-22T13:27:22.451961+00:00"
      },
      {
        "provider": "Runlayer",
        "slug": "runlayer",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-02-26T16:21:04.746Z"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T09:00:32.051Z"
      }
    ]
  },
  {
    "id": "mattpocock/skills/pr",
    "name": "PR",
    "slug": "mattpocock-skills-pr",
    "source": "mattpocock/skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Low Risk",
    "snykRisk": "low",
    "url": "https://www.skills.sh/mattpocock/skills/pr",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T10:02:19.065Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-21T10:01:05.782Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-12-22T10:02:07.833198+00:00"
      }
    ]
  },
  {
    "id": "coreyhaines31/marketingskills/product-marketing-context",
    "name": "Product Marketing Context",
    "slug": "coreyhaines31-marketingskills-product-marketing-context",
    "source": "coreyhaines31/marketingskills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Low Risk",
    "snykRisk": "low",
    "url": "https://www.skills.sh/coreyhaines31/marketingskills/product-marketing-context",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-03-05T09:21:09.743Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-03-18T16:47:53.886Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-03-05T09:20:28.828154+00:00"
      },
      {
        "provider": "Runlayer",
        "slug": "runlayer",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-03-05T09:20:30.952Z"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T10:49:01.904Z"
      }
    ]
  },
  {
    "id": "coreyhaines31/marketingskills/programmatic-seo",
    "name": "Programmatic SEO",
    "slug": "coreyhaines31-marketingskills-programmatic-seo",
    "source": "coreyhaines31/marketingskills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Critical Risk",
    "snykRisk": "critical",
    "url": "https://www.skills.sh/coreyhaines31/marketingskills/programmatic-seo",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T11:37:56.552Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-21T11:15:56.819Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "fail",
        "riskLevel": "CRITICAL",
        "auditedAt": "2026-12-22T11:37:32.585734+00:00"
      },
      {
        "provider": "Runlayer",
        "slug": "runlayer",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-03-05T08:53:54.928Z"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T10:23:55.661Z"
      }
    ]
  },
  {
    "id": "mattpocock/skills/prototype",
    "name": "Prototype",
    "slug": "mattpocock-skills-prototype",
    "source": "mattpocock/skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Low Risk",
    "snykRisk": "low",
    "url": "https://www.skills.sh/mattpocock/skills/prototype",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T10:02:57.671Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-05T20:36:30.073Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-12-22T10:02:07.353553+00:00"
      }
    ]
  },
  {
    "id": "pbakaus/impeccable/quieter",
    "name": "Quieter",
    "slug": "pbakaus-impeccable-quieter",
    "source": "pbakaus/impeccable",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Low Risk",
    "snykRisk": "low",
    "url": "https://www.skills.sh/pbakaus/impeccable/quieter",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-04-10T23:35:27.185Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-04-10T23:36:46.414Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-04-10T23:35:18.261277+00:00"
      },
      {
        "provider": "Runlayer",
        "slug": "runlayer",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-03-04T22:50:39.026Z"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-15T23:44:46.599Z"
      }
    ]
  },
  {
    "id": "obra/superpowers/receiving-code-review",
    "name": "Receiving Code Review",
    "slug": "obra-superpowers-receiving-code-review",
    "source": "obra/superpowers",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Med Risk",
    "snykRisk": "medium",
    "url": "https://www.skills.sh/obra/superpowers/receiving-code-review",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T11:04:13.369Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-21T11:02:00.998Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-12-22T11:03:38.421694+00:00"
      },
      {
        "provider": "Runlayer",
        "slug": "runlayer",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-02-26T16:22:57.072Z"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T10:35:02.466Z"
      }
    ]
  },
  {
    "id": "leonxlnx/taste-skill/redesign-existing-projects",
    "name": "Redesign Existing Projects",
    "slug": "leonxlnx-taste-skill-redesign-existing-projects",
    "source": "leonxlnx/taste-skill",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Low Risk",
    "snykRisk": "low",
    "url": "https://www.skills.sh/leonxlnx/taste-skill/redesign-existing-projects",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-10-19T18:54:07.641Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-10-19T15:05:52.786Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-10-19T15:05:20.050748+00:00"
      },
      {
        "provider": "Runlayer",
        "slug": "runlayer",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-03-01T01:49:51.696Z"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T13:41:51.422Z"
      }
    ]
  },
  {
    "id": "remotion-dev/skills/remotion-best-practices",
    "name": "Remotion Best Practices",
    "slug": "remotion-dev-skills-remotion-best-practices",
    "source": "remotion-dev/skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "High Risk",
    "snykRisk": "high",
    "url": "https://www.skills.sh/remotion-dev/skills/remotion-best-practices",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T20:33:39.938Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-23T20:33:11.757Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "fail",
        "riskLevel": "HIGH",
        "auditedAt": "2026-12-22T20:34:01.282408+00:00"
      },
      {
        "provider": "Runlayer",
        "slug": "runlayer",
        "status": "fail",
        "riskLevel": "HIGH",
        "auditedAt": "2026-02-26T16:53:15.330Z"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T17:17:55.501Z"
      }
    ]
  },
  {
    "id": "obra/superpowers/requesting-code-review",
    "name": "Requesting Code Review",
    "slug": "obra-superpowers-requesting-code-review",
    "source": "obra/superpowers",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Critical Risk",
    "snykRisk": "critical",
    "url": "https://www.skills.sh/obra/superpowers/requesting-code-review",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T11:16:16.394Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-21T11:02:00.711Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "fail",
        "riskLevel": "CRITICAL",
        "auditedAt": "2026-12-12T21:55:42.634255+00:00"
      },
      {
        "provider": "Runlayer",
        "slug": "runlayer",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-03-12T09:10:59.932Z"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T10:11:02.913Z"
      }
    ]
  },
  {
    "id": "mattpocock/skills/research",
    "name": "Research",
    "slug": "mattpocock-skills-research",
    "source": "mattpocock/skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Med Risk",
    "snykRisk": "medium",
    "url": "https://www.skills.sh/mattpocock/skills/research",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T11:03:18.557Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-21T10:01:04.984Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-12-22T11:02:28.383516+00:00"
      }
    ]
  },
  {
    "id": "mattpocock/skills/retro",
    "name": "Retro",
    "slug": "mattpocock-skills-retro",
    "source": "mattpocock/skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Med Risk",
    "snykRisk": "medium",
    "url": "https://www.skills.sh/mattpocock/skills/retro",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T10:02:47.253Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-05T20:37:29.979Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-12-22T10:02:07.468595+00:00"
      }
    ]
  },
  {
    "id": "prime-skills/runcomfy-agent-skills/runcomfy-cli",
    "name": "Runcomfy CLI",
    "slug": "agentspace-so-runcomfy-agent-skills-runcomfy-cli",
    "source": "prime-skills/runcomfy-agent-skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Low Risk",
    "snykRisk": "low",
    "url": "https://www.skills.sh/prime-skills/runcomfy-agent-skills/runcomfy-cli",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T12:09:13.772Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-07-13T04:11:02.419Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-12-22T12:08:41.863343+00:00"
      }
    ]
  },
  {
    "id": "coreyhaines31/marketingskills/seo-audit",
    "name": "SEO Audit",
    "slug": "coreyhaines31-marketingskills-seo-audit",
    "source": "coreyhaines31/marketingskills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Med Risk",
    "snykRisk": "medium",
    "url": "https://www.skills.sh/coreyhaines31/marketingskills/seo-audit",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T11:46:19.264Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-22T11:16:55.655Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-12-22T11:45:46.882232+00:00"
      },
      {
        "provider": "Runlayer",
        "slug": "runlayer",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-03-05T08:31:03.924Z"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T09:32:20.072Z"
      }
    ]
  },
  {
    "id": "mattpocock/skills/setup-matt-pocock-skills",
    "name": "Setup Matt Pocock Skills",
    "slug": "mattpocock-skills-setup-matt-pocock-skills",
    "source": "mattpocock/skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Med Risk",
    "snykRisk": "medium",
    "url": "https://www.skills.sh/mattpocock/skills/setup-matt-pocock-skills",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T10:02:29.144Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-20T20:42:24.992Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-12-22T10:02:07.663070+00:00"
      }
    ]
  },
  {
    "id": "shadcn/ui/shadcn",
    "name": "Shadcn",
    "slug": "shadcn-ui-shadcn",
    "source": "shadcn/ui",
    "gen": "Safe",
    "socket": "Fail",
    "snyk": "Med Risk",
    "snykRisk": "medium",
    "url": "https://www.skills.sh/shadcn/ui/shadcn",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T12:03:36.162Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "fail",
        "auditedAt": "2026-12-21T11:56:44.089Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-12-22T12:02:52.382342+00:00"
      },
      {
        "provider": "Runlayer",
        "slug": "runlayer",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-03-13T19:12:54.039Z"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-15T19:32:40.442Z"
      }
    ]
  },
  {
    "id": "anthropics/skills/skill-creator",
    "name": "Skill Creator",
    "slug": "anthropics-skills-skill-creator",
    "source": "anthropics/skills",
    "gen": "Safe",
    "socket": "Warn",
    "snyk": "Low Risk",
    "snykRisk": "low",
    "url": "https://www.skills.sh/anthropics/skills/skill-creator",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T11:15:50.235Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "warn",
        "auditedAt": "2026-12-22T10:01:27.815Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-09-15T09:55:12.583959+00:00"
      },
      {
        "provider": "Runlayer",
        "slug": "runlayer",
        "status": "fail",
        "riskLevel": "HIGH",
        "auditedAt": "2026-03-07T07:58:36.178Z"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T08:30:16.104Z"
      }
    ]
  },
  {
    "id": "sleekdotdesign/agent-skills/sleek-design-mobile-apps",
    "name": "Sleek Design Mobile Apps",
    "slug": "sleekdotdesign-agent-skills-sleek-design-mobile-apps",
    "source": "sleekdotdesign/agent-skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "High Risk",
    "snykRisk": "high",
    "url": "https://www.skills.sh/sleekdotdesign/agent-skills/sleek-design-mobile-apps",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T09:41:17.889Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-02T02:09:52.427Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "fail",
        "riskLevel": "HIGH",
        "auditedAt": "2026-12-22T09:40:52.709335+00:00"
      },
      {
        "provider": "Runlayer",
        "slug": "runlayer",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-03-06T20:55:32.364Z"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-04-15T21:00:10.048Z"
      }
    ]
  },
  {
    "id": "coreyhaines31/marketingskills/social-content",
    "name": "Social Content",
    "slug": "coreyhaines31-marketingskills-social-content",
    "source": "coreyhaines31/marketingskills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Med Risk",
    "snykRisk": "medium",
    "url": "https://www.skills.sh/coreyhaines31/marketingskills/social-content",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-04-25T10:31:03.220Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-04-25T10:31:16.146Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-04-25T10:30:42.094516+00:00"
      },
      {
        "provider": "Runlayer",
        "slug": "runlayer",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-03-05T08:49:56.636Z"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T10:12:40.018Z"
      }
    ]
  },
  {
    "id": "soultrace-ai/soultrace-skill/soultrace",
    "name": "Soultrace",
    "slug": "soultrace-ai-soultrace-skill-soultrace",
    "source": "soultrace-ai/soultrace-skill",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Med Risk",
    "snykRisk": "medium",
    "url": "https://www.skills.sh/soultrace-ai/soultrace-skill/soultrace",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-09-16T02:40:33.814Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-09-16T02:41:31.931Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-09-16T02:40:29.840283+00:00"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T16:20:14.633Z"
      }
    ]
  },
  {
    "id": "leonxlnx/taste-skill/stitch-design-taste",
    "name": "Stitch Design Taste",
    "slug": "leonxlnx-taste-skill-stitch-design-taste",
    "source": "leonxlnx/taste-skill",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Low Risk",
    "snykRisk": "low",
    "url": "https://www.skills.sh/leonxlnx/taste-skill/stitch-design-taste",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-10-20T06:33:39.497Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-10-19T17:31:15.963Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-10-19T17:30:42.073889+00:00"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-04-16T15:36:09.424Z"
      }
    ]
  },
  {
    "id": "obra/superpowers/subagent-driven-development",
    "name": "Subagent Driven Development",
    "slug": "obra-superpowers-subagent-driven-development",
    "source": "obra/superpowers",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Critical Risk",
    "snykRisk": "critical",
    "url": "https://www.skills.sh/obra/superpowers/subagent-driven-development",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T11:16:09.852Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-13T22:29:27.877Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "fail",
        "riskLevel": "CRITICAL",
        "auditedAt": "2026-12-12T22:29:46.617898+00:00"
      },
      {
        "provider": "Runlayer",
        "slug": "runlayer",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-03-12T09:37:01.907Z"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T10:24:21.568Z"
      }
    ]
  },
  {
    "id": "supabase/agent-skills/supabase",
    "name": "Supabase",
    "slug": "supabase-agent-skills-supabase",
    "source": "supabase/agent-skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "High Risk",
    "snykRisk": "high",
    "url": "https://www.skills.sh/supabase/agent-skills/supabase",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T15:29:22.584Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-22T12:10:34.806Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "fail",
        "riskLevel": "HIGH",
        "auditedAt": "2026-12-22T15:28:45.636531+00:00"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-04-15T18:21:41.311Z"
      }
    ]
  },
  {
    "id": "supabase/agent-skills/supabase-postgres-best-practices",
    "name": "Supabase Postgres Best Practices",
    "slug": "supabase-agent-skills-supabase-postgres-best-practices",
    "source": "supabase/agent-skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Med Risk",
    "snykRisk": "medium",
    "url": "https://www.skills.sh/supabase/agent-skills/supabase-postgres-best-practices",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T13:09:18.590Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-22T11:58:51.906Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-12-22T13:08:40.295714+00:00"
      },
      {
        "provider": "Runlayer",
        "slug": "runlayer",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-02-26T16:19:53.537Z"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T09:10:09.435Z"
      }
    ]
  },
  {
    "id": "obra/superpowers/systematic-debugging",
    "name": "Systematic Debugging",
    "slug": "obra-superpowers-systematic-debugging",
    "source": "obra/superpowers",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Low Risk",
    "snykRisk": "low",
    "url": "https://www.skills.sh/obra/superpowers/systematic-debugging",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T11:16:10.558Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-21T11:02:05.291Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-12-21T11:03:00.457722+00:00"
      },
      {
        "provider": "Runlayer",
        "slug": "runlayer",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-02-26T16:20:24.188Z"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T09:07:38.991Z"
      }
    ]
  },
  {
    "id": "mattpocock/skills/tdd",
    "name": "TDD",
    "slug": "mattpocock-skills-tdd",
    "source": "mattpocock/skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Low Risk",
    "snykRisk": "low",
    "url": "https://www.skills.sh/mattpocock/skills/tdd",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T10:02:26.624Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-12T20:39:01.291Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-12-22T10:02:07.715246+00:00"
      },
      {
        "provider": "Runlayer",
        "slug": "runlayer",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-02-26T16:48:27.543Z"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T07:21:42.096Z"
      }
    ]
  },
  {
    "id": "mattpocock/skills/teach",
    "name": "Teach",
    "slug": "mattpocock-skills-teach",
    "source": "mattpocock/skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Med Risk",
    "snykRisk": "medium",
    "url": "https://www.skills.sh/mattpocock/skills/teach",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T10:10:42.482Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-22T10:01:14.759Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-12-22T10:10:09.617674+00:00"
      }
    ]
  },
  {
    "id": "obra/superpowers/test-driven-development",
    "name": "Test Driven Development",
    "slug": "obra-superpowers-test-driven-development",
    "source": "obra/superpowers",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Low Risk",
    "snykRisk": "low",
    "url": "https://www.skills.sh/obra/superpowers/test-driven-development",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T11:15:39.515Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-21T11:03:15.071Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-12-21T11:02:56.461041+00:00"
      },
      {
        "provider": "Runlayer",
        "slug": "runlayer",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-02-26T16:22:24.697Z"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T09:40:40.116Z"
      }
    ]
  },
  {
    "id": "mattpocock/skills/to-questionnaire",
    "name": "To Questionnaire",
    "slug": "mattpocock-skills-to-questionnaire",
    "source": "mattpocock/skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Low Risk",
    "snykRisk": "low",
    "url": "https://www.skills.sh/mattpocock/skills/to-questionnaire",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T10:04:07.270Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-22T10:01:16.042Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-12-22T10:03:33.268095+00:00"
      }
    ]
  },
  {
    "id": "mattpocock/skills/to-spec",
    "name": "To Spec",
    "slug": "mattpocock-skills-to-spec",
    "source": "mattpocock/skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Low Risk",
    "snykRisk": "low",
    "url": "https://www.skills.sh/mattpocock/skills/to-spec",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T10:04:11.801Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-08-19T13:27:02.478Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-12-22T10:02:07.893487+00:00"
      }
    ]
  },
  {
    "id": "mattpocock/skills/to-tickets",
    "name": "To Tickets",
    "slug": "mattpocock-skills-to-tickets",
    "source": "mattpocock/skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Med Risk",
    "snykRisk": "medium",
    "url": "https://www.skills.sh/mattpocock/skills/to-tickets",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T11:02:45.078Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-11-29T20:33:16.987Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-12-22T11:02:04.421726+00:00"
      }
    ]
  },
  {
    "id": "mattpocock/skills/triage",
    "name": "Triage",
    "slug": "mattpocock-skills-triage",
    "source": "mattpocock/skills",
    "gen": "Fail",
    "socket": "Pass",
    "snyk": "Critical Risk",
    "snykRisk": "critical",
    "url": "https://www.skills.sh/mattpocock/skills/triage",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "fail",
        "riskLevel": "HIGH",
        "auditedAt": "2026-12-22T10:02:27.673Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-22T10:01:14.651Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "fail",
        "riskLevel": "CRITICAL",
        "auditedAt": "2026-12-22T10:12:45.419887+00:00"
      }
    ]
  },
  {
    "id": "pbakaus/impeccable/typeset",
    "name": "Typeset",
    "slug": "pbakaus-impeccable-typeset",
    "source": "pbakaus/impeccable",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Low Risk",
    "snykRisk": "low",
    "url": "https://www.skills.sh/pbakaus/impeccable/typeset",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-04-10T23:35:25.078Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-04-10T23:36:15.219Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-04-10T23:35:19.736376+00:00"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-15T23:44:46.360Z"
      }
    ]
  },
  {
    "id": "nextlevelbuilder/ui-ux-pro-max-skill/ui-ux-pro-max",
    "name": "UI UX Pro Max",
    "slug": "nextlevelbuilder-ui-ux-pro-max-skill-ui-ux-pro-max",
    "source": "nextlevelbuilder/ui-ux-pro-max-skill",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Low Risk",
    "snykRisk": "low",
    "url": "https://www.skills.sh/nextlevelbuilder/ui-ux-pro-max-skill/ui-ux-pro-max",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-27T22:19:48.395Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-27T22:19:13.851Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-12-27T22:18:48.586732+00:00"
      },
      {
        "provider": "Runlayer",
        "slug": "runlayer",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-03-10T08:10:08.640Z"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-04-16T08:39:46.516Z"
      }
    ]
  },
  {
    "id": "xixu-me/skills/use-my-browser",
    "name": "Use My Browser",
    "slug": "xixu-me-skills-use-my-browser",
    "source": "xixu-me/skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "High Risk",
    "snykRisk": "high",
    "url": "https://www.skills.sh/xixu-me/skills/use-my-browser",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-21T14:01:34.454Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-10-04T15:12:11.298Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "fail",
        "riskLevel": "HIGH",
        "auditedAt": "2026-12-21T14:01:00.194417+00:00"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T01:40:17.961Z"
      }
    ]
  },
  {
    "id": "obra/superpowers/using-git-worktrees",
    "name": "Using Git Worktrees",
    "slug": "obra-superpowers-using-git-worktrees",
    "source": "obra/superpowers",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Critical Risk",
    "snykRisk": "critical",
    "url": "https://www.skills.sh/obra/superpowers/using-git-worktrees",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T11:04:17.627Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-22T11:03:39.756Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "fail",
        "riskLevel": "CRITICAL",
        "auditedAt": "2026-12-22T11:03:38.362946+00:00"
      },
      {
        "provider": "Runlayer",
        "slug": "runlayer",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-02-26T16:23:00.565Z"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T11:12:25.282Z"
      }
    ]
  },
  {
    "id": "obra/superpowers/using-superpowers",
    "name": "Using Superpowers",
    "slug": "obra-superpowers-using-superpowers",
    "source": "obra/superpowers",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Low Risk",
    "snykRisk": "low",
    "url": "https://www.skills.sh/obra/superpowers/using-superpowers",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T11:04:20.455Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-12T22:29:03.145Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-12-22T11:03:38.491589+00:00"
      },
      {
        "provider": "Runlayer",
        "slug": "runlayer",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-03-11T09:03:06.094Z"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T09:40:16.160Z"
      }
    ]
  },
  {
    "id": "vercel-labs/agent-skills/vercel-composition-patterns",
    "name": "Vercel Composition Patterns",
    "slug": "vercel-labs-agent-skills-vercel-composition-patterns",
    "source": "vercel-labs/agent-skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Low Risk",
    "snykRisk": "low",
    "url": "https://www.skills.sh/vercel-labs/agent-skills/vercel-composition-patterns",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T12:10:38.519Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-22T11:17:44.863Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-12-22T12:10:10.051571+00:00"
      },
      {
        "provider": "Runlayer",
        "slug": "runlayer",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-02-25T17:21:26.493Z"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T08:31:55.513Z"
      }
    ]
  },
  {
    "id": "vercel-labs/agent-skills/vercel-react-best-practices",
    "name": "Vercel React Best Practices",
    "slug": "vercel-labs-agent-skills-vercel-react-best-practices",
    "source": "vercel-labs/agent-skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Low Risk",
    "snykRisk": "low",
    "url": "https://www.skills.sh/vercel-labs/agent-skills/vercel-react-best-practices",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T11:22:25.899Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-22T11:17:17.088Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-12-22T11:21:34.101715+00:00"
      },
      {
        "provider": "Runlayer",
        "slug": "runlayer",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-03-12T20:50:34.447Z"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-15T21:06:36.168Z"
      }
    ]
  },
  {
    "id": "vercel-labs/agent-skills/vercel-react-native-skills",
    "name": "Vercel React Native Skills",
    "slug": "vercel-labs-agent-skills-vercel-react-native-skills",
    "source": "vercel-labs/agent-skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Low Risk",
    "snykRisk": "low",
    "url": "https://www.skills.sh/vercel-labs/agent-skills/vercel-react-native-skills",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T12:10:36.136Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-21T11:15:52.751Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-12-22T12:10:09.434059+00:00"
      },
      {
        "provider": "Runlayer",
        "slug": "runlayer",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-02-25T17:22:59.773Z"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T08:51:10.678Z"
      }
    ]
  },
  {
    "id": "obra/superpowers/verification-before-completion",
    "name": "Verification Before Completion",
    "slug": "obra-superpowers-verification-before-completion",
    "source": "obra/superpowers",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Low Risk",
    "snykRisk": "low",
    "url": "https://www.skills.sh/obra/superpowers/verification-before-completion",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T11:15:40.495Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-09-16T13:15:45.090Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-12-22T13:25:45.177632+00:00"
      },
      {
        "provider": "Runlayer",
        "slug": "runlayer",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-02-26T16:22:59.222Z"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T10:25:20.939Z"
      }
    ]
  },
  {
    "id": "mattpocock/skills/wait-what",
    "name": "Wait What",
    "slug": "mattpocock-skills-wait-what",
    "source": "mattpocock/skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Low Risk",
    "snykRisk": "low",
    "url": "https://www.skills.sh/mattpocock/skills/wait-what",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T10:04:00.700Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-22T10:01:14.666Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-12-22T10:03:33.324166+00:00"
      }
    ]
  },
  {
    "id": "mattpocock/skills/wayfinder",
    "name": "Wayfinder",
    "slug": "mattpocock-skills-wayfinder",
    "source": "mattpocock/skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Med Risk",
    "snykRisk": "medium",
    "url": "https://www.skills.sh/mattpocock/skills/wayfinder",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T11:09:11.465Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-21T10:01:04.691Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-12-22T11:02:04.360894+00:00"
      }
    ]
  },
  {
    "id": "vercel-labs/agent-skills/web-design-guidelines",
    "name": "Web Design Guidelines",
    "slug": "vercel-labs-agent-skills-web-design-guidelines",
    "source": "vercel-labs/agent-skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Low Risk",
    "snykRisk": "low",
    "url": "https://www.skills.sh/vercel-labs/agent-skills/web-design-guidelines",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T11:58:05.757Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-21T10:00:48.713Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-12-22T11:57:21.298234+00:00"
      },
      {
        "provider": "Runlayer",
        "slug": "runlayer",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-02-26T16:11:28.174Z"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T08:03:39.187Z"
      }
    ]
  },
  {
    "id": "anthropics/skills/webapp-testing",
    "name": "Webapp Testing",
    "slug": "anthropics-skills-webapp-testing",
    "source": "anthropics/skills",
    "gen": "Safe",
    "socket": "Warn",
    "snyk": "Med Risk",
    "snykRisk": "medium",
    "url": "https://www.skills.sh/anthropics/skills/webapp-testing",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T11:20:44.616Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "warn",
        "auditedAt": "2026-09-14T14:52:38.314Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-12-22T11:20:13.384082+00:00"
      },
      {
        "provider": "Runlayer",
        "slug": "runlayer",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-02-26T16:22:25.944Z"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T10:18:16.373Z"
      }
    ]
  },
  {
    "id": "heygen-com/hyperframes/website-to-hyperframes",
    "name": "Website To Hyperframes",
    "slug": "heygen-com-hyperframes-website-to-hyperframes",
    "source": "heygen-com/hyperframes",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Med Risk",
    "snykRisk": "medium",
    "url": "https://www.skills.sh/heygen-com/hyperframes/website-to-hyperframes",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-05-26T19:48:03.252Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-05-26T19:48:42.484Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-05-26T19:47:48.550430+00:00"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T19:04:10.681Z"
      }
    ]
  },
  {
    "id": "mattpocock/skills/wizard",
    "name": "Wizard",
    "slug": "mattpocock-skills-wizard",
    "source": "mattpocock/skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "High Risk",
    "snykRisk": "high",
    "url": "https://www.skills.sh/mattpocock/skills/wizard",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T12:05:42.625Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-21T10:01:05.120Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "fail",
        "riskLevel": "HIGH",
        "auditedAt": "2026-12-22T11:02:04.299820+00:00"
      }
    ]
  },
  {
    "id": "mattpocock/skills/writing-for-agents",
    "name": "Writing For Agents",
    "slug": "mattpocock-skills-writing-for-agents",
    "source": "mattpocock/skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Low Risk",
    "snykRisk": "low",
    "url": "https://www.skills.sh/mattpocock/skills/writing-for-agents",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T10:04:14.930Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-22T10:01:15.617Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-12-22T10:03:33.395509+00:00"
      }
    ]
  },
  {
    "id": "obra/superpowers/writing-plans",
    "name": "Writing Plans",
    "slug": "obra-superpowers-writing-plans",
    "source": "obra/superpowers",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Low Risk",
    "snykRisk": "low",
    "url": "https://www.skills.sh/obra/superpowers/writing-plans",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T11:16:22.603Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-13T22:22:03.059Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-12-12T22:23:05.790122+00:00"
      },
      {
        "provider": "Runlayer",
        "slug": "runlayer",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-03-12T09:03:33.249Z"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-04-16T09:51:12.541Z"
      }
    ]
  },
  {
    "id": "obra/superpowers/writing-skills",
    "name": "Writing Skills",
    "slug": "obra-superpowers-writing-skills",
    "source": "obra/superpowers",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Med Risk",
    "snykRisk": "medium",
    "url": "https://www.skills.sh/obra/superpowers/writing-skills",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T11:04:22.801Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-12-13T22:29:27.679Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "warn",
        "riskLevel": "MEDIUM",
        "auditedAt": "2026-12-22T11:03:38.613010+00:00"
      },
      {
        "provider": "Runlayer",
        "slug": "runlayer",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-02-26T16:23:08.164Z"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T09:40:37.531Z"
      }
    ]
  },
  {
    "id": "anthropics/skills/xlsx",
    "name": "Xlsx",
    "slug": "anthropics-skills-xlsx",
    "source": "anthropics/skills",
    "gen": "Safe",
    "socket": "Pass",
    "snyk": "Low Risk",
    "snykRisk": "low",
    "url": "https://www.skills.sh/anthropics/skills/xlsx",
    "partners": [
      {
        "provider": "Gen Agent Trust Hub",
        "slug": "agent-trust-hub",
        "status": "pass",
        "riskLevel": "SAFE",
        "auditedAt": "2026-12-22T12:01:58.774Z"
      },
      {
        "provider": "Socket",
        "slug": "socket",
        "status": "pass",
        "auditedAt": "2026-11-17T22:06:37.887Z"
      },
      {
        "provider": "Snyk",
        "slug": "snyk",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-12-22T12:01:17.885485+00:00"
      },
      {
        "provider": "Runlayer",
        "slug": "runlayer",
        "status": "pass",
        "riskLevel": "LOW",
        "auditedAt": "2026-02-26T16:22:17.552Z"
      },
      {
        "provider": "ZeroLeaks",
        "slug": "zeroleaks",
        "status": "pass",
        "riskLevel": "NONE",
        "auditedAt": "2026-04-16T10:18:16.929Z"
      }
    ]
  }
]

export function getAuditByDocsUrl(docsUrl: string): AuditRow | undefined {
  return audits.find((row) => row.url === docsUrl)
}
