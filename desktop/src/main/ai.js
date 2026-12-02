// Ask Staaash — natural-language Q&A over the local library, plus
// AI collection suggestion on save. Both degrade gracefully to no-ops
// when no API key is configured (the bar falls back to plain search).
import Anthropic from '@anthropic-ai/sdk'
import * as db from './db.js'
import { keywords } from '../shared/question.js'

// Sonnet 5.5: fast enough for a question typed into a search bar.
const MODEL = 'claude-sonnet-5-5'
// If Sonnet declines a request, the API retries it on a fallback model.
const FALLBACK = { betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default' }

function getClient() {
  const apiKey = db.getSetting('anthropic_api_key')
  if (!apiKey) return null
  return new Anthropic({ apiKey })
}

const clip = (v, n) => (v ? String(v).replace(/\s+/g, ' ').trim().slice(0, n) : '')

// Full detail for the saves most likely to answer the question.
function detailLine(b) {
  const bits = [`id: ${b.id}`, `title: ${clip(b.title, 160) || '(untitled)'}`]
  if (b.domain) bits.push(`source: ${b.domain}`)
  if (b.tags_text) bits.push(`tags: ${clip(b.tags_text, 120)}`)
  if (b.note) bits.push(`note: ${clip(b.note, 200)}`)
  if (b.summary) bits.push(`summary: ${clip(b.summary, 300)}`)
  if (b.ai_description) bits.push(`description: ${clip(b.ai_description, 400)}`)
  if (b.good_for) bits.push(`good for: ${clip(b.good_for, 120)}`)
  if (b.layout_type) bits.push(`layout: ${clip(b.layout_type, 60)}`)
  return bits.join(' | ')
}

// One short line for everything else, so Claude still sees the whole library.
function briefLine(b) {
  const bits = [`id: ${b.id}`, clip(b.title, 100) || '(untitled)']
  if (b.tags_text) bits.push(`tags: ${clip(b.tags_text, 60)}`)
  return bits.join(' | ')
}

const DETAILED = 100

// The saves most likely to matter, ranked by how many of the question's
// meaningful words they match, then the rest of the library in brief.
function libraryDigest(question) {
  const live = (b) => !b.deleted_at
  const words = keywords(question)
  const ranked = words.length ? db.searchBookmarks(words.join(' '), { any: true }).filter(live) : []
  const top = ranked.slice(0, DETAILED)
  const topIds = new Set(top.map((b) => b.id))
  const rest = db.listBookmarks().filter((b) => live(b) && !topIds.has(b.id))
  return {
    count: top.length + rest.length,
    text:
      (top.length ? `Closest matches:\n${top.map(detailLine).join('\n')}\n\n` : '') +
      `${top.length ? 'Everything else' : 'The library'}:\n${rest.map(briefLine).join('\n')}`
  }
}

export async function askStaaash(question) {
  const client = getClient()
  if (!client) return { ok: false, reason: 'no-key' }

  const digest = libraryDigest(question)

  try {
    const response = await client.beta.messages.create({
      model: MODEL,
      max_tokens: 4000,
      output_config: { effort: 'low' },
      ...FALLBACK,
      system:
        'You are Ask Staaash, the search assistant inside staaash, a personal bookmarking app. ' +
        `The library below lists all ${digest.count} of the user's saves. Answer using only it. ` +
        'Reply with one short sentence that answers the question, under 25 words, such as ' +
        '"You have 12 saves on hero and header design, mostly Instagram reels and inspiration sites." ' +
        'No list, no titles, no preamble. The app shows the saves themselves. ' +
        'Match on meaning, not just words: a "landing page header" save answers a question about hero design. ' +
        'If nothing fits, say so plainly in that one sentence. ' +
        'Then a final line formatted exactly as SOURCES: id1, id2, id3 listing every save that fits, ' +
        'best first, up to 40. The sentence\'s count must match that list.',
      messages: [{ role: 'user', content: `Library:\n${digest.text}\n\nQuestion: ${question}` }]
    })

    if (response.stop_reason === 'refusal') return { ok: false, reason: 'refused' }

    const text = response.content
      .filter((b) => b.type === 'text')
      .map((b) => b.text)
      .join('')

    const sourceMatch = text.match(/SOURCES:\s*(.+)\s*$/m)
    const sourceIds = sourceMatch
      ? sourceMatch[1].split(/[,\s]+/).map((s) => s.trim()).filter(Boolean)
      : []
    const answer = text.replace(/SOURCES:.*$/m, '').trim()
    const sources = sourceIds.map((id) => db.getBookmark(id)).filter(Boolean)

    return { ok: true, answer, sources }
  } catch (err) {
    return { ok: false, reason: 'error', message: err.message }
  }
}

// Suggest a collection for a freshly saved bookmark. Returns a collection id
// or null. Never creates collections on its own — it only picks among the
// user's existing shelves.
export async function suggestCollection(bookmark) {
  const client = getClient()
  if (!client) return null
  const collections = db.listCollections()
  if (!collections.length) return null

  const names = collections.map((c) => c.name).join(', ')
  const response = await client.beta.messages.create({
    model: MODEL,
    max_tokens: 256,
    // A one-word pick: no thinking needed.
    thinking: { type: 'between_tools' },
    ...FALLBACK,
    system:
      'You classify a bookmark into one of the user\'s collections. ' +
      'Reply with exactly one collection name from the list, or NONE if no collection clearly fits. ' +
      'No other text.',
    messages: [
      {
        role: 'user',
        content:
          `Collections: ${names}\n\nBookmark:\ntitle: ${bookmark.title || ''}\n` +
          `domain: ${bookmark.domain || ''}\nsummary: ${(bookmark.summary || '').slice(0, 400)}`
      }
    ]
  })

  if (response.stop_reason === 'refusal') return null
  const raw = response.content
    .filter((b) => b.type === 'text')
    .map((b) => b.text)
    .join('')
    .trim()
  if (!raw || raw.toUpperCase() === 'NONE') return null
  const match = collections.find((c) => c.name.toLowerCase() === raw.toLowerCase())
  return match ? match.id : null
}
