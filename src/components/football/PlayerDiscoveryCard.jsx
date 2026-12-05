import { Link } from 'react-router-dom';
import PlayerPortrait from '../ui/PlayerPortrait.jsx';
import { getClub } from '../../lib/football.js';
import { getPlayerHonours } from '../../lib/football.js';
import styles from '../../styles/playerDiscovery.module.css';

function initials(name = '') {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join('').toUpperCase();
}

export default function PlayerDiscoveryCard({ player, index = 0 }) {
  const club = getClub(player.lastClubId);
  const honours = getPlayerHonours(player, 99);
  const totalHonours = honours.reduce((total, honour) => total + (honour.count || 1), 0);
  const careerClubs = new Set((player.spells || []).map((spell) => spell.clubId).filter(Boolean)).size;
  const start = player.careerStartYear || player.spells?.find((spell) => spell.start)?.start?.slice(0, 4);
  return (
    <Link to={`/players/${player.id}`} className={styles.card}>
      <div className={styles.cardTop}><span>Career card</span><span>{String(index + 1).padStart(3, '0')}</span></div>
      <div className={styles.cardFace}>
        <PlayerPortrait player={player} club={club} size="md" shape="profile" />
        <span className={styles.cardRole}>{player.role || '—'}</span>
        <span className={styles.cardCode}>{initials(player.name)}</span>
      </div>
      <div className={styles.cardName}><h3>{player.name}</h3><span>{player.nationality || 'Nationality not recorded'} · {player.role || 'Role not recorded'}</span></div>
      <div className={styles.cardClub}><span>{club?.name || player.lastClubName || 'Club not recorded'}</span><span>{start || '—'}–{player.status === 'active' ? 'now' : '—'}</span></div>
      <div className={styles.cardFoot}><span>{careerClubs} club{careerClubs === 1 ? '' : 's'}</span><span>{totalHonours} honour{totalHonours === 1 ? '' : 's'}</span><span>Open →</span></div>
    </Link>
  );
}
