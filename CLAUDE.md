# staaash

Live app is `desktop/` (Electron ~42.1, pinned: don't bump). The visual-diff harness was removed on 2026-11-24 (unreliable, slow, token-heavy); check UI changes in the running app. `mcp/` is a read-only MCP server with its own `node_modules` (Node ABI, not Electron's).

## State

- Capture-library project on branch `claude/sharp-planck-gkoaw5`. Mike wants to stop and test after each phase.
- Phases 1–2 pushed and confirmed on Mike's Mac (phase 2 on 2026-11-25: import, re-run, pilot descriptions, app and Claude Code all fine). Phase 2: schema v3, File › Import Instagram Saves… / Import Pilot Descriptions…, MCP returns every frame; `cd mcp && npm test` 27/27. Details: `docs/phase-2-instagram-import-plan.md` "As built". Collections import as tags; Mike picks which. Pilot passed (17/20); never commit saves-pilot or run its fetch_frames.py.
- In-app search ranks by field and shows best matches first while a query is active. The Ask bar offers "Filter by tag" when the typed words name a tag. Ask Staaash (2026-12-02) runs on Sonnet 5.5 at low effort with server-side refusal fallback; it sends the 100 best keyword matches in full and every other save as one line. It answers in one sentence; the panel lists every save it names (up to 40) as clickable links, and the grid shows the same saves. No long explanation lines (Mike's call). Close (× or Esc) keeps the search; Show answer reopens; × in the bar clears. Confirmed on Mike's Mac 2026-12-02. Question words are shared in `desktop/src/shared/question.js`.
- Decided: the cloud inbox is a Cloudflare Worker + D1 + R2 (Mike has an account), with images kept after sync. It uses two tokens: the phone's can only create items; the desktop's can read and mark synced. Screenshot + link: a merge window plus a paste-link button.
- Vision model: Haiku 5.5, unless a 20-image side-by-side against Sonnet 5.5 shows it falls short. Mike adds a new API key in Settings.
- Phase 3 rebuilt the table (schema v4) so URL is optional; phone items are tracked in `inbox_applied`. `worker/` is the Cloudflare inbox plus the phone web app; its tooling needs npm 11 to install from scratch (npm 10 crashes resolving vitest's peers); `npm ci` with the lockfile is fine.

## What is next

- Phase 3 test in progress (2026-12-02): library upgrade, setup.sh, Mac connection, phone install and a link share all pass. Inbox: https://staaash-inbox.mikedelguidice.workers.dev; tokens rotated after being pasted in chat. Fixed: setup.sh skipped login, and the phone said Queued for a sent share. Still to test: reel, screenshot, screenshot+link, airplane mode, Paste link, Claude Code. Mike's Mac signs in to GitHub through 1Password's SSH agent (unlock it before git pull).
- Phase 3 is built and pushed; Mike tests it next (steps: `docs/phase-3-phone-inbox-plan.md` "Mike's test"). Fix what it turns up before moving on. Tests: `cd mcp && npm test` 48, `cd worker && npm test` 15. Open question for Mike: the 2-minute merge window joins unrelated link-only and image-only shares; keep auto-merge or have the phone ask "Add to your last save?".
- Then the design overhaul (Mike, 2026-11-25), which includes the drawer frame strip and designing cards/drawer for image-only saves. Instagram cards with no thumbnail show only a blurred gradient and "instagram.com", so Ask results can't be told apart: show the creator and caption on them.
- Then phase 4 (vision pass, pilot schema; flag medium-confidence labels, where all 3 pilot misses were).
