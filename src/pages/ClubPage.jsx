import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Seo from '../components/layout/Seo.jsx';
import ClubMark from '../components/ui/ClubMark.jsx';
import PlayerPortrait from '../components/ui/PlayerPortrait.jsx';
import stadiumPhotos from '../data/stadiumPhotos.json';
import clubSeasons from '../data/clubSeasons.json';
import NotFoundPage from './NotFoundPage.jsx';
import {
  formatSpellRange,
  getClub,
  getClubPlayers,
  getLeague,
  hasClubProfile,
  roleLabel,
} from '../lib/football.js';
import { getClubGuide } from '../content/articles.js';
import styles from '../styles/club.module.css';

const TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'squad', label: 'Squad' },
  { id: 'statistics', label: 'Statistics' },
  { id: 'history', label: 'History' },
  { id: 'honours', label: 'Honours' },
  { id: 'fan-guide', label: 'Fan Guide' },
];

const ROLE_FILTERS = [
  { value: '', label: 'All roles' },
  { value: 'GK', label: 'Goalkeepers' },
  { value: 'DF', label: 'Defenders' },
  { value: 'MF', label: 'Midfielders' },
  { value: 'FW', label: 'Forwards' },
];

function uniqueSeasons(honours) {
  const seen = new Set();
  return honours.flatMap((honour) => (honour.seasons || []).map((season) => ({ ...season, competition: honour.competition })))
    .filter((season) => {
      if (seen.has(season.label)) return false;
      seen.add(season.label);
      return true;
    })
    .slice(0, 12);
}

export default function ClubPage() {
  const { id } = useParams();
  const club = getClub(id);
  if (!club) return <NotFoundPage />;

  const [tab, setTab] = useState('overview');
  const [query, setQuery] = useState('');
  const [role, setRole] = useState('');
  const league = getLeague(club.leagueId);
  const players = getClubPlayers(club);
  const guide = getClubGuide(club.id);
  const supported = hasClubProfile(club);
  const honours = club.honours || [];
  const topHonours = [...honours].sort((a, b) => (b.count || 0) - (a.count || 0)).slice(0, 3);
  const leagueHonour = honours.find((item) => item.type === 'league');
  const continentalHonour = honours.find((item) => item.type === 'continental');
  const titleSeasons = uniqueSeasons(honours);
  const filteredPlayers = useMemo(() => {
    const q = query.trim().toLowerCase();
    return players.filter((player) => {
      if (role && player.role !== role) return false;
      if (!q) return true;
      return `${player.name} ${player.nationality} ${player.positions?.join(' ')}`.toLowerCase().includes(q);
    });
  }, [players, query, role]);
  const roleCounts = players.reduce((counts, player) => {
    counts[player.role] = (counts[player.role] || 0) + 1;
    return counts;
  }, {});
  const seasonRecords = clubSeasons.clubs[club.id]?.seasons || [];
  const seasonTotals = clubSeasons.clubs[club.id]?.totals || null;
  const stadiumPhoto = club.id === 'barcelona'
    ? { file: '/images/stadiums/camp-nou-aerial.jpg', author: 'Oh-Barcelona.com', license: 'CC BY 2.0' }
    : stadiumPhotos.clubs[club.id] || null;

  return (
    <>
      <Seo
        title={`${club.name} — club profile, squad and honours`}
        description={`${club.name}: ${[club.leagueName, club.stadium, club.country].filter(Boolean).join(', ')}. Players in coverage, recorded honours, club history and the integrated fan guide.`}
        path={`/clubs/${club.id}`}
        type="profile"
        noindex={!supported}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'SportsTeam',
          name: club.name,
          sport: 'Association football',
          url: `https://footycompass.com/clubs/${club.id}`,
          location: club.city ? { '@type': 'Place', name: club.city } : undefined,
          memberOf: league ? { '@type': 'SportsOrganization', name: league.name } : undefined,
        }}
      />

      <div className={styles.page}>
        <div className="container">
          <div className={styles.shell}>
            <nav className={styles.crumbs} aria-label="Breadcrumb">
              <Link to="/explore/clubs">Clubs</Link><span aria-hidden="true">/</span><span>{club.name}</span>
            </nav>

            <header className={styles.hero}>
              <div className={styles.heroGrid}>
                <div>
                  <div className={styles.identity}>
                    <ClubMark club={club} size={92} />
                    <div>
                      <h1>{club.name}</h1>
                      <p>{[club.leagueName || 'League not recorded', club.stadium || 'Ground not recorded', club.country, club.foundedYear ? `Founded ${club.foundedYear}` : null].filter(Boolean).join(' · ')}</p>
                      <div className={styles.heroMeta}>
                        <span>{players.length} players in coverage</span>
                        <span className={styles.metaDot} aria-hidden="true" />
                        <span>{honours.length} recorded competitions</span>
                        {league ? <><span className={styles.metaDot} aria-hidden="true" /><Link to={`/leagues/${league.id}`}>{league.name}</Link></> : null}
                      </div>
                    </div>
                  </div>
                  <div className={styles.actions}>
                    <button type="button" className={styles.action} onClick={() => setTab('squad')}>View squad</button>
                    <button type="button" className={styles.action} onClick={() => setTab('fan-guide')}>Fan guide</button>
                  </div>
                </div>
                <div className={styles.media}>
                  {stadiumPhoto ? (
                    <><img src={stadiumPhoto.file} alt={`${club.stadium} photograph`} loading="eager" decoding="async" /><span>{club.stadium || stadiumPhoto.venueLabel || 'Home venue'} · {stadiumPhoto.author} / {stadiumPhoto.license}</span></>
                  ) : (
                    <div className={styles.mediaFallback}><ClubMark club={club} size={104} /><span>{club.name}</span><small>Original FootyCompass club mark</small></div>
                  )}
                </div>
              </div>
            </header>

            <div className={styles.tabs} role="tablist" aria-label="Club sections">
              {TABS.map((item) => (
                <button key={item.id} type="button" role="tab" id={`club-tab-${item.id}`} aria-selected={tab === item.id} aria-controls="club-panel" className={`${styles.tab} ${tab === item.id ? styles.tabActive : ''}`} onClick={() => setTab(item.id)}>{item.label}</button>
              ))}
            </div>

            <div id="club-panel" role="tabpanel" aria-labelledby={`club-tab-${tab}`} className={styles.panel}>
              {tab === 'overview' ? (
                <div className={styles.overviewGrid}>
                  <div>
                    <div className={styles.sectionHead}><h2>About the club</h2><span>{guide?.readingTime ? `${guide.readingTime} min read` : 'Sourced club file'}</span></div>
                    <div className={styles.prose}>
                      <p>{guide?.sections?.[0]?.paragraphs?.[0] || `${club.name} is recorded in the FootyCompass dataset with ${players.length} players in career coverage.`}</p>
                      <p>{guide?.sections?.[0]?.paragraphs?.[1] || 'The club profile separates identity and recorded honours from the players whose documented careers pass through the club.'}</p>
                    </div>
                    <div className={styles.statStrip}>
                      <div><strong>{players.length}</strong><span>players in coverage</span></div>
                      <div><strong>{honours.length}</strong><span>recorded competitions</span></div>
                      <div><strong>{leagueHonour?.count ?? '—'}</strong><span>{leagueHonour?.competition || 'league titles'}</span></div>
                      <div><strong>{continentalHonour?.count ?? '—'}</strong><span>{continentalHonour?.competition || 'continental titles'}</span></div>
                    </div>

                    <div className={styles.sectionHead + ' ' + styles.sectionSpaced}><h2>Players in coverage</h2><button type="button" className={styles.textButton} onClick={() => setTab('squad')}>Full squad →</button></div>
                    <div className={styles.playerPreview}>
                      {players.slice(0, 6).map((player) => {
                        const spell = player.spells.find((item) => item.clubId === club.id);
                        return (
                          <Link key={player.id} to={`/players/${player.id}`} className={styles.playerRow}>
                            <PlayerPortrait player={player} club={club} size="xs" />
                            <span><strong>{player.name}</strong><small>{roleLabel(player.role)} · {formatSpellRange(spell)}</small></span>
                            <span aria-hidden="true">→</span>
                          </Link>
                        );
                      })}
                    </div>
                    <p className={styles.note}>A documented spell is not a current registration. This is a coverage snapshot, not a live squad list.</p>
                  </div>

                  <aside className={styles.side}>
                    <div className={styles.sideCard}>
                      <span className={styles.kicker}>Club facts</span>
                      <dl className={styles.factList}>
                        <div><dt>League</dt><dd>{league ? <Link to={`/leagues/${league.id}`}>{league.name}</Link> : club.leagueName || 'Not recorded'}</dd></div>
                        <div><dt>Stadium</dt><dd>{club.stadium || 'Not recorded'}</dd></div>
                        <div><dt>City</dt><dd>{club.city || 'Not recorded'}</dd></div>
                        <div><dt>Country</dt><dd>{club.country || 'Not recorded'}</dd></div>
                        {club.foundedYear ? <div><dt>Founded</dt><dd>{club.foundedYear}</dd></div> : null}
                        <div><dt>Players in coverage</dt><dd>{players.length}</dd></div>
                      </dl>
                    </div>

                    <div className={styles.sideCard}>
                      <span className={styles.kicker}>Recorded honours</span>
                      {topHonours.map((honour) => (
                        <div key={honour.competition} className={styles.honourRow}><strong>{honour.count}</strong><span>{honour.competition}<small>{honour.seasons?.[0]?.label || 'Recorded count'}</small></span></div>
                      ))}
                      <button type="button" className={styles.textButton} onClick={() => setTab('honours')}>All honours →</button>
                    </div>

                    <div className={styles.sideCard}>
                      <span className={styles.kicker}>Build with this club</span>
                      <p className={styles.sideCopy}>Use the club filter in the Starting XI builder or start a Dream Team.</p>
                      <Link to={`/tools/xi-builder?club=${club.id}`} className={styles.sideLink}>Open XI builder →</Link>
                      <Link to={`/tools/dream-team?club=${club.id}`} className={styles.sideLink}>Dream Team →</Link>
                    </div>
                  </aside>
                </div>
              ) : null}

              {tab === 'squad' ? (
                <div>
                  <div className={styles.detailHead}><div><span className={styles.kicker}>Squad</span><h2>The coverage squad</h2></div><p>Players with a documented spell at {club.name}. Not a current squad or transfer list.</p></div>
                  <div className={styles.squadControls}>
                    <label><span className="sr-only">Search players</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by name, nation or position" /></label>
                    <label><span className="sr-only">Filter by role</span><select value={role} onChange={(event) => setRole(event.target.value)}>{ROLE_FILTERS.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}</select></label>
                    <span>{filteredPlayers.length} of {players.length}</span>
                  </div>
                  <div className={styles.squadList}>
                    {filteredPlayers.map((player) => {
                      const spell = player.spells.find((item) => item.clubId === club.id);
                      return <Link key={player.id} to={`/players/${player.id}`} className={styles.squadRow}><span><strong>{player.name}</strong><small>{roleLabel(player.role)} · {player.nationality}</small></span><span>{formatSpellRange(spell)}</span><span aria-hidden="true">→</span></Link>;
                    })}
                  </div>
                  <p className={styles.note}>Coverage snapshot. Birth years and spell dates come from the shared dataset; current registration is not claimed.</p>
                </div>
              ) : null}

              {tab === 'statistics' ? (
                <div>
                  <div className={styles.detailHead}><div><span className={styles.kicker}>Statistics</span><h2>Recorded records</h2></div><p>Honours, title seasons, match-derived league records and coverage. No invented all-time leader table.</p></div>
                  <div className={styles.statsGrid}>
                    <div>
                      {seasonRecords.length ? (
                        <div className={styles.seasonBlock}>
                          <div className={styles.sectionHead}><h2>League record</h2><span>OpenFootball · CC0 · 2021–2026</span></div>
                          <div className={styles.tableScroll}>
                            <table className={`${styles.table} ${styles.seasonTable}`}>
                              <thead><tr><th>Season</th><th>League</th><th>Pos</th><th>W–D–L</th><th>GF–GA</th><th>Pts</th><th>Coverage</th></tr></thead>
                              <tbody>{seasonRecords.map((season) => <tr key={`${season.season}-${season.leagueId}`}><td>{season.season}</td><td>{season.league}</td><td>{season.position}</td><td>{season.wins}–{season.draws}–{season.losses}</td><td>{season.goalsFor}–{season.goalsAgainst}</td><td>{season.points}</td><td>{season.seasonComplete ? 'Complete' : 'Partial'}</td></tr>)}</tbody>
                            </table>
                          </div>
                          {seasonTotals ? <p className={styles.note}>Imported coverage total: {seasonTotals.matches} matches · {seasonTotals.wins}W {seasonTotals.draws}D {seasonTotals.losses}L · {seasonTotals.goalsFor} GF / {seasonTotals.goalsAgainst} GA · {seasonTotals.points} points. This is not a lifetime club record.</p> : null}
                          <p className={styles.note}>Results from OpenFootball CC0 match files. Positions are calculated within the teams in each source file; a partial 2025–26 file is labelled as such.</p>
                        </div>
                      ) : null}
                      <table className={styles.table}><thead><tr><th>Competition</th><th>Titles</th><th>Most recent recorded</th></tr></thead><tbody>{honours.map((honour) => <tr key={honour.competition}><td>{honour.competition}</td><td className={styles.bigNumber}>{honour.count}</td><td>{honour.seasons?.[0]?.label || 'Recorded count'}</td></tr>)}</tbody></table>
                      <p className={styles.note}>Counts and season lists are separate records. A count can be larger than the visible list.</p>
                      <div className={styles.sectionHead + ' ' + styles.sectionSpaced}><h2>Recorded title seasons</h2><span>{titleSeasons.length} labels</span></div>
                      <div className={styles.chips}>{titleSeasons.length ? titleSeasons.map((season) => <span key={`${season.competition}-${season.label}`}>{season.label}</span>) : <span>No season list recorded</span>}</div>
                    </div>
                    <aside className={styles.side}>
                      <div className={styles.sideCard}>
                        <span className={styles.kicker}>Coverage by role</span>
                        {['GK', 'DF', 'MF', 'FW'].map((item) => <div key={item} className={styles.roleBar}><span>{roleLabel(item)}</span><div><i style={{ width: `${players.length ? Math.max(8, ((roleCounts[item] || 0) / players.length) * 100) : 0}%` }} /></div><strong>{roleCounts[item] || 0}</strong></div>)}
                      </div>
                      <div className={styles.sideCard}><span className={styles.kicker}>Data gap</span><p className={styles.sideCopy}>Season-by-season club totals and all-time appearance leaders are not in the current source. We leave those tables out rather than estimate them.</p><Link to="/sources" className={styles.sideLink}>Data coverage →</Link></div>
                    </aside>
                  </div>
                </div>
              ) : null}

              {tab === 'history' ? (
                <div>
                  <div className={styles.detailHead}><div><span className={styles.kicker}>History</span><h2>How the club was made</h2></div><p>{guide?.sections?.length ? 'Original FootyCompass editorial with sources on the page.' : 'The dedicated history guide is still being written. These are the recorded identity facts in the dataset.'}</p></div>
                  {guide?.sections?.length ? (
                    <div className={styles.guideLayout}>
                      <div className={styles.guideBody}>{guide.sections.slice(0, 3).map((section) => <section key={section.heading}><h3>{section.heading}</h3>{section.paragraphs.map((paragraph) => <p key={paragraph.slice(0, 40)}>{paragraph}</p>)}</section>)}</div>
                      <aside className={styles.side}><div className={styles.sideCard}><span className={styles.kicker}>Sources</span>{guide.sources?.map((source) => <a key={source.url} href={source.url} target="_blank" rel="noreferrer" className={styles.sourceLink}>{source.label} ↗</a>)}<Link to={guide.href} className={styles.sideLink}>Open the full guide →</Link></div></aside>
                    </div>
                  ) : (
                    <div className={styles.guideLayout}>
                      <div className={styles.guideBody}>
                        <section><h3>Recorded identity</h3><p>{club.name}{club.foundedYear ? ` was founded in ${club.foundedYear}` : ' has no recorded founding year'}{club.country ? ` and is recorded in ${club.country}` : ''}. {club.stadium ? `The recorded home venue is ${club.stadium}.` : 'No home venue is recorded in the current source.'}</p><p>{club.leagueName ? `The club is recorded in the ${club.leagueName}.` : 'The club is not mapped to one of the supported leagues.'} This profile includes {players.length} player{players.length === 1 ? '' : 's'} with a documented spell and {honours.length} recorded honour competition{honours.length === 1 ? '' : 's'}.</p></section>
                        <section><h3>What is still missing</h3><p>A full narrative history is not written for this club yet. We do not fill that gap with generic copy; the squad, statistics and honours tabs contain the sourced record we do hold.</p></section>
                      </div>
                      <aside className={styles.side}><div className={styles.sideCard}><span className={styles.kicker}>Use the record</span><p className={styles.sideCopy}>See the players, the match-derived league record or the title list.</p><button type="button" className={styles.textButton} onClick={() => setTab('squad')}>View the coverage squad →</button><button type="button" className={styles.textButton} onClick={() => setTab('statistics')}>Open statistics →</button><Link to="/learn/club-guides" className={styles.sideLink}>Browse all club guides →</Link></div></aside>
                    </div>
                  )}
                </div>
              ) : null}

              {tab === 'honours' ? (
                <div>
                  <div className={styles.detailHead}><div><span className={styles.kicker}>Honours</span><h2>The recorded cabinet</h2></div><p>Counts and season labels stay together so the record can be checked.</p></div>
                  <div className={styles.honoursList}>{honours.map((honour, index) => <div key={honour.competition} className={styles.honourDetail}><span>{String(index + 1).padStart(2, '0')}</span><div><h3>{honour.competition}</h3><small>{honour.type}</small><div className={styles.chips}>{(honour.seasons || []).slice(0, 8).map((season) => <span key={season.label}>{season.label}</span>)}</div></div><strong>{honour.count}×</strong></div>)}</div>
                  <p className={styles.note}>Recorded honours from the FootyCompass dataset. This is not an official complete honours history.</p>
                </div>
              ) : null}

              {tab === 'fan-guide' ? (
                <div>
                  <div className={styles.detailHead}><div><span className={styles.kicker}>Fan Guide</span><h2>The matchday guide</h2></div><p>{guide?.sections?.length ? 'Culture, rituals and a way in for a first visit.' : 'A dedicated fan guide is not written for this club yet. The sourced club record is still available.'}</p></div>
                  {guide?.sections?.length ? (
                    <div className={styles.guideLayout}>
                      <div className={styles.guideBody}>{(guide.sections.length > 4 ? guide.sections.slice(3) : guide.sections)?.map((section) => <section key={section.heading}><h3>{section.heading}</h3>{section.paragraphs.map((paragraph) => <p key={paragraph.slice(0, 40)}>{paragraph}</p>)}</section>)}</div>
                      <aside className={styles.side}><div className={styles.sideCard}><span className={styles.kicker}>The short version</span><p className={styles.sideCopy}>{guide.dek}</p><Link to={guide.href} className={styles.sideLink}>Open in Learn →</Link></div></aside>
                    </div>
                  ) : (
                    <div className={styles.guideLayout}>
                      <div className={styles.guideBody}><section><h3>No dedicated guide yet</h3><p>We have not written a club-specific fan guide for {club.name}. We would rather leave the space honest than publish generic stadium-and-pub copy.</p><p>Start with the squad and the honours list, then use the statistics tab for the match-derived league record.</p></section></div>
                      <aside className={styles.side}><div className={styles.sideCard}><span className={styles.kicker}>Start here</span><button type="button" className={styles.textButton} onClick={() => setTab('squad')}>View the coverage squad →</button><button type="button" className={styles.textButton} onClick={() => setTab('statistics')}>Open statistics →</button><Link to="/learn/club-guides" className={styles.sideLink}>Browse all 40 club guides →</Link></div></aside>
                    </div>
                  )}
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
