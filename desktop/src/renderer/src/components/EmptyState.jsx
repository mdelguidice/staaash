import { ChestIcon, LinkIcon, ImportIcon } from './Icons.jsx'
import chestIllustration from '../assets/empty-chest.svg'

export default function EmptyState({ view, query, question, asking, onNew, onImport }) {
  let heading = 'This is your staaash'
  let sub = 'Paste any link and Staaash captures it — title, image, and all.'
  if (asking) {
    heading = 'Asking staaash'
    sub = 'Claude is reading your library. The answer appears below.'
  } else if (query && question) {
    heading = 'No word matches'
    sub = 'Press Return and Claude will look through your whole library.'
  } else if (query) {
    heading = 'No matches'
    sub = 'Nothing in your staaash matches that. Try different words.'
  } else if (view.type === 'library') {
    if (view.key === 'unread') {
      heading = 'All caught up'
      sub = 'Everything here has been read. Nice.'
    } else if (view.key === 'favorite') {
      heading = 'No favorites yet'
      sub = 'Tap the heart on anything worth keeping close.'
    } else if (view.key === 'archived') {
      heading = 'Nothing archived'
      sub = 'Archive finished links to keep Everything fresh.'
    } else if (view.key === 'trash') {
      heading = 'Trash is empty'
      sub = 'Deleted bookmarks wait here before they’re gone for good.'
    }
  } else if (view.type === 'collection') {
    heading = 'An empty shelf'
    sub = 'New saves that fit this collection will land here.'
  }

  // Only the first-run state is drawn in Figma (5181:25841) — an empty
  // Everything with nothing typed. The filtered empties keep their own
  // message, the small muted chest and the display face, because the design
  // has nothing to say about them and "Paste a URL" would not answer them.
  const firstRun = !asking && !query && view.type === 'library' && view.key === 'everything'

  return (
    <div className={`empty${firstRun ? ' is-first-run' : ''}`}>
      <div>
        {firstRun ? (
          <img className="empty-illo" src={chestIllustration} alt="" />
        ) : (
          <ChestIcon />
        )}
        <div className="empty-text">
          <h2>{heading}</h2>
          <p>{sub}</p>
        </div>
        {firstRun && (
          <div className="empty-actions">
            <button className="empty-btn is-primary" onClick={onNew}>
              <LinkIcon />
              Paste a URL
            </button>
            <button className="empty-btn" onClick={onImport}>
              <ImportIcon />
              Import bookmarks
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
