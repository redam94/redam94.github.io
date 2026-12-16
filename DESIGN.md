---
name: Matthew Reda
description: Portfolio and technical blog of a data scientist in Bayesian measurement, shown like products on calm stages.
colors:
  field-olive: "#606d3d"
  field-olive-bright: "#c3cf8f"
  ink: "#1d1d1f"
  graphite: "#6e6e73"
  silver: "#a1a1a6"
  rule: "#d2d2d7"
  rule-dark: "#424245"
  mist: "#f5f5f7"
  white: "#ffffff"
  black: "#000000"
  nav-glass: "rgba(22, 22, 23, 0.8)"
  chart-gold: "#b8860b"
  chart-steel: "#4a6d8a"
  chart-rust: "#a04535"
typography:
  display:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Display, Inter, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(44px, 7.6vw, 88px)"
    fontWeight: 600
    lineHeight: 1.03
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Display, Inter, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(32px, 4.6vw, 48px)"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.022em"
  title:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Display, Inter, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(26px, 2.8vw, 32px)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.022em"
  lede:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Display, Inter, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(19px, 2.2vw, 24px)"
    fontWeight: 400
    lineHeight: 1.38
    letterSpacing: "-0.015em"
  body:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Text, Inter, Helvetica Neue, Arial, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.47
    letterSpacing: "-0.011em"
  body-prose:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Text, Inter, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: "-0.011em"
  label:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Text, Inter, Helvetica Neue, Arial, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.35
  nav:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Text, Inter, Helvetica Neue, Arial, sans-serif"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.2
  mono:
    fontFamily: "ui-monospace, SF Mono, JetBrains Mono, Menlo, Consolas, monospace"
    fontSize: "0.9em"
    fontWeight: 400
    fontFeature: "tnum"
rounded:
  hairline: "4px"
  inset: "16px"
  record: "18px"
  tile: "28px"
  pill: "980px"
spacing:
  gutter: "clamp(16px, 4vw, 22px)"
  section: "clamp(72px, 10vw, 128px)"
  tile-gap: "20px"
  tile-pad: "clamp(28px, 3.4vw, 44px)"
  container: "1080px"
  container-narrow: "820px"
  reading-column: "48rem"
components:
  button-primary:
    backgroundColor: "{colors.field-olive}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    padding: "11px 22px"
  button-primary-on-dark:
    backgroundColor: "{colors.field-olive-bright}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "11px 22px"
  text-link:
    textColor: "{colors.field-olive}"
  tile-light:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.tile}"
    padding: "{spacing.tile-pad}"
  tile-dark:
    backgroundColor: "{colors.black}"
    textColor: "{colors.mist}"
    rounded: "{rounded.tile}"
    padding: "{spacing.tile-pad}"
  record:
    textColor: "{colors.ink}"
    rounded: "{rounded.record}"
    padding: "6px 20px 8px"
  chip:
    textColor: "{colors.field-olive}"
    rounded: "{rounded.pill}"
    padding: "2px 10px"
  tag:
    backgroundColor: "{colors.mist}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "6px 16px"
  tag-hover:
    backgroundColor: "{colors.field-olive}"
    textColor: "{colors.white}"
  nav-bar:
    backgroundColor: "{colors.nav-glass}"
    textColor: "{colors.mist}"
    height: "48px"
---

# Design System: Matthew Reda

## Overview

**Creative North Star: "The Measured Showroom"**

The work is shown the way a careful manufacturer shows a product: one thing at a time, on a calm stage, with plenty of room around it. Pages are built from full-width bands that alternate between white, mist and black. Each band holds one idea, introduced by a large, tightly set headline and a softer lede, then shown through a real artifact: a ridgeline plot, a line figure, a spec table, a record of facts. The interface stays out of the way so the evidence can lead.

Everything is calm and exact. There is one accent color, Field Olive, and it marks what can be acted on or what the eye should land on in a figure. Depth comes from the change of surface, not from shadows. Shapes are soft (large tile radii, pill buttons) so the precision never reads as cold. Motion is rare and purposeful, such as the ridgelines rising once on entry, and it switches off under reduced motion.

The blog and About pages are the reading rooms of the same showroom: the same type, the same olive, the same mist panels, set in a single 48rem column for long-form reading with math, code and figures.

**Key Characteristics:**

- Alternating white, mist and black bands, one idea per band.
- One accent, Field Olive, darker on light surfaces and brighter on dark ones.
- Large semibold system display type with tight negative tracking.
- Flat surfaces: no drop shadows anywhere.
- Soft geometry: 28px tiles, 18px records, pill buttons and chips.
- Figures drawn in thin single-weight lines with the accent reserved for the point being made.

## Colors

A neutral grey scale with a single olive voice that changes brightness, never hue, between light and dark surfaces.

### Primary

- **Field Olive** (field-olive): the accent on light surfaces. Primary buttons, text links, list markers, focus outlines, chip text, and the highlighted series in figures.
- **Field Olive Bright** (field-olive-bright): the same accent on black surfaces. Buttons and links in dark tiles, the active ridgeline in the hero plot, and focus outlines inside the navigation and footer.

### Tertiary (figures only)

- **Chart Gold** (chart-gold), **Chart Steel** (chart-steel), **Chart Rust** (chart-rust): extra series colors for blog figures and callouts that need more than one highlighted group. They never appear in interface chrome.

### Neutral

- **Ink** (ink): primary text on light surfaces.
- **Graphite** (graphite): secondary text on light surfaces: ledes, meta lines, captions, dates.
- **Silver** (silver): secondary text on dark surfaces.
- **Mist** (mist): the soft grey band and panel background, and the primary text color on dark surfaces.
- **White** (white): the main reading surface.
- **Black** (black): hero, statement, contact and dark tile surfaces.
- **Rule** (rule): hairlines, table rows, record borders and dividers on light surfaces.
- **Rule Dark** (rule-dark): the same hairlines on dark surfaces.
- **Nav Glass** (nav-glass): the translucent sticky navigation, blurred and saturated over the page beneath.

### Named Rules

**The One Voice Rule.** Field Olive is the only accent in the interface. If something needs emphasis and olive is already used nearby, use weight or size instead of another color.

**The Same Hue Rule.** On dark surfaces the accent switches to Field Olive Bright; it never shifts toward another hue to gain contrast.

## Typography

**Display Font:** the system UI display face (SF Pro Display on Apple devices, with Inter, Helvetica Neue and Arial as fallbacks)
**Body Font:** the system UI text face (SF Pro Text, same fallbacks)
**Label/Mono Font:** ui-monospace (SF Mono, JetBrains Mono, Menlo) for code and tabular numbers

**Character:** One family doing all the work, the way a product page does: semibold and tightly tracked at large sizes, relaxed and neutral at reading sizes. No decorative faces.

### Hierarchy

- **Display**: the one hero headline per page, balanced across lines and capped at about 11em wide.
- **Headline**: section and group titles. Flagship sections go larger, up to clamp(40px, 6.4vw, 72px); the statement quote and contact heading use the same weight and tracking.
- **Title**: tile and card headings; 26px when tiles run three across.
- **Lede**: the softer graphite sentence under a headline, about 34em wide.
- **Body**: 17px with a 1.47 line height in the portfolio. Blog and About prose use body-prose (1.0625rem, 1.65 line height) and keep a measure of roughly 60 to 75 characters.
- **Label**: meta lines, captions, record rows, table detail, separated by thin vertical rules.
- **Nav**: navigation links, 12px on desktop and 14px in the mobile menu.
- **Mono**: inline code at 0.9em and every number in a data table or readout, with tabular figures.

### Named Rules

**The Tight Display Rule.** The larger the type, the tighter the tracking: -0.035em on the hero, -0.022em on headings, -0.011em on body text.

**The Tabular Numbers Rule.** Any number that is compared with another number uses tabular figures.

## Layout

Content sits in a 1080px container with a fluid gutter of clamp(16px, 4vw, 22px); narrower prose blocks use 820px, and blog and About pages use a 48rem reading column. Sections breathe with clamp(72px, 10vw, 128px) of vertical padding, so each band reads as its own stage.

Tiles sit in two-column grids (three for smaller groups) with a 20px gap. Breakpoints step down at 960px (three columns become two), 800px (everything stacks to one column, tables turn into stacked entries, backdrops swap to smaller images) and 640px (the wide navigation items drop away). Flagship sections center their copy; groups, tiles and reading pages are left aligned.

### Named Rules

**The One Idea Per Band Rule.** A band introduces one thing. If a section needs two headlines, it is two bands.

## Elevation & Depth

The system is flat. There are no box shadows. Depth comes from three places only: the change between white, mist and black surfaces; hairline rules and borders; and the translucent navigation, which blurs the page beneath it. Black bands may carry a generated photographic backdrop, masked into the black so it has no visible edge and falls back to plain black if the image fails.

### Named Rules

**The No Shadow Rule.** Never add a drop shadow. If an element needs to stand apart, put it on a different surface or give it a hairline border.

## Shapes

Corners are generous and consistent. Large containers (tiles, the About page panel) use a 28px radius; records, which are smaller framed fact lists inside tiles, use 18px; images and code blocks in posts use 16px. Buttons, chips, tags and the skip link are full pills. Focus outlines take a 4px radius. Lines in figures are single weight with round joins.

## Components

### Buttons

Calm and exact: a solid pill with no border and no shadow.

- **Shape:** full pill (980px radius).
- **Primary:** Field Olive with white text on light surfaces; Field Olive Bright with ink text on dark surfaces; 17px text with 11px by 22px padding.
- **Hover / Focus:** hover brightens slightly (brightness 1.1 over 0.2s). Focus shows a 2px accent outline offset by 2 to 3px.
- **Companion link:** buttons are usually paired with a plain accent text link that underlines on hover.

### Chips

- **Style:** a pill with a 16 percent tint of the accent behind accent-colored text, 500 weight. Used for status and labels inside tiles.
- **Blog tags:** mist pills with ink text that fill with Field Olive and turn white on hover.

### Cards / Containers

- **Corner Style:** 28px for tiles, 18px for records.
- **Background:** white, mist or black, chosen to contrast with the band the tile sits on.
- **Shadow Strategy:** none (see Elevation & Depth).
- **Border:** tiles have none; records use a 1px rule border.
- **Internal Padding:** clamp(28px, 3.4vw, 44px) top and clamp(24px, 3.4vw, 44px) on the sides.

### Navigation

- **Style:** a 48px sticky bar of Nav Glass with a 20px backdrop blur and 180 percent saturation. The name sits on the left in 15px semibold; links sit on the right at 12px in mist at 80 percent opacity, turning white on hover. The current page shows in full white. On mobile the links fold into a menu button.

### Post list

- **Style:** each post is a list row divided by a hairline: the title in 20 to 22px ink that turns olive on hover, a date line, then a graphite description.

### Ridgeline plot (signature)

The hero figure: a stack of posterior-style ridgelines in thin light strokes on black. Hovering or focusing one ridge brightens it to Field Olive Bright and dims the rest; the ridges rise once on entry with a staggered 45ms delay and stay still under reduced motion.

### Line figures (signature)

Diagrams and charts drawn in single-weight ink lines, muted grey for context, and the accent (or its 16 and 36 percent tints) for the point being made. They pick up the surface color of their band, so the same figure works on white, mist and black.

## Do's and Don'ts

### Do:

- **Do** alternate white, mist and black bands, with one idea per band and clamp(72px, 10vw, 128px) of vertical padding.
- **Do** use Field Olive for every actionable element on light surfaces and Field Olive Bright on dark ones.
- **Do** show real artifacts (plots, figures, records, tables) as the evidence for each section.
- **Do** keep reading text to roughly 60 to 75 characters per line.
- **Do** show a 2px accent focus outline on every link and button.
- **Do** honor reduced motion: any entry animation must switch off.

### Don't:

- **Don't** add drop shadows; use a surface change or a hairline instead.
- **Don't** introduce a second interface accent color; Chart Gold, Steel and Rust are for figures only.
- **Don't** add new fonts; the system UI stack and ui-monospace cover every role.
- **Don't** use sharp corners on tiles or panels; the system's radii are 28px, 18px and 16px.
- **Don't** add a dark mode for the blog; the light theme is pinned on purpose.
