import { useState, useEffect } from 'react'
import { XIcon } from './Icons.jsx'

const api = window.staaash

export default function BulkBar({ selection, view, tags, onClear, onDone, showToast }) {
  const [tagPicker, setTagPicker] = useState(false)
  // "Delete forever" can't be undone, so it asks once before it runs.
  const [confirmPurge, setConfirmPurge] = useState(false)
  const inTrash = view.type === 'library' && view.key === 'trash'
  const inArchive = view.type === 'library' && view.key === 'archived'
  const n = selection.length

  useEffect(() => {
    if (!confirmPurge) return
    const t = setTimeout(() => setConfirmPurge(false), 4000)
    return () => clearTimeout(t)
  }, [confirmPurge])

  // A changed selection is a new question.
  useEffect(() => setConfirmPurge(false), [n])

  // Escape closes the open picker or the pending confirm before App clears the selection.
  useEffect(() => {
    if (!tagPicker && !confirmPurge) return
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      e.stopImmediatePropagation()
      setTagPicker(false)
      setConfirmPurge(false)
    }
    window.addEventListener('keydown', onKey, true)
    return () => window.removeEventListener('keydown', onKey, true)
  }, [tagPicker, confirmPurge])

  const bulk = async (patch, msg) => {
    await api['bookmarks:bulk-update'](selection, patch)
    showToast(msg)
    onDone()
  }

  return (
    <div className="bulkbar" role="toolbar" aria-label="Bulk actions">
      <span className="bulk-count">{n.toLocaleString()} selected</span>

      {!inTrash && (
        <>
          <button aria-haspopup="menu" aria-expanded={tagPicker} onClick={() => setTagPicker((v) => !v)}>
            Tag
          </button>
          <button onClick={() => bulk({ favorited: true }, `Favorited ${n}`)}>Favorite</button>
          {inArchive ? (
            <button onClick={() => bulk({ archived_at: null }, `Unarchived ${n}`)}>Unarchive</button>
          ) : (
            <button
              onClick={() => bulk({ archived_at: new Date().toISOString() }, `Archived ${n}`)}
            >
              Archive
            </button>
          )}
          <button
            className="bulk-danger"
            onClick={() => bulk({ deleted_at: new Date().toISOString() }, `Moved ${n} to Trash`)}
          >
            Delete
          </button>
        </>
      )}

      {inTrash && (
        <>
          <button onClick={() => bulk({ deleted_at: null }, `Restored ${n}`)}>Restore</button>
          <button
            className={`bulk-danger${confirmPurge ? ' is-confirming' : ''}`}
            aria-live="polite"
            onClick={async () => {
              if (!confirmPurge) return setConfirmPurge(true)
              for (const id of selection) await api['bookmarks:delete-permanent'](id)
              showToast(`Deleted ${n} permanently`)
              onDone()
            }}
          >
            {confirmPurge ? `Delete ${n} forever?` : 'Delete forever'}
          </button>
        </>
      )}

      <button onClick={onClear} aria-label="Clear selection" title="Clear selection (Esc)">
        <XIcon size={13} />
      </button>

      {tagPicker && (
        <div className="drawer-menu bulk-menu" role="menu" aria-label="Tag selected saves">
          {tags.length === 0 && <button disabled>No tags yet</button>}
          {tags.map((t) => (
            <button
              key={t.id}
              role="menuitem"
              onClick={async () => {
                await api['bookmarks:bulk-tag'](selection, [t.id])
                showToast(`Tagged ${n} with ${t.name}`)
                setTagPicker(false)
                onDone()
              }}
            >
              {t.name}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
