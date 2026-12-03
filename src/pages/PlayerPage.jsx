import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Seo from '../components/layout/Seo.jsx';
import ClubMark from '../components/ui/ClubMark.jsx';
import CountryFlag from '../components/ui/CountryFlag.jsx';
import PlayerMark from '../components/ui/PlayerMark.jsx';
import NotFoundPage from './NotFoundPage.jsx';
import { messiStats } from '../data/playerStats.js';
import generatedStats from '../data/playerStats.generated.json';
import playerPortraits from '../data/playerPortraits.json';
import {
  formatSpellRange,
  getAge,
  getClub,
  getPlayer,
  getPlayerNationality,
  hasClubProfile,
  roleLabel,
} from '../lib/football.js';
import styles from '../styles/player.module.css';

const TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'statistics', label: 'Statistics' },
  { id: 'career', label: 'Career' },
  { id: 'honours', label: 'Honours' },
  { id: 'about', label: 'About' },
];

const COMPETITION_LABELS = {
  MLS: 'MLS',
  'Major League Soccer': 'MLS',
  'Premier League': 'Premier League',
  'La Liga': 'La Liga',
  'Ligue 1': 'Ligue 1',
  Bundesliga: 'Bundesliga',
  'Serie A': 'Serie A',
};

function leagueLabel(club) {
  return COMPETITION_LABELS[club?.leagueName] || club?.leagueName || 'League not recorded';
}

function compactRange(spell) {
  const start = spell?.start?.slice(0, 4);
  const end = spell?.end?.slice(2, 4);
  if (!start) return 'Date not recorded';
  if (spell?.ongoing) return `Joined ${start}`;
  return end ? `${start}–${end}` : `${start}–`;
}

function careerSentence(player) {
  const role = roleLabel(player.role).toLowerCase();
  const nationality = getPlayerNationality(player);
  const ongoing = player.spells.some((spell) => spell.ongoing);
  const start = player.spells[0]?.start?.slice(0, 4);
  const origin = nationality && nationality !== 'Not recorded' ? ` from ${nationality}` : '';
  return `${player.name} is a ${role}${origin}. His documented senior career runs from ${start || 'the first recorded spell'}${ongoing ? ' to the last recorded club' : ''}, with ${player.spells.length} club ${player.spells.length === 1 ? 'spell' : 'spells'} in the FootyCompass source.`;
}

function TrophyIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M8 4h8v4.5a4 4 0 0 1-8 0V4Z" />
      <path d="M8 5H4.5v2A3.5 3.5 0 0 0 8 10.5M16 5h3.5v2A3.5 3.5 0 0 1 16 10.5M12 12.5V17M8.5 20h7M10 17h4" strokeLinecap="round" />
    </svg>
  );
}

function MedalIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <circle cx="12" cy="14" r="5.5" />
      <path d="m9 8.5-2-5h10l-2 5M12 11.5l.9 1.8 2 .3-1.5 1.4.4 2-1.8-1-1.8 1 .4-2-1.5-1.4 2-.3.9-1.8Z" strokeLinejoin="round" />
    </svg>
  );
}

function PlayerTabs({ active, onChange }) {
  return (
    <div className={styles.tabs} role="tablist" aria-label="Player sections">
      {TABS.map((tab) => (
        <button
          key={tab.id}
          id={`player-tab-${tab.id}`}
          type="button"
          role="tab"
          className={`${styles.tab} ${active === tab.id ? styles.tabActive : ''}`}
          aria-selected={active === tab.id}
          aria-controls="player-panel"
          onClick={() => onChange(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}

function StatTile({ value, label, note }) {
  return (
    <div className={styles.statTile} title={note || undefined}>
      <strong>{value}</strong>
      <span>{label}</span>
    </div>
  );
}

export default function PlayerPage() {
  const { id } = useParams();
  const player = getPlayer(id);
  if (!player) return <NotFoundPage />;

  const generated = player.id === 'lionel-messi' ? null : generatedStats.players[player.id];
  const stats = player.id === 'lionel-messi' ? messiStats : generated ? {
    source: generated.source,
    profile: {},
    honours: [],
    latestClubId: generated.latestClubId,
    seasons: generated.seasons.map((season, index) => ({ ...season, id: `${season.season}-${season.club}-${index}` })),
    totals: {
      career: generated.career,
      international: generated.international || null,
    },
  } : null;
  const [tab, setTab] = useState('overview');
  const [seasonId, setSeasonId] = useState(stats?.seasons?.[0]?.id || '');
  const [scope, setScope] = useState('all');
  const latestSeason = stats?.seasons?.[0] || null;
  const datasetClub = player.lastClubId ? getClub(player.lastClubId) : null;
  const latestClub = stats?.latestClubId ? getClub(stats.latestClubId) : datasetClub;
  const club = latestClub || datasetClub;
  const clubName = club?.fullName || club?.name || stats?.latestSeason?.club || player.lastClubName;
  const portrait = playerPortraits.players[player.id];
  const competitionLabel = stats?.latestSeason?.competition || leagueLabel(club);
  const nationality = getPlayerNationality(player);
  const age = getAge(player);
  const height = stats?.profile?.heightCm || player.heightCm;
  const preferredFoot = stats?.profile?.preferredFoot || null;
  const careerStart = player.spells[0]?.start?.slice(0, 4);
  const careerEnd = player.spells.find((spell) => spell.ongoing) ? 'present' : player.spells[player.spells.length - 1]?.end?.slice(0, 4);
  const selectedSeason = stats?.seasons?.find((season) => String(season.id) === String(seasonId)) || latestSeason;
  const componentApps = selectedSeason ? selectedSeason.league.apps + selectedSeason.cup.apps + (selectedSeason.leagueCup?.apps || 0) + selectedSeason.continental.apps + selectedSeason.other.apps : 0;
  const componentGoals = selectedSeason ? selectedSeason.league.goals + selectedSeason.cup.goals + (selectedSeason.leagueCup?.goals || 0) + selectedSeason.continental.goals + selectedSeason.other.goals : 0;
  const breakdownAvailable = selectedSeason?.componentsComplete ?? Boolean(selectedSeason && componentApps === selectedSeason.total.apps && componentGoals === selectedSeason.total.goals);
  const honourItems = stats?.honours?.length ? stats.honours : (player.honours || []);
  useEffect(() => {
    setTab('overview');
    setScope('all');
    setSeasonId(stats?.seasons?.[0]?.id || '');
  }, [player.id]);
  const componentRows = selectedSeason ? [
    { id: 'league', label: 'League', metrics: selectedSeason.league, note: selectedSeason.competition },
    { id: 'cup', label: 'Cup', metrics: selectedSeason.cup, note: 'Domestic cup' },
    { id: 'continental', label: 'Continental', metrics: selectedSeason.continental, note: 'Continental competition' },
    { id: 'other', label: 'Other', metrics: selectedSeason.other, note: 'Other recorded competitions' },
    { id: 'total', label: 'Total', metrics: selectedSeason.total, note: 'Source total' },
  ] : [];
  const seasonRows = breakdownAvailable ? componentRows : componentRows.filter((row) => row.id === 'total');
  const effectiveScope = breakdownAvailable ? scope : 'all';
  const visibleRows = effectiveScope === 'all' ? seasonRows : seasonRows.filter((row) => row.id === effectiveScope);
  const selectedMetrics = effectiveScope === 'all' ? selectedSeason?.total : visibleRows[0]?.metrics;

  const careerClubs = useMemo(() => {
    const seen = new Set();
    return player.spells.filter((spell) => {
      if (seen.has(spell.clubId)) return false;
      seen.add(spell.clubId);
      return true;
    });
  }, [player]);
  const careerGlance = careerClubs.length > 5 ? careerClubs.slice(-4) : careerClubs;

  const highlights = stats?.honours?.length ? (() => {
    const worldCup = stats.honours.find((item) => item.label.includes('World Cup'));
    const ballon = stats.honours.find((item) => item.label.includes('Ballon'));
    const champions = stats.honours.find((item) => item.label.includes('Champions League'));
    return [
      worldCup ? { title: worldCup.label, subtitle: worldCup.years, icon: 'trophy' } : null,
      ballon ? { title: `${ballon.count} ${ballon.label} awards`, subtitle: 'Individual honours', icon: 'medal' } : null,
      champions ? { title: `${champions.count} ${champions.label} titles`, subtitle: champions.years, icon: 'trophy' } : null,
    ].filter(Boolean);
  })() : honourItems.slice(0, 3).map((honour) => ({
    title: honour.count > 1 ? `${honour.count}× ${honour.name}` : honour.name,
    subtitle: 'Recorded honour',
    icon: 'medal',
  }));

  const personLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: player.name,
    url: `https://footycompass.com/players/${player.id}`,
    birthDate: player.birthDate || undefined,
    birthPlace: player.birthPlace || undefined,
    nationality: player.nationalities?.map((name) => ({ '@type': 'Country', name })) || undefined,
    jobTitle: 'Association football player',
    description: careerSentence(player),
    sameAs: [player.source.wikidata, player.source.wikipedia].filter(Boolean),
  };

  return (
    <>
      <Seo
        title={`${player.name} — profile, career and statistics`}
        description={`${player.name}: ${[nationality, roleLabel(player.role), clubName, competitionLabel].filter(Boolean).join(', ')}. Sourced career record, season statistics where available, honours and club history.`}
        path={`/players/${player.id}`}
        type="profile"
        jsonLd={personLd}
      />

      <div className={styles.page}>
        <div className="container">
          <div className={styles.shell}>
          <nav className={styles.crumbs} aria-label="Breadcrumb">
            <Link to="/explore/players">Players</Link>
            <span aria-hidden="true">/</span>
            <span>{player.name}</span>
          </nav>

          <header className={styles.identity}>
            <div className={styles.portraitWrap}>
              {portrait ? (
                <img className={styles.portrait} src={portrait.file} alt={`${player.name} portrait`} loading="eager" fetchpriority="high" decoding="async" width={portrait.thumbWidth || undefined} height={portrait.thumbHeight || undefined} />
              ) : (
                <div className={styles.portraitFallback}><PlayerMark player={player} club={club} size="lg" /><span>Portrait not licensed</span></div>
              )}
              {portrait ? <span className={styles.photoCredit}>{portrait.author} / {portrait.license}</span> : null}
            </div>

            <div className={styles.identityBody}>
              <h1>{player.name}</h1>
              {clubName ? (
                hasClubProfile(club) ? (
                  <Link to={`/clubs/${club.id}`} className={styles.clubLine}>
                    <ClubMark club={club} size={28} />
                    <span><strong>{clubName}</strong><small>{competitionLabel} · {player.id === 'lionel-messi' ? 'Last recorded club' : stats ? 'Latest season club' : 'Last recorded club'}</small></span>
                  </Link>
                ) : (
                  <div className={styles.clubLine}>
                    <ClubMark club={club || { name: clubName }} size={28} />
                    <span><strong>{clubName}</strong><small>{competitionLabel} · {player.id === 'lionel-messi' ? 'Last recorded club' : stats ? 'Latest season club' : 'Last recorded club'}</small></span>
                  </div>
                )
              ) : (
                <p className={styles.noClub}>Last recorded club not available</p>
              )}
              <div className={styles.metaLine}>
                <CountryFlag nationality={nationality} className={styles.flag} />
                <span>{nationality} · {roleLabel(player.role)}</span>
              </div>
              <div className={styles.metaLine}>
                {age ? <span>{age} years</span> : null}
                {height ? <><span className={styles.metaDot} aria-hidden="true" /><span>{height} cm</span></> : null}
                {preferredFoot ? <><span className={styles.metaDot} aria-hidden="true" /><span>{preferredFoot} foot</span></> : null}
              </div>
              <div className={styles.actions}>
                <button type="button" className={styles.action} onClick={() => setTab('career')}>Career history</button>
                <button type="button" className={styles.action} onClick={() => setTab('statistics')}>View statistics</button>
              </div>
            </div>
          </header>

          <PlayerTabs active={tab} onChange={setTab} />

          <div id="player-panel" role="tabpanel" aria-labelledby={`player-tab-${tab}`} className={styles.panel}>
            {tab === 'overview' ? (
              <div className={styles.overview}>
                <div className={styles.sectionHead}>
                  <h2>Season stats</h2>
                  <span>{stats ? `${latestSeason.season} · source snapshot` : 'Season data unavailable'}</span>
                </div>
                {stats ? (
                  <>
                    <div className={styles.statGrid}>
                      <StatTile value={latestSeason.total.apps} label="Matches" />
                      <StatTile value={latestSeason.total.goals} label="Goals" />
                      <StatTile value="—" label="Assists" note="Assists are not in the available source." />
                      <StatTile value={(latestSeason.total.goals / latestSeason.total.apps).toFixed(2)} label="Goals / match" note="Calculated from the source total." />
                    </div>
                    <p className={styles.sourceLine}>{latestSeason.season} {latestSeason.club} · {latestSeason.competition || 'club season'} · {stats.source.label}, {stats.source.license}, retrieved {stats.source.retrievedAt}. Assists are not recorded in this source.</p>
                  </>
                ) : (
                  <div className={styles.unavailable}>
                    <strong>Season statistics are not available for this player yet.</strong>
                    <p>The current source records identity and dated career spells, but not season appearances or goals for every player. We do not estimate the gaps.</p>
                    <Link to="/sources">Read the data coverage notes →</Link>
                  </div>
                )}

                <div className={styles.sectionHead + ' ' + styles.sectionSpaced}>
                  <h2>Career at a glance</h2>
                  <button type="button" className={styles.textButton} onClick={() => setTab('career')}>Full career →</button>
                </div>
                <div className={styles.careerPath}>
                  {careerGlance.map((spell, index) => {
                    const itemClub = getClub(spell.clubId);
                    const content = (
                      <>
                        <ClubMark club={itemClub || { name: spell.clubName }} size={38} />
                        <span><strong>{spell.clubName}</strong><small>{compactRange(spell)}</small></span>
                      </>
                    );
                    return (
                      <span key={`${spell.clubId}-${index}`} className={styles.pathItem}>
                        {hasClubProfile(itemClub) ? <Link to={`/clubs/${spell.clubId}`} className={styles.pathClub}>{content}</Link> : <span className={styles.pathClub}>{content}</span>}
                        {index < careerGlance.length - 1 ? <span className={styles.pathChevron} aria-hidden="true">›</span> : null}
                      </span>
                    );
                  })}
                </div>

                <div className={styles.sectionHead + ' ' + styles.sectionSpaced}>
                  <h2>Career highlights</h2>
                </div>
                {highlights.length ? (
                  <ul className={styles.highlights}>
                    {highlights.map((item) => (
                      <li key={item.title}>
                        <span className={styles.highlightIcon}>{item.icon === 'trophy' ? <TrophyIcon /> : <MedalIcon />}</span>
                        <span><strong>{item.title}</strong><small>{item.subtitle}</small></span>
                      </li>
                    ))}
                  </ul>
                ) : <p className={styles.mutedCopy}>No individual honours are recorded in the current source.</p>}
                <p className={styles.sourceLine}>Career totals and honours are kept separate from the season fixture. No ratings, transfer fees or missing records are invented.</p>
              </div>
            ) : null}

            {tab === 'statistics' ? (
              <div className={styles.detailPanel}>
                <div className={styles.detailHead}>
                  <div><span className={styles.kicker}>Statistics</span><h2>Season by season</h2></div>
                  <p>{stats ? 'Choose a season and scope. The source total row is kept separate from its components.' : 'Season statistics are only available for the sourced player fixture on this reference.'}</p>
                </div>
                {stats ? (
                  <>
                    <div className={styles.controls}>
                      <label><span>Season</span><select value={seasonId} onChange={(event) => setSeasonId(event.target.value)}>{stats.seasons.map((season) => <option key={season.id} value={season.id}>{season.season} · {season.club}</option>)}</select></label>
                      {breakdownAvailable ? (
                        <div className={styles.scopeButtons} role="group" aria-label="Competition scope">
                          {[['all', 'All'], ['league', 'League'], ['cup', 'Cup'], ['continental', 'Continental'], ['other', 'Other']].map(([value, label]) => (
                            <button key={value} type="button" className={effectiveScope === value ? styles.scopeActive : ''} aria-pressed={effectiveScope === value} onClick={() => setScope(value)}>{label}</button>
                          ))}
                        </div>
                      ) : <span className={styles.scopeNote}>Source total only · extra competition columns not normalized</span>}
                    </div>
                    <div className={styles.statGrid + ' ' + styles.statGridCompact}>
                      <StatTile value={selectedMetrics?.apps ?? '—'} label="Matches" />
                      <StatTile value={selectedMetrics?.goals ?? '—'} label="Goals" />
                      <StatTile value="—" label="Assists" />
                      <StatTile value={selectedMetrics?.apps ? (selectedMetrics.goals / selectedMetrics.apps).toFixed(2) : '—'} label="Goals / match" />
                    </div>
                    <div className={styles.careerSummary}>
                      <div><strong>{stats.totals.career.apps.toLocaleString('en-GB')}</strong><span>career appearances</span></div>
                      <div><strong>{stats.totals.career.goals.toLocaleString('en-GB')}</strong><span>career goals</span></div>
                      {stats.totals.international ? <div><strong>{stats.totals.international.apps}</strong><span>international caps</span></div> : null}
                      {stats.totals.international ? <div><strong>{stats.totals.international.goals}</strong><span>international goals</span></div> : null}
                    </div>
                    <p className={styles.sourceLine}>Career and international totals are the source table’s own total rows. They are not calculated by adding the season rows in this interface, and the source may include development or non-first-team appearances.</p>
                    <div className={styles.tableWrap}>
                      <table className={styles.table}>
                        <thead><tr><th>Competition</th><th>Scope</th><th>Apps</th><th>Goals</th></tr></thead>
                        <tbody>{visibleRows.map((row) => <tr key={row.id} className={row.id === 'total' ? styles.totalRow : ''}><td>{row.label}</td><td>{row.note}</td><td>{row.metrics.apps}</td><td>{row.metrics.goals}</td></tr>)}</tbody>
                      </table>
                    </div>
                    <p className={styles.sourceLine}>{selectedSeason.season} · {selectedSeason.club}. {stats.source.label}, {stats.source.license}, retrieved {stats.source.retrievedAt}. Only appearances and goals are available.{breakdownAvailable ? '' : ' The source contains additional competition columns that are not normalized here; only its total row is shown.'}</p>
                    <div className={styles.sectionHead + ' ' + styles.sectionSpaced}><h2>Recorded seasons</h2><span>{stats.seasons.length} rows</span></div>
                    <div className={styles.tableWrap}>
                      <table className={styles.table}>
                        <thead><tr><th>Season</th><th>Club</th><th>Apps</th><th>Goals</th><th>Breakdown</th></tr></thead>
                        <tbody>{stats.seasons.map((season) => <tr key={season.id}><td>{season.season}</td><td>{season.club}</td><td>{season.total.apps}</td><td>{season.total.goals}</td><td>{season.componentsComplete === false ? 'Source total only' : 'Source total'}</td></tr>)}</tbody>
                      </table>
                    </div>
                    <p className={styles.sourceLine}>Apps / goals from the source total row. When the source table contains extra competition columns outside the normalized schema, the breakdown is labelled “source total only” rather than silently mixed into the other rows.</p>
                  </>
                ) : (
                  <div className={styles.unavailable}><strong>No season table in the current source.</strong><p>The player profile still shows verified identity and documented career spells. Season statistics will be added when a licensed, validated source covers this player.</p><Link to="/sources">Data coverage and sources →</Link></div>
                )}
              </div>
            ) : null}

            {tab === 'career' ? (
              <div className={styles.detailPanel}>
                <div className={styles.detailHead}><div><span className={styles.kicker}>Career</span><h2>The documented path</h2></div><p>Dated spells from the FootyCompass dataset. An open-ended spell is the last recorded club, not a claim of current registration.</p></div>
                <div className={styles.careerList}>
                  {player.spells.map((spell, index) => {
                    const itemClub = getClub(spell.clubId);
                    return (
                      <div key={`${spell.clubId}-${index}`} className={styles.careerRow}>
                        <span className={styles.careerNumber}>{String(index + 1).padStart(2, '0')}</span>
                        <ClubMark club={itemClub || { name: spell.clubName }} size={38} />
                        <span className={styles.careerClub}><strong>{spell.clubName}</strong><small>{formatSpellRange(spell)}</small></span>
                        <span className={styles.careerTag}>{spell.ongoing ? 'Last recorded' : 'Senior spell'}</span>
                      </div>
                    );
                  })}
                </div>
                {player.development?.length ? <div className={styles.subSection}><h3>Development</h3>{player.development.map((item) => <div key={item.clubName} className={styles.simpleRow}><span>{item.clubName}</span><span>{item.start?.slice(0, 4)}–{item.end?.slice(0, 4)}</span></div>)}</div> : null}
                {player.nationalTeamSpells?.length ? <div className={styles.subSection}><h3>National team</h3>{player.nationalTeamSpells.map((spell) => <div key={spell.name} className={styles.simpleRow}><span>{spell.name.replace(/\s+(?:men's|women's)?\s*national\s+(?:association\s+)?(?:football|soccer)\s+team$/i, '')}</span><span>{formatSpellRange(spell)}</span></div>)}</div> : null}
                <p className={styles.sourceLine}>Career spans use the dates recorded in the source. Some entries are year-only; that precision is shown rather than guessed.</p>
              </div>
            ) : null}

            {tab === 'honours' ? (
              <div className={styles.detailPanel}>
                <div className={styles.detailHead}><div><span className={styles.kicker}>Honours</span><h2>Recorded achievements</h2></div><p>Counts and years stay together so the record can be checked. This is a summary, not a deduplicated official roll.</p></div>
                <div className={styles.honoursList}>
                  {honourItems.map((honour, index) => (
                    <div key={honour.label || honour.name} className={styles.honourRow}>
                      <span className={styles.honourIndex}>{String(index + 1).padStart(2, '0')}</span>
                      <span><strong>{honour.label || honour.name}</strong><small>{honour.years || 'Recorded honour'}</small></span>
                      <strong className={styles.honourCount}>{honour.count}×</strong>
                    </div>
                  ))}
                </div>
                <p className={styles.sourceLine}>{stats?.honours?.length ? `Honours summary from the Wikipedia career table fixture, ${stats.source.license}, retrieved ${stats.source.retrievedAt}.` : 'Award records from the FootyCompass dataset. They are not a definitive win count.'}</p>
              </div>
            ) : null}

            {tab === 'about' ? (
              <div className={styles.detailPanel}>
                <div className={styles.detailHead}><div><span className={styles.kicker}>About</span><h2>The player, in context</h2></div><p>Original editorial copy, separated from the sourced numbers.</p></div>
                <div className={styles.aboutGrid}>
                  <div className={styles.aboutCopy}>
                    <p>{player.name} is a {roleLabel(player.role).toLowerCase()} from {nationality}, recorded across {player.spells.length} senior club {player.spells.length === 1 ? 'spell' : 'spells'} in the FootyCompass dataset. The last club in the source is {player.lastClubName || 'not recorded'}.</p>
                    <p>This profile separates the identity and career record from the statistics fixture. Where a season table exists, appearances and goals are shown with their source and scope. Where it does not exist, the page says so instead of filling the gap.</p>
                    <p>FootyCompass is an independent football archive. The aim is a readable, sourced profile — not a ratings product or a live registration feed.</p>
                    <p className={styles.sourceLine}>Biographical framing is original FootyCompass copy. It is based on the linked dataset and source records, not copied article text.</p>
                  </div>
                  <aside className={styles.aboutFacts}>
                    <div><span>Full name</span><strong>{player.fullName || player.name}</strong></div>
                    <div><span>Born</span><strong>{player.birthDate || player.birthYear || 'Not recorded'}{player.birthPlace ? ` · ${player.birthPlace}` : ''}</strong></div>
                    <div><span>Nationality</span><strong>{nationality}</strong></div>
                    <div><span>Position</span><strong>{roleLabel(player.role)}</strong></div>
                    <div><span>Last recorded club</span><strong>{player.lastClubName || 'Not recorded'}</strong></div>
                    <div><span>Career span</span><strong>{careerStart || '—'}–{careerEnd || '—'}</strong></div>
                    <div><span>Career status</span><strong>{player.status === 'active' ? 'Active in source' : player.status === 'retired' ? 'Retired' : 'Status not recorded'}</strong></div>
                    <div><span>Club evidence</span><strong>{stats ? `Latest season ${latestSeason.season}` : 'Last recorded club'}</strong></div>
                    {stats?.totals.international ? <div><span>International</span><strong>{stats.totals.international.apps} caps · {stats.totals.international.goals} goals</strong></div> : null}
                    <div className={styles.aboutLinks}><a href={player.source.wikidata} target="_blank" rel="noreferrer">Wikidata record ↗</a><a href={player.source.wikipedia} target="_blank" rel="noreferrer">Wikipedia ↗</a><Link to="/sources">Data sources →</Link><Link to="/contact">Corrections →</Link></div>
                  </aside>
                </div>
              </div>
            ) : null}
          </div>
          </div>
        </div>
      </div>
    </>
  );
}
