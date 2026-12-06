---
name: staaash
description: A local-first capture library on a near-black canvas, with one acid-volt accent spent on exactly four things.
colors:
  volt: "#ccff00"
  volt-deep: "#b9e900"
  ink-on-volt: "#040d00"
  ink-on-volt-badge: "#0d1d00"
  canvas: "#080808"
  sidebar: "rgba(246, 243, 243, 0.01)"
  surface: "#141414"
  surface-2: "#1a1a19"
  border: "rgba(250, 255, 230, 0.06)"
  border-faint: "rgba(250, 255, 230, 0.04)"
  text: "#f5ffe1"
  text-secondary: "rgba(245, 255, 225, 0.55)"
  text-dim: "rgba(245, 255, 225, 0.4)"
  muted: "#494949"
  badge-bg: "rgba(246, 243, 243, 0.08)"
  hover: "rgba(246, 243, 243, 0.04)"
  chrome-fill: "rgba(32, 30, 30, 0.64)"
  chrome-line: "rgba(250, 255, 230, 0.1)"
  chrome-text: "#b6b6bc"
  ask-blue-bg: "rgba(79, 107, 237, 0.2)"
  ask-blue-border: "rgba(79, 107, 237, 0.1)"
  ask-blue-text: "#b4ccff"
  heart: "#ff4757"
  danger: "#e5484d"
typography:
  display:
    fontFamily: "Instrument Serif, serif"
    fontSize: "28px"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "normal"
  title:
    fontFamily: "Instrument Sans, sans-serif"
    fontSize: "14px"
    fontWeight: 500
    lineHeight: "20px"
    letterSpacing: "0.28px"
  body:
    fontFamily: "Instrument Sans, sans-serif"
    fontSize: "13.5px"
    fontWeight: 400
    lineHeight: 1.5
  control:
    fontFamily: "Instrument Sans, sans-serif"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "0.24px"
  label:
    fontFamily: "Instrument Sans, sans-serif"
    fontSize: "10px"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.6px"
rounded:
  xs: "4px"
  sm: "6px"
  md: "8px"
  ui: "10px"
  lg: "12px"
  card: "16px"
  xl: "18px"
  sheet: "20px"
  pill: "999px"
spacing:
  "50": "4px"
  "100": "8px"
  "150": "12px"
  "200": "16px"
  "250": "20px"
  "300": "24px"
components:
  button-secondary:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.text}"
    rounded: "{rounded.md}"
    padding: "6px 14px"
  button-primary:
    backgroundColor: "{colors.text}"
    textColor: "{colors.canvas}"
    rounded: "{rounded.md}"
    padding: "6px 14px"
  button-new:
    backgroundColor: "rgba(204, 255, 0, 0.1)"
    textColor: "{colors.volt}"
    typography: "{typography.control}"
    rounded: "{rounded.ui}"
    padding: "4px 10px"
  nav-row:
    textColor: "{colors.text}"
    typography: "{typography.title}"
    rounded: "{rounded.md}"
    padding: "8px"
    height: "32px"
  nav-row-active:
    backgroundColor: "{colors.volt}"
    textColor: "{colors.ink-on-volt}"
    rounded: "{rounded.md}"
    padding: "8px"
    height: "32px"
  tag-chip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.muted}"
    rounded: "{rounded.pill}"
    padding: "3px 10px"
  tag-chip-active:
    backgroundColor: "{colors.volt}"
    textColor: "{colors.ink-on-volt}"
    rounded: "{rounded.pill}"
    padding: "3px 10px"
  ask-bar:
    backgroundColor: "rgba(32, 30, 30, 0.92)"
    textColor: "{colors.text}"
    rounded: "{rounded.card}"
    padding: "11px"
    height: "48px"
  ask-chip:
    backgroundColor: "{colors.ask-blue-bg}"
    textColor: "{colors.ask-blue-text}"
    rounded: "{rounded.sm}"
    padding: "6px"
  key-cap:
    backgroundColor: "{colors.chrome-fill}"
    textColor: "{colors.chrome-text}"
    rounded: "{rounded.sm}"
    padding: "6px 7px"
  text-input:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.text}"
    rounded: "{rounded.ui}"
    padding: "9px 12px"
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.card}"
---

# Design System: staaash

## Overview

**Creative North Star: "The Field Kit"**

staaash is a precise working tool Mike reaches for in the middle of a task: find the reference, hand it to Claude, get back to work. The system is built like a well-packed kit. Everything has a fixed place, a measured size and one job, and nothing is decorative unless it helps him recognize a save faster.

The canvas is near-black (#080808) so saved images carry the colour. Chrome is quiet: warm cream text, hairlines at 4–6% opacity, small 12px controls. Against that, a handful of elements are deliberately tactile: the acid-volt accent, the + New button, the Ask bar. Those are the parts his hand looks for, so they get the contrast and the press feedback.

Values are pinned to the Figma file (Staaash "Everything", node 5181:38). Code comments that cite Figma node IDs record measured decisions, and are part of the system.

**Key Characteristics:**
- Dark-first, with a working light theme driven by the same tokens.
- One accent (Acid Volt), budgeted to four elements.
- Images forward; card chrome appears only on hover or focus.
- Keyboard-first: every primary action has a single-key shortcut.
- Figma parity to the pixel, including line boxes and stroke weights.

## Colors

A near-black, warm-neutral field with one electric accent and one reserved AI blue.

### Primary
- **Acid Volt** (`volt`): the active nav row, the + New button, the stored-locally status dot and an active tag. Nothing else.
- **Volt Deep** (`volt-deep`): the count badge inside the active nav row, so the number reads on volt.
- **Volt Ink** (`ink-on-volt`, `ink-on-volt-badge`): text and icons on volt fills.

### Secondary
- **Ask Blue** (`ask-blue-text`, `ask-blue-bg`, `ask-blue-border`): belongs only to Ask Staaash: the bar's "Ask Staaash" chip, the answer panel's label and the thinking orb.

### Tertiary
- **Heart Red** (`heart`): favourite hearts only.
- **Danger Red** (`danger`): destructive actions (Delete, Delete forever, dead links).

### Neutral
- **Ink Black** (`canvas`): the app background.
- **Sidebar Veil** (`sidebar`): a 1% cream wash over the canvas, layered rather than pre-flattened so it tracks the canvas.
- **Graphite** (`surface`) and **Graphite Raised** (`surface-2`): cards, inputs, menus, modals and the drawer sheet.
- **Warm Hairline** (`border`, `border-faint`): every divider and stroke.
- **Warm Cream** (`text`): primary text and icons.
- **Cream Secondary** (`text-secondary`): hints, field labels and empty-state lines. 5.8:1 on Graphite.
- **Cream Dim** (`text-dim`): counts, timestamps and the top bar's "• N bookmarks". Figma-pinned.
- **Ash** (`muted`): sidebar section labels and unselected tag text. Figma-pinned.
- **Chrome** (`chrome-fill`, `chrome-line`, `chrome-text`): small controls such as key caps, the segmented control and the Ask bar's inline buttons.

The light theme redefines these same tokens under `[data-theme='light']` (Ash Paper canvas #f2f2f0, white surfaces, ink text). Components never hard-code a dark value; they use a token that has a light counterpart.

### Named Rules
**The Four Volts Rule.** Volt appears on exactly four elements: the active nav row, + New, the stored-locally dot and an active tag. A fifth use spends the accent; find another way.

**The Ask Blue Rule.** Blue means "Claude is involved." It appears only on Ask Staaash surfaces, never as a general link or button colour.

**The Warm Hairline Rule.** Lines are cream at 4–6% opacity, never neutral grey. Greys read cold against the cream text.

## Typography

**Display Font:** Instrument Serif, italic only (with serif)
**Body Font:** Instrument Sans, weights 400/500/600 (with sans-serif)

**Character:** a precise grotesk for everything you operate, and one italic serif voice for moments that speak to you: empty states, the drop overlay and placeholder initials.

### Hierarchy
- **Display** (Instrument Serif italic 400, 28px): empty-state headings. The same voice at 30px for "Drop to staaash it" and 44px for card placeholder initials.
- **Title** (500, 14px, 20px line box, 0.28px tracking): sidebar rows, the top bar title and count.
- **Body** (400, 13.5px, 1.5): default text. Ask answers use 1.6 line-height.
- **Control** (500, 12px, 0.24px tracking): the segmented control, + New, key caps, chips and the bulk bar.
- **Label** (600, 10px, 0.6px tracking, uppercase): sidebar section labels (Library, Collections, Tags) and count badges.

### Named Rules
**The Ink-Box Rule.** Any text that clips (ellipsis rows) gets a line box tall enough for its descenders, as an even pixel value: 20px for 14px type. Never "tidy" it back to `line-height: 1`.

**The Two Families Rule.** Instrument Sans and Instrument Serif only. The serif is italic and reserved for empty or ambient moments, never controls.

## Layout

- **Frame:** a 264px sidebar (20px side padding) beside a main column. The sidebar collapses by sliding off to the left; the top bar then insets its toggle 62px to clear the window's traffic lights.
- **Top bar:** 70px tall, 20px padding, draggable as the window title bar. Title and count on the left; + New, Gallery/List and theme on the right (Figma's order, 5181:212 — + New at 1216, the segmented control at 1282, the trailing slot at 1388, which the app spends on the theme toggle).
- **Content:** 20px padding top and sides, 140px at the bottom so the floating Ask bar never covers the last row.
- **Gallery:** a masonry grid of uniform-width columns; each card keeps its image's native aspect ratio.
- **Floating layers, bottom up:** the Ask bar sits 16px from the bottom over an 86px blur band. The bulk bar floats 88px up, and the answer panel 78px up. Toasts drop in at the top centre.
- **Rhythm:** a 4px base (4, 8, 12, 16, 20, 24). Sidebar rows are 32px tall, 8px apart, and sections are separated by 20px.
- **Sidebar drag strip:** 48px at the top holds the traffic lights. No wordmark goes there, ever.

## Elevation & Depth

Depth comes from tone at rest: canvas, then Graphite, then Graphite Raised. Shadows appear only on layers that float above the library.

### Shadow Vocabulary
- **Bar lift** (`0 4px 8px rgba(3,3,3,0.2)`): the Ask bar.
- **Float** (`0 12px 36px rgba(0,0,0,0.5)` to `0 14px 40px rgba(0,0,0,0.5)`): the bulk bar and menus.
- **Panel** (`0 16px 48px rgba(0,0,0,0.55)`): the Ask answer panel.
- **Dialog** (`0 24px 80px rgba(0,0,0,0.6)`): modals.
- **Sheet** (`0 -12px 60px rgba(0,0,0,0.55), 0 -2px 18px rgba(0,0,0,0.35)`): the drawer rising from the bottom.

### Named Rules
**The Float-Only Shadow Rule.** Cards, rows and inputs are flat. A shadow means "this layer sits above the library and will go away."

## Shapes

Gently rounded and consistent by size: small controls 6px, rows and buttons 8px, inputs and the segmented control 10px, menus 12px, cards and the Ask bar 16px, the Ask panel and modals 18px, and the drawer sheet 20px on its top corners only. Tags, toasts, the bulk bar and status pills are full pills. Icons are one stroke family: round caps and joins, stroke 2.25 on a 24 grid (1.5 at 16px), matching Figma.

## Components

### Buttons
Quiet by default, tactile where it counts.
- **Secondary** (default): Graphite Raised with a Warm Hairline, 12.5px semibold. Hover steps the fill up one tone.
- **Primary:** cream fill with canvas-black text, one per dialog (Save, Import). Hover dims it 8%.
- **+ New:** the volt button. Volt text on a 10% volt wash in dark (a solid volt fill in light). It scales to 0.96 on press.
- **Icon buttons:** 24–30px squares that hold a tooltip, Cream Dim at rest and Cream on hover.
- **Destructive:** Danger Red text. An irreversible action asks once in place (the button turns solid red and names the count) before it runs.

### Chips
- **Tags (sidebar):** Graphite pills with a 6px hashed-colour dot and Ash text; a hairline appears on hover. Active tags turn volt and drop the dot.
- **Pills (on cards):** 11px semibold on a dark translucent fill, shown only inside the hover veil.

### Cards / Containers
- **Corner Style:** 16px.
- **Background:** the image fills the card; without one, a tinted gradient placeholder with grain and a serif initial.
- **Shadow Strategy:** none (see Elevation).
- **Chrome:** the title veil, tag pills, the select check and the heart sit hidden until hover or keyboard focus.
- **Meta row:** favicon, domain and time on a 24px row below the image.

### Inputs / Fields
- **Style:** Graphite Raised fill, Warm Hairline, 10px radius, 13.5px text.
- **Focus:** the border shifts to the focus ring colour (cream at 50%); no glow.
- **Ask bar input:** no box of its own. The whole bar's border brightens on focus.

### Navigation
- **Rows:** 32px, Title type, 16px icons at full strength. Hover is a 4% cream wash; active is the volt pill with a Volt Deep count badge.
- **Section labels:** Label type in Ash, with + and collapse controls on the right.
- **Footer:** Shortcuts, then the "Stored locally · N saved" pill with its glowing volt dot and the Settings button.

### Ask Staaash bar (signature component)
A 48px floating bar, 692px max, centred at the bottom of the library. It holds a passive "Ask Staaash" chip in Ask Blue (not a button), the input, "Filter by tag" or "Show answer" offers as key-cap-styled buttons, a clear ×, the live match count and the ⌘ / key cap. Answers rise above it in an 18px-radius panel with an Ask Blue label and clickable source rows.

### Bulk bar
A pill that rises above the Ask bar when cards are selected: a count, then Control-type actions. In Trash it offers Restore and Delete forever.

## Do's and Don'ts

### Do:
- **Do** take every colour from a token that has a light-theme counterpart.
- **Do** keep volt to its four elements and blue to Ask Staaash.
- **Do** match Figma values exactly and keep the node-ID comments that explain them.
- **Do** reveal card chrome only on hover or keyboard focus.
- **Do** give every icon-only button an `aria-label` and a tooltip.
- **Do** use `tabular-nums` and thousands separators for counts.
- **Do** honour reduced motion; the stylesheet already collapses durations.

### Don't:
- **Don't** make it look like a SaaS dashboard: no stat cards, charts, blue primary buttons or admin-panel chrome.
- **Don't** make it look like Pinterest clutter: no permanent overlays, badges or buttons stacked on cards.
- **Don't** make it look like a soft pastel AI app: no blush gradients, blobs or sparkle icons. AI is marked by Ask Blue, not ornament.
- **Don't** use emoji or Unicode glyphs as icons; use the single stroke icon set.
- **Don't** put a wordmark in the sidebar drag strip.
- **Don't** add shadows to anything that doesn't float.
- **Don't** hard-code dark-only colours in components; the light theme breaks silently when you do.
