import type { Metadata } from "next"
import { Suspense } from "react"
import { JetBrains_Mono, Inter } from "next/font/google"
import "./globals.css"
import { Nav } from "@/components/Nav"
import { Footer } from "@/components/Footer"
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"
import { GoogleAnalytics } from "@next/third-parties/google"
import { GoogleAnalyticsPageViews } from "@/components/GoogleAnalyticsPageViews"
import { JsonLd } from "@/components/JsonLd"
import { orgJsonLd, websiteJsonLd } from "@/lib/seo"

// Public GA4 measurement ID. Override with NEXT_PUBLIC_GA_MEASUREMENT_ID if needed.
// Fallback keeps production collecting immediately after merge without extra env setup.
const gaMeasurementId =
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? "G-KD0X9TF7BH"

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
})

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: {
    default: "Solid State: AI Agent Skills Marketplace",
    template: "%s | Solid State",
  },
  description:
    "A skill is packaged judgment. Browse, install, and publish skills for any agent runtime: Claude Code, Grok, Cursor, Codex, and other spec-compliant agents. No fake installs.",
  keywords: ["AI agent skills", "Claude skills", "Claude Code", "Grok", "Cursor", "Codex", "OpenClaw", "skills marketplace", "agent tools"],
  metadataBase: new URL("https://solidstate.cc"),
  alternates: {
    // Self-referencing canonical on every route. Relative "./" resolves
    // against metadataBase + the rendered route's path.
    canonical: "./",
  },
  openGraph: {
    type: "website",
    siteName: "Solid State",
    url: "https://solidstate.cc",
    title: "Solid State: AI Agent Skills Marketplace",
    description: "A skill is packaged judgment. The marketplace: sourced, licensed, no fake installs.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Solid State: AI Agent Skills Marketplace",
    description: "A skill is packaged judgment. The marketplace: sourced, licensed, no fake installs.",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${jetbrainsMono.variable} ${inter.variable} h-full`}
      style={{ fontFamily: "var(--font-inter), ui-sans-serif, system-ui, sans-serif" }}
    >
      <head>
        {/* Theme is applied pre-paint to avoid a flash. Dark is the default;
            light only when the visitor chose it. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var t=localStorage.getItem('ss-theme')==='light'?'light':'dark';if(t==='light')document.documentElement.dataset.theme='light';localStorage.setItem('isDarkMode',t);}catch(e){}",
          }}
        />
      </head>
      <body className="min-h-full flex flex-col" style={{ backgroundColor: "var(--bg)", color: "var(--fg)" }}>
        <JsonLd data={[orgJsonLd(), websiteJsonLd()]} />
        <a className="ss-skip-link" href="#main">Skip to content</a>
        <Nav />
        <main id="main" className="flex-1">{children}</main>
        <Footer />
        <Analytics />
        <SpeedInsights />
        <Suspense fallback={null}>
          <GoogleAnalyticsPageViews gaId={gaMeasurementId} />
        </Suspense>
      </body>
      <GoogleAnalytics gaId={gaMeasurementId} />
    </html>
  )
}
