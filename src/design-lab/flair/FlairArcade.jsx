import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import ClubMark from '../../components/ui/ClubMark.jsx';
import PlayerMark from '../../components/ui/PlayerMark.jsx';
import { getClubColors, getClubCode } from '../../data/brand.js';
import clubs from '../../data/flairClubIndex.json';
import players from '../../data/flairPlayerIndex.json';
import { getFormation, FORMATIONS } from '../../lib/formations.js';
import { loadClubProfile } from '../../lib/clubProfileData.js';
import styles from './flair.module.css';

const GAMES = [
  ['Career Challenge', 'Five progressive careers. Read the path, name the player, protect the score.', '/design-lab/flair/career', 'Flagship'],
  ['Connection Five', 'Find the player who links two careers through documented spells.', '/design-lab/flair/connections', 'Rising'],
  ['Club Mastery', 'A three-level journey through one club.', '/play/club-mastery', 'Club'],
  ['Mystery Player', 'Reveal the career by category and name the player.', '/play/mystery-player', 'Clues'],
  ['Daily Challenge', 'Five shared questions, one UTC date.', '/play/daily', 'Daily'],
];

function Arcade() {
  return <section className={styles.pageSection}><div className={styles.sectionHead}><div><span className={styles.kicker}>Football arcade</span><h1>Play the record.</h1></div><p>Real careers, real clubs, no invented ratings. Start with the flagship five-round Career Challenge.</p></div><div className={styles.arcadeGrid}>{GAMES.map(([title, copy, href, tag], index) => <Link key={href} to={href} className={styles.arcadeCard}><span>{String(index + 1).padStart(2, '0')} · {tag}</span><h2>{title}</h2><p>{copy}</p><b>Play →</b></Link>)}</div><div className={styles.sectionHead}><div><span className={styles.kicker}>Discovery</span><h2>Follow the record.</h2></div></div><div className={styles.hubGrid}><Link to="/design-lab/flair/time-machine" className={styles.hubCard}><span>History</span><strong>Time Machine</strong><p>Twenty-five curated deep dives and every mapped club season.</p><b>Open →</b></Link><Link to="/design-lab/flair/head-to-head" className={styles.hubCard}><span>Comparison</span><strong>Head to Head</strong><p>Career and international records without invented ratings.</p><b>Open →</b></Link><Link to="/design-lab/flair/journey" className={styles.hubCard}><span>Career atlas</span><strong>Football Journey</strong><p>Every documented stop in one chronology.</p><b>Open →</b></Link><Link to="/design-lab/flair/passport" className={styles.hubCard}><span>Local</span><strong>Passport</strong><p>Discoveries and milestones without an account.</p><b>Open →</b></Link><Link to="/design-lab/flair/leagues" className={styles.hubCard}><span>Competition</span><strong>League Atlas</strong><p>Supported leagues, clubs and historical coverage.</p><b>Open →</b></Link></div></section>;
}
function MyClub() {
  const [clubId, setClubId] = useState(() => { try { return localStorage.getItem('flair-club') || ''; } catch { return ''; } });
  const [profile, setProfile] = useState(null);
  useEffect(() => { if (clubId) loadClubProfile(clubId).then(setProfile); }, [clubId]);
  const choose = (id) => { setClubId(id); try { localStorage.setItem('flair-club', id); } catch { /* local only */ } };
  if (!clubId) return <section className={styles.pageSection}><div className={styles.sectionHead}><div><span className={styles.kicker}>My Club · local only</span><h1>Give the record a home end.</h1></div><p>Pick a club. The clubhouse keeps its legends, guide, seasons, games and XI one click away. No account.</p></div><div className={styles.pickGrid}>{clubs.slice(0, 36).map((club) => <button key={club.id} type="button" className={styles.pickCard} onClick={() => choose(club.id)}><ClubMark club={club} size={38} /><strong>{club.name}</strong><span>{club.leagueName}</span><small>{club.playerCount} careers</small></button>)}</div></section>;
  if (!profile) return <div className={styles.loading}>Loading clubhouse…</div>;
  const { club, guide, legends, currentSquad, seasonRecords } = profile;
  return <section className={styles.pageSection}><div className={styles.clubHero} style={{ '--club': getClubColors(club).primary }}>{profile.stadiumPhoto?.file ? <img src={profile.stadiumPhoto.file} alt={`${club.name} stadium`} /> : <div className={styles.clubGraphic}>{getClubCode(club)}</div>}<div className={styles.clubHeroCopy}><span className={styles.kicker}>My Club · {club.leagueName}</span><h1>{club.name}</h1><p>{[club.stadium, club.country, currentSquad?.players?.length ? `${currentSquad.players.length} verified players` : 'historical record'].filter(Boolean).join(' · ')}</p><button type="button" onClick={() => { setClubId(''); setProfile(null); try { localStorage.removeItem('flair-club'); } catch { /* local only */ } }}>Change club</button></div></div><div className={styles.clubhouseGrid}><div className={styles.panel}><span className={styles.kicker}>Legends</span>{legends.slice(0, 5).map((entry) => <Link key={entry.id} to={`/design-lab/flair/players?id=${entry.id}`}><strong>{entry.name}</strong><small>{entry.reason}</small></Link>)}</div><div className={styles.panel}><span className={styles.kicker}>Guide</span>{guide ? <><h3>{guide.title}</h3><p>{guide.dek}</p><Link to={guide.href}>Read the guide →</Link></> : <p>No original guide yet. The record remains.</p>}</div><div className={styles.panel}><span className={styles.kicker}>Seasons</span>{seasonRecords.slice(0, 4).map((season) => <div key={season.season} className={styles.miniSeason}><strong>{season.season}</strong><span>{season.position || '—'} · {season.points ?? '—'} pts</span></div>)}<Link to={`/design-lab/time-machine?club=${club.id}`}>Time Machine →</Link></div><div className={styles.panel}><span className={styles.kicker}>Play</span><Link to="/design-lab/flair/career">Career Challenge →</Link><Link to={`/play/club-mastery?club=${club.id}`}>Club Mastery →</Link><Link to="/design-lab/flair/xi">Build an XI →</Link><Link to={`/design-lab/flair/clubs?id=${club.id}`}>Club file →</Link></div></div></section>;
}

function Xi() {
  const [formation, setFormation] = useState('4-3-3');
  const [picks, setPicks] = useState(() => { try { return JSON.parse(localStorage.getItem('flair-xi') || '{}'); } catch { return {}; } });
  const [active, setActive] = useState(null);
  const [query, setQuery] = useState('');
  const [shareStatus, setShareStatus] = useState('');
  const slots = getFormation(formation).slots;
  const activeSlot = slots.find((slot) => slot.id === active);
  const choices = useMemo(() => players.filter((player) => (!activeSlot || player.role === activeSlot.role) && (!query || `${player.name} ${player.nationality}`.toLowerCase().includes(query.toLowerCase()))).sort((a, b) => b.honoursCount - a.honoursCount).slice(0, 50), [activeSlot, query]);
  function choose(id) { const next = { ...picks, [active]: id }; setPicks(next); localStorage.setItem('flair-xi', JSON.stringify(next)); setActive(null); setQuery(''); }
  async function shareXi() { const lines = slots.map((slot) => `${slot.label}: ${players.find((item) => item.id === picks[slot.id])?.name || 'empty'}`); try { await navigator.clipboard.writeText(`FootyCompass Flair · ${formation} XI\n${lines.join('\n')}\nfootycompass.com/design-lab/flair/xi`); setShareStatus('XI copied.'); } catch { setShareStatus('Could not copy the XI.'); } }
  return <section className={styles.pageSection}><div className={styles.sectionHead}><div><span className={styles.kicker}>Flair XI · working tactics board</span><h1>Make the argument.</h1></div><p>Pick a formation, click a slot, choose a footballer. Saved only in this browser.</p></div><div className={styles.xiLayout}><div className={styles.pitch}>{slots.map((slot) => { const id = picks[slot.id]; const player = players.find((item) => item.id === id); return <button key={slot.id} type="button" className={styles.pitchSlot} style={{ left: `${slot.x}%`, top: `${slot.y}%` }} onClick={() => setActive(slot.id)}><span>{slot.label}</span><strong>{player ? player.name.split(' ').slice(-1)[0] : 'Pick'}</strong></button>; })}</div><aside className={styles.xiSide}><label>Formation<select value={formation} onChange={(event) => { setFormation(event.target.value); setPicks({}); }}>{Object.keys(FORMATIONS).map((key) => <option key={key}>{key}</option>)}</select></label><button type="button" onClick={() => { setPicks({}); localStorage.removeItem('flair-xi'); }}>Reset XI</button><button type="button" onClick={shareXi}>Share XI</button>{shareStatus ? <p className={styles.copy}>{shareStatus}</p> : null}{activeSlot ? <div className={styles.picker}><div className={styles.pickerHead}><strong>{activeSlot.label}</strong><button type="button" onClick={() => setActive(null)}>Close</button></div><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search players" /><div className={styles.pickerList}>{choices.map((player) => <button key={player.id} type="button" onClick={() => choose(player.id)}>{player.portrait ? <img src={player.portrait} alt="" width="28" height="28" /> : <PlayerMark player={player} size="sm" />}<span>{player.name}<small>{player.role} · {player.nationality}</small></span></button>)}</div></div> : <p className={styles.copy}>Click a slot to choose a player. The board uses real roles and documented players; it does not invent ratings.</p>}</aside></div></section>;
}

export default function FlairArcade({ view }) {
  if (view === 'my-club') return <MyClub />;
  if (view === 'xi') return <Xi />;
  return <Arcade />;
}
