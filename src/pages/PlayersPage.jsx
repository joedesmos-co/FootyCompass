import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Seo from '../components/layout/Seo.jsx';
import Breadcrumbs from '../components/ui/Breadcrumbs.jsx';
import PlayerRow from '../components/ui/PlayerRow.jsx';
import PlayerDiscoveryCard from '../components/football/PlayerDiscoveryCard.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';
import { Button } from '../components/ui/Button.jsx';
import { getNationalityCounts, players } from '../lib/football.js';
import { normalizeSearch } from '../lib/search.js';
import styles from '../styles/explore.module.css';

const ROLE_FILTERS = [
  { value: '', label: 'All roles' },
  { value: 'GK', label: 'Goalkeepers' },
  { value: 'DF', label: 'Defenders' },
  { value: 'MF', label: 'Midfielders' },
  { value: 'FW', label: 'Forwards' },
];

const PAGE_SIZE = 60;

const SORTS = [
  { value: 'name', label: 'Name A–Z' },
  { value: 'birth', label: 'Birth year' },
  { value: 'spells', label: 'Most club spells' },
];

export default function PlayersPage() {
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState(params.get('q') || '');
  const [visible, setVisible] = useState(PAGE_SIZE);
  const view = params.get('view') === 'cards' ? 'cards' : 'list';
  const role = params.get('role') || '';
  const gender = params.get('gender') || '';
  const sort = params.get('sort') || 'name';
  const collection = params.get('collection') || '';
  const nation = params.get('nation') || '';
  const club = params.get('club') || '';

  const nationalities = useMemo(() => getNationalityCounts().slice(0, 14), []);

  useEffect(() => { setVisible(PAGE_SIZE); }, [query, role, gender, collection, nation, club, sort, view]);

  function update(key, value) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  }

  function onQuery(value) {
    setQuery(value);
    update('q', value.trim());
  }

  function clear() {
    setQuery('');
    setParams(new URLSearchParams(), { replace: true });
  }

  const filtered = useMemo(() => {
    const q = normalizeSearch(query);
    const list = players.filter((player) => {
      if (role && player.role !== role) return false;
      if (gender && player.gender !== gender) return false;
      if (collection === 'one-club' && player.spells.length !== 1) return false;
      if (nation && !player.nationalities?.includes(nation)) return false;
      if (club && !player.spells.some((spell) => spell.clubId === club)) return false;
      if (!q) return true;
      const haystack = normalizeSearch([
        player.name,
        player.nationality,
        ...(player.nationalities || []),
        ...(player.positions || []),
        ...(player.spells || []).map((spell) => spell.clubName),
      ].join(' '));
      return haystack.includes(q);
    });
    return list.sort((a, b) => {
      if (sort === 'birth') return (a.birthYear || 9999) - (b.birthYear || 9999);
      if (sort === 'spells') return b.spells.length - a.spells.length || a.name.localeCompare(b.name);
      return a.name.localeCompare(b.name);
    });
  }, [query, role, gender, collection, nation, club, sort]);

  const activeFilters = [role, gender, collection, nation, club, query].filter(Boolean).length;
  const shown = filtered.slice(0, visible);

  return (
    <>
      <Seo
        title="Football players — careers, clubs and connections"
        description={`Browse ${players.length} football players with sourced career spells, positions, nationalities and documented teammate overlaps. Filter by role, nationality, club and era.`}
        path="/explore/players"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Football players — FootyCompass',
          description: 'A sourced directory of football players and their documented careers.',
          url: 'https://footycompass.com/explore/players',
        }}
      />

      <section className={styles.directoryHero}>
        <div className="container">
          <Breadcrumbs items={[{ label: 'Explore', href: '/explore' }, { label: 'Players' }]} />
          <div className={styles.directoryHeroGrid}>
            <div>
              <span className="eyebrow">Explore / players</span>
              <h1 className={styles.directoryTitle}>Every career leaves a trail.</h1>
              <p className={styles.directoryLede}>
                {players.length} players, from one-club legends to modern globetrotters. Every club spell is dated where the source allows it; gaps are marked rather than filled.
              </p>
            </div>
            <div className={styles.directoryCount}>
              <strong>{filtered.length}</strong>
              <span>{activeFilters ? 'matching players' : 'players in coverage'}</span>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.directoryBody}>
        <div className="container">
          <div className={styles.filterBar}>
            <label className={styles.searchField} htmlFor="player-filter">
              <span className="sr-only">Search players</span>
              <span className={styles.searchFieldIcon} aria-hidden="true">
                <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <circle cx="8.5" cy="8.5" r="5.5" />
                  <path d="m13 13 4 4" strokeLinecap="square" />
                </svg>
              </span>
              <input id="player-filter" className={styles.searchFieldInput} value={query} onChange={(event) => onQuery(event.target.value)} placeholder="Filter by name, nation or club" />
            </label>
            <label className={styles.selectField}>
              <span className="sr-only">Filter by role</span>
              <select value={role} onChange={(event) => update('role', event.target.value)}>
                {ROLE_FILTERS.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
              </select>
            </label>
            <label className={styles.selectField}>
              <span className="sr-only">Filter by game</span>
              <select value={gender} onChange={(event) => update('gender', event.target.value)}>
                <option value="">All players</option>
                <option value="men">Men’s game</option>
                <option value="women">Women’s game</option>
              </select>
            </label>
            <label className={styles.selectField}>
              <span className="sr-only">Sort players</span>
              <select value={sort} onChange={(event) => update('sort', event.target.value)}>
                {SORTS.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
              </select>
            </label>
            <div className={styles.viewToggle} role="group" aria-label="Player directory view">
              <button type="button" className={view === 'list' ? styles.viewActive : styles.viewButton} onClick={() => update('view', '')} aria-pressed={view === 'list'}>List</button>
              <button type="button" className={view === 'cards' ? styles.viewActive : styles.viewButton} onClick={() => update('view', 'cards')} aria-pressed={view === 'cards'}>Gallery</button>
            </div>
            {activeFilters ? <Button variant="quiet" size="sm" onClick={clear}>Clear</Button> : null}
          </div>

          <div className={styles.activeFilterRow}>
            <span className={styles.filterMeta}>{filtered.length} of {players.length} players</span>
            <div className={styles.nationChips}>
              {nationalities.slice(0, 8).map(([name, count]) => (
                <button key={name} type="button" className={`${styles.nationChip} ${nation === name ? styles.nationChipActive : ''}`} onClick={() => update('nation', nation === name ? '' : name)}>
                  {name} <span>{count}</span>
                </button>
              ))}
            </div>
          </div>

          {filtered.length ? (
            <>
              {view === 'cards' ? (
                <div className={styles.playerCardGrid}>
                  {shown.map((player, index) => <PlayerDiscoveryCard key={player.id} player={player} index={index} />)}
                </div>
              ) : (
                <div className={styles.playerList}>
                  {shown.map((player) => (
                    <PlayerRow key={player.id} player={player} aside={sort === 'spells' ? `${player.spells.length} spells` : player.birthYear ? `b. ${player.birthYear}` : ''} />
                  ))}
                </div>
              )}
              {visible < filtered.length ? (
                <div className={styles.loadMore}>
                  <Button variant="ghost" onClick={() => setVisible((count) => count + PAGE_SIZE)}>Show {Math.min(PAGE_SIZE, filtered.length - visible)} more players</Button>
                  <span>{visible} of {filtered.length} shown</span>
                </div>
              ) : null}
            </>
          ) : (
            <EmptyState
              title="No players match that combination."
              description="Try a surname, a nation, or clear the filters. Accents are optional."
              action={<Button variant="ghost" onClick={clear}>Clear filters</Button>}
            />
          )}

          <div className={styles.coverageFooter}>
            <span>Coverage snapshot: 5 December 2026 · {players.length} players · Wikidata career statements · {params.get('view') === 'cards' ? 'gallery view' : 'list view'}</span>
            <Link to="/explore/clubs">Browse clubs instead →</Link>
          </div>
        </div>
      </section>
    </>
  );
}
