"use client"

import { useSyncExternalStore } from "react"

type Theme = "dark" | "light"

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme
  try {
    localStorage.setItem("ss-theme", theme)
    // Mintlify docs (/docs, same origin) read their theme from "isDarkMode".
    // Mirror our choice so the docs follow the site's dark/light mode.
    localStorage.setItem("isDarkMode", theme)
  } catch {
    /* private mode, theme still applies for the session */
  }
}

function subscribe(onStoreChange: () => void) {
  const observer = new MutationObserver(onStoreChange)
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  })
  return () => observer.disconnect()
}

function getTheme(): Theme {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark"
}

function getServerTheme(): Theme {
  return "dark"
}

/* Stark half-circle glyph. Rotates 180° between themes; the mark itself
   stays monochrome so it reads in both. */
function Glyph({ theme }: { theme: Theme }) {
  return (
    <svg
      aria-hidden
      width="14"
      height="14"
      viewBox="0 0 14 14"
      style={{
        display: "block",
        transform: theme === "light" ? "rotate(180deg)" : "none",
        transition: "transform 200ms cubic-bezier(0.22, 1, 0.36, 1)",
      }}
    >
      <circle cx="7" cy="7" r="6" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M 7 1 A 6 6 0 0 1 7 13 Z" fill="currentColor" />
    </svg>
  )
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getTheme, getServerTheme)
  const next: Theme = theme === "light" ? "dark" : "light"

  return (
    <button
      type="button"
      className="ss-theme-toggle"
      aria-label={`Switch to ${next} mode`}
      title={`Switch to ${next} mode`}
      onClick={() => applyTheme(next)}
    >
      <Glyph theme={theme} />
    </button>
  )
}
