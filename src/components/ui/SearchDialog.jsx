import { useDeferredValue, useEffect, useId, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getQuickSuggestions, getTypeLabel, searchEntities } from '../../lib/search.js';
import { getClub, getPlayer } from '../../lib/football.js';
import PlayerMark from './PlayerMark.jsx';
import ClubMark from './ClubMark.jsx';
import LeagueMark from './LeagueMark.jsx';
import TypeMark from './TypeMark.jsx';
import styles from '../../styles/ui.module.css';

function ResultMark({ result }) {
  if (result.type === 'player') {
    const player = getPlayer(result.entityId) || { name: result.title, role: 'MF' };
    const club = player.lastClubId ? getClub(player.lastClubId) : null;
    return <PlayerMark player={player} club={club} size="sm" />;
  }
  if (result.type === 'club') {
    return <ClubMark club={getClub(result.entityId) || { name: result.title }} size={40} />;
  }
  if (result.type === 'league') {
    return <LeagueMark league={{ name: result.title, id: result.entityId }} size={40} />;
  }
  return <TypeMark type={result.type} />;
}

export default function SearchDialog({ open, onClose }) {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const deferred = useDeferredValue(query);
  const inputRef = useRef(null);
  const panelRef = useRef(null);
  const navigate = useNavigate();
  const titleId = useId();

  const results = useMemo(() => {
    if (!deferred.trim()) {
      return getQuickSuggestions(6).map((item) => ({ ...item, type: item.type, id: item.href }));
    }
    return searchEntities(deferred, { limit: 14 });
  }, [deferred]);

  useEffect(() => {
    setActive(0);
  }, [deferred]);

  useEffect(() => {
    if (!open) return undefined;
    const previous = document.activeElement;
    document.body.classList.add('no-scroll');
    const timer = window.setTimeout(() => inputRef.current?.focus(), 20);
    return () => {
      window.clearTimeout(timer);
      document.body.classList.remove('no-scroll');
      if (previous instanceof HTMLElement) previous.focus();
    };
  }, [open]);

  if (!open) return null;

  function go(result) {
    if (!result) return;
    navigate(result.href);
    setQuery('');
    onClose();
  }

  function onKeyDown(event) {
    if (event.key === 'Escape') {
      event.preventDefault();
      onClose();
      return;
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActive((index) => Math.min(index + 1, results.length - 1));
      return;
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActive((index) => Math.max(index - 1, 0));
      return;
    }
    if (event.key === 'Enter') {
      event.preventDefault();
      go(results[active]);
      return;
    }
    if (event.key === 'Tab' && panelRef.current) {
      const focusables = panelRef.current.querySelectorAll('input, button, a[href]');
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  }

  return (
    <div className={styles.searchOverlay} role="presentation" onMouseDown={onClose}>
      <section
        ref={panelRef}
        className={styles.searchPanel}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onMouseDown={(event) => event.stopPropagation()}
        onKeyDown={onKeyDown}
      >
        <h2 id={titleId} className="sr-only">
          Search FootyCompass
        </h2>
        <div className={styles.searchPanelTop}>
          <span className={styles.searchPanelIcon} aria-hidden="true">
            <svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6">
              <circle cx="8.5" cy="8.5" r="5.5" />
              <path d="m13 13 4 4" strokeLinecap="square" />
            </svg>
          </span>
          <input
            ref={inputRef}
            className={styles.searchPanelInput}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search players, clubs, leagues, guides…"
            aria-label="Search players, clubs, leagues and guides"
            autoComplete="off"
            spellCheck="false"
          />
          <button type="button" className={styles.searchClose} onClick={onClose} aria-label="Close search">
            Esc
          </button>
        </div>
        <div className={styles.searchPanelBody}>
          <div className={styles.searchPanelLabel}>
            <span>{query.trim() ? `${results.length} result${results.length === 1 ? '' : 's'}` : 'Start with'}</span>
            <span className={styles.searchHint}>↑↓ to move · ↵ to open</span>
          </div>
          {results.length ? (
            <ul className={styles.searchResults}>
              {results.map((result, index) => (
                <li key={`${result.type}-${result.entityId || result.href || result.id || index}`}>
                  <button
                    type="button"
                    className={`${styles.searchResult} ${index === active ? styles.searchResultActive : ''}`}
                    onMouseEnter={() => setActive(index)}
                    onClick={() => go(result)}
                  >
                    <ResultMark result={result} />
                    <span className={styles.searchResultBody}>
                      <span className={styles.searchResultTitle}>{result.title}</span>
                      <span className={styles.searchResultMeta}>{result.subtitle}</span>
                    </span>
                    <span className={styles.searchResultType}>{getTypeLabel(result.type)}</span>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className={styles.searchNoResults}>
              <p>No match for “{query}”.</p>
              <p>Try a surname, a club city, or a competition name. Accents are optional.</p>
            </div>
          )}
        </div>
        <div className={styles.searchPanelFoot}>
          <span>Sourced records · licensed editorial photography · no official crests</span>
          <button type="button" className={styles.searchBrowseAll} onClick={() => { navigate(query.trim() ? `/search?q=${encodeURIComponent(query.trim())}` : '/search'); onClose(); }}>
            All results
          </button>
        </div>
      </section>
    </div>
  );
}
