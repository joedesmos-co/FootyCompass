import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Seo from '../components/layout/Seo.jsx';
import Breadcrumbs from '../components/ui/Breadcrumbs.jsx';
import ClubCard from '../components/football/ClubCard.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';
import { Button } from '../components/ui/Button.jsx';
import { getClubProfileClubs, leagues } from '../lib/football.js';
import { normalizeSearch } from '../lib/search.js';
import styles from '../styles/explore.module.css';

const PAGE_SIZE = 48;

export default function ClubsPage() {
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState(params.get('q') || '');
  const [visible, setVisible] = useState(PAGE_SIZE);
  const league = params.get('league') || '';
  const sort = params.get('sort') || 'players';
  const allClubs = useMemo(() => getClubProfileClubs(), []);

  useEffect(() => { setVisible(PAGE_SIZE); }, [query, league, sort]);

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

  const filtered = useMemo(() => {
    const q = normalizeSearch(query);
    return allClubs
      .filter((club) => {
        if (league === 'other' && club.leagueId) return false;
        if (league && league !== 'other' && club.leagueId !== league) return false;
        if (!q) return true;
        return normalizeSearch([club.name, club.fullName, club.leagueName, club.country, club.city, club.stadium].join(' ')).includes(q);
      })
      .sort((a, b) => {
        if (sort === 'name') return a.name.localeCompare(b.name);
        if (sort === 'founded') return (a.foundedYear || 9999) - (b.foundedYear || 9999);
        return (b.playerCount || 0) - (a.playerCount || 0);
      });
  }, [allClubs, query, league, sort]);

  const shown = filtered.slice(0, visible);

  return (
    <>
      <Seo
        title="Football clubs — history, honours and players"
        description={`Browse ${allClubs.length} club profiles with league, ground, honours, legends, rivalries and the players in FootyCompass coverage.`}
        path="/explore/clubs"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Football clubs — FootyCompass',
          description: 'Sourced club profiles with honours, rivalries and player connections.',
          url: 'https://footycompass.com/explore/clubs',
        }}
      />

      <section className={styles.directoryHero}>
        <div className="container">
          <Breadcrumbs items={[{ label: 'Explore', href: '/explore' }, { label: 'Clubs' }]} />
          <div className={styles.directoryHeroGrid}>
            <div>
              <span className="eyebrow">Explore / clubs</span>
              <h1 className={styles.directoryTitle}>A badge is only the beginning.</h1>
              <p className={styles.directoryLede}>
                Club identity, ground, honours, legends, rivalries and the players whose documented careers pass through. We publish an indexable profile when there is enough to make it useful: at least four players, a recorded honour, a rivalry or a dedicated guide. Smaller nodes still appear in player careers.
              </p>
            </div>
            <div className={styles.directoryCount}>
              <strong>{filtered.length}</strong>
              <span>club profiles</span>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.directoryBody}>
        <div className="container">
          <div className={styles.filterBar}>
            <label className={styles.searchField} htmlFor="club-filter">
              <span className="sr-only">Search clubs</span>
              <span className={styles.searchFieldIcon} aria-hidden="true">
                <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <circle cx="8.5" cy="8.5" r="5.5" />
                  <path d="m13 13 4 4" strokeLinecap="square" />
                </svg>
              </span>
              <input id="club-filter" className={styles.searchFieldInput} value={query} onChange={(event) => onQuery(event.target.value)} placeholder="Filter by club, city or league" />
            </label>
            <label className={styles.selectField}>
              <span className="sr-only">Filter by league</span>
              <select value={league} onChange={(event) => update('league', event.target.value)}>
                <option value="">All leagues</option>
                {leagues.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
                <option value="other">Other competitions</option>
              </select>
            </label>
            <label className={styles.selectField}>
              <span className="sr-only">Sort clubs</span>
              <select value={sort} onChange={(event) => update('sort', event.target.value)}>
                <option value="players">Most players</option>
                <option value="name">Name A–Z</option>
                <option value="founded">Founding year</option>
              </select>
            </label>
            {(query || league) ? <Button variant="quiet" size="sm" onClick={() => { setQuery(''); setParams(new URLSearchParams(), { replace: true }); }}>Clear</Button> : null}
          </div>

          <div className={styles.activeFilterRow}>
            <span className={styles.filterMeta}>{filtered.length} profiles · {allClubs.reduce((sum, club) => sum + club.playerCount, 0)} club-player links</span>
            <span className={styles.filterNote}>Profiles are snapshots of our dataset, not live squad lists.</span>
          </div>

          {filtered.length ? (
            <>
              <div className={styles.clubGrid}>
                {shown.map((club) => <ClubCard key={club.id} club={club} />)}
              </div>
              {visible < filtered.length ? (
                <div className={styles.loadMore}>
                  <Button variant="ghost" onClick={() => setVisible((count) => count + PAGE_SIZE)}>Show {Math.min(PAGE_SIZE, filtered.length - visible)} more clubs</Button>
                  <span>{visible} of {filtered.length} shown</span>
                </div>
              ) : null}
            </>
          ) : (
            <EmptyState title="No clubs match that filter." description="Try another league or clear the search." action={<Button variant="ghost" onClick={() => { setQuery(''); setParams(new URLSearchParams(), { replace: true }); }}>Clear filters</Button>} />
          )}

          <div className={styles.coverageFooter}>
            <span>Want the full career graph? Every club with one player still appears on that player’s timeline.</span>
            <Link to="/explore/players">Browse players →</Link>
          </div>
        </div>
      </section>
    </>
  );
}
