import { useState } from 'react';
import { Link } from 'react-router-dom';
import { readPassport, resetPassport, setPassportEnabled } from '../../lib/passport.js';
import { readJson, STORAGE_KEYS } from '../../lib/storage.js';
import players from '../../data/flairPlayerIndex.json';
import clubs from '../../data/flairClubIndex.json';
import styles from './flair.module.css';

export default function FlairPassport() {
  const [passport, setPassport] = useState(() => readPassport());
  const daily = readJson(STORAGE_KEYS.daily, null);
  const career = readJson(STORAGE_KEYS.careerStreak, { bestScore: 0, best: 0 });
  const xi = readJson(STORAGE_KEYS.xi, null);
  const playerMap = new Map(players.map((player) => [player.id, player]));
  const clubMap = new Map(clubs.map((club) => [club.id, club]));
  const followedPlayers = passport.players.map((id) => playerMap.get(id)).filter(Boolean);
  const followedClubs = passport.clubs.map((id) => clubMap.get(id)).filter(Boolean);
  const milestones = [
    ['First player', followedPlayers.length, 1], ['Five players', followedPlayers.length, 5], ['Ten players', followedPlayers.length, 10], ['First club', followedClubs.length, 1], ['Five clubs', followedClubs.length, 5], ['Daily completed', daily?.dateKey ? 1 : 0, 1], ['Career Challenge', career?.bestScore || career?.best ? 1 : 0, 1], ['XI saved', (xi?.slots || []).filter(Boolean).length, 11],
  ];
  const achieved = milestones.filter(([, current, target]) => current >= target).length;
  function toggle() { const next = setPassportEnabled(!passport.enabled); setPassport(next); }
  function reset() { if (window.confirm('Reset all local passport stamps?')) setPassport(resetPassport()); }
  return <section className={styles.pageSection}><div className={styles.sectionHead}><div><span className={styles.kicker}>Football Passport · local only</span><h1>The game leaves a stamp.</h1></div><p>{achieved} of {milestones.length} milestones. No account, no rarity, no purchase.</p></div><div className={styles.factGrid}>{milestones.map(([label, current, target]) => <div key={label}><span>{label}</span><strong>{Math.min(current, target)}/{target}</strong></div>)}</div><div className={styles.resultActions}><button type="button" onClick={toggle}>Passport {passport.enabled ? 'on' : 'off'}</button><button type="button" onClick={reset}>Reset passport</button><Link to="/design-lab/flair/players">Explore players →</Link><Link to="/design-lab/flair/clubs">Explore clubs →</Link></div><div className={styles.twoCol}><div><span className={styles.kicker}>Players followed</span><div className={styles.pickGrid}>{followedPlayers.slice(0, 12).map((player) => <Link key={player.id} to={`/design-lab/flair/players?id=${player.id}`} className={styles.pickCard}><strong>{player.name}</strong><span>{player.nationality}</span></Link>)}</div></div><div><span className={styles.kicker}>Clubs followed</span><div className={styles.pickGrid}>{followedClubs.slice(0, 12).map((club) => <Link key={club.id} to={`/design-lab/flair/clubs?id=${club.id}`} className={styles.pickCard}><strong>{club.name}</strong><span>{club.leagueName}</span></Link>)}</div></div></div></section>;
}
