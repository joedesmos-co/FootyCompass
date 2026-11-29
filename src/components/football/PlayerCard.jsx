import { Link } from 'react-router-dom';
import PlayerMark from '../ui/PlayerMark.jsx';
import { getAge, getClub, getPlayerNationality, roleLabel } from '../../lib/football.js';
import styles from '../../styles/football.module.css';

export default function PlayerCard({ player, variant = 'default', aside, showClub = true }) {
  if (!player) return null;
  const club = player.lastClubId ? getClub(player.lastClubId) : null;
  const age = getAge(player);
  return (
    <Link to={`/players/${player.id}`} className={`${styles.playerCard} ${styles[`playerCard_${variant}`] || ''}`}>
      <div className={styles.playerCardTop}>
        <PlayerMark player={player} club={club} size={variant === 'feature' ? 'xl' : 'lg'} />
        {aside ? <span className={styles.playerCardAside}>{aside}</span> : null}
      </div>
      <div className={styles.playerCardBody}>
        <div className={styles.playerCardMeta}>
          <span>{getPlayerNationality(player)}</span>
          <span className={styles.metaDot} aria-hidden="true" />
          <span>{roleLabel(player.role)}</span>
        </div>
        <h3 className={styles.playerCardName}>{player.name}</h3>
        {showClub ? (
          <p className={styles.playerCardClub}>
            {player.lastClubName || 'Club not recorded'}
            {age ? ` · age ${age}` : ''}
          </p>
        ) : null}
        <p className={styles.playerCardPath}>
          {player.spells.slice(0, 3).map((spell) => spell.clubName).join(' · ')}
          {player.spells.length > 3 ? ' · …' : ''}
        </p>
        <span className={styles.playerCardCta}>
          {player.spells.length} documented {player.spells.length === 1 ? 'spell' : 'spells'} · View career →
        </span>
      </div>
    </Link>
  );
}
