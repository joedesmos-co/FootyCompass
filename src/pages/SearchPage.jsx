import { useDeferredValue, useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Seo from '../components/layout/Seo.jsx';
import Breadcrumbs from '../components/ui/Breadcrumbs.jsx';
import PlayerRow from '../components/ui/PlayerRow.jsx';
import ClubRow from '../components/ui/ClubRow.jsx';
import LeagueRow from '../components/ui/LeagueRow.jsx';
import EntityRow from '../components/ui/EntityRow.jsx';
import TypeMark from '../components/ui/TypeMark.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';
import { getClub, getLeague, getPlayer } from '../lib/football.js';
import { getQuickSuggestions, getTypeLabel, searchEntities } from '../lib/search.js';
import styles from '../styles/search.module.css';

const FILTERS = [
  { id: 'all', label: 'Everything', types: null },
  { id: 'players', label: 'Players', types: ['player'] },
  { id: 'clubs', label: 'Clubs', types: ['club'] },
  { id: 'leagues', label: 'Leagues', types: ['league'] },
  { id: 'guides', label: 'Guides', types: ['club-guide', 'history-feature', 'beginner-guide'] },
  { id: 'games', label: 'Games & tools', types: ['game', 'tool'] },
];

const POPULAR = ['Messi', 'Marta', 'Barcelona', 'Arsenal', 'Premier League', 'Total Football', 'Offside', 'Starting XI'];

function ResultRow({ result }) {
  if (result.type === 'player') {
    const player = getPlayer(result.entityId);
    return player ? <PlayerRow player={player} /> : null;
  }
  if (result.type === 'club') {
    const club = getClub(result.entityId);
    return club ? <ClubRow club={club} /> : null;
  }
  if (result.type === 'league') {
    const league = getLeague(result.entityId);
    return league ? <LeagueRow league={league} /> : null;
  }
  return (
    <EntityRow
      to={result.href}
      mark={<TypeMark type={result.type} />}
      title={result.title}
      meta={`${getTypeLabel(result.type)} · ${result.subtitle}`}
    />
  );
}

export default function SearchPage() {
  const [params, setParams] = useSearchParams();
  const initial = params.get('q') || '';
  const [query, setQuery] = useState(initial);
  const [filter, setFilter] = useState('all');
  const deferred = useDeferredValue(query);
  const inputRef = useRef(null);
  const activeFilter = FILTERS.find((item) => item.id === filter) || FILTERS[0];
  const results = deferred.trim() ? searchEntities(deferred, { limit: 40, types: activeFilter.types }) : [];
  const quick = getQuickSuggestions(6);

  useEffect(() => {
    const q = params.get('q') || '';
    if (q !== query) setQuery(q);
  }, []);

  function updateQuery(value) {
    setQuery(value);
    const next = new URLSearchParams(params);
    if (value.trim()) next.set('q', value.trim());
    else next.delete('q');
    setParams(next, { replace: true });
  }

  return (
    <>
      <Seo
        title="Search football players, clubs, leagues and guides"
        description="Search FootyCompass across players, clubs, leagues, club guides, history features and tools. Accents are optional; partial names and small typos are supported."
        path="/search"
        noindex
      />

      <section className={styles.hero}>
        <div className="container">
          <Breadcrumbs items={[{ label: 'Search' }]} />
          <span className="eyebrow">Universal search</span>
          <h1 className={styles.title}>Find a thread. Follow it.</h1>
          <p className={styles.lede}>
            Players, clubs, leagues, guides and tools in one index. Accents are optional, partial names work, and small typos are tolerated.
          </p>
          <div className={styles.searchBox}>
            <span className={styles.searchIcon} aria-hidden="true">
              <svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6">
                <circle cx="8.5" cy="8.5" r="5.5" />
                <path d="m13 13 4 4" strokeLinecap="square" />
              </svg>
            </span>
            <input
              ref={inputRef}
              className={styles.searchInput}
              value={query}
              onChange={(event) => updateQuery(event.target.value)}
              placeholder="Search players, clubs, leagues, guides…"
              aria-label="Search FootyCompass"
              autoFocus
              autoComplete="off"
              spellCheck="false"
            />
            {query ? (
              <button type="button" className={styles.clear} onClick={() => updateQuery('')} aria-label="Clear search">
                Clear
              </button>
            ) : null}
          </div>
        </div>
      </section>

      <section className={styles.body}>
        <div className="container">
          <div className={styles.filterRow} role="group" aria-label="Search result types">
            {FILTERS.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={filter === item.id}
                className={`${styles.filter} ${filter === item.id ? styles.filterActive : ''}`}
                onClick={() => setFilter(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>

          {deferred.trim() ? (
            <>
              <div className={styles.resultMeta} aria-live="polite">
                <span>{results.length} result{results.length === 1 ? '' : 's'} for “{deferred.trim()}”</span>
                <span>Search across all four sections</span>
              </div>
              {results.length ? (
                <div className={styles.results}>
                  {results.map((result) => <ResultRow key={result.id} result={result} />)}
                </div>
              ) : (
                <EmptyState
                  title="No results in this section."
                  description="Try the Everything filter, a shorter name, or a different spelling. If the entity is not in our dataset, it will not appear — we do not generate placeholder profiles."
                  action={<button type="button" className={styles.filterReset} onClick={() => setFilter('all')}>Search everything</button>}
                />
              )}
            </>
          ) : (
            <div className={styles.startGrid}>
              <div className={styles.startPanel}>
                <span className="eyebrow">Suggestions</span>
                <h2>Start with a name.</h2>
                <div className={styles.quickList}>
                  {quick.map((item) => (
                    <Link key={item.href} to={item.href} className={styles.quickItem}>
                      <span>{item.title}</span>
                      <span>{item.subtitle}</span>
                    </Link>
                  ))}
                </div>
              </div>
              <div className={styles.startPanel}>
                <span className="eyebrow">Popular searches</span>
                <h2>Or pull a thread.</h2>
                <div className={styles.popularChips}>
                  {POPULAR.map((term) => (
                    <button key={term} type="button" className={styles.popularChip} onClick={() => updateQuery(term)}>
                      {term}
                    </button>
                  ))}
                </div>
                <p className={styles.startNote}>Try a surname, a club city, a competition, or a phrase like “total football”. The index covers the full dataset and all original guides.</p>
              </div>
              <div className={styles.startPanel}>
                <span className="eyebrow">Browse instead</span>
                <h2>Four destinations.</h2>
                <div className={styles.destinationList}>
                  <Link to="/explore">Explore <span>Players, clubs, leagues, connections</span></Link>
                  <Link to="/play">Play <span>Four sourced football games</span></Link>
                  <Link to="/tools">Tools <span>Starting XI and dream team builders</span></Link>
                  <Link to="/learn">Learn <span>Club guides, history and explainers</span></Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
