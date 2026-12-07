import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import PlayerMark from '../../components/ui/PlayerMark.jsx';
import { getClubColors } from '../../data/brand.js';
import players from '../../data/flairPlayerIndex.json';
import { loadPlayerProfile } from '../../lib/playerProfileData.js';
import { getCachedPlayerStats, loadPlayerStats } from '../../lib/playerStatsShards.js';
import styles from './flair.module.css';

const ROLE_LABEL = { GK: 'Goalkeeper', DF: 'Defender', MF: 'Midfielder', FW: 'Forward' };

function Portrait({ player, size = 'profile' }) {
  if (player?.portrait) return <img src={player.portrait} alt={`${player.name} portrait`} loading="lazy" decoding="async" />;
  return <PlayerMark player={player} size={size} />;
}

export function PlayerDirectory() {
  const [query, setQuery] = useState('');
  const [role, setRole] = useState('');
  const [gender, setGender] = useState('');
  const [limit, setLimit] = useState(48);
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return players.filter((player) => {
      if (role && player.role !== role) return false;
      if (gender && player.gender !== gender) return false;
      if (!q) return true;
      return `${player.name} ${player.nationality} ${player.lastClubName}`.toLowerCase().includes(q);
    });
  }, [query, role, gender]);
  const shown = filtered.slice(0, limit);
  return <section className={styles.pageSection}><div className={styles.sectionHead}><div><span className={styles.kicker}>Player atlas · {players.length} core careers</span><h1>Pick a career. Follow the trail.</h1></div><p>Every card uses the same sourced record as the main site. Open a fully working Flair profile or the production statistics file.</p></div><div className={styles.filters}><label><span className="sr-only">Search players</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search a player, nation or club" /></label><select aria-label="Filter by role" value={role} onChange={(event) => setRole(event.target.value)}><option value="">All roles</option>{Object.entries(ROLE_LABEL).map(([key, label]) => <option key={key} value={key}>{label}</option>)}</select><select aria-label="Filter by game" value={gender} onChange={(event) => setGender(event.target.value)}><option value="">All players</option><option value="men">Men’s football</option><option value="women">Women’s football</option></select><span>{filtered.length} matching · {shown.length} shown</span></div><div className={styles.atlasGrid}>{shown.map((player, index) => <Link key={player.id} to={`/design-lab/flair/players?id=${player.id}`} className={styles.playerCard}><span className={styles.cardNumber}>{String(index + 1).padStart(3, '0')}</span><div className={styles.cardPortrait}><Portrait player={player} /></div><span className={styles.cardRole}>{player.role}</span><h3>{player.name}</h3><p>{player.nationality} · {player.lastClubName || 'Club not recorded'}</p><div className={styles.cardFoot}><span>{player.careerApps != null ? `${player.careerApps} apps` : 'stats pending'}</span><span>{player.careerGoals != null ? `${player.careerGoals} goals` : '—'}</span></div></Link>)}</div>{shown.length < filtered.length ? <button type="button" className={styles.loadButton} onClick={() => setLimit((value) => value + 48)}>Load more careers →</button> : null}</section>;
}

export function PlayerFile({ id }) {
  const [profile, setProfile] = useState(null);
  const [stats, setStats] = useState(() => getCachedPlayerStats(id));
  const [tab, setTab] = useState('overview');
  useEffect(() => { let alive = true; setProfile(null); loadPlayerProfile(id).then((value) => { if (alive) setProfile(value); }); loadPlayerStats(id).then((value) => { if (alive) setStats(value); }); return () => { alive = false; }; }, [id]);
  if (!profile) return <div className={styles.loading}>Loading player record…</div>;
  const player = profile.player;
  const club = profile.clubs?.[player.lastClubId] || null;
  const current = profile.currentClub;
  const related = Object.values(profile.relatedByClub || {}).flat().slice(0, 8);
  const career = stats?.career?.allClub || stats?.career || null;
  return <section className={styles.pageSection}>
    <div className={styles.profileHero} style={{ '--club': getClubColors(club || player).primary }}>
      <div className={styles.profilePortrait}><Portrait player={{ ...player, portrait: profile.portrait?.file }} /></div>
      <div className={styles.profileCopy}><span className={styles.kicker}>Player file · {player.role}</span><h1>{player.name}</h1><p>{[player.nationality, player.birthDate?.slice(0, 4) || player.birthYear, club?.name].filter(Boolean).join(' · ')}</p>
        <div className={styles.profileStats}><div><strong>{career?.apps ?? '—'}</strong><span>career apps</span></div><div><strong>{career?.goals ?? '—'}</strong><span>career goals</span></div><div><strong>{player.honours?.length || 0}</strong><span>honours</span></div><div><strong>{player.spells?.length || 0}</strong><span>club spells</span></div></div>
        <div className={styles.profileLinks}><Link to={`/players/${player.id}`}>Full statistics →</Link><Link to="/design-lab/flair/players">Back to atlas</Link>{club ? <Link to={`/design-lab/flair/clubs?id=${club.id}`}>Club file →</Link> : null}</div>
      </div>
    </div>
    <div className={styles.clubTabs} role="tablist" aria-label="Player sections">{['overview', 'career', 'honours'].map((item) => <button key={item} type="button" role="tab" aria-selected={tab === item} className={tab === item ? styles.tabActive : ''} onClick={() => setTab(item)}>{item}</button>)}</div>
    {tab === 'overview' ? <div className={styles.twoCol}><div><span className={styles.kicker}>The record</span><p className={styles.copy}>{player.name} is a {player.nationality || 'footballer'} {ROLE_LABEL[player.role] || 'player'} with {player.spells?.length || 0} documented senior club spells. Career totals come from the Wikipedia table where available; a dash is not zero. {current ? `Current club context: ${current.club?.name || current.clubName} (${current.asOf}).` : 'No verified current club is claimed.'}</p><div className={styles.relatedGrid}>{related.map((item) => <Link key={item.id} to={`/design-lab/flair/players?id=${item.id}`} className={styles.relatedCard}><PlayerMark player={item} club={club} size="sm" /><span><strong>{item.name}</strong><small>{item.role} · {item.nationality}</small></span></Link>)}</div></div><aside className={styles.aside}><span className={styles.kicker}>Club colours</span><div className={styles.colourBlock} style={{ background: getClubColors(club || player).primary }} /><p>{club?.name || 'Club not recorded'}</p>{club ? <Link to={`/design-lab/flair/clubs?id=${club.id}`}>Open the club file →</Link> : null}<Link to="/design-lab/flair/arcade">Play the arcade →</Link></aside></div> : null}
    {tab === 'career' ? <div><span className={styles.kicker}>Career ribbon</span><div className={styles.careerRibbon}>{player.spells.filter((spell) => spell.start).map((spell) => <div key={`${spell.clubId}-${spell.start}`}><span>{spell.start?.slice(0, 4)}{spell.end ? `–${spell.end.slice(2, 4)}` : spell.ongoing ? '–now' : ''}</span><strong>{spell.clubName}</strong></div>)}</div></div> : null}
    {tab === 'honours' ? <div className={styles.honoursGrid}>{(player.honours || []).map((honour) => <div key={honour.competition}><strong>{honour.count}×</strong><span>{honour.competition}</span></div>)}{!(player.honours || []).length ? <p className={styles.copy}>No honours are recorded in the current source.</p> : null}</div> : null}
  </section>;
}

export default function Players() {
  const [params] = useSearchParams();
  const id = params.get('id') || params.get('player');
  return id ? <PlayerFile id={id} /> : <PlayerDirectory />;
}
