import { FilterIcon, PlusIcon, SunIcon, MoonIcon } from './Icons.jsx'

export default function Topbar({
  title,
  count,
  layout,
  theme,
  sidebarCollapsed,
  onToggleSidebar,
  onLayout,
  onNew,
  onTheme
}) {
  return (
    <header className="topbar">
      <button
        className={`tb-collapse${sidebarCollapsed ? ' is-collapsed' : ''}`}
        onClick={onToggleSidebar}
        aria-label={sidebarCollapsed ? 'Show sidebar' : 'Hide sidebar'}
        title={sidebarCollapsed ? 'Show sidebar' : 'Hide sidebar'}
        style={sidebarCollapsed ? { marginLeft: 62 } : undefined}
      >
        <span className="tb-collapse-glyph" aria-hidden="true">
          <span />
          <span />
        </span>
      </button>
      <div className="tb-title">
        <h1>{title}</h1>
        {/* 5181:26020 — an empty library reads "Nothing bookmarked" rather
            than "0 bookmarks". */}
        <span className="tb-sub">
          {count > 0 ? `• ${count.toLocaleString()} bookmark${count === 1 ? '' : 's'}` : '• Nothing bookmarked'}
        </span>
        <button className="tb-filter" aria-label="Filter">
          <FilterIcon size={10} />
        </button>
      </div>

      <button className="btn-new" onClick={onNew}>
        <PlusIcon size={8} strokeWidth="2.4" />
        New
      </button>

      <div className="seg" role="tablist" aria-label="View layout">
        <button
          role="tab"
          aria-selected={layout === 'gallery'}
          className={layout === 'gallery' ? 'is-active' : ''}
          onClick={() => onLayout('gallery')}
        >
          Gallery
        </button>
        <button
          role="tab"
          aria-selected={layout === 'list'}
          className={layout === 'list' ? 'is-active' : ''}
          onClick={() => onLayout('list')}
        >
          List
        </button>
      </div>

      <button
        className="tb-icon-btn"
        onClick={onTheme}
        aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
        title={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
      >
        {theme === 'light' ? <MoonIcon size={16} /> : <SunIcon size={16} />}
      </button>
    </header>
  )
}
