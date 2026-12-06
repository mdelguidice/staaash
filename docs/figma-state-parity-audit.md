# Figma state parity audit — the four remaining artboards

2026-12-06, branch `claude/sharp-planck-gkoaw5`, after the Default pass (`de80c0d`).

Method as for the Default artboard: `get_metadata` on each frame, hidden subtrees
stripped and the rest flattened to absolute artboard coordinates; the app run
pinned to the same box (`STAAASH_WIN=1440x792`) with `getBoundingClientRect`
read back off the console. Electron still will not start inside Claude's
sandbox (Mach port denied), so those runs go unsandboxed.

## Headline

**Only one of the four is a parity question.** Three of these frames describe
states the app does not have, and the fourth describes a different design from
the one the app implements. Measuring them produces a build list, not a drift
list — which is why this pass closed no drifts.

| Frame | Node | Verdict |
|---|---|---|
| Sidebar collapsed | `5269:22` | Divergent design — Figma keeps a 92px icon rail, the app slides the sidebar off |
| Empty | `5181:25841` | Built, but a different composition — see below |
| Skeleton | `5206:370` | Not implemented — no loading state exists |
| Loading error | `5212:206` | Not implemented — no error state exists |

## Sidebar collapsed (`5269:22`)

Figma collapses to a **92px icon rail**, not to nothing: the traffic lights sit
inside it (`20..72 × 20..32`), library and collection glyphs are centred on
x=46 in 52×32 rows at a 40px pitch, labels and counts are hidden, Trash sits
alone in the Misc section at y=686, and the footer keeps a 6×6 status dot at
x=30 with the 24×24 theme toggle at x=48. The header bar then starts at x=92
with the collapse glyph at x=112.

The app does the opposite: `.sb.is-collapsed { margin-left: -264px }`
([styles.css:179](../desktop/src/renderer/src/styles.css#L179)) takes the whole
sidebar away, and `Topbar.jsx` pushes its toggle `marginLeft: 62` to clear the
traffic lights that are now over the content
([Topbar.jsx:21](../desktop/src/renderer/src/components/Topbar.jsx#L21)).
`DESIGN.md:217` records the slide-off as the intended behaviour, so this is a
decision that was taken against the design, not a drift that crept in.

One internal tell that this frame is older than the rest: it draws a 92px rail
but still centres its Ask bar on the **window** (x=374, centre 720) rather than
on the content column the rail leaves behind (which would be x=420, centre 766).
Every other artboard centres on the content column. As drawn, the frame is
inconsistent with itself.

**The suspected regression is not there.** Measured with the sidebar collapsed:

| | App | Figma |
|---|---|---|
| Sidebar | x=-264 (fully off) | 92px rail |
| Top bar | `0,0,1440,70` | `92,0,1348,70` |
| Collapse glyph | `88,29,16,12` | `112,29,16,12` |
| Title | x=124 | x=148 |
| Ask bar | `374,728,692,48` | `374,728,692,48` |
| Blur band | `0,706,1440,86` | `92,706,1348,86` |

The 62px inset still does its job: the traffic lights end at x=72 and the glyph
starts at 88, with the 28px hit box clearing them by 10px. Every difference in
that table is the 92px rail and nothing else — the glyph sits exactly 24px left
of Figma's because the rail is missing, not because it moved. The Ask bar
matching at 374 is a coincidence of two different layouts, not agreement.

## Empty (`5181:25841`)

Both exist; they are not the same composition. Measured:

| | Figma | App |
|---|---|---|
| Illustration | 175.88 × 172.67 | 72 × 72 (`ChestIcon`) |
| Text column | 384px fixed | content width (354.5 measured), `max-width: none` |
| Heading box | 20px tall | 42px tall — 28px Instrument Serif italic |
| Body box | 15px tall | 20.25px tall — 13.5px |
| Actions | **Paste a URL** + **Import bookmarks**, 188×42 each, 8px gap | none |
| Block centre x | 852 | 852 ✓ |

The two buttons are the substantive gap. `EmptyState` already receives `onNew`
and never uses it
([EmptyState.jsx:3](../desktop/src/renderer/src/components/EmptyState.jsx#L3)) —
the prop is dead, which reads like the buttons were planned and dropped.

Copy also drifts where the design says something better: the top bar renders
`• 0 bookmarks` against Figma's **• Nothing bookmarked**, and the footer pill
renders `Stored locally · 0 saved` against **Stored locally · nothing saved**.

The app's empty state was measured in its no-matches variant (the library on
this machine is not empty); the geometry is shared CSS, so the boxes hold, but
the strings above come from reading `Topbar.jsx` and `Sidebar.jsx:196`.

## Skeleton (`5206:370`)

Default layout with every card reduced to a bare thumbnail — no meta row —
in three 365px columns at x=284/669/1054, 20px gutters, heights 195/223/378.

Nothing in the renderer draws this. There is no loading flag at all: `bookmarks`
starts `[]` ([App.jsx:43](../desktop/src/renderer/src/App.jsx#L43)) and the
first paint falls through to the **empty state**, so a slow open flashes
"Nothing staaashed yet" instead of a skeleton. `lib/placeholder.js` is the
gradient stand-in for cards with no preview image — unrelated.

## Loading error (`5212:206`)

Skeleton cards behind a 728×48 alert centred at 852 (`y=730`, so 2px below the
Ask bar's 728): a 28px red icon tile at x=496, the message at x=532 w=576, and
a 92×32 **Try again** button at x=1116. The frame also drops the top bar's count
and filter button, and turns the footer pill red — **Stored locally · Error
loading**.

None of it exists. The app's only error surfaces are the import modal, the
drawer's paste-link message and the Ask bar's answer line.

## Default chrome, re-verified

The three expanded frames reuse the Default chrome, and the app still matches it
at 1440×792: top bar `264,0,1176,70`, collapse glyph `284,29,16,12`, title at
x=320, Ask bar `506,728,692,48` exact. `+ New` measures 57.56 against 58 and the
segmented control 98.34 against 98 — sub-pixel text metrics, not layout. The
blur band is still `264…1440` against Figma's `265…1439`, the one known gap.

## Recommendation

Build the three missing states as product work rather than as a parity pass, and
settle the collapsed sidebar as a design decision first. The empty-state buttons
are the cheapest and highest-value piece: the wiring is already there.
