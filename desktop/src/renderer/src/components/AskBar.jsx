import { useState, useCallback, useEffect, useMemo } from 'react'
import { SearchIcon, XIcon } from './Icons.jsx'
import Favicon from './Favicon.jsx'
import { saveTitle, saveSource } from '../lib/format.js'
import { looksLikeQuestion } from '../../../shared/question.js'

const api = window.staaash

// Claude's answer: plain lines, "- " list items, and **bold** titles.
function AnswerText({ text }) {
  const inline = (line) =>
    line.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
      part.startsWith('**') && part.endsWith('**') ? <strong key={i}>{part.slice(2, -2)}</strong> : part
    )
  const blocks = []
  for (const raw of text.split('\n')) {
    const line = raw.trim()
    if (!line) continue
    const item = line.match(/^[-*•]\s+(.*)$/)
    if (item) {
      const last = blocks[blocks.length - 1]
      if (last?.type === 'list') last.items.push(item[1])
      else blocks.push({ type: 'list', items: [item[1]] })
    } else blocks.push({ type: 'p', text: line })
  }
  return blocks.map((b, i) =>
    b.type === 'list' ? (
      <ul key={i}>
        {b.items.map((t, j) => (
          <li key={j}>{inline(t)}</li>
        ))}
      </ul>
    ) : (
      <p key={i}>{inline(b.text)}</p>
    )
  )
}

// Tags worth offering as a filter for what's typed: exact name first, then names
// that start with it, then names containing it as a word. Needs 2+ characters so
// single keystrokes don't flash suggestions. Already-active tags are skipped.
// An exact name match is offered alone.
export function tagSuggestions(query, tags, activeTags = [], max = 2) {
  const q = query.trim().toLowerCase()
  if (q.length < 2 || looksLikeQuestion(q)) return []
  const scored = []
  for (const t of tags) {
    if (activeTags.includes(t.id)) continue
    const n = t.name.toLowerCase()
    const rank = n === q ? 0 : n.startsWith(q) ? 1 : n.split(/[\s\-_/]+/).some((w) => w.startsWith(q)) ? 2 : -1
    if (rank >= 0) scored.push({ t, rank })
  }
  scored.sort((a, b) => a.rank - b.rank || a.t.name.length - b.t.name.length)
  // An exact match is the answer; don't crowd the bar with near-misses.
  if (scored[0]?.rank === 0) return [scored[0].t]
  return scored.slice(0, max).map((s) => s.t)
}

export default function AskBar({
  inputRef,
  query,
  onQuery,
  resultCount,
  onPickSource,
  tags = [],
  activeTags = [],
  onPickTag,
  onAskState,
  escBlocked = false
}) {
  const [ask, setAsk] = useState(null) // null | {status:'thinking'|'answer'|'error', ...}
  // Closing the answer keeps the search and the grid; "Show answer" brings it back.
  const [hidden, setHidden] = useState(false)
  const panelOpen = !!ask && !hidden
  const suggestions = useMemo(() => tagSuggestions(query, tags, activeTags), [query, tags, activeTags])

  // An answer belongs to the question that asked it: editing clears it.
  useEffect(() => {
    setAsk(null)
  }, [query])

  // Escape closes the answer first; the next Escape clears the search (App).
  // A drawer or dialog on top owns Escape, so the answer waits.
  useEffect(() => {
    if (!panelOpen || escBlocked) return
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      e.stopPropagation()
      e.preventDefault()
      setHidden(true)
    }
    window.addEventListener('keydown', onKey, true)
    return () => window.removeEventListener('keydown', onKey, true)
  }, [panelOpen, escBlocked])

  // Tell the grid what Ask is doing, so it can show the answer's saves.
  useEffect(() => {
    onAskState?.(
      ask?.status === 'answer' ? { status: 'answer', ids: ask.sources.map((s) => s.id) } : ask ? { status: ask.status } : null
    )
  }, [ask, onAskState])

  const submit = useCallback(async () => {
    const q = query.trim()
    if (!q || !looksLikeQuestion(q)) return
    const hasKey = await api['ask:has-key']()
    if (!hasKey) {
      setAsk({
        status: 'error',
        message: 'Ask needs a Claude API key — add one in Settings (⌘,). Plain search still works.'
      })
      return
    }
    setHidden(false)
    setAsk({ status: 'thinking' })
    const res = await api['ask:question'](q)
    if (res.ok) {
      setAsk({ status: 'answer', answer: res.answer, sources: res.sources })
    } else {
      setAsk({
        status: 'error',
        message:
          res.reason === 'no-key'
            ? 'Ask needs a Claude API key — add one in Settings (⌘,).'
            : `Couldn’t get an answer${res.message ? ` — ${res.message}` : ''}. Plain search still works.`
      })
    }
  }, [query])

  return (
    <>
      {panelOpen && (
        <div className="ask-panel" role="region" aria-live="polite" aria-label="Ask Staaash answer">
          <button type="button" className="ask-close" onClick={() => setHidden(true)} aria-label="Close answer" title="Close (Esc)">
            <XIcon size={12} />
          </button>
          {ask.status === 'thinking' && (
            <div className="ask-thinking">
              <span className="ask-orb" />
              Reading your staaash…
            </div>
          )}
          {ask.status === 'error' && <div className="ask-answer">{ask.message}</div>}
          {ask.status === 'answer' && (
            <>
              <div className="ask-panel-label">Ask Staaash</div>
              <div className="ask-answer">
                <AnswerText text={ask.answer} />
              </div>
              {ask.sources?.length > 0 && (
                <div className="ask-sources">
                  {ask.sources.map((s) => (
                    <button key={s.id} className="ask-source" onClick={() => onPickSource(s)}>
                      <Favicon bookmark={s} />
                      <span className="ask-source-title">{saveTitle(s)}</span>
                      <span className="ask-source-domain">{saveSource(s)}</span>
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      )}

      <div className="ask-blur" aria-hidden="true" />
      <div className="ask-wrap">
        <div className="ask">
          {/* passive label — deliberately not a button */}
          <span className="ask-chip">
            <SearchIcon size={10} />
            Ask Staaash
          </span>
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => onQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key !== 'Enter') return
              // Plain words that name a tag: Enter applies the tag filter.
              if (suggestions.length && onPickTag) onPickTag(suggestions[0].id)
              else submit()
            }}
            placeholder="Search or ask a question…"
            aria-label="Search or ask a question"
            spellCheck={false}
            autoComplete="off"
          />
          {suggestions.map((t, i) => (
            <button
              key={t.id}
              type="button"
              className="ask-tag-suggest"
              onClick={() => onPickTag?.(t.id)}
              title={`Show only saves tagged “${t.name}”`}
            >
              <span className="ask-tag-suggest-label">Filter by tag</span>
              <span className="ask-tag-suggest-name">{t.name}</span>
              {i === 0 && <span className="ask-tag-suggest-key" aria-hidden="true">↵</span>}
            </button>
          ))}
          {ask && hidden && (
            <button type="button" className="ask-tag-suggest" onClick={() => setHidden(false)}>
              <span className="ask-tag-suggest-name">Show answer</span>
            </button>
          )}
          {query && (
            <button
              type="button"
              className="ask-clear"
              onClick={() => {
                onQuery('')
                inputRef.current?.focus()
              }}
              aria-label="Clear search"
              title="Clear search"
            >
              <XIcon size={12} />
            </button>
          )}
          {query && (
            <span className="kbd" style={{ border: 'none' }}>
              {resultCount} match{resultCount === 1 ? '' : 'es'}
            </span>
          )}
          <span className="kbd">⌘ /</span>
        </div>
      </div>
    </>
  )
}
