# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

A macOS desktop app built on Electron (React renders the UI, so its design language is web, not native macOS), plus a phone web app served by the Cloudflare inbox in `worker/`.

## Users

Mike, a product designer, is the user today. He saves design references (Instagram reels and posts, websites, screenshots) and articles, then needs them back while he works.

Others may use staaash later. Build for Mike now, but avoid choices that only make sense for one person (hard-coded accounts, his names or data in the product, setup only he can do).

## Product Purpose

staaash is a local-first capture library. It does three jobs:

1. **Design inspiration:** re-find saved references while doing design work.
2. **Feed Claude:** give Claude Code (through the read-only MCP server in `mcp/`) and Ask Staaash relevant saves to work with.
3. **Read later:** keep articles to actually read; Unread and Archived matter.

Success: a save made in one action comes back when it's needed, whether Mike searches, asks in plain words, or Claude finds it for him.

## Positioning

The library lives on Mike's Mac and is readable by Claude. The same saves serve Mike's own browsing and Claude's work on his behalf, without a cloud account holding the library.

## Operating Context

- Saves arrive from the desktop (paste, `⌥⌘S` quick capture, drag and drop, browser extension on port 3847), from the phone (share sheet into the Cloudflare inbox, synced at launch and every 5 minutes), and from Instagram's data export (File › Import Instagram Saves…).
- Mike finds them through the gallery and list views, tags, collections, keyword search, and Ask Staaash (plain-language questions answered by Claude).
- Claude Code reads the library through `mcp/` during design, AI-setup and planning work.

## Capabilities and Constraints

- Library: SQLite in `~/Library/Application Support/staaash/`. A URL is optional (phone screenshots can be image-only).
- Organization: tags (Instagram collections import as tags) and collections. No folders.
- Library views: Everything, Unread, Favorite, Archived, Trash.
- AI: Ask Staaash needs a Claude API key in Settings; without one, the bar falls back to plain search.
- Electron is pinned at ~42.1. Don't bump it.
- Open product question: the phone's 2-minute merge window joins a link and a screenshot shared close together. Keep auto-merge, or ask "Add to your last save?" (see CLAUDE.md).

## Brand Commitments

- The name is **staaash**, lowercase, three a's. The verb is used in the app's copy: "Staaash a link", "Nothing staaashed yet", "Drop to staaash it".
- Visual commitments (the Volt palette, the 4-volt-element budget, Figma parity) belong in DESIGN.md and the code, not here.

## Evidence on Hand

- Mike's real library, including his Instagram saves export. It is personal: never commit it or use it as public example content.
- Instagram pilot: 17 of 20 saves labelled correctly (`docs/phase-2-instagram-import-plan.md`). All 3 misses were medium-confidence labels.
- Phase plans with as-built notes in `docs/`.
- No other users, testimonials or usage data exist. Don't invent them.

## Product Principles

1. **Nothing buried.** No folders. Tags, collections and search surface everything.
2. **Local-first.** The library lives on the Mac. The cloud inbox only carries phone saves through on their way in.
3. **AI as drafting partner.** AI suggests; Mike accepts, edits or dismisses. It never decides for him.
4. **Near-zero save friction.** One action saves from anywhere; staaash fills in the rest.
5. **Built for one, open to more.** Mike's workflow comes first, but nothing should lock staaash to a single person.
