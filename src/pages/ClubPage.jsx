import { useEffect, useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import Seo, { SITE_URL } from '../components/layout/Seo.jsx';
import ClubMark from '../components/ui/ClubMark.jsx';
import PlayerMark from '../components/ui/PlayerMark.jsx';
import { getClubColors, getClubCode } from '../data/brand.js';
import { loadClubExtract } from '../lib/clubExtracts.js';
import { getCachedClubProfile, loadClubProfile } from '../lib/clubProfileData.js';
import { getMyClubId, setMyClubId } from '../lib/myClub.js';
import styles from '../styles/club.module.css';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function roleLabel(role) {
  return { GK: 'Goalkeeper', DF: 'Defender', MF: 'Midfielder', FW: 'Forward' }[role] || 'Footballer';
}

function formatSpellRange(spell) {
  if (!spell?.start) return spell?.end ? `– ${spell.end.slice(0, 4)}` : 'Dates not recorded';
  const start = spell.startPrecision <= 9 ? spell.start.slice(0, 4) : `${MONTHS[Number(spell.start.slice(5, 7)) - 1]} ${spell.start.slice(0, 4)}`;
  if (spell.ongoing) return `${start} – open-ended`;
  if (!spell.end) return start;
  const end = spell.endPrecision <= 9 ? spell.end.slice(0, 4) : `${MONTHS[Number(spell.end.slice(5, 7)) - 1]} ${spell.end.slice(0, 4)}`;
  return start === end ? start : `${start} – ${end}`;
}

function ClubPortrait({ player, club, size = 'sm' }) {
  const portrait = player?.portrait;
  if (!portrait?.file) return <PlayerMark player={player} club={club} size={size === 'xs' ? 'sm' : size} />;
  const thumbFile = portrait.file.replace('/images/players/', '/images/players/thumbs/').replace(/\.(png|jpe?g|webp)$/i, '.jpg');
  const src = size === 'sm' || size === 'xs' ? thumbFile : portrait.file;
  return <img className={styles.clubPortrait} src={src} alt={`${player.name} portrait`} loading="lazy" decoding="async" width={portrait.thumbWidth || undefined} height={portrait.thumbHeight || undefined} />;
}

const TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'squad', label: 'Players' },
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
  const [profile, setProfile] = useState(() => getCachedClubProfile(id));
  const [loading, setLoading] = useState(() => !getCachedClubProfile(id));

  useEffect(() => {
    let alive = true;
    if (!getCachedClubProfile(id)) setLoading(true);
    loadClubProfile(id).then((value) => {
      if (!alive) return;
      setProfile(value);
      setLoading(false);
    });
    return () => { alive = false; };
  }, [id]);

  if (loading || !profile) {
    return (
      <>
        <Seo title="Club profile — FootyCompass" description="Club identity, players, honours and historical records." path={`/clubs/${id}`} noindex />
        <div className={styles.page}><div className="container"><p className={styles.note}>Loading club record…</p></div></div>
      </>
    );
  }
  return <ClubProfileView profile={profile} />;
}

function ClubProfileView({ profile }) {
  const [searchParams] = useSearchParams();
  const { club, league, players, formerPlayers, currentSquad, legends, managers, culture, rivalries, notableSeasons, guide, guideCount, seasonRecords, seasonTotals, stadiumPhoto, stadiumWebp, stadiumWebp480, hasSourceHistory, indexable, roles } = profile;
  const verifiedSquad = currentSquad;
  const squadSource = currentSquad?.source || null;
  const currentPlayers = currentSquad?.players || [];
  const initialTab = TABS.some((item) => item.id === searchParams.get('tab')) ? searchParams.get('tab') : 'overview';
  const [tab, setTab] = useState(initialTab);
  const [query, setQuery] = useState('');
  const [role, setRole] = useState('');
  const [era, setEra] = useState('');
  const [nationality, setNationality] = useState('');
  const [squadView, setSquadView] = useState(() => (verifiedSquad ? 'current' : 'former'));
  const [isMyClub, setIsMyClub] = useState(() => getMyClubId() === club.id);
  const [sourceHistory, setSourceHistory] = useState(null);
  const formerNationalities = [...new Set(formerPlayers.map((player) => player.nationality).filter(Boolean))].sort();
  const eras = [...new Set(formerPlayers.map((player) => (player.spell?.start ? `${player.spell.start.slice(0, 3)}0` : null)).filter(Boolean))].sort().reverse();
  const honours = club.honours || [];
  const honourTotal = honours.reduce((sum, item) => sum + (item.count || 0), 0);
  const topHonours = [...honours].sort((a, b) => (b.count || 0) - (a.count || 0)).slice(0, 3);
  const leagueHonour = honours.find((item) => item.type === 'league');
  const continentalHonour = honours.find((item) => item.type === 'continental');
  const titleSeasons = uniqueSeasons(honours);
  const filteredPlayers = useMemo(() => {
    const q = query.trim().toLowerCase();
    return formerPlayers.filter((player) => {
      if (role && player.role !== role) return false;
      if (nationality && player.nationality !== nationality) return false;
      if (era) {
        const start = player.spell?.start?.slice(0, 3) + '0';
        if (start !== era) return false;
      }
      if (!q) return true;
      return `${player.name} ${player.nationality} ${player.positions?.join(' ')}`.toLowerCase().includes(q);
    });
  }, [formerPlayers, query, role, nationality, era, club.id]);
  const filteredCurrent = useMemo(() => {
    const q = query.trim().toLowerCase();
    return currentPlayers.filter((player) => {
      if (role && player.position !== role) return false;
      if (!q) return true;
      return `${player.name} ${player.nationality || ''} ${roleLabel(player.position)}`.toLowerCase().includes(q);
    });
  }, [currentPlayers, query, role]);
  const roleCounts = roles || {};
  const clubColors = getClubColors(club);
  const clubCode = getClubCode(club);

  useEffect(() => {
    let alive = true;
    setSourceHistory(null);
    if (hasSourceHistory) loadClubExtract(club.id).then((value) => { if (alive) setSourceHistory(value); }).catch(() => {});
    return () => { alive = false; };
  }, [club.id, hasSourceHistory]);

  useEffect(() => {
    setIsMyClub(getMyClubId() === club.id);
    setSquadView(verifiedSquad ? 'current' : 'former');
    setQuery('');
    setRole('');
    setEra('');
    setNationality('');
  }, [club.id]);

  return (
    <>
      <Seo
        title={`${club.name} — club profile, legends and history`}
        description={`${club.name}: ${[club.leagueName, club.stadium, club.country].filter(Boolean).join(', ')}. Documented players, curated legends, honours, historical records and the supporter guide.`}
        path={`/clubs/${club.id}`}
        type="profile"
        image={stadiumPhoto?.file ? `${SITE_URL}${stadiumPhoto.file}` : undefined}
        noindex={!indexable}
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

      <div className={styles.page} style={{ '--club-primary': clubColors.primary }}>
        <div className="container">
          <div className={styles.shell}>
            <nav className={styles.crumbs} aria-label="Breadcrumb">
              <Link to="/explore/clubs">Clubs</Link><span aria-hidden="true">/</span><span>{club.name}</span>
            </nav>

            <header className={styles.hero}>
              <span className={styles.heroGhost} aria-hidden="true">{clubCode}</span>
              <div className={`${styles.heroGrid} ${stadiumPhoto ? '' : styles.heroGridSingle}`}>
                <div>
                  <div className={styles.identity}>
                    <ClubMark club={club} size={92} />
                    <div>
                      <h1>{club.name}</h1>
                      <p>{[club.leagueName || 'League not recorded', club.stadium || 'Ground not recorded', club.country, club.foundedYear ? `Founded ${club.foundedYear}` : null].filter(Boolean).join(' · ')}</p>
                      <div className={styles.heroMeta}>
                        <span>{currentPlayers.length ? `${currentPlayers.length} verified current players` : `${players.length} players in coverage`}</span>
                        <span className={styles.metaDot} aria-hidden="true" />
                        <span>{honours.length} recorded competitions · {honourTotal} recorded titles</span>
                        {league ? <><span className={styles.metaDot} aria-hidden="true" /><Link to={`/leagues/${league.id}`}>{league.name}</Link></> : null}
                      </div>
                      <div className={styles.heroActions}>
                        <button type="button" className={isMyClub ? styles.myClubActive : styles.myClubButton} onClick={() => { const next = !isMyClub; setIsMyClub(next); setMyClubId(next ? club.id : null); }} aria-pressed={isMyClub}>{isMyClub ? 'Your club ✓' : 'Set as my club'}</button>
                        {isMyClub ? <Link to="/my-club" className={styles.heroActionLink}>My Club home →</Link> : null}
                        <Link to={`/play/club-mastery?club=${club.id}`} className={styles.heroActionLink}>Test your knowledge</Link>
                        <Link to={`/tools/xi-builder?club=${club.id}`} className={styles.heroActionLink}>Build a club XI</Link>
                      </div>
                    </div>
                  </div>
                  <div className={styles.actions}>
                    <button type="button" className={styles.action} onClick={() => setTab('squad')}>View squad</button>
                    <button type="button" className={styles.action} onClick={() => setTab('fan-guide')}>Fan guide</button>
                  </div>
                </div>
                {stadiumPhoto ? (
                  <div className={styles.media}>
                    <picture><source srcSet={`${stadiumWebp480} 480w, ${stadiumWebp} 760w`} sizes="(max-width: 700px) 90vw, 380px" type="image/webp" /><img src={stadiumPhoto.file} alt={`${club.stadium} photograph`} width="760" height="570" loading="eager" fetchPriority="high" decoding="async" /></picture><span>{club.stadium || stadiumPhoto.venueLabel || 'Home venue'} · {stadiumPhoto.author} / {stadiumPhoto.license}</span>
                  </div>
                ) : null}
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
                      {players.length < 2 ? <p className={styles.note}>Limited player coverage: this is a source-history profile with verified identity, ground and competition, but only {players.length} player{players.length === 1 ? '' : 's'} in the career graph.</p> : null}
                      <p>{guide?.sections?.[0]?.paragraphs?.[0] || sourceHistory?.paragraphs?.[0] || `${club.name} is recorded in the FootyCompass archive with ${players.length} players in career coverage.`}</p>
                      <p>{guide?.sections?.[0]?.paragraphs?.[1] || 'The club profile separates identity and recorded honours from the players whose documented careers pass through the club.'}</p>
                      {club.metaSource === 'wikidata' ? <p className={styles.note}>Ground and city are Wikidata source values. Curated overrides replace them for clubs where the historical first value would be misleading.</p> : null}
                    </div>
                    <div className={styles.statStrip}>
                      <div><strong>{players.length}</strong><span>players in coverage</span></div>
                      <div><strong>{honourTotal}</strong><span>recorded titles</span></div>
                      <div><strong>{leagueHonour?.count ?? '—'}</strong><span>{leagueHonour?.competition || 'league titles'}</span></div>
                      <div><strong>{continentalHonour?.count ?? '—'}</strong><span>{continentalHonour?.competition || 'continental titles'}</span></div>
                    </div>
                    {topHonours.length ? (
                      <div className={styles.trophyShelf} aria-label="Recorded trophy cabinet">
                        {topHonours.map((honour) => (
                          <button key={honour.competition} type="button" onClick={() => setTab('honours')} className={styles.trophyItem}>
                            <span className={styles.trophyIcon} aria-hidden="true">★</span>
                            <strong>{honour.count}×</strong>
                            <span>{honour.competition}</span>
                          </button>
                        ))}
                      </div>
                    ) : null}

                    <div className={styles.sectionHead + ' ' + styles.sectionSpaced}><h2>Recorded players</h2><button type="button" className={styles.textButton} onClick={() => setTab('squad')}>Current, former and legends →</button></div>
                    <div className={styles.playerPreview}>
                      {players.slice(0, 6).map((player) => {
                        const spell = player.spell;
                        return (
                          <Link key={player.id} to={`/players/${player.id}`} className={styles.playerRow}>
                            <ClubPortrait player={player} club={club} size="xs" />
                            <span><strong>{player.name}</strong><small>{roleLabel(player.role)} · {formatSpellRange(spell)}</small></span>
                            <span aria-hidden="true">→</span>
                          </Link>
                        );
                      })}
                    </div>
                    <p className={styles.note}>Historical coverage selected from documented spells. See the Players tab for the separate squad, former-player and legends records. A spell is not a current registration.</p>
                  </div>

                  <aside className={styles.side}>
                    <div className={styles.sideCard}>
                      <span className={styles.kicker}>Club facts</span>
                      <dl className={styles.factList}>
                        <div><dt>League</dt><dd>{league ? <Link to={`/leagues/${league.id}`}>{league.name}</Link> : club.leagueName || 'Not recorded'}</dd></div>
                        <div><dt>Stadium</dt><dd>{club.stadium || 'Not recorded'}</dd></div>
                        {club.capacity ? <div><dt>Capacity</dt><dd>{club.capacity.toLocaleString('en-GB')}</dd></div> : null}
                        {club.formerStadiums?.length ? <div><dt>Former stadiums</dt><dd>{club.formerStadiums.map((venue) => `${venue.name} (${venue.years})`).join(' · ')}</dd></div> : null}
                        <div><dt>City</dt><dd>{club.city || 'Not recorded'}</dd></div>
                        <div><dt>Country</dt><dd>{club.country || 'Not recorded'}</dd></div>
                        {club.foundedYear ? <div><dt>Founded</dt><dd>{club.foundedYear}</dd></div> : null}
                        {club.formerNames?.length ? <div><dt>Former names</dt><dd>{club.formerNames.join(' · ')}</dd></div> : null}
                        {club.manager ? <div><dt>Head coach</dt><dd>{club.manager.name}{club.manager.start ? ` · since ${club.manager.start.slice(0, 4)}` : ''}</dd></div> : null}
                        <div><dt>Players in coverage</dt><dd>{players.length}</dd></div>
                      </dl>
                      {club.manager ? <p className={styles.note}>Head coach recorded in Wikidata, retrieved {club.manager.retrievedAt}. This is not a live employment claim.</p> : null}
                    </div>

                    {managers?.length ? <div className={styles.sideCard}>
                      <span className={styles.kicker}>Manager eras</span>
                      {managers.map((manager) => <div key={manager.name} className={styles.managerRow}><strong>{manager.era}</strong><span>{manager.name}<small>{manager.note}</small></span></div>)}
                      <p className={styles.note}>Broad historical ranges, not exact appointment dates.</p>
                    </div> : null}

                    {culture?.prompt ? <div className={styles.sideCard}>
                      <span className={styles.kicker}>Supporter culture</span>
                      <p className={styles.sideCopy}>{culture.prompt}</p>
                      <p className={styles.note}>{culture.explanation}</p>
                    </div> : null}

                    {rivalries?.length ? <div className={styles.sideCard}>
                      <span className={styles.kicker}>Rivalries</span>
                      {rivalries.map((rivalry) => <div key={rivalry.name} className={styles.managerRow}><strong>vs</strong><span>{rivalry.name}<small>{rivalry.description}</small></span></div>)}
                    </div> : null}

                    <div className={styles.sideCard}>
                      <span className={styles.kicker}>Recorded honours</span>
                      {topHonours.length ? (
                        <>
                          {topHonours.map((honour) => (
                            <div key={honour.competition} className={styles.honourRow}><strong>{honour.count}</strong><span>{honour.competition}<small>{honour.seasons?.[0]?.label || 'Recorded count'}</small></span></div>
                          ))}
                          <button type="button" className={styles.textButton} onClick={() => setTab('honours')}>All honours →</button>
                        </>
                      ) : (
                        <p className={styles.sideCopy}>No honours are recorded in the current source.</p>
                      )}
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
                  <div className={styles.detailHead}><div><span className={styles.kicker}>Players</span><h2>Current, former and legendary</h2></div><p>Three separate records. A current squad place is only claimed where an official, dated source confirms it.</p></div>
                  <div className={styles.squadToggle} role="tablist" aria-label="Player groups">
                    <button type="button" role="tab" aria-selected={squadView === 'current'} className={squadView === 'current' ? styles.squadToggleActive : ''} onClick={() => { setSquadView('current'); setQuery(''); setRole(''); }}>Current squad <span>{currentPlayers.length}</span></button>
                    <button type="button" role="tab" aria-selected={squadView === 'former'} className={squadView === 'former' ? styles.squadToggleActive : ''} onClick={() => { setSquadView('former'); setQuery(''); setRole(''); setEra(''); setNationality(''); }}>Former players <span>{formerPlayers.length}</span></button>
                    <button type="button" role="tab" aria-selected={squadView === 'legends'} className={squadView === 'legends' ? styles.squadToggleActive : ''} onClick={() => { setSquadView('legends'); setQuery(''); }}>Legends <span>{legends.length}</span></button>
                  </div>
                  {!verifiedSquad ? <p className={styles.note}>No verified current squad in the public build. Showing documented former players and legends.</p> : null}
                  {squadView === 'current' ? (
                    <>
                      <div className={styles.squadSource}>
                        {verifiedSquad ? (
                          <>
                            <strong>Verified squad · {currentPlayers.length} players · as of {verifiedSquad.asOf}</strong>
                            <span>{squadSource ? <>Source: <a href={squadSource.url} target="_blank" rel="noreferrer">{squadSource.name} ↗</a> · retrieved {squadSource.retrievedAt}</> : 'Official club/league squad page.'}</span>
                          </>
                        ) : (
                          <><strong>Current squad not independently verified</strong><span>This club has no dated official roster in the current coverage. The former-player and legends records are still available.</span></>
                        )}
                      </div>
                      {currentPlayers.length ? (
                        <>
                          <div className={styles.squadControls}>
                            <label><span className="sr-only">Search current squad</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search current squad" /></label>
                            <label><span className="sr-only">Filter by position</span><select value={role} onChange={(event) => setRole(event.target.value)}>{ROLE_FILTERS.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}</select></label>
                            <span>{filteredCurrent.length} of {currentPlayers.length}</span>
                          </div>
                          <div className={styles.squadList}>
                            {filteredCurrent.map((entry) => {
                              const content = <><span><strong>{entry.name}</strong><small>{roleLabel(entry.position)}{entry.nationality ? ` · ${entry.nationality}` : ''}</small></span><span>{entry.number ? `#${entry.number}` : '—'}</span><span aria-hidden="true">{entry.playerId ? '→' : '·'}</span></>;
                              return entry.playerId ? <Link key={`${entry.name}-${entry.number}`} to={`/players/${entry.playerId}`} className={styles.squadRow}>{content}</Link> : <div key={`${entry.name}-${entry.number}`} className={styles.squadRow}>{content}</div>;
                            })}
                          </div>
                          <p className={styles.note}>Official squad page, imported {verifiedSquad.asOf}. Players with an arrow have a sourced FootyCompass profile; roster-only players are still listed from the official squad. Coverage is partial and can lag transfers; it is not a live registration feed.</p>
                        </>
                      ) : null}
                    </>
                  ) : squadView === 'former' ? (
                    <>
                      <div className={styles.squadControls}>
                        <label><span className="sr-only">Search former players</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search former players" /></label>
                        <label><span className="sr-only">Filter by role</span><select value={role} onChange={(event) => setRole(event.target.value)}>{ROLE_FILTERS.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}</select></label>
                        <label><span className="sr-only">Filter by era</span><select value={era} onChange={(event) => setEra(event.target.value)}><option value="">All eras</option>{eras.map((item) => <option key={item} value={item}>{item}s</option>)}</select></label>
                        <label><span className="sr-only">Filter by nationality</span><select value={nationality} onChange={(event) => setNationality(event.target.value)}><option value="">All nationalities</option>{formerNationalities.map((item) => <option key={item} value={item}>{item}</option>)}</select></label>
                        <span>{filteredPlayers.length} of {formerPlayers.length}</span>
                      </div>
                      <div className={styles.squadList}>
                        {filteredPlayers.map((player) => {
                          const spell = player.spell;
                          return <Link key={player.id} to={`/players/${player.id}`} className={styles.squadRow}><span><strong>{player.name}</strong><small>{roleLabel(player.role)} · {player.nationality}</small></span><span>{formatSpellRange(spell)}</span><span aria-hidden="true">→</span></Link>;
                        })}
                      </div>
                      <p className={styles.note}>Players with a documented historical spell. This is not a current squad, and an open-ended spell is not proof of current employment.</p>
                    </>
                  ) : (
                    <>
                      {legends.length ? (
                        <div className={styles.legendList}>
                          {legends.map((player) => (
                            <Link key={player.id} to={`/players/${player.id}`} className={styles.legendRow}>
                              <ClubPortrait player={player} club={club} size="sm" />
                              <span><strong>{player.name}</strong><small>{player.reason}</small></span>
                              <span>{roleLabel(player.role)}</span>
                            </Link>
                          ))}
                        </div>
                      ) : <p className={styles.note}>A curated legends list is not yet available for this club. We do not replace it with an arbitrary rating.</p>}
                      <p className={styles.note}>Editorial selections with a documented reason. They are not a greatest-of-all-time ranking.</p>
                    </>
                  )}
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
                  <div className={styles.detailHead}><div><span className={styles.kicker}>History</span><h2>How the club was made</h2></div><p>{guide?.sections?.length ? 'Original FootyCompass editorial with sources on the page.' : 'The dedicated history guide is still being written. These are the recorded identity facts in the archive.'}</p></div>
                  {notableSeasons?.length ? <p className={styles.note}><strong>Defining seasons:</strong> {notableSeasons.map((season) => `${season.season} — ${season.note}`).join(' · ')}</p> : null}
                  {guide?.sections?.length ? (
                    <div className={styles.guideLayout}>
                      <div className={styles.guideBody}>{guide.sections.slice(0, 3).map((section) => <section key={section.heading}><h3>{section.heading}</h3>{section.paragraphs.map((paragraph) => <p key={paragraph.slice(0, 40)}>{paragraph}</p>)}</section>)}</div>
                      <aside className={styles.side}><div className={styles.sideCard}><span className={styles.kicker}>Sources</span>{guide.sources?.map((source) => <a key={source.url} href={source.url} target="_blank" rel="noreferrer" className={styles.sourceLink}>{source.label} ↗</a>)}<Link to={guide.href} className={styles.sideLink}>Open the full guide →</Link></div></aside>
                    </div>
                  ) : (
                    <div className={styles.guideLayout}>
                      <div className={styles.guideBody}>
                        {sourceHistory ? <section><h3>Source history</h3>{sourceHistory.paragraphs.slice(0, 3).map((paragraph) => <p key={paragraph.slice(0, 48)}>{paragraph}</p>)}<p className={styles.note}>Source summary: <a href={sourceHistory.url} target="_blank" rel="noreferrer">Wikipedia — {sourceHistory.title} ↗</a> · {sourceHistory.license} · retrieved {sourceHistory.retrievedAt}. This is an attributed source summary, not original FootyCompass editorial.</p></section> : null}
                        <section><h3>Recorded identity</h3><p>{club.name}{club.foundedYear ? ` was founded in ${club.foundedYear}` : ' has no recorded founding year'}{club.country ? ` and is recorded in ${club.country}` : ''}. {club.stadium ? `The recorded home venue is ${club.stadium}.` : 'No home venue is recorded in the current source.'}</p><p>{club.leagueName ? `The club is recorded in the ${club.leagueName}.` : 'The club is not mapped to one of the supported leagues.'} This profile includes {players.length} player{players.length === 1 ? '' : 's'} with a documented spell and {honours.length} recorded honour competition{honours.length === 1 ? '' : 's'}.</p></section>
                        <section><h3>What is still missing</h3><p>{sourceHistory ? 'An original FootyCompass club guide is not written for this club yet. The source summary above is attributed; the squad, statistics and honours tabs contain the structured record we hold.' : 'A full narrative history is not written for this club yet. We do not fill that gap with generic copy; the squad, statistics and honours tabs contain the sourced record we do hold.'}</p></section>
                      </div>
                      <aside className={styles.side}><div className={styles.sideCard}><span className={styles.kicker}>Use the record</span>{sourceHistory ? <a href={sourceHistory.url} target="_blank" rel="noreferrer" className={styles.sourceLink}>Wikipedia source ↗</a> : null}<p className={styles.sideCopy}>See the players, the match-derived league record or the title list.</p><button type="button" className={styles.textButton} onClick={() => setTab('squad')}>View the coverage squad →</button><button type="button" className={styles.textButton} onClick={() => setTab('statistics')}>Open statistics →</button><Link to="/learn/club-guides" className={styles.sideLink}>Browse all club guides →</Link></div></aside>
                    </div>
                  )}
                </div>
              ) : null}

              {tab === 'honours' ? (
                <div>
                  <div className={styles.detailHead}><div><span className={styles.kicker}>Honours</span><h2>The recorded cabinet</h2></div><p>Counts and season labels stay together so the record can be checked.</p></div>
                  <div className={styles.honoursList}>{honours.map((honour, index) => <div key={honour.competition} className={styles.honourDetail}><span>{String(index + 1).padStart(2, '0')}</span><div><h3>{honour.competition}</h3><small>{honour.type}</small><div className={styles.chips}>{(honour.seasons || []).slice(0, 8).map((season) => <span key={season.label}>{season.label}</span>)}</div></div><strong>{honour.count}×</strong></div>)}</div>
                  <p className={styles.note}>Recorded honours from the FootyCompass archive. This is not an official complete honours history. {club.heritageSource ? <a href={club.heritageSource} target="_blank" rel="noreferrer">Club history source ↗</a> : null}</p>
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
                      <aside className={styles.side}><div className={styles.sideCard}><span className={styles.kicker}>Start here</span><button type="button" className={styles.textButton} onClick={() => setTab('squad')}>View the coverage squad →</button><button type="button" className={styles.textButton} onClick={() => setTab('statistics')}>Open statistics →</button><Link to="/learn/club-guides" className={styles.sideLink}>Browse all {guideCount} club guides →</Link></div></aside>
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
