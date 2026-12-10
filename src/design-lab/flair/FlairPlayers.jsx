import { lazy, Suspense, useEffect, useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import Seo from '../../components/layout/Seo.jsx';
import PlayerMark from '../../components/ui/PlayerMark.jsx';
import ClubMark from '../../components/ui/ClubMark.jsx';
import { getClubColors } from '../../data/brand.js';
import { loadPlayerProfile } from '../../lib/playerProfileData.js';
import { loadPlayerStats } from '../../lib/playerStatsShards.js';
import { loadPlayerExtract } from '../../lib/playerExtracts.js';
import { honourKind, honourKindLabel, honourName, honourYears, sortHonours, summariseHonours } from '../../lib/honours.js';
import styles from './flair.module.css';

const ROLE_LABEL = { GK: 'Goalkeeper', DF: 'Defender', MF: 'Midfielder', FW: 'Forward' };

export function Portrait({ player, size = 'card' }) {
  if (player?.portrait) return <img src={player.portrait} alt={`${player.name} portrait`} loading={size === 'profile' ? 'eager' : 'lazy'} fetchPriority={size === 'profile' ? 'high' : 'auto'} decoding="async" />;
  return <PlayerMark player={player} size={size} />;
}

function formatValue(value) {
  return value == null ? '—' : Number(value).toLocaleString('en-GB');
}

function StatisticsTab({ stats }) {
  const [scope, setScope] = useState('allClub');
  const [limit, setLimit] = useState(24);
  const seasons = stats?.seasons || [];
  const rows = seasons.filter((season) => season.scopes?.[scope]);
  const career = stats?.career?.allClub || stats?.career || null;
  const international = stats?.career?.international || stats?.international || null;
  const sourceRef = career?.sourceRef || rows[0]?.scopes?.[scope]?.sourceRef;
  const careerScope = stats?.careerScope || 'allClub';
  const scopeWord = careerScope === 'league' ? 'league' : careerScope === 'recordedClubRows' ? 'recorded club row' : 'career';
  return <div>
    <div className={styles.sectionHead}><div><span className={styles.kicker}>Statistics · read the scope</span><h2>Read the scope.</h2></div><p>All-club totals where the source provides them. League-only totals stay league-only; an infobox total is never presented as an all-competition total.</p></div>
    <div className={styles.factGrid}>
      <div><span>{scopeWord === 'league' ? 'Career league apps' : scopeWord === 'recorded club row' ? 'Recorded club apps' : 'Career apps · all club'}</span><strong>{formatValue(career?.apps)}</strong></div>
      <div><span>{scopeWord === 'league' ? 'Career league goals' : scopeWord === 'recorded club row' ? 'Recorded club goals' : 'Career goals · all club'}</span><strong>{formatValue(career?.goals)}</strong></div>
      <div><span>International caps</span><strong>{formatValue(international?.apps)}</strong></div>
      <div><span>International goals</span><strong>{formatValue(international?.goals)}</strong></div>
    </div>
    {rows.length ? <div className={styles.scopeBar} role="group" aria-label="Statistics scope">
      <button type="button" className={scope === 'allClub' ? styles.scopeActive : ''} aria-pressed={scope === 'allClub'} onClick={() => { setScope('allClub'); setLimit(24); }}>All club competitions<small>{seasons.filter((season) => season.scopes?.allClub).length} seasons</small></button>
      <button type="button" className={scope === 'league' ? styles.scopeActive : ''} aria-pressed={scope === 'league'} onClick={() => { setScope('league'); setLimit(24); }}>League only<small>{seasons.filter((season) => season.scopes?.league).length} seasons</small></button>
    </div> : null}
    {rows.length ? <div className={`${styles.seasonTable} ${styles.statsTable}`}><div><strong>Season</strong><span>Club</span><span>Apps</span><span>Goals</span><span>Assists</span><span>Minutes</span></div>{rows.slice(0, limit).map((season) => { const row = season.scopes?.[scope] || {}; return <div key={season.id || `${season.season}-${season.club}`}><strong>{season.season}</strong><span>{season.club}</span><span>{formatValue(row.apps)}</span><span>{formatValue(row.goals)}</span><span>{formatValue(row.assists)}</span><span>{formatValue(row.minutes)}</span></div>; })}</div> : <p className={styles.copy}>No {scope === 'league' ? 'league-only' : 'all-club'} season rows are recorded in this snapshot.</p>}
    {rows.length > limit ? <button type="button" className={styles.loadButton} onClick={() => setLimit((value) => value + 24)}>Show more seasons →</button> : null}
    <div className={styles.statsNotes}>
      <p className={styles.copy}>A dash is unavailable, not zero. {careerScope === 'league' ? 'The career totals above are league appearances/goals from the source infobox, not all-competition totals. ' : careerScope === 'recordedClubRows' ? 'The totals above sum only the source infobox club rows that record appearances. Rows without totals are excluded, so this is not a complete career total. ' : 'Career totals are not a sum of the season rows. '}{sourceRef ? `Source row: ${sourceRef}. ` : ''}{stats?.rawSource?.note || ''} {stats?.verification ? 'Club totals remain source totals; international totals are independently checked where shown below.' : (career?.verified ? 'Marked verified by the source pipeline.' : 'Not independently verified.')}</p>
      <div className={styles.intlBox}><span className={styles.kicker}>International record</span>{international ? <><strong>{formatValue(international.apps)} caps · {formatValue(international.goals)} goals{international.assists != null ? ` · ${formatValue(international.assists)} assists` : ''}</strong><p>{international.coverage || 'National-team totals from the source table.'}</p></> : <p className={styles.copy}>No international total is recorded in this snapshot. That is a missing value, not a zero.</p>}</div>
    </div>
    {stats?.verification ? <div className={styles.verificationBox}><span className={styles.kicker}>Verification · checked {stats.verification.international?.retrievedAt || '2026-12-08'}</span>{['international', 'club'].map((scope) => { const item = stats.verification[scope]; if (!item) return null; return <div key={scope}><strong>{scope === 'international' ? 'International' : 'Club'}: {item.value || 'not available'}</strong><small>{item.status.replace('-', ' ')}{item.confirmedValue ? ` · independent snapshot ${item.confirmedValue}` : ''}</small>{item.note ? <p>{item.note}</p> : null}{item.sources?.length ? <div className={styles.verificationLinks}>{item.sources.slice(0, 3).map((url, index) => <a key={url} href={url} target="_blank" rel="noreferrer">Source {index + 1} ↗</a>)}</div> : null}</div>; })}</div> : null}
  </div>;
}


function AboutTab({ player, bio }) {
  const positions = player.positions?.length ? player.positions.join(', ') : ROLE_LABEL[player.role] || 'not recorded';
  const identity = [
    ['Full name', player.name],
    ['Nationality', player.nationality],
    ['Birth date', player.birthDate || (player.birthYear ? String(player.birthYear) : null)],
    ['Birth place', player.birthPlace],
    ['Height', player.heightCm ? `${player.heightCm} cm` : null],
    ['Positions', positions],
    ['Career span', player.careerStartYear ? `${player.careerStartYear}–${player.careerEndYear || (player.status === 'active' ? 'present' : 'not recorded')}` : null],
    ['National team', player.nationalTeamCountry],
  ].filter(([, value]) => value);
  return <div className={styles.twoCol}>
    <div>
      <span className={styles.kicker}>Source biography</span>
      {bio?.paragraphs?.length ? bio.paragraphs.slice(0, 4).map((paragraph) => <p key={paragraph.slice(0, 48)} className={styles.copy}>{paragraph}</p>) : <p className={styles.copy}>No attributed source biography is available for this player in the current snapshot.</p>}
      {bio?.url ? <p className={styles.copy}>Source: <a href={bio.url}>Wikipedia — {bio.title} ↗</a> · {bio.license || 'CC BY-SA 4.0'} · retrieved {bio.retrievedAt || 'date not recorded'}</p> : null}
    </div>
    <aside className={styles.aside}>
      <span className={styles.kicker}>Identity</span>
      <div className={styles.identityList}>{identity.map(([label, value]) => <div key={label}><span>{label}</span><strong>{value}</strong></div>)}</div>
      <span className={styles.kicker}>Coverage note</span>
      <p>Identity comes from Wikidata; the biography is an attributed Wikipedia extract. Missing fields stay missing.</p>
    </aside>
  </div>;
}

function readEmbeddedProfile(id) {
  if (typeof window !== 'undefined' && window.__FLAIR_PROFILE__?.player?.id === id) return window.__FLAIR_PROFILE__;
  if (typeof document === 'undefined') return null;
  try {
    const node = document.getElementById('flair-profile-data');
    if (!node) return null;
    const value = JSON.parse(node.textContent || 'null');
    return value?.player?.id === id ? value : null;
  } catch {
    return null;
  }
}

export function PlayerFile({ id, onReady }) {
  const { pathname } = useLocation();
  const [initialProfile] = useState(() => readEmbeddedProfile(id));
  const [profile, setProfile] = useState(initialProfile);
  const [status, setStatus] = useState(initialProfile ? 'ready' : 'loading');
  const [stats, setStats] = useState(null);
  const [tab, setTab] = useState('overview');
  const [bio, setBio] = useState(null);
  useEffect(() => {
    if (initialProfile?.player?.id === id) { setProfile(initialProfile); setStatus('ready'); return undefined; }
    let alive = true; setProfile(null); setBio(null); setStatus('loading'); setStats(null);
    loadPlayerProfile(id).then((value) => { if (!alive) return; setProfile(value); setStatus(value ? 'ready' : 'missing'); });
    return () => { alive = false; };
  }, [id, initialProfile]);
  useEffect(() => { if (tab !== 'about') return undefined; let alive = true; loadPlayerExtract(id).then((value) => { if (alive) setBio(value); }).catch(() => {}); return () => { alive = false; }; }, [id, tab]);
  useEffect(() => { if (status === 'ready' || status === 'missing') onReady?.(); }, [status, onReady]);
  useEffect(() => { if (tab !== 'statistics' || stats) return undefined; let alive = true; loadPlayerStats(id).then((value) => { if (alive) setStats(value); }); return () => { alive = false; }; }, [id, tab, stats]);
  if (status === 'loading') return <div className={styles.loading}>Loading player record…</div>;
  if (status === 'missing' || !profile) return <section className={styles.pageSection}><div className={styles.sectionHead}><div><span className={styles.kicker}>Player file</span><h1>No record at this address.</h1></div><p>The player is not in the current snapshot. Search the atlas for a core career.</p></div><Link className={styles.loadButton} to="/design-lab/flair/players">Back to the player atlas →</Link></section>;
  const player = profile.player;
  const club = profile.clubs?.[player.lastClubId] || null;
  const current = profile.currentClub;
  const related = Object.values(profile.relatedByClub || {}).flat().slice(0, 8);
  const career = profile.career || stats?.career?.allClub || stats?.career || null;
  const careerScope = profile.careerScope || stats?.careerScope || 'allClub';
  const clubContext = current?.club || club;
  const clubForSpell = (clubId) => profile.clubs?.[clubId] || null;
  const managerHonourItems = sortHonours((player.honours || []).filter((honour) => honour.capacity === 'manager'));
  const honourItems = sortHonours((player.honours || []).filter((honour) => honour.capacity !== 'manager'));
  const honourSummary = summariseHonours(honourItems);
  const teamHonours = honourItems.filter((honour) => honourKind(honour) === 'team');
  const seoDescription = `${player.name}: ${[player.nationality, ROLE_LABEL[player.role], club?.name].filter(Boolean).join(', ')}. ${career?.apps != null ? `${career.apps} ${careerScope === 'league' ? 'league' : careerScope === 'recordedClubRows' ? 'recorded club-row' : 'career'} appearances and ${career.goals} goals from the source total.` : 'Career totals where the source records them.'} Documented spells, honours and attributed biography.`;
  return <>
    <Seo title={`${player.name} — Flair player file`} description={seoDescription} path={pathname} noindex />
    <section className={styles.pageSection}>
    {profile ? <script id="flair-profile-data" type="application/json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profile).replace(/</g, '\\u003c') }} /> : null}
    <div className={styles.profileHero} style={{ '--club': getClubColors(club || player).primary }}>
      <div className={styles.profilePortrait}><Portrait player={{ ...player, portrait: profile.portrait?.file }} size="profile" /></div>
      <div className={styles.profileCopy}><span className={styles.kicker}>Player file · {player.role}</span><h1>{player.name}</h1><p>{[player.nationality, player.birthDate?.slice(0, 4) || player.birthYear].filter(Boolean).join(' · ')}</p>
        <div className={styles.profileClub}>{clubContext ? <><ClubMark club={clubContext} size={42} /><div><span>{current ? 'Current club · verified squad' : 'Last recorded club'}</span><strong>{clubContext.name}</strong><small>{[clubContext.leagueName, current?.asOf ? `squad dated ${current.asOf}` : 'not verified current'].filter(Boolean).join(' · ')}</small></div></> : <div><span>Club</span><strong>Not recorded</strong></div>}</div>
        <div className={styles.profileStats}><div><strong>{career?.apps ?? '—'}</strong><span>{careerScope === 'league' ? 'league apps' : careerScope === 'recordedClubRows' ? 'recorded club apps' : 'career apps'}</span></div><div><strong>{career?.goals ?? '—'}</strong><span>{careerScope === 'league' ? 'league goals' : careerScope === 'recordedClubRows' ? 'recorded club goals' : 'career goals'}</span></div><div><strong>{honourSummary.teamTitles}</strong><span>team titles</span></div><div><strong>{honourSummary.individualAwards}</strong><span>individual awards</span></div><div><strong>{player.spells?.length || 0}</strong><span>club spells</span></div></div>
        <div className={styles.profileLinks}><Link to={`/players/${player.id}`}>Full statistics →</Link><Link to="/design-lab/flair/players">Back to atlas</Link>{club ? <Link to={`/design-lab/flair/clubs?id=${club.id}`}>Club file →</Link> : null}</div>{profile.portrait?.credit ? <p className={styles.portraitCredit}>Portrait: {profile.portrait.credit}{profile.portrait.license ? ` · ${profile.portrait.license}` : ''}</p> : null}
      </div>
    </div>
    <div className={styles.clubTabs} role="tablist" aria-label="Player sections">{['overview', 'statistics', 'career', 'honours', 'about'].map((item) => <button key={item} type="button" role="tab" aria-selected={tab === item} className={tab === item ? styles.tabActive : ''} onClick={() => setTab(item)}>{item}</button>)}</div>
    {tab === 'overview' ? <div className={styles.twoCol}><div><span className={styles.kicker}>The record</span><p className={styles.copy}>{player.name} is a {player.nationality || 'footballer'} {ROLE_LABEL[player.role] || 'player'} with {player.spells?.length || 0} documented senior club spells. Career totals come from the Wikipedia table where available; a dash is not zero. {current ? `Current club context: ${current.club?.name || current.clubName} (${current.asOf}).` : 'No verified current club is claimed.'}</p><div className={styles.overviewTrack}>{player.spells.filter((spell) => spell.start).slice(-6).map((spell, index) => { const spellClub = clubForSpell(spell.clubId); return <div key={`${spell.clubId}-${spell.start}-${index}`} className={styles.overviewStop}>{spellClub ? <ClubMark club={spellClub} size={28} /> : null}<span>{spell.start.slice(0, 4)}{spell.end ? `–${spell.end.slice(2, 4)}` : spell.ongoing ? '–now' : ''}</span><strong>{spell.clubName}</strong></div>; })}</div><div className={styles.relatedGrid}>{related.map((item) => <Link key={item.id} to={`/design-lab/flair/player/${item.id}`} className={styles.relatedCard}><PlayerMark player={item} club={club} size="sm" /><span><strong>{item.name}</strong><small>{item.role} · {item.nationality}</small></span></Link>)}</div><div className={styles.overviewFacts}><div><span>Born</span><strong>{player.birthDate || player.birthYear || 'Not recorded'}{player.birthPlace ? ` · ${player.birthPlace}` : ''}</strong></div><div><span>Height</span><strong>{player.heightCm ? `${player.heightCm} cm` : 'Not recorded'}</strong></div><div><span>Position</span><strong>{ROLE_LABEL[player.role] || player.role || 'Not recorded'}</strong></div><div><span>National team</span><strong>{player.nationalTeamSpells?.[0]?.name?.replace(/\s+(?:men's|women's)?\s*national\s+(?:association\s+)?(?:football|soccer)\s+team$/i, '') || 'Not recorded'}</strong></div></div>{teamHonours.length ? <div className={styles.cabinetPreview}><div className={styles.cabinetSectionHead}><h3>Trophy cabinet</h3><span>{honourSummary.teamTitles} team titles</span></div><div className={styles.trophyGrid}>{teamHonours.slice(0, 4).map((honour, index) => <div key={`${honourName(honour)}-${index}`} className={styles.trophyCard}><strong>{honour.count}×</strong><h4>{honourName(honour)}</h4>{honour.seasons?.length ? <p>{honourYears(honour).split(', ').slice(-3).join(' · ')}</p> : <p>Count only</p>}</div>)}</div><button type="button" className={styles.textTab} onClick={() => setTab('honours')}>Open the full cabinet →</button></div> : null}</div><aside className={styles.aside}><span className={styles.kicker}>Club colours</span><div className={styles.colourBlock} style={{ background: getClubColors(club || player).primary }} /><p>{club?.name || 'Club not recorded'}</p>{club ? <Link to={`/design-lab/flair/clubs?id=${club.id}`}>Open the club file →</Link> : null}<Link to="/design-lab/flair/arcade">Play the arcade →</Link></aside></div> : null}
    {tab === 'statistics' ? (stats ? <StatisticsTab stats={stats} /> : <div className={styles.loading}>Loading the statistics shard…</div>) : null}
    {tab === 'career' ? <div><div className={styles.sectionHeadInline}><div><span className={styles.kicker}>Career timeline</span><h2>The documented path</h2></div><p>Each stop is a dated source spell, not a claim of a continuous registration.</p></div><div className={styles.careerTrack}>{player.spells.filter((spell) => spell.start).map((spell, index) => { const spellClub = clubForSpell(spell.clubId); return <div key={`${spell.clubId}-${spell.start}-${index}`} className={styles.careerStop}><span className={styles.careerYear}>{spell.start?.slice(0, 4)}{spell.end ? `–${spell.end.slice(2, 4)}` : spell.ongoing ? '–now' : ''}</span><div className={styles.careerClub}>{spellClub ? <ClubMark club={spellClub} size={38} /> : <span className={styles.careerDot} />}<div><strong>{spell.clubName}</strong><small>{spell.ongoing ? 'Open-ended in source' : spell.end ? 'Dated spell' : 'End not recorded'}</small></div></div>{index < player.spells.filter((item) => item.start).length - 1 ? <span className={styles.careerConnector} aria-hidden="true" /> : null}</div>; })}</div></div> : null}
    {tab === 'about' ? <AboutTab player={player} bio={bio} /> : null}
    {tab === 'honours' ? <div><div className={styles.cabinetHead}><div><span className={styles.kicker}>Trophy cabinet</span><h2>Team titles and individual awards, separated.</h2></div><div className={styles.cabinetTotals}><div><strong>{honourSummary.teamTitles}</strong><span>team titles</span></div><div><strong>{honourSummary.individualAwards}</strong><span>individual awards</span></div></div></div>{['team', 'individual', 'other-team', 'recognition', 'record', 'nomination', 'youth-team'].map((kind) => { const items = honourItems.filter((honour) => honourKind(honour) === kind); if (!items.length) return null; return <div key={kind} className={styles.cabinetSection}><div className={styles.cabinetSectionHead}><h3>{honourKindLabel(items[0])}{items.length > 1 ? 's' : ''}</h3><span>{items.length} row{items.length === 1 ? '' : 's'}</span></div><div className={styles.trophyGrid}>{items.map((honour, index) => <div key={`${honourName(honour)}-${index}`} className={styles.trophyCard}><strong>{honour.count}×</strong><h4>{honourName(honour)}</h4>{honour.seasons?.length ? <p>{honourYears(honour).split(', ').slice(-5).join(' · ')}</p> : <p>Count only; no season rows.</p>}</div>)}</div></div>; })}{!honourItems.length ? <p className={styles.copy}>No honours are recorded in the current source.</p> : null}{managerHonourItems.length ? <div className={styles.cabinetSection}><div className={styles.cabinetSectionHead}><h3>Managerial honours</h3><span>{managerHonourItems.length} rows</span></div><div className={styles.trophyGrid}>{managerHonourItems.slice(0, 12).map((honour, index) => <div key={`manager-${honourName(honour)}-${index}`} className={styles.trophyCard}><strong>{honour.count}×</strong><h4>{honourName(honour)}</h4><p>Managerial record</p></div>)}</div></div> : null}<p className={styles.copy}>Team rows record winning-squad membership, not an appearance. Individual awards, records, youth titles and wider recognitions are not added to the team total. Counts are source rows, not a definitive official roll.</p></div> : null}
    </section>
  </>;
}

const Directory = lazy(() => import('./FlairPlayerDirectory.jsx'));

export default function Players() {
  const [params] = useSearchParams();
  const id = params.get('id') || params.get('player');
  return id ? <PlayerFile id={id} /> : <Suspense fallback={<div className={styles.loading}>Loading the player atlas…</div>}><Directory /></Suspense>;
}
