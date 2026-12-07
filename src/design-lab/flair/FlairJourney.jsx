import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import players from '../../data/flairPlayerIndex.json';
import { loadPlayerProfile } from '../../lib/playerProfileData.js';
import styles from './flair.module.css';

export default function FlairJourney() {
  const [id, setId] = useState('lionel-messi');
  const [profile, setProfile] = useState(null);
  useEffect(() => { let alive = true; setProfile(null); loadPlayerProfile(id).then((value) => { if (alive) setProfile(value); }); return () => { alive = false; }; }, [id]);
  const player = profile?.player;
  return <section className={styles.pageSection}><div className={styles.sectionHead}><div><span className={styles.kicker}>Football Journey · career geography</span><h1>One career. Every stop.</h1></div><p>A compact chronology built from documented spells, with the club file and player file one click away.</p></div><div className={styles.filters}><select aria-label="Choose player" value={id} onChange={(event) => setId(event.target.value)}>{players.filter((item) => item.careerApps != null).map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select><span>{player?.spells?.length || 0} documented spells</span></div>{!player ? <div className={styles.loading}>Loading journey…</div> : <div className={styles.twoCol}><div><div className={styles.timeline} style={{ flexDirection: 'column', alignItems: 'stretch' }}>{player.spells.map((spell) => <div key={`${spell.clubId}-${spell.start}`} style={{ minWidth: 0 }}><span>{spell.start?.slice(0, 4)}{spell.end ? `–${spell.end.slice(2, 4)}` : spell.ongoing ? '–now' : ''} · {spell.clubCountry || 'Country not recorded'}</span><strong>{spell.clubName}</strong></div>)}</div></div><aside className={styles.aside}><span className={styles.kicker}>The traveller</span><h2>{player.name}</h2><p>{player.nationality} · {player.role} · {player.spells.length} clubs</p><Link to={`/design-lab/flair/players?id=${player.id}`}>Open player file →</Link><Link to="/design-lab/flair/head-to-head">Compare with another career →</Link></aside></div>}</section>;
}
