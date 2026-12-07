import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import ClubMark from '../../components/ui/ClubMark.jsx';
import { getClubColors, getClubCode } from '../../data/brand.js';
import clubs from '../../data/flairClubIndex.json';
import { loadClubProfile } from '../../lib/clubProfileData.js';
import styles from './flair.module.css';

function ClubPicker() {
  const [query, setQuery] = useState('');
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return clubs.filter((club) => !q || `${club.name} ${club.leagueName} ${club.country}`.toLowerCase().includes(q)).slice(0, 36);
  }, [query]);
  return <section className={styles.pageSection}><div className={styles.sectionHead}><div><span className={styles.kicker}>Club files · {clubs.length} routable clubs</span><h1>Every club has a way in.</h1></div><p>Search the full club universe. Open identity, legends, seasons, honours, squad state and the supporter guide.</p></div><div className={styles.filters}><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search a club, league or country" /><span>{filtered.length} shown</span></div><div className={styles.pickGrid}>{filtered.map((club) => <Link key={club.id} to={`/design-lab/flair/clubs?id=${club.id}`} className={styles.pickCard}><ClubMark club={club} size={38} /><strong>{club.name}</strong><span>{club.leagueName || club.country}</span><small>{club.playerCount} careers{club.hasSquad ? ' · verified squad' : ''}</small></Link>)}</div></section>;
}

function ClubFile({ id }) {
  const [profile, setProfile] = useState(null);
  const [tab, setTab] = useState('overview');
  useEffect(() => { let alive = true; setProfile(null); loadClubProfile(id).then((value) => { if (alive) setProfile(value); }); return () => { alive = false; }; }, [id]);
  if (!profile) return <div className={styles.loading}>Loading club record…</div>;
  const { club, league, players, formerPlayers, currentSquad, legends, guide, seasonRecords, stadiumPhoto } = profile;
  const colors = getClubColors(club);
  const current = currentSquad?.players || [];
  return <section className={styles.pageSection}>
    <div className={styles.clubHero} style={{ '--club': colors.primary }}>{stadiumPhoto?.file ? <img src={stadiumPhoto.file} alt={`${club.stadium || club.name} stadium`} /> : <div className={styles.clubGraphic}>{getClubCode(club)}</div>}<div className={styles.clubHeroCopy}><span className={styles.kicker}>Club file · {league?.name || club.leagueName}</span><h1>{club.name}</h1><p>{[club.stadium, club.city, club.country, club.foundedYear ? `founded ${club.foundedYear}` : null].filter(Boolean).join(' · ')}</p><div className={styles.profileLinks}><Link to={`/clubs/${club.id}`}>Full club record →</Link>{guide ? <Link to={guide.href}>Supporter guide →</Link> : null}</div></div></div>
    <div className={styles.clubTabs} role="tablist" aria-label="Club sections">{['overview', 'players', 'history', 'honours'].map((item) => <button key={item} type="button" role="tab" aria-selected={tab === item} className={tab === item ? styles.tabActive : ''} onClick={() => setTab(item)}>{item}</button>)}</div>
    {tab === 'overview' ? <div className={styles.twoCol}><div><div className={styles.sectionHead}><div><span className={styles.kicker}>The club</span><h2>{guide?.title || `${club.name}: the record`}</h2></div></div><p className={styles.copy}>{guide?.dek || `${club.name} in the FootyCompass record. Identity, ground, honours and the players whose careers pass through the club.`}</p><div className={styles.factGrid}><div><span>Honours</span><strong>{club.honours?.length || 0}</strong></div><div><span>Careers</span><strong>{club.playerCount || players.length}</strong></div><div><span>Seasons</span><strong>{seasonRecords.length}</strong></div><div><span>Legends</span><strong>{legends.length}</strong></div></div>{guide?.sections?.[0]?.paragraphs?.[0] ? <p className={styles.copy}>{guide.sections[0].paragraphs[0]}</p> : null}</div><aside className={styles.aside}><span className={styles.kicker}>The way in</span><Link to={`/design-lab/flair/clubs?id=${club.id}`}>This club file</Link><Link to={`/play/club-mastery?club=${club.id}`}>Club Mastery →</Link><Link to={`/tools/xi-builder?club=${club.id}`}>Build an XI →</Link>{guide ? <Link to={guide.href}>Read the guide →</Link> : null}<Link to="/design-lab/flair/arcade">Flair arcade →</Link><Link to={`/design-lab/time-machine?club=${club.id}`}>Time Machine →</Link></aside></div> : null}
    {tab === 'players' ? <div className={styles.listGrid}><div><h2>Current squad</h2>{current.length ? current.slice(0, 16).map((entry) => <div key={`${entry.name}-${entry.number}`} className={styles.listRow}><strong>{entry.name}</strong><span>{entry.position} · {entry.nationality || '—'}</span></div>) : <p className={styles.copy}>No verified current squad. The historical record remains.</p>}</div><div><h2>Former players</h2>{formerPlayers.slice(0, 16).map((item) => <Link key={item.id} to={`/design-lab/flair/players?id=${item.id}`} className={styles.listRow}><strong>{item.name}</strong><span>{item.role} · {item.nationality}</span></Link>)}</div><div><h2>Legends</h2>{legends.map((entry) => <Link key={entry.id} to={`/design-lab/flair/players?id=${entry.id}`} className={styles.listRow}><strong>{entry.name}</strong><span>{entry.reason}</span></Link>)}</div></div> : null}
    {tab === 'history' ? <div><div className={styles.sectionHead}><div><span className={styles.kicker}>Historical record</span><h2>Seasons in the file.</h2></div></div><div className={styles.seasonTable}>{seasonRecords.slice(0, 14).map((season) => <div key={`${season.season}-${season.leagueId}`}><strong>{season.season}</strong><span>{season.league}</span><span>{season.position || '—'}</span><span>{season.points ?? '—'} pts</span><span>{season.wins}–{season.draws}–{season.losses}</span></div>)}</div><p className={styles.copy}>OpenFootball CC0 match-derived records. Positions are calculated, not official final standings.</p></div> : null}
    {tab === 'honours' ? <div><div className={styles.sectionHead}><div><span className={styles.kicker}>Trophy cabinet</span><h2>Recorded honours.</h2></div></div><div className={styles.honoursGrid}>{(club.honours || []).map((honour) => <div key={honour.competition}><strong>{honour.count}×</strong><span>{honour.competition}</span></div>)}</div>{!(club.honours || []).length ? <p className={styles.copy}>No honours are recorded in the current source.</p> : null}</div> : null}
  </section>;
}

export default function Clubs() {
  const [params] = useSearchParams();
  const id = params.get('id') || params.get('club');
  return id ? <ClubFile id={id} /> : <ClubPicker />;
}
