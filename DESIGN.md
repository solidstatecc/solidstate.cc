---
name: Solid State
description: Stark monochrome directory for AI agent skills.
colors:
  field: "#000000"
  field-raised: "#0a0a0a"
  field-well: "#111111"
  field-hover: "#181818"
  hairline: "#222222"
  hairline-strong: "#333333"
  hairline-loud: "#444444"
  ink: "#ffffff"
  muted: "#a3a3a3"
  muted-dim: "#8a8a8a"
  ink-quiet: "#888888"
  light-field: "#ffffff"
  light-field-raised: "#f7f7f7"
  light-field-well: "#f1f1f1"
  light-field-hover: "#ebebeb"
  light-hairline: "#dedede"
  light-hairline-strong: "#cecece"
  light-hairline-loud: "#bdbdbd"
  light-ink: "#000000"
  light-muted: "#595959"
  light-muted-dim: "#6e6e6e"
  light-ink-quiet: "#6f6f6f"
typography:
  display:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "clamp(48px, 10vw, 120px)"
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "40px"
    fontWeight: 700
    letterSpacing: "-0.02em"
  title:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "13px"
    fontWeight: 700
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "12px"
    fontWeight: 600
    letterSpacing: "0.08em"
  button:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "13px"
    fontWeight: 400
    letterSpacing: "0.08em"
  input:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "13px"
    fontWeight: 400
  chip:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "12px"
    fontWeight: 500
    letterSpacing: "0.03em"
rounded:
  none: "0px"
  sm: "4px"
spacing:
  xs: "8px"
  sm: "16px"
  md: "24px"
  lg: "32px"
  xl: "48px"
  page: "1200px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.field}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "16px 28px"
  button-nav:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.field}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "8px 14px"
  button-subscribe:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.field}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "11px 18px"
  input:
    backgroundColor: "{colors.field}"
    textColor: "{colors.ink}"
    typography: "{typography.input}"
    rounded: "{rounded.none}"
    padding: "11px 12px"
  input-submit:
    backgroundColor: "{colors.field-raised}"
    textColor: "{colors.ink}"
    typography: "{typography.input}"
    rounded: "{rounded.sm}"
    padding: "10px 12px"
  card:
    backgroundColor: "{colors.field}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "28px"
  chip:
    backgroundColor: "{colors.field}"
    textColor: "{colors.ink}"
    typography: "{typography.chip}"
    rounded: "{rounded.sm}"
    padding: "6px 12px"
---

# Design System: Solid State

## Overview

**Creative North Star: "The Directory"**

Solid State is a catalog, not a campaign. The page is a black or white field, hairline rules, and type. Hierarchy comes from scale, weight, and spacing. Hue is not a tool here.

The visitor is mid-task. They need a skill they can trust, one install command, and a way out. Decoration that asks to be noticed is a defect. Dark is the default theme. Light is the same system with the field inverted.

**Key Characteristics:**
- Monochrome field: black, white, and a short gray ramp
- JetBrains Mono for labels, titles, and commands; Inter for body
- Hairline borders, square corners, no shadows
- One install artifact on the pages that sell a skill
- Dark default, light opt-in, both held to the same contrast floor

## Colors

The palette is a field and ink pair, plus a gray ramp for secondary text and rules. Dark and light swap the field and ink. They do not introduce a brand hue.

### Primary
- **Ink** (`#ffffff` on dark, `#000000` on light): primary text, filled buttons, focus rings, selection.

### Neutral
- **Field** (`#000000` dark, `#ffffff` light): page background.
- **Raised field** (`#0a0a0a` dark, `#f7f7f7` light): hover fills, submit fields, kit panels.
- **Well** (`#111111` dark, `#f1f1f1` light): code blocks, path chips, theme-toggle hover.
- **Hover fill** (`#181818` dark, `#ebebeb` light): menu dividers and quiet hover.
- **Hairline** (`#222222` dark, `#dedede` light): default borders.
- **Hairline strong** (`#333333` dark, `#cecece` light): submit field borders.
- **Hairline loud** (`#444444` dark, `#bdbdbd` light): faint leaderboard counts when installs are missing.
- **Muted** (`#a3a3a3` dark, `#595959` light): secondary body. Holds WCAG AA on the field.
- **Muted dim** (`#8a8a8a` dark, `#6e6e6e` light): de-emphasized labels and placeholders. Holds AA.
- **Quiet ink** (`#888888` dark, `#6f6f6f` light): metadata such as author lines.

`--ink-1` and `--ink-2` are decorative only. They fail AA for body text.

### Named Rules
**The No Hue Rule.** Hierarchy is weight, scale, and spacing. A new color is a bug unless it is a theme token already on this list.

**The Contrast Floor Rule.** Body and placeholder text stay at or above 4.5:1 against the field in both themes. Use `--muted` or `--muted-dim`, never `--ink-1`.

## Typography

**Display Font:** JetBrains Mono, with monospace fallback
**Body Font:** Inter, with ui-sans-serif and system-ui fallback
**Label Font:** JetBrains Mono, uppercase, tracked

Mono carries the catalog: names, counts, commands, nav. Inter carries reading copy on cards and long pages.

### Hierarchy
- **Display** (700, `clamp(48px, 10vw, 120px)`, 0.95, -0.03em): homepage wordmark only.
- **Headline** (700, 40px, -0.02em): inner-page titles such as thanks and kit pages.
- **Title** (700, 13px, -0.01em): skill card names.
- **Body** (400, 13px, 1.6): descriptions. Keep measure readable; skill detail copy stays in a narrow column.
- **Label** (600, 12px, 0.08em, uppercase): nav, form labels, kickers that already exist as catalog chrome.
- **Button** (400, 13px, 0.08em): kit buy buttons. Nav submit and subscribe stay 12px.
- **Input** (400, 13px): subscribe and submit fields, JetBrains Mono.
- **Chip** (500, 12px, 0.03em): submit platform toggles, title case.

Labels never drop below 12px.

## Layout

The catalog sits in a 1200px measure with 32px side padding. The sticky nav is 56px tall. Homepage hero padding is 120px 32px 80px. Density is the point: cards and rows pack, sections separate with hairlines rather than large empty bands.

Breakpoints in use:
- 1080px: desktop nav collapses to the disclosure menu
- 900px / 901px: skill detail sidebar stacks
- 768px: skills filter stacks above results
- 760px and 460px: footer 4-up to 2-up to 1-up
- 640px: toolbars and audit rows stack
- 560px: stats, forms, kit rows, and leaderboard tighten
- 480px: audits title shrinks

Coarse pointers grow the theme toggle to a 44px hit target. The glyph stays 14px.

## Elevation & Depth

The system is flat. Depth is a one-step field change (`--bg` to `--bg-2`) and a hairline, not a shadow. Sticky nav uses the field color and a bottom rule so content can pass under it.

**Shadow Vocabulary:** none.

### Named Rules
**The Flat Rule.** Do not add drop shadows, glass, or glow. If a surface needs to lift, change the field token or the border.

## Shapes

Corners are square. Cards, nav, subscribe fields, and primary buttons use 0 radius. A 4px radius appears on compact chips, copy buttons, and the submit form fields. Borders are 1px hairlines. Clipping is rare; tables that cannot fit scroll inside `.ss-table-scroll`.

## Components

### Buttons
Filled ink on the field. JetBrains Mono, uppercase, tracked. Primary buy buttons pad 16px 28px at 13px. Nav submit pads 8px 14px at 12px. Subscribe pads 11px 18px. Hover on text links drops opacity to 0.7. Focus is a 2px ink outline with 2px offset. Busy state uses wait cursor and 0.7 opacity.

### Chips
Platform chips are compact mono labels in title case, 12px, weight 500, 0.03em tracking. Submit platform toggles use 6px 12px padding, 4px radius, hairline border, and an ink border when selected.

### Cards / Containers
Skill cards are 28px padded blocks with a 1px hairline. Hover sets the border to ink. Homepage cards and rows hover to `--bg-2`. No shadow, no radius.

### Inputs / Fields
Subscribe email is the `input` token: square, field background, hairline border, 11px 12px padding, 13px mono. Submit fields are the `input-submit` token: `--bg-2`, `--border-2` hairline, 4px radius, 10px 12px padding, 13px mono. Focus brightens the border to ink. Labels are 12px uppercase mono.

### Navigation
Sticky 56px bar, hairline bottom, field background. Wordmark and links are 12 to 13px uppercase mono. Below 1080px the link row hides and a MENU disclosure opens a 220px field panel. Theme toggle is a 32px square with hairline border.

### Signature: install command
Skill detail ends in a copyable command. Copy is a compact mono button. The command is the artifact. Cards do not repeat it.

## Do's and Don'ts

### Do:
- **Do** keep the field monochrome and pull every color from the theme tokens.
- **Do** set labels and nav in JetBrains Mono at 12px or larger, uppercase, tracked. Keep install commands in the same mono face, at the stored case.
- **Do** use hairline borders and `--bg-2` for hover and raised surfaces.
- **Do** keep muted text on `--muted` or `--muted-dim` so both themes hold AA.
- **Do** give keyboard users the 2px ink focus ring and the skip link.

### Don't:
- **Don't** add a brand hue, gradient, glass, or drop shadow.
- **Don't** set body text in `--ink-1` or `--ink-2`.
- **Don't** shrink labels below 12px.
- **Don't** put the install command on catalog cards.
- **Don't** invent a second visual world for docs. Docs follow the same field, ink, and mono labels.
