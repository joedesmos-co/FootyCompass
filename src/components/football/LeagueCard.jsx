import { Link } from 'react-router-dom';
import LeagueMark from '../ui/LeagueMark.jsx';
import styles from '../../styles/football.module.css';

export default function LeagueCard({ league }) {
  if (!league) return null;
  return (
    <Link to={`/leagues/${league.id}`} className={styles.leagueCard}>
      <LeagueMark league={league} size={56} />
      <div className={styles.leagueCardBody}>
        <span className={styles.leagueCardEyebrow}>{league.country}</span>
        <h3 className={styles.leagueCardName}>{league.name}</h3>
        <p className={styles.leagueCardMeta}>
          {league.clubIds?.length || 0} clubs · {league.playerIds?.length || 0} players in coverage
        </p>
      </div>
    </Link>
  );
}
