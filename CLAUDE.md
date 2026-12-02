# staaash

Live app is `desktop/` (Electron ~42.1, pinned: don't bump). The visual-diff harness was removed on 2026-11-24 (unreliable, slow, token-heavy); check UI changes in the running app. `mcp/` is a read-only MCP server with its own `node_modules` (Node ABI, not Electron's).

## State

- Capture-library project on branch `claude/sharp-planck-gkoaw5`. Mike wants to stop and test after each phase.
- Phases 1–2 pushed and confirmed on Mike's Mac (phase 2 on 2026-11-25: import, re-run, pilot descriptions, app and Claude Code all fine). Phase 2: schema v3, File › Import Instagram Saves… / Import Pilot Descriptions…, MCP returns every frame; `cd mcp && npm test` 27/27. Details: `docs/phase-2-instagram-import-plan.md` "As built". Collections import as tags; Mike picks which. Pilot passed (17/20); never commit saves-pilot or run its fetch_frames.py.
- In-app search ranks by field, best matches first; the Ask bar offers "Filter by tag" when words name a tag. Ask Staaash (confirmed 2026-12-02): Sonnet 5.5, low effort, server-side refusal fallback; sends the 100 best keyword matches in full plus every other save as one line; answers in one sentence with every matched save (up to 40) as clickable links, mirrored in the grid. No long explanation lines (Mike's call). × or Esc closes the answer and keeps the search; Show answer reopens; × in the bar clears. Question words: `desktop/src/shared/question.js`.
- Decided: the cloud inbox is a Cloudflare Worker + D1 + R2 (Mike has an account), with images kept after sync. It uses two tokens: the phone's can only create items; the desktop's can read and mark synced. Screenshot + link: a merge window plus a paste-link button.
- Vision model: Haiku 5.5, unless a 20-image side-by-side against Sonnet 5.5 shows it falls short. Mike adds a new API key in Settings.
- Phase 3 rebuilt the table (schema v4) so URL is optional; phone items are tracked in `inbox_applied`. `worker/` is the Cloudflare inbox plus the phone web app; its tooling needs npm 11 to install from scratch (npm 10 crashes resolving vitest's peers); `npm ci` with the lockfile is fine.

## What is next

- Phase 3 test (steps: `docs/phase-3-phone-inbox-plan.md` "Mike's test"): passed so far: library upgrade, setup.sh, Mac connection, phone install, link share. Still to test: reel (incl. a duplicate), screenshot, screenshot+link, airplane mode, Paste link, Claude Code. Fix what it turns up before moving on. Inbox: https://staaash-inbox.mikedelguidice.workers.dev; tokens rotated after being pasted in chat. Tests: `cd mcp && npm test` 48, `cd worker && npm test` 15.
- Open question for Mike: the 2-minute merge window joins unrelated link-only and image-only shares; keep auto-merge or have the phone ask "Add to your last save?". Mike's Mac: unlock 1Password before `git pull` (SSH agent); worker changes go live with `cd worker && ./setup.sh`; his everyday app updates via `cd desktop && npm run dist`, then drag `dist/mac-arm64/staaash.app` into Applications.
- Polish pass (2026-12-02, untested on Mac): light theme fixed via tokens (`--text-secondary`, `--chrome-*`, `--hover`, `--panel-bg`); dialogs own Esc, trap Tab, return focus; IG import blocks shortcuts behind it; Trash needs D twice and bulk "Delete forever" asks once; Settings has Cancel. Cards and drawer were skipped on purpose (overhaul). Open for Mike: the top bar filter button does nothing, and Figma-pinned dark greys fail contrast (inactive "List" #414141 ≈1.9:1, section labels and inactive tags #494949 ≈2.3:1).
- Then the design overhaul (Mike, 2026-11-25), which includes the drawer frame strip and designing cards/drawer for image-only saves. Instagram cards with no thumbnail show only a blurred gradient and "instagram.com", so Ask results can't be told apart: show the creator and caption on them.
- Then phase 4 (vision pass, pilot schema; flag medium-confidence labels, where all 3 pilot misses were).
