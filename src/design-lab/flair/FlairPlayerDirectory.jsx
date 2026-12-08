import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import players from '../../data/flairPlayerIndex.json';
import { Portrait } from './FlairPlayers.jsx';
import styles from './flair.module.css';

const ROLE_LABEL = { GK: 'Goalkeeper', DF: 'Defender', MF: 'Midfielder', FW: 'Forward' };

export default function FlairPlayerDirectory() {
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
  return <section className={styles.pageSection}><div className={styles.sectionHead}><div><span className={styles.kicker}>Player atlas · {players.length} core careers</span><h1>Pick a career. Follow the trail.</h1></div><p>Every card uses the same sourced record as the main site. Open a fully working Flair profile or the production statistics file.</p></div><div className={styles.filters}><label><span className="sr-only">Search players</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search a player, nation or club" /></label><select aria-label="Filter by role" value={role} onChange={(event) => setRole(event.target.value)}><option value="">All roles</option>{Object.entries(ROLE_LABEL).map(([key, label]) => <option key={key} value={key}>{label}</option>)}</select><select aria-label="Filter by game" value={gender} onChange={(event) => setGender(event.target.value)}><option value="">All players</option><option value="men">Men’s football</option><option value="women">Women’s football</option></select><span>{filtered.length} matching · {shown.length} shown</span></div><div className={styles.atlasGrid}>{shown.map((player, index) => <Link key={player.id} to={`/design-lab/flair/player?id=${player.id}`} className={styles.playerCard}><span className={styles.cardNumber}>{String(index + 1).padStart(3, '0')}</span><div className={styles.cardPortrait}><Portrait player={player} /></div><span className={styles.cardRole}>{player.role}</span><h3>{player.name}</h3><p>{player.nationality} · {player.lastClubName || 'Club not recorded'}</p><div className={styles.cardFoot}><span>{player.careerApps != null ? `${player.careerApps} apps` : 'stats pending'}</span><span>{player.careerGoals != null ? `${player.careerGoals} goals` : '—'}</span></div></Link>)}</div>{shown.length < filtered.length ? <button type="button" className={styles.loadButton} onClick={() => setLimit((value) => value + 48)}>Load more careers →</button> : null}</section>;
}

