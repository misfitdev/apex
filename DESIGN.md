---
name: Misfit Development
description: A shared identity for the Misfit Development homepage and Notes.
colors:
  flyer-paper: "#c4c4c4"
  flyer-cutout: "#eeeeee"
  flyer-ink: "#171717"
  flyer-pink: "#ff76ae"
  flyer-clipping: "#d7d7d7"
  link: "#3035a2"
  panel: "#222465"
  panel-ink: "#f4f4ff"
  panel-copy: "#dce1ff"
  motif-band: "#454a95"
  surface: "#eeeffc"
  dark-page: "#17192e"
  dark-ink: "#eceeff"
  dark-muted: "#b6bad5"
  dark-rule: "#414561"
  dark-link: "#b6bfff"
  dark-surface: "#242744"
  page: "#f7f8ff"
  ink: "#1d2142"
  muted: "#555b76"
  rule: "#cdd1e7"
typography:
  flyerMarker:
    fontFamily: '"Permanent Marker", "Bricolage Grotesque", system-ui, sans-serif'
    fontWeight: 400
  flyerTitle:
    fontFamily: '"Rubik Dirt", "Bricolage Grotesque", system-ui, sans-serif'
    fontWeight: 400
  flyerPen:
    fontFamily: '"Caveat", cursive'
    fontWeight: 700
  display:
    fontFamily: '"Bricolage Grotesque", system-ui, sans-serif'
    fontSize: "clamp(2.35rem, 8.15vw, 6rem)"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "-0.04em"
  headline:
    fontFamily: '"Bricolage Grotesque", system-ui, sans-serif'
    fontSize: "clamp(2.4rem, 6vw, 4.5rem)"
    fontWeight: 800
    lineHeight: 1.04
    letterSpacing: "-0.04em"
  title:
    fontFamily: '"Bricolage Grotesque", system-ui, sans-serif'
    fontSize: "1.65rem"
    fontWeight: 750
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  body:
    fontFamily: "system-ui, sans-serif"
    fontSize: "1rem"
    lineHeight: 1.6
  article:
    fontFamily: "system-ui, sans-serif"
    fontSize: "1.0625rem"
    lineHeight: 1.75
  label:
    fontFamily: "system-ui, sans-serif"
    fontSize: "0.9375rem"
    lineHeight: 1.6
rounded:
  square: "0"
  brand-mark: "6px"
spacing:
  page-gutter: "1.5rem"
  phone-gutter: "1rem"
  section-gap: "clamp(2.5rem, 7vw, 6rem)"
  section-padding: "clamp(2.5rem, 5vw, 4rem)"
  banner-padding: "clamp(2rem, 6vw, 4.5rem)"
  row-padding: "0.65rem 0 0.8rem"
components:
  masthead:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    height: "5.25rem"
  banner:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.panel-ink}"
    typography: "{typography.display}"
    rounded: "{rounded.square}"
    padding: "{spacing.banner-padding}"
  notes-link:
    textColor: "{colors.muted}"
    typography: "{typography.body}"
  index-list:
    textColor: "{colors.muted}"
    typography: "{typography.body}"
    padding: "{spacing.row-padding}"
  article-heading:
    textColor: "{colors.ink}"
    typography: "{typography.headline}"
    width: "68ch"
  site-footer:
    textColor: "{colors.muted}"
    typography: "{typography.label}"
    padding: "1.25rem 0 2rem"
---

# Design System for Misfit Development

## Overview

**Creative North Star: "Shared editorial identity"**

The apex pairs oversized display type with a cropped tone-on-tone band. Notes uses the same masthead, footer, and type on a quieter reading surface. The cut in the small M borrows from punk record-sleeve lettering.

**Key Characteristics**

- Cool paper and dark indigo with system dark-mode counterparts.
- An emphatic display face paired with system text at reading sizes.
- Underlined links, thin rules, and open lists.

## Colors

### Primary

- **Indigo Link** identifies inline links on paper.
- **Indigo Panel** anchors the banner and the brand mark. **Panel Ink** carries the headline. **Pale Periwinkle** carries the introduction and also appears on the brand mark, selected text, and code blocks.
- **Motif Band** draws a single tone-on-tone cut on the far edge of the apex banner.

### Neutral

- **Cool Paper** is the shared page canvas. **Navy Ink** carries headings, reading text, and masthead links.
- **Slate** carries metadata and list descriptions. **Pale Rule** divides sections and rows.

## Typography

The homepage flyer uses Permanent Marker for scrawled lettering, Rubik Dirt for distressed headlines, and Caveat for ballpoint-style descriptions and links. Its palette is gray paper, black ink, and an oversized pink title scrap.

Use locally hosted Bricolage Grotesque for headings and the system stack for prose and navigation. The banner title runs at weight 800 with tight leading. Article titles share its weight and tracking with looser leading. Section titles use weight 750. Entry links use weight 700, and dates use tabular numerals.

## Layout

Center the shell at up to 68rem with 1.5rem side gutters. Public work and the Notes link share a 1.5:1 grid that stacks at 42rem. The Notes archive switches from date and title columns to stacked rows at 36rem. At 30rem, the shell moves to 1rem gutters, the masthead can wrap naturally, and the banner treatment scales down. Article prose uses a 68ch maximum measure.

## Elevation & Depth

Color and thin horizontal rules define the flat page. The banner uses a single clipped shape.

## Shapes

The banner and reading surfaces have square corners. The 32px brand mark has a 6px radius. The right-edge band motif occupies 25% of the banner, narrows to 18% at 42rem, and becomes a 2.75rem × 2.5rem corner crop at 30rem.

## Components

- **Masthead.** The linked brand mark and name sit opposite two underlined navigation links.
- **Banner.** Display lettering and a short introduction sit inside the indigo panel. Keep the motif decorative and aligned to the far edge.
- **Archive and project lists.** Section headings use a 1px rule. Rows pair a bold underlined title with a muted description. The apex Notes section links to the separate publication.
- **Article heading.** A compact date precedes the balanced title. Prose and code follow in a narrow reading column.
- **Footer.** A single rule anchors muted publisher text and a clearly underlined external link.

## Do's and Don'ts

### Do

- Do keep text links underlined and strengthen the underline on hover.
- Do show a 2px keyboard focus outline with a 4px offset.

### Don't

- Don't place copy over the cropped motif.
- Don't add shadows or frames to index rows.
