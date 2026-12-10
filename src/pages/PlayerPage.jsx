import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Seo, { SITE_URL } from '../components/layout/Seo.jsx';
import ClubMark from '../components/ui/ClubMark.jsx';
import CountryFlag from '../components/ui/CountryFlag.jsx';
import PlayerMark from '../components/ui/PlayerMark.jsx';
import CareerChart from '../components/football/CareerChart.jsx';
import { getClubColors } from '../data/brand.js';
import { honourKind, honourKindLabel, honourName as honourLabel, honourYears as honourSeasonLabel, sortHonours, summariseHonours } from '../lib/honours.js';
import {
  formatSpellRange,
  getAge,
  getClub,
  getClubPlayers,
  getClubGuide,
  getPlayerNationality,
  getPlayerPortrait,
  getPlayerCurrentClub,
  hasClubProfile,
  roleLabel,
  setPlayerProfile,
} from '../lib/playerProfileContext.js';
import {
  formatMetric,
  getScope,
  getScopeOptions,
  getSeasonScope,
  hasVerifiedData,
  per90,
} from '../lib/playerStatsMeta.js';
import { getCachedPlayerStats, loadPlayerStats } from '../lib/playerStatsShards.js';
import { getCachedPlayerProfile, loadPlayerProfile } from '../lib/playerProfileData.js';
import { loadPlayerExtract } from '../lib/playerExtracts.js';
import styles from '../styles/player.module.css';

const careerScopeLabel = (scope) => scope === 'league' ? 'league' : scope === 'recordedClubRows' ? 'recorded club row' : 'career';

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

function careerShapeCopy(player) {
  const senior = (player.spells || []).filter((spell) => spell.start);
  const clubs = new Set(senior.map((spell) => spell.clubId));
  const countries = new Set(senior.map((spell) => getClub(spell.clubId)?.country).filter(Boolean));
  const longest = [...senior].sort((a, b) => {
    const aEnd = a.end ? Number(a.end.slice(0, 4)) : 2026;
    const bEnd = b.end ? Number(b.end.slice(0, 4)) : 2026;
    return (bEnd - Number(b.start.slice(0, 4))) - (aEnd - Number(a.start.slice(0, 4)));
  })[0];
  const youth = (player.development || []).length;
  const playerHonours = (player.honours || []).filter((honour) => honour.capacity !== 'manager');
  const honourSummary = summariseHonours(playerHonours);
  const clubPhrase = clubs.size === 1 ? 'one senior club' : `${clubs.size} senior clubs`;
  const countryPhrase = countries.size === 1 ? 'one country' : `${countries.size} countries`;
  const longestPhrase = longest ? `The longest recorded spell is ${longest.clubName}${longest.start ? ` from ${longest.start.slice(0, 4)}` : ''}${longest.end ? ` to ${longest.end.slice(0, 4)}` : longest.ongoing ? ' to the present' : ''}.` : 'No dated senior spell is recorded.';
  const youthPhrase = youth ? ` ${youth} development ${youth === 1 ? 'entry is' : 'entries are'} kept separately from the senior path.` : '';
  const honourPhrase = honourSummary.rows
    ? ` The source records ${honourSummary.teamTitles} team title${honourSummary.teamTitles === 1 ? '' : 's'} (squad rows) and ${honourSummary.individualAwards} individual award${honourSummary.individualAwards === 1 ? '' : 's'}.`
    : ' No honours are recorded in the current source.';
  return `${player.name} has a documented senior career across ${clubPhrase} in ${countryPhrase}. ${longestPhrase}${youthPhrase}${honourPhrase} This is a reading of the sourced record, not a claim that the career is complete.`;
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

function extraStatItems(metrics, role) {
  if (!metrics) return [];
  const items = [];
  const add = (label, value, note) => {
    if (value != null && Number.isFinite(Number(value))) items.push({ label, value, note });
  };
  add('Starts', metrics.starts, 'Official starts in this competition scope.');
  if (role === 'GK') {
    add('Clean sheets', metrics.cleanSheets, 'Official clean sheets in this competition scope.');
    add('Saves', metrics.saves, 'Official saves in this competition scope.');
    add('Conceded', metrics.goalsConceded, 'Official goals conceded in this competition scope.');
  } else {
    add('Yellow cards', metrics.yellowCards, 'Official yellow cards in this competition scope.');
    add('Red cards', metrics.redCards, 'Official red cards in this competition scope.');
  }
  return items;
}

export default function PlayerPage() {
  const { id } = useParams();
  const [profile, setProfile] = useState(() => getCachedPlayerProfile(id));
  const [loading, setLoading] = useState(() => !getCachedPlayerProfile(id));
  const [stats, setStats] = useState(() => getCachedPlayerStats(id));
  const [statsLoading, setStatsLoading] = useState(() => !getCachedPlayerStats(id));

  useEffect(() => {
    let alive = true;
    if (!getCachedPlayerProfile(id)) setLoading(true);
    loadPlayerProfile(id).then((value) => {
      if (!alive) return;
      setProfile(value);
      setLoading(false);
    });
    return () => { alive = false; };
  }, [id]);

  useEffect(() => {
    let alive = true;
    if (!getCachedPlayerStats(id)) setStatsLoading(true);
    loadPlayerStats(id).then((value) => {
      if (!alive) return;
      setStats(value);
      setStatsLoading(false);
    });
    return () => { alive = false; };
  }, [id]);

  if (loading || !profile) return <div className={styles.page}><div className="container"><p className={styles.mutedCopy}>Loading player record…</p></div></div>;
  setPlayerProfile(profile);
  if (statsLoading) return <div className={styles.page}><div className="container"><p className={styles.mutedCopy}>Loading player record…</p></div></div>;
  return <PlayerProfile player={profile.player} stats={stats} indexable={profile.indexable} />;
}

function PlayerProfile({ player, stats, indexable }) {

  const [tab, setTab] = useState('overview');
  const [selectedSpellIndex, setSelectedSpellIndex] = useState(0);
  const [seasonId, setSeasonId] = useState(stats?.seasons?.[0]?.id || '');
  const [scope, setScope] = useState(stats?.defaultScope || 'league');
  const [sourceBio, setSourceBio] = useState(null);

  useEffect(() => {
    if (tab !== 'about') return undefined;
    let alive = true;
    loadPlayerExtract(player.id).then((value) => {
      if (alive) setSourceBio(value);
    }).catch(() => {});
    return () => { alive = false; };
  }, [tab, player.id]);
  const latestSeason = stats?.seasons?.[0] || null;
  const datasetClub = player.lastClubId ? getClub(player.lastClubId) : null;
  const latestClub = stats?.latestClubId ? getClub(stats.latestClubId) : null;
  const currentClub = getPlayerCurrentClub(player.id);
  const club = currentClub?.club || (hasClubProfile(latestClub) ? latestClub : null) || datasetClub || latestClub;
  const clubGuide = club ? getClubGuide(club.id) : null;
  const clubColors = getClubColors(club || player.id);
  const clubName = currentClub?.club?.fullName || currentClub?.club?.name || club?.fullName || club?.name || stats?.latestSeason?.club || player.lastClubName;
  const clubStatusLabel = currentClub ? `Current club · verified squad, ${currentClub.asOf}` : stats ? 'Latest season club · not verified current' : 'Last recorded club · not verified current';
  const portrait = getPlayerPortrait();
  const competitionLabel = currentClub?.club?.leagueName || stats?.latestSeason?.competition || leagueLabel(club);
  const nationality = getPlayerNationality(player);
  const age = getAge(player);
  const basicAgeGroup = age == null ? null : age <= 16 ? 'U16' : age <= 17 ? 'U17' : age <= 18 ? 'U18' : age <= 19 ? 'U19' : age <= 21 ? 'U21' : null;
  const height = player.heightCm;
  const careerStart = player.spells[0]?.start?.slice(0, 4);
  const careerEnd = player.spells.find((spell) => spell.ongoing) ? 'present' : player.spells[player.spells.length - 1]?.end?.slice(0, 4);
  const selectedSpell = player.spells[selectedSpellIndex] || player.spells[0] || null;
  const datedSpells = (player.spells || []).filter((spell) => spell.start);
  const firstSpell = datedSpells[0] || null;
  const lastSpell = datedSpells[datedSpells.length - 1] || null;
  const longestSpell = [...datedSpells].sort((a, b) => {
    const span = (spell) => Number((spell.end || '2026').slice(0, 4)) - Number(spell.start.slice(0, 4));
    return span(b) - span(a);
  })[0] || null;
  const careerStops = [...new Map([firstSpell, longestSpell, lastSpell].filter(Boolean).map((spell) => [spell.clubId, spell])).values()];
  const selectedSeason = stats?.seasons?.find((season) => String(season.id) === String(seasonId)) || latestSeason;
  const effectiveScope = getSeasonScope(selectedSeason, scope) ? scope : selectedSeason ? stats.defaultScope : 'league';
  const selectedMetrics = getSeasonScope(selectedSeason, effectiveScope);
  const selectedExtraStats = extraStatItems(selectedMetrics, player.role);
  const scopeMeta = getScope(effectiveScope);
  const scopeOptions = getScopeOptions(selectedSeason);
  const leagueComparison = selectedSeason?.scopes?.league;
  const allClubComparison = selectedSeason?.scopes?.allClub;
  const showScopeComparison = Boolean(leagueComparison && allClubComparison && (leagueComparison.apps !== allClubComparison.apps || leagueComparison.goals !== allClubComparison.goals || leagueComparison.assists !== allClubComparison.assists));
  const managerHonourItems = sortHonours((player.honours || []).filter((honour) => honour.capacity === 'manager'));
  const honourItems = sortHonours((player.honours || []).filter((honour) => honour.capacity !== 'manager'));
  const honourSummary = summariseHonours(honourItems);
  const careerTotals = stats?.career?.allClub || stats?.career || {};
  const internationalTotals = stats?.career?.international || stats?.international || {};
  useEffect(() => {
    setTab('overview');
    setSelectedSpellIndex(0);
    setScope(stats?.defaultScope || 'league');
    setSeasonId(stats?.seasons?.[0]?.id || '');
  }, [player.id]);
  function changeSeason(nextId) {
    const next = stats?.seasons?.find((season) => String(season.id) === String(nextId));
    setSeasonId(nextId);
    setScope(next ? (getSeasonScope(next, scope) ? scope : stats.defaultScope) : 'league');
  }

  const careerClubs = useMemo(() => {
    const seen = new Set();
    return player.spells.filter((spell) => {
      if (seen.has(spell.clubId)) return false;
      seen.add(spell.clubId);
      return true;
    });
  }, [player]);
  const careerGlance = careerClubs.length > 5 ? careerClubs.slice(-4) : careerClubs;
  const relatedPlayers = useMemo(() => {
    if (!club) return [];
    return getClubPlayers(club)
      .filter((item) => item.id !== player.id)
      .sort((a, b) => (b.honours?.length || 0) - (a.honours?.length || 0) || a.name.localeCompare(b.name))
      .slice(0, 4);
  }, [club, player.id]);

  const honourPriority = (honour) => {
    const name = honourLabel(honour);
    const youth = /U-?\d{2}|youth|junior/i.test(name);
    if (!youth && /FIFA World Cup|World Cup$/i.test(name)) return 0;
    if (/Champions League/i.test(name)) return 1;
    if (/^Ballon d’Or$|^Ballon d'Or$/i.test(name)) return 2;
    if (/Copa América|European Championship|Premier League|La Liga|Serie A|Bundesliga|Ligue 1|Eredivisie|Primeira Liga/i.test(name)) return 3;
    return 4;
  };
  const highlights = [...honourItems].sort((a, b) => honourPriority(a) - honourPriority(b) || (b.count || 0) - (a.count || 0)).filter((honour) => !/Dream Team/i.test(honourLabel(honour)) && !['nomination', 'recognition'].includes(honourKind(honour))).slice(0, 3).map((honour) => ({
    title: honour.count > 1 ? `${honour.count}× ${honourLabel(honour)}` : honourLabel(honour),
    subtitle: `${honourSeasonLabel(honour)} · ${honourKindLabel(honour)}`,
    icon: honourPriority(honour) <= 1 ? 'trophy' : 'medal',
  }));

  const seoTitle = player.profileLevel === 'basic'
    ? `${player.name} — ${club?.name || 'Squad'} squad identity | FootyCompass`
    : `${player.name} — profile, career and statistics | FootyCompass`;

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
    sameAs: [player.source?.wikidata, player.source?.wikipedia].filter(Boolean),
  };

  return (
    <>
      <Seo
        title={seoTitle}
        description={`${player.name}: ${[nationality, roleLabel(player.role), clubName, competitionLabel].filter(Boolean).join(', ')}. Sourced career record, season statistics where available, honours and club history.`}
        path={`/players/${player.id}`}
        type="profile"
        image={portrait ? `${SITE_URL}${portrait.file}` : undefined}
        noindex={player.profileLevel === 'basic' || indexable === false}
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

          <header className={styles.identity} style={{ '--player-club': clubColors.primary }}>
            <div className={styles.portraitWrap}>
              {portrait ? (
                <img className={styles.portrait} src={portrait.file} alt={`${player.name} portrait`} loading="eager" fetchPriority="high" decoding="async" width={portrait.thumbWidth || undefined} height={portrait.thumbHeight || undefined} />
              ) : (
                <div className={styles.portraitFallback}><PlayerMark player={player} club={club} size="lg" /><span>No accepted portrait</span></div>
              )}
              {portrait ? <span className={styles.photoCredit}>{portrait.author} / {portrait.license}</span> : null}
            </div>

            <span className={styles.identityGhost} aria-hidden="true">{player.role}</span>
            <div className={styles.identityBody}>
              <h1>{player.name}</h1>
              {player.profileLevel === 'basic' ? <span className={styles.identityTag}>{basicAgeGroup ? `Academy / squad identity · ${basicAgeGroup}` : 'Squad identity · basic record'}</span> : null}
              {clubName ? (
                hasClubProfile(club) ? (
                  <Link to={`/clubs/${club.id}`} className={styles.clubLine}>
                    <ClubMark club={club} size={28} />
                    <span><strong>{clubName}</strong><small>{competitionLabel} · {clubStatusLabel}</small></span>
                  </Link>
                ) : (
                  <div className={styles.clubLine}>
                    <ClubMark club={club || { name: clubName }} size={28} />
                    <span><strong>{clubName}</strong><small>{competitionLabel} · {clubStatusLabel}</small></span>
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
              </div>
              {careerStops.length >= 2 ? <div className={styles.careerRibbon} aria-label="Career path snapshot">{careerStops.map((spell, index) => <div key={`${spell.clubId}-${index}`} className={styles.ribbonStop}><ClubMark club={getClub(spell.clubId) || { name: spell.clubName }} size={24} /><span><strong>{spell.clubName}</strong><small>{spell.start?.slice(0, 4)}{spell.end ? `–${spell.end.slice(2, 4)}` : spell.ongoing ? '–now' : ''}</small></span>{index < careerStops.length - 1 ? <b aria-hidden="true">→</b> : null}</div>)}</div> : null}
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
                  <span>{stats ? (latestSeason ? `${latestSeason.season} · ${scopeMeta.label}` : 'Career totals only') : 'Season data unavailable'}</span>
                </div>
                {stats ? (
                  stats.seasons?.length ? (
                  <>
                    <div className={styles.controls}>
                      <label><span>Season</span><select value={seasonId} onChange={(event) => changeSeason(event.target.value)}>{stats.seasons.map((season) => <option key={season.id} value={season.id}>{season.season} · {season.club}</option>)}</select></label>
                      <div className={styles.scopeButtons} role="group" aria-label="Statistical scope">
                        {scopeOptions.map((option) => (
                          <button key={option.id} type="button" className={effectiveScope === option.id ? styles.scopeActive : ''} aria-pressed={effectiveScope === option.id} onClick={() => setScope(option.id)}>{option.short}</button>
                        ))}
                      </div>
                    </div>
                    <div className={styles.scopeBanner}>
                      <span className={styles.scopeKicker}>{hasVerifiedData(selectedSeason, effectiveScope) ? 'Verified scope' : 'Source scope'}</span>
                      <strong>{scopeMeta.label}</strong>
                      <span>{selectedMetrics?.coverage || scopeMeta.description}</span>
                    </div>
                    {!selectedSeason.componentsComplete ? <p className={styles.scopeWarning}>This season’s source table has extra competition columns outside the normalized schema. The view uses the source total only; it does not invent a league/cup split.</p> : null}
                    {selectedSeason.allClubConsistent === false && effectiveScope === 'allClub' ? <p className={styles.scopeWarning}>The verified league row is newer than the source’s all-club total. The all-club row is the source total at its retrieval date, not a sum of the competition rows below. The league row is kept separate rather than forcing the totals to agree.</p> : null}
                    <div className={styles.statGrid}>
                      <StatTile value={formatMetric(selectedMetrics?.apps)} label="Matches" />
                      <StatTile value={formatMetric(selectedMetrics?.goals)} label="Goals" />
                      <StatTile value={formatMetric(selectedMetrics?.assists)} label="Assists" note={selectedMetrics?.assists == null ? 'Not recorded for this scope.' : 'From the stated source scope.'} />
                      <StatTile value={formatMetric(selectedMetrics?.minutes)} label="Minutes" note={selectedMetrics?.minutes == null ? 'Not recorded for this scope.' : 'From the stated source scope.'} />
                    </div>
                    <div className={styles.statGrid + ' ' + styles.statGridCompact}>
                      <StatTile value={selectedMetrics?.apps ? (selectedMetrics.goals / selectedMetrics.apps).toFixed(2) : '—'} label="Goals / match" note="Calculated from this scope only." />
                      <StatTile value={per90(selectedMetrics?.goals, selectedMetrics?.minutes)?.toFixed(2) ?? '—'} label="Goals / 90" note="Requires minutes for this scope." />
                      <StatTile value={per90(selectedMetrics?.assists, selectedMetrics?.minutes)?.toFixed(2) ?? '—'} label="Assists / 90" note="Requires minutes and assists for this scope." />
                    </div>
                    {selectedExtraStats.length ? (
                      <div className={styles.metricStrip} aria-label="Additional verified metrics">
                        {selectedExtraStats.map((item) => <div key={item.label} title={item.note}><strong>{formatMetric(item.value)}</strong><span>{item.label}</span></div>)}
                        <small>Additional official metrics. A blank field is not recorded, not zero.</small>
                      </div>
                    ) : null}
                    {selectedMetrics?.assists == null && selectedSeason?.scopes?.league?.assists != null && effectiveScope !== 'league' ? (
                      <p className={styles.scopeWarning}>Assists are not available for {scopeMeta.label.toLowerCase()}. The verified domestic-league total is {selectedSeason.scopes.league.assists}; it is not being added to this scope.</p>
                    ) : null}
                    {showScopeComparison ? (
                      <div className={styles.scopeCompare}>
                        <div><span>Domestic league</span><strong>{leagueComparison.apps} apps · {leagueComparison.goals} goals · {formatMetric(leagueComparison.assists)} assists</strong><small>{leagueComparison.verified ? 'Official source' : 'Source table'} · {leagueComparison.coverage}</small></div>
                        <div><span>All club competitions</span><strong>{allClubComparison.apps} apps · {allClubComparison.goals} goals · {formatMetric(allClubComparison.assists)} assists</strong><small>{allClubComparison.verified ? 'Official source' : 'Source table'} · {allClubComparison.coverage}</small></div>
                      </div>
                    ) : null}
                    <p className={styles.sourceLine}>{selectedSeason.season} {selectedSeason.club} · {scopeMeta.label} · {selectedSeason.sourceList.map((source) => `${source.name}, retrieved ${source.retrievedAt || 'date not recorded'}`).join(' · ')}. Scopes are not mixed.</p>
                    <CareerChart seasons={stats.seasons} scope={effectiveScope} title={`${player.name} · ${scopeMeta.short} by season`} />
                  </>
                ) : (
                  <div className={styles.unavailable}>
                    <strong>Career totals only.</strong>
                    <p>The source provides a career total row but not a compatible season-by-season table. Open the Statistics tab for the totals and the source note.</p>
                    <button type="button" className={styles.textButton} onClick={() => setTab('statistics')}>Open career totals →</button>
                  </div>
                )
                ) : (
                  <div className={styles.unavailable}>
                    <strong>Season statistics are not available for this player yet.</strong>
                    <p>The current source records identity and dated career spells, but not season appearances or goals for every player. We do not estimate the gaps.</p>
                    <Link to="/sources">Read the data coverage notes →</Link>
                  </div>
                )}

                {relatedPlayers.length && hasClubProfile(club) ? (
                  <div className={styles.relatedBlock}>
                    <div className={styles.sectionHead}><h2>More from {club.name}</h2><Link to={`/clubs/${club.id}`} className={styles.textButton}>Club profile →</Link></div>
                    <div className={styles.relatedGrid}>
                      {relatedPlayers.map((item) => (
                        <Link key={item.id} to={`/players/${item.id}`} className={styles.relatedPlayer}>
                          <PlayerMark player={item} club={club} size="sm" />
                          <span><strong>{item.name}</strong><small>{roleLabel(item.role)} · {item.nationality || 'Nationality not recorded'}</small></span>
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : null}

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
                <div className={styles.journey}>
                  <span className={styles.journeyKicker}>Continue the journey</span>
                  {hasClubProfile(club) ? <Link to={`/clubs/${club.id}`}>Club profile →</Link> : null}
                  {clubGuide ? <Link to={clubGuide.href}>Fan guide →</Link> : null}
                  {hasClubProfile(club) ? <Link to={`/play/club-mastery?club=${club.id}`}>Test your club knowledge →</Link> : null}
                  {club ? <Link to={`/tools/xi-builder?club=${club.id}`}>Build a club XI →</Link> : null}
                </div>
              </div>
            ) : null}

            {tab === 'statistics' ? (
              <div className={styles.detailPanel}>
                <div className={styles.detailHead}>
                  <div><span className={styles.kicker}>Statistics</span><h2>Season by season</h2></div>
                  <p>Choose a season and a competition scope. League-only assists are never added to all-competition appearances or goals.</p>
                </div>
                {stats ? (
                  stats.seasons?.length ? (
                  <>
                    <div className={styles.controls}>
                      <label><span>Season</span><select value={seasonId} onChange={(event) => changeSeason(event.target.value)}>{stats.seasons.map((season) => <option key={season.id} value={season.id}>{season.season} · {season.club}</option>)}</select></label>
                      <div className={styles.scopeButtons} role="group" aria-label="Competition scope">
                        {scopeOptions.map((option) => (
                          <button key={option.id} type="button" className={effectiveScope === option.id ? styles.scopeActive : ''} aria-pressed={effectiveScope === option.id} onClick={() => setScope(option.id)}>{option.short}</button>
                        ))}
                      </div>
                    </div>
                    <div className={styles.scopeBanner}>
                      <span className={styles.scopeKicker}>{hasVerifiedData(selectedSeason, effectiveScope) ? 'Verified scope' : 'Source scope'}</span>
                      <strong>{scopeMeta.label}</strong>
                      <span>{selectedMetrics?.coverage || scopeMeta.description}</span>
                    </div>
                    {!selectedSeason.componentsComplete ? <p className={styles.scopeWarning}>This season’s source table has extra competition columns outside the normalized schema. The view uses the source total only; it does not invent a league/cup split.</p> : null}
                    {selectedSeason.allClubConsistent === false && effectiveScope === 'allClub' ? <p className={styles.scopeWarning}>The verified league row is newer than the source’s all-club total. The all-club row is the source total at its retrieval date, not a sum of the competition rows below. The league row is kept separate rather than forcing the totals to agree.</p> : null}
                    <div className={styles.statGrid + ' ' + styles.statGridCompact}>
                      <StatTile value={formatMetric(selectedMetrics?.apps)} label="Matches" />
                      <StatTile value={formatMetric(selectedMetrics?.goals)} label="Goals" />
                      <StatTile value={formatMetric(selectedMetrics?.assists)} label="Assists" note={selectedMetrics?.assists == null ? 'Not recorded for this scope.' : undefined} />
                      <StatTile value={formatMetric(selectedMetrics?.minutes)} label="Minutes" note={selectedMetrics?.minutes == null ? 'Not recorded for this scope.' : undefined} />
                    </div>
                    <div className={styles.statGrid + ' ' + styles.statGridCompact}>
                      <StatTile value={selectedMetrics?.apps ? (selectedMetrics.goals / selectedMetrics.apps).toFixed(2) : '—'} label="Goals / match" />
                      <StatTile value={per90(selectedMetrics?.goals, selectedMetrics?.minutes)?.toFixed(2) ?? '—'} label="Goals / 90" />
                      <StatTile value={per90(selectedMetrics?.assists, selectedMetrics?.minutes)?.toFixed(2) ?? '—'} label="Assists / 90" />
                    </div>
                    {selectedExtraStats.length ? (
                      <div className={styles.metricStrip} aria-label="Additional verified metrics">
                        {selectedExtraStats.map((item) => <div key={item.label} title={item.note}><strong>{formatMetric(item.value)}</strong><span>{item.label}</span></div>)}
                        <small>Additional official metrics. A blank field is not recorded, not zero.</small>
                      </div>
                    ) : null}
                    <div className={styles.careerSummary}>
                      <div><strong>{formatMetric(careerTotals.apps)}</strong><span>{careerScopeLabel(stats.careerScope)} appearances</span></div>
                      <div><strong>{formatMetric(careerTotals.goals)}</strong><span>{careerScopeLabel(stats.careerScope)} goals</span></div>
                      <div><strong>{formatMetric(careerTotals.assists)}</strong><span>career assists</span></div>
                      <div><strong>{formatMetric(internationalTotals.apps)}</strong><span>international caps</span></div>
                      <div><strong>{formatMetric(internationalTotals.goals)}</strong><span>international goals</span></div>
                    </div>
                    <p className={styles.sourceLine}>Career totals are the source table’s own total rows, not a sum of the season rows. A dash means the field is not recorded for that scope; it is not zero.</p>
                    <div className={styles.tableWrap}>
                      <table className={styles.table}>
                        <thead><tr><th>Competition</th><th>Scope</th><th>Apps</th><th>Starts</th><th>Goals</th><th>Assists</th><th>Minutes</th><th>Cards</th><th>Status</th></tr></thead>
                        <tbody>
                          {getScopeOptions(selectedSeason, { includeEmpty: true }).map((option) => {
                            const metrics = getSeasonScope(selectedSeason, option.id);
                            if (!metrics) return null;
                            return (
                              <tr key={option.id} className={option.id === effectiveScope ? styles.totalRow : ''}>
                                <td>{option.label}</td>
                                <td>{metrics.coverage || option.description}</td>
                                <td>{formatMetric(metrics.apps)}</td>
                                <td>{formatMetric(metrics.starts)}</td>
                                <td>{formatMetric(metrics.goals)}</td>
                                <td>{formatMetric(metrics.assists)}</td>
                                <td>{formatMetric(metrics.minutes)}</td>
                                <td>{metrics.yellowCards == null && metrics.redCards == null ? '—' : `${formatMetric(metrics.yellowCards)} / ${formatMetric(metrics.redCards)}`}</td>
                                <td>{metrics.verified ? 'Verified official' : option.id === 'allClub' && selectedSeason.allClubConsistent === false ? 'Source total · not reconciled' : 'Source table'}</td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                    <p className={styles.sourceLine}>Cards are shown as yellow / red. Starts, cards and goalkeeping metrics appear only where the official source records them; a dash is not zero.</p>
                    <div className={styles.sourcePanel}>
                      <div className={styles.sectionHead}><h2>Sources for this season</h2><span>{selectedSeason.sourceList.length} source{selectedSeason.sourceList.length === 1 ? '' : 's'}</span></div>
                      {selectedSeason.sourceList.map((source) => (
                        <div key={source.id} className={styles.sourceRow}>
                          <div><strong>{source.name}</strong><span>{source.coverage || 'Scope not recorded'}</span></div>
                          <div><small>{source.license}</small><small>Retrieved {source.retrievedAt || 'date not recorded'}</small></div>
                          {source.url ? <a href={source.url} target="_blank" rel="noreferrer">Open source ↗</a> : null}
                        </div>
                      ))}
                    </div>
                    <div className={styles.sectionHead + ' ' + styles.sectionSpaced}><h2>Recorded seasons</h2><span>{stats.seasons.length} rows</span></div>
                    <div className={styles.tableWrap}>
                      <table className={styles.table}>
                        <thead><tr><th>Season</th><th>Club</th><th>Apps</th><th>Goals</th><th>Assists</th><th>Minutes</th><th>Default scope</th><th>Coverage</th></tr></thead>
                        <tbody>{stats.seasons.map((season) => {
                          const seasonScope = getSeasonScope(season, stats.defaultScope) || getSeasonScope(season, 'allClub') || Object.values(season.scopes)[0];
                          return <tr key={season.id}><td>{season.season}</td><td>{season.club}</td><td>{formatMetric(seasonScope?.apps)}</td><td>{formatMetric(seasonScope?.goals)}</td><td>{formatMetric(seasonScope?.assists)}</td><td>{formatMetric(seasonScope?.minutes)}</td><td>{getScope(stats.defaultScope).short}</td><td>{season.componentsComplete ? 'Scope split' : 'Source total only'}</td></tr>;
                        })}</tbody>
                      </table>
                    </div>
                    <p className={styles.sourceLine}>Apps, goals, assists and minutes are shown only where the source records them. When a source has extra competition columns outside the normalized schema, the row is marked as a source total instead of a false breakdown.</p>
                  </>
                  ) : (
                    <div>
                      <div className={styles.careerSummary}>
                        <div><strong>{formatMetric(careerTotals.apps)}</strong><span>{careerScopeLabel(stats.careerScope)} appearances</span></div>
                        <div><strong>{formatMetric(careerTotals.goals)}</strong><span>{careerScopeLabel(stats.careerScope)} goals</span></div>
                        <div><strong>{formatMetric(careerTotals.assists)}</strong><span>career assists</span></div>
                        <div><strong>{formatMetric(internationalTotals.apps)}</strong><span>international caps</span></div>
                        <div><strong>{formatMetric(internationalTotals.goals)}</strong><span>international goals</span></div>
                      </div>
                      <p className={styles.sourceLine}>{stats.careerScope === 'league' ? 'These are league appearances and goals from the source infobox. They are not all-competition totals. ' : stats.careerScope === 'recordedClubRows' ? 'These are the sum of the source infobox club rows that record totals. Rows without totals are excluded, so this is not a complete career total. ' : 'These are the source table’s own career total rows. '}The source does not provide a compatible season-by-season breakdown, so no season rows or competition split are shown. A dash is not zero.</p>{stats.rawSource?.note ? <p className={styles.sourceLine}>{stats.rawSource.note}</p> : null}
                      {stats.verification ? <div className={styles.sourcePanel}>
                        <div className={styles.sectionHead}><h2>Independent verification</h2><span>Checked 2026-12-08</span></div>
                        {['international', 'club'].map((scope) => { const item = stats.verification[scope]; if (!item) return null; return <div key={scope} className={styles.sourceRow}><div><strong>{scope === 'international' ? 'International record' : 'Club record'}</strong><span>{item.value || 'Not available'}</span></div><div><small>{item.status.replace('-', ' ')}</small><small>{item.retrievedAt ? `retrieved ${item.retrievedAt}` : ''}</small></div>{item.sources?.[0] ? <a href={item.sources[0]} target="_blank" rel="noreferrer">Open source ↗</a> : null}</div>; })}
                        {stats.verification.international?.note ? <p className={styles.note}>{stats.verification.international.note}</p> : null}
                        {stats.verification.international?.confirmedValue ? <p className={styles.note}>Independently confirmed snapshot: {stats.verification.international.confirmedValue}. The displayed total is newer and unreconciled.</p> : null}
                        {stats.verification.club?.note ? <p className={styles.note}>{stats.verification.club.note}</p> : null}
                      </div> : null}
                      <div className={styles.unavailable}><strong>Career totals only.</strong><p>The player profile keeps identity, documented spells, honours and the source’s career totals. Season rows will be added only if a compatible, validated table becomes available.</p>{stats.rawSource?.url ? <a href={stats.rawSource.url} target="_blank" rel="noreferrer">Open the source table ↗</a> : null}<Link to="/sources">Data coverage and sources →</Link></div>
                    </div>
                  )
                ) : (
                  <div className={styles.unavailable}><strong>No season table in the current source.</strong><p>The player profile still shows verified identity and documented career spells. Season statistics will be added when a licensed, validated source covers this player.</p><Link to="/sources">Data coverage and sources →</Link></div>
                )}
              </div>
            ) : null}

            {tab === 'career' ? (
              <div className={styles.detailPanel}>
                <div className={styles.detailHead}><div><span className={styles.kicker}>Career</span><h2>The documented path</h2></div><p>Dated spells from the FootyCompass archive. An open-ended spell is the last recorded club, not a claim of current registration.</p></div>
                <div className={styles.careerList}>
                  {player.spells.map((spell, index) => {
                    const itemClub = getClub(spell.clubId);
                    return (
                      <button key={`${spell.clubId}-${index}`} type="button" className={`${styles.careerRow} ${selectedSpellIndex === index ? styles.careerRowActive : ''}`} onClick={() => setSelectedSpellIndex(index)} aria-pressed={selectedSpellIndex === index}>
                        <span className={styles.careerNumber}>{String(index + 1).padStart(2, '0')}</span>
                        <ClubMark club={itemClub || { name: spell.clubName }} size={38} />
                        <span className={styles.careerClub}><strong>{spell.clubName}</strong><small>{formatSpellRange(spell)}</small></span>
                        <span className={styles.careerTag}>{spell.verifiedSquad ? 'Verified squad' : spell.ongoing ? 'Last recorded' : 'Senior spell'}</span>
                      </button>
                    );
                  })}
                </div>
                {selectedSpell ? (
                  <div className={styles.spellDetail}>
                    <span className={styles.spellKicker}>Selected spell</span>
                    <strong>{selectedSpell.clubName} · {formatSpellRange(selectedSpell)}</strong>
                    <p>{selectedSpell.verifiedSquad ? `Verified current-squad identity from the official roster dated ${selectedSpell.squadAsOf || 'in the source'}. No career start date or transfer claim is added.` : selectedSpell.overlapsOtherSpell ? `Source records this spell alongside ${selectedSpell.overlapClubs?.join(', ') || 'another club'}. Treat it as a loan, dual registration or source-precision flag, not a settled transfer story.` : 'A single dated club spell in the source. No transfer fee or registration claim is added.'}{selectedSpell.endInferred ? ' The end date is inferred from the next documented club.' : ''}</p>
                    {hasClubProfile(getClub(selectedSpell.clubId)) ? <Link to={`/clubs/${selectedSpell.clubId}`} className={styles.textButton}>Open club profile →</Link> : null}
                  </div>
                ) : null}
                {player.development?.length ? <div className={styles.subSection}><h3>Development</h3>{player.development.map((item) => <div key={item.clubName} className={styles.simpleRow}><span>{item.clubName}</span><span>{item.start?.slice(0, 4)}–{item.end?.slice(0, 4)}</span></div>)}</div> : null}
                {player.nationalTeamSpells?.length ? <div className={styles.subSection}><h3>National team</h3>{player.nationalTeamSpells.map((spell) => <div key={spell.name} className={styles.simpleRow}><span>{spell.name.replace(/\s+(?:men's|women's)?\s*national\s+(?:association\s+)?(?:football|soccer)\s+team$/i, '')}</span><span>{formatSpellRange(spell)}</span></div>)}</div> : null}
                <p className={styles.sourceLine}>Career spans use the dates recorded in the source. Some entries are year-only; that precision is shown rather than guessed.</p>
              </div>
            ) : null}

            {tab === 'honours' ? (
              <div className={styles.detailPanel}>
                <div className={styles.detailHead}><div><span className={styles.kicker}>Honours</span><h2>Recorded achievements</h2></div><p>{honourSummary.teamTitles} team titles in squad rows · {honourSummary.individualAwards} individual awards · {honourSummary.recognitionRows} wider recognitions · {honourSummary.nominationRows} nomination rows. Counts and years stay together so each record can be checked.</p></div>
                <div className={styles.honoursList}>
                  {honourItems.map((honour, index) => (
                    <div key={`${honourLabel(honour)}-${index}`} className={styles.honourRow}>
                      <span className={styles.honourIndex}>{String(index + 1).padStart(2, '0')}</span>
                      <span><strong>{honourLabel(honour)}</strong><small>{honourSeasonLabel(honour)} · {honourKindLabel(honour)}</small></span>
                      <strong className={styles.honourCount}>{honour.count}×</strong>
                    </div>
                  ))}
                </div>
                {managerHonourItems.length ? <div className={styles.subSection}><h3>Managerial honours</h3><p className={styles.sourceLine}>{managerHonourItems.length} rows are kept separate from the playing record and are not added to the player totals.</p>{managerHonourItems.slice(0, 12).map((honour, index) => <div key={`manager-${honourLabel(honour)}-${index}`} className={styles.honourRow}><span className={styles.honourIndex}>{String(index + 1).padStart(2, '0')}</span><span><strong>{honourLabel(honour)}</strong><small>{honourSeasonLabel(honour)} · managerial record</small></span><strong className={styles.honourCount}>{honour.count}×</strong></div>)}</div> : null}
                <p className={styles.sourceLine}>Award records from the FootyCompass archive. Team rows record winning-squad membership, not an appearance. Individual awards and wider recognitions are not added to the team total. Managerial honours are shown separately. This is not a definitive official roll.</p>
              </div>
            ) : null}

            {tab === 'about' ? (
              <div className={styles.detailPanel}>
                <div className={styles.detailHead}><div><span className={styles.kicker}>About</span><h2>The player, in context</h2></div><p>Original editorial copy, separated from the sourced numbers.</p></div>
                <div className={styles.aboutGrid}>
                  <div className={styles.aboutCopy}>
                    <p className={styles.careerShape}>{careerShapeCopy(player)}</p>
                    {sourceBio ? <div className={styles.sourceBio}><span className={styles.kicker}>Source biography</span>{sourceBio.paragraphs.slice(0, 2).map((paragraph) => <p key={paragraph.slice(0, 48)}>{paragraph}</p>)}<p className={styles.sourceLine}>Source summary: <a href={sourceBio.url} target="_blank" rel="noreferrer">Wikipedia — {sourceBio.title} ↗</a> · {sourceBio.license} · retrieved {sourceBio.retrievedAt}. This is an attributed source summary, not original FootyCompass editorial.</p></div> : null}
                    <p>{player.name} is a {roleLabel(player.role).toLowerCase()} from {nationality}, recorded across {player.spells.length} senior club {player.spells.length === 1 ? 'spell' : 'spells'} in the FootyCompass archive. The last club in the source is {player.lastClubName || 'not recorded'}.</p>
                    <p>This profile separates the identity and career record from the statistics layer. Where a season table exists, appearances, goals, assists and minutes are shown with their source and scope. Where a field is missing, the page says so instead of filling the gap.</p>
                    <p>FootyCompass is an independent football archive. The aim is a readable, sourced profile — not a ratings product or a live registration feed.</p>
                    <p className={styles.sourceLine}>Biographical framing is original FootyCompass copy. It is based on the linked archive and source records, not copied article text.</p>
                  </div>
                  <aside className={styles.aboutFacts}>
                    <div><span>Full name</span><strong>{player.fullName || player.name}</strong></div>
                    <div><span>Born</span><strong>{player.birthDate || player.birthYear || 'Not recorded'}{player.birthPlace ? ` · ${player.birthPlace}` : ''}</strong></div>
                    <div><span>Nationality</span><strong>{nationality}</strong></div>
                    <div><span>Position</span><strong>{roleLabel(player.role)}</strong></div>
                    <div><span>Last recorded club</span><strong>{player.lastClubName || 'Not recorded'}</strong></div>
                    <div><span>Career span</span><strong>{careerStart || '—'}–{careerEnd || '—'}</strong></div>
                    <div><span>Career status</span><strong>{player.status === 'active' ? 'Active in source' : player.status === 'retired' ? 'Retired' : 'Status not recorded'}</strong></div>
                    <div><span>Club evidence</span><strong>{currentClub ? `Verified current squad · ${currentClub.asOf}` : stats ? `Latest season ${latestSeason.season} · not verified current` : 'Last recorded club'}</strong></div>
                    {stats?.career.international ? <div><span>International</span><strong>{formatMetric(stats.career.international.apps)} caps · {formatMetric(stats.career.international.goals)} goals</strong></div> : null}
                    <div className={styles.aboutLinks}>{player.source?.wikidata ? <a href={player.source.wikidata} target="_blank" rel="noreferrer">Wikidata record ↗</a> : null}{player.source?.wikipedia ? <a href={player.source.wikipedia} target="_blank" rel="noreferrer">Wikipedia ↗</a> : null}{player.source?.squad ? <a href={player.source.squad} target="_blank" rel="noreferrer">Official squad source ↗</a> : null}<Link to="/sources">Data sources →</Link><Link to="/contact">Corrections →</Link></div>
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
